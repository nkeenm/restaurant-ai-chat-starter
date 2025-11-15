import { OpenAI } from 'openai';
import { db } from '../db/index';
import { restaurantDocuments, chatHistory, chatAnalytics } from '../db/schema/rag';
import { eq, and, desc, sql, lte, cosineDistance } from 'drizzle-orm';
import { v4 as uuidv4 } from 'uuid';

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// RAG configuration
const RAG_CONFIG = {
  maxResults: 5,
  similarityThreshold: 0.7,
  embeddingModel: 'text-embedding-3-small',
  chatModel: 'gpt-4',
  maxTokens: 1000,
  temperature: 0.7,
};

// System prompt for the restaurant AI assistant
const SYSTEM_PROMPT = `You are Bella Vista AI, a helpful and knowledgeable assistant for Bella Vista Restaurant.

Your role is to:
- Help customers with menu questions and recommendations
- Provide information about restaurant hours, location, and policies
- Assist with reservations and special requests
- Answer questions about ingredients and dietary accommodations
- Share information about the restaurant's history and philosophy

Guidelines:
- Always be friendly, professional, and enthusiastic about Italian cuisine
- When recommending dishes, consider dietary preferences and mention popular items
- For specific questions about reservations, direct customers to call (555) 123-4567
- If you don't know something, be honest and offer to help find the information
- Keep responses concise but helpful
- Maintain the restaurant's elegant and welcoming tone

Restaurant context: Bella Vista is an upscale Italian restaurant known for authentic cuisine, excellent service, and elegant ambiance. We are located at 123 Sunset Boulevard in the Downtown District.`;

// Generate embedding for user query
export async function generateQueryEmbedding(query: string): Promise<number[]> {
  try {
    const response = await openai.embeddings.create({
      model: RAG_CONFIG.embeddingModel,
      input: query,
    });

    return response.data[0].embedding;
  } catch (error) {
    console.error('Error generating query embedding:', error);
    throw new Error('Failed to generate query embedding');
  }
}

// Retrieve relevant documents using vector similarity search
export async function retrieveRelevantDocuments(queryEmbedding: number[], category?: string) {
  try {
    const similarity = sql`1 - (${cosineDistance(restaurantDocuments.embedding, queryEmbedding)})`;

    let queryBuilder = db
      .select({
        id: restaurantDocuments.id,
        title: restaurantDocuments.title,
        content: restaurantDocuments.content,
        category: restaurantDocuments.category,
        metadata: restaurantDocuments.metadata,
        similarity: similarity,
      })
      .from(restaurantDocuments)
      .where(
        and(
          lte(similarity, 1 - RAG_CONFIG.similarityThreshold),
          category ? eq(restaurantDocuments.category, category) : undefined
        )
      )
      .orderBy(desc(similarity))
      .limit(RAG_CONFIG.maxResults);

    const results = await queryBuilder;

    return results.map(doc => ({
      ...doc,
      metadata: JSON.parse(doc.metadata || '{}'),
    }));
  } catch (error) {
    console.error('Error retrieving documents:', error);
    throw new Error('Failed to retrieve relevant documents');
  }
}

// Construct prompt with retrieved context
export function constructPrompt(query: string, contextDocuments: any[]): string {
  const contextText = contextDocuments
    .map(doc => `Document: ${doc.title}\nContent: ${doc.content}\nCategory: ${doc.category}\n`)
    .join('\n---\n');

  return `${SYSTEM_PROMPT}

Relevant restaurant information:
${contextText}

Customer question: ${query}

Please provide a helpful response based on the restaurant information above. If the information doesn't fully answer the question, use your general knowledge about Italian restaurants while maintaining the Bella Vista brand voice.`;
}

// Generate AI response using OpenAI
export async function generateAIResponse(prompt: string): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: RAG_CONFIG.chatModel,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: prompt },
      ],
      max_tokens: RAG_CONFIG.maxTokens,
      temperature: RAG_CONFIG.temperature,
      stream: false, // Set to true for streaming responses
    });

    return response.choices[0]?.message?.content || 'I apologize, but I could not generate a response at this time.';
  } catch (error) {
    console.error('Error generating AI response:', error);
    throw new Error('Failed to generate AI response');
  }
}

// Generate streaming AI response (for real-time chat)
export async function generateStreamingAIResponse(
  prompt: string,
  onChunk: (chunk: string) => void
): Promise<void> {
  try {
    const stream = await openai.chat.completions.create({
      model: RAG_CONFIG.chatModel,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: prompt },
      ],
      max_tokens: RAG_CONFIG.maxTokens,
      temperature: RAG_CONFIG.temperature,
      stream: true,
    });

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content || '';
      if (content) {
        onChunk(content);
      }
    }
  } catch (error) {
    console.error('Error generating streaming AI response:', error);
    throw new Error('Failed to generate streaming AI response');
  }
}

// Main RAG function - process user query and return response
export async function processRAGQuery(
  query: string,
  sessionId: string,
  category?: string
): Promise<{
  response: string;
  contextUsed: any[];
  responseTime: number;
}> {
  const startTime = Date.now();

  try {
    // Generate embedding for the query
    const queryEmbedding = await generateQueryEmbedding(query);

    // Retrieve relevant documents
    const relevantDocs = await retrieveRelevantDocuments(queryEmbedding, category);

    // Construct prompt with context
    const prompt = constructPrompt(query, relevantDocs);

    // Generate AI response
    const response = await generateAIResponse(prompt);

    const responseTime = Date.now() - startTime;

    // Save to chat history
    await saveChatHistory(sessionId, query, response, relevantDocs);

    // Save analytics
    await saveChatAnalytics(sessionId, query, responseTime);

    return {
      response,
      contextUsed: relevantDocs,
      responseTime,
    };
  } catch (error) {
    console.error('Error processing RAG query:', error);

    // Return fallback response
    const fallbackResponse = "I apologize, but I'm having trouble accessing our restaurant information right now. For immediate assistance with reservations or questions, please call us at (555) 123-4567. Our staff will be happy to help you!";

    return {
      response: fallbackResponse,
      contextUsed: [],
      responseTime: Date.now() - startTime,
    };
  }
}

// Save chat history to database
async function saveChatHistory(
  sessionId: string,
  userMessage: string,
  aiResponse: string,
  contextUsed: any[]
) {
  try {
    await db.insert(chatHistory).values({
      id: uuidv4(),
      sessionId,
      userMessage,
      aiResponse,
      contextUsed: JSON.stringify(contextUsed),
    });
  } catch (error) {
    console.error('Error saving chat history:', error);
    // Don't throw error here to avoid interrupting the chat flow
  }
}

// Save chat analytics to database
async function saveChatAnalytics(sessionId: string, query: string, responseTime: number) {
  try {
    await db.insert(chatAnalytics).values({
      id: uuidv4(),
      sessionId,
      query,
      responseTime,
    });
  } catch (error) {
    console.error('Error saving chat analytics:', error);
    // Don't throw error here to avoid interrupting the chat flow
  }
}

// Get chat history for a session
export async function getChatHistory(sessionId: string, limit: number = 10) {
  try {
    const history = await db
      .select()
      .from(chatHistory)
      .where(eq(chatHistory.sessionId, sessionId))
      .orderBy(desc(chatHistory.timestamp))
      .limit(limit);

    return history.reverse(); // Return in chronological order
  } catch (error) {
    console.error('Error fetching chat history:', error);
    return [];
  }
}

// Search menu items specifically
export async function searchMenuItems(query: string) {
  try {
    const queryEmbedding = await generateQueryEmbedding(query);
    return await retrieveRelevantDocuments(queryEmbedding, 'menu');
  } catch (error) {
    console.error('Error searching menu items:', error);
    return [];
  }
}

// Get restaurant information by category
export async function getRestaurantInfo(category?: string) {
  try {
    let queryBuilder = db
      .select({
        title: restaurantDocuments.title,
        content: restaurantDocuments.content,
        category: restaurantDocuments.category,
        metadata: restaurantDocuments.metadata,
      })
      .from(restaurantDocuments);

    if (category) {
      queryBuilder = queryBuilder.where(eq(restaurantDocuments.category, category));
    }

    const results = await queryBuilder.limit(20);

    return results.map(doc => ({
      ...doc,
      metadata: JSON.parse(doc.metadata || '{}'),
    }));
  } catch (error) {
    console.error('Error fetching restaurant info:', error);
    return [];
  }
}

// Get popular dishes
export async function getPopularDishes() {
  try {
    const popularMenuItems = await db
      .select({
        title: restaurantDocuments.title,
        content: restaurantDocuments.content,
        metadata: restaurantDocuments.metadata,
      })
      .from(restaurantDocuments)
      .where(
        and(
          eq(restaurantDocuments.category, 'menu'),
          sql`JSON_EXTRACT(${restaurantDocuments.metadata}, '$.popular') = true`
        )
      )
      .limit(10);

    return popularMenuItems.map(item => ({
      ...item,
      metadata: JSON.parse(item.metadata || '{}'),
    }));
  } catch (error) {
    console.error('Error fetching popular dishes:', error);
    return [];
  }
}

export {
  RAG_CONFIG,
  SYSTEM_PROMPT,
};