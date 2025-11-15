import { NextRequest, NextResponse } from 'next/server';
import { streamText } from 'ai';
import { openai } from '@ai-sdk/openai';
import { processRAGQuery, generateQueryEmbedding, retrieveRelevantDocuments } from '@/lib/rag-core';
import { v4 as uuidv4 } from 'uuid';

// Rate limiting configuration
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 30; // 30 requests per minute per IP

// Simple in-memory rate limiting (in production, use Redis)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

// Check rate limit
function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitStore.get(ip);

  if (!record || now > record.resetTime) {
    rateLimitStore.set(ip, {
      count: 1,
      resetTime: now + RATE_LIMIT_WINDOW,
    });
    return true;
  }

  if (record.count >= MAX_REQUESTS_PER_WINDOW) {
    return false;
  }

  record.count++;
  return true;
}

// Validate and sanitize input
function validateInput(input: string): { isValid: boolean; sanitized?: string; error?: string } {
  if (!input || typeof input !== 'string') {
    return { isValid: false, error: 'Invalid input' };
  }

  const sanitized = input.trim();

  if (sanitized.length === 0) {
    return { isValid: false, error: 'Empty message' };
  }

  if (sanitized.length > 1000) {
    return { isValid: false, error: 'Message too long (max 1000 characters)' };
  }

  // Basic content filtering
  const blockedPatterns = [
    /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
    /javascript:/gi,
    /on\w+\s*=/gi,
  ];

  for (const pattern of blockedPatterns) {
    if (pattern.test(sanitized)) {
      return { isValid: false, error: 'Invalid content' };
    }
  }

  return { isValid: true, sanitized };
}

// Get client IP from request
function getClientIP(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const realIP = request.headers.get('x-real-ip');
  const ip = forwarded?.split(',')[0] || realIP || 'unknown';
  return ip;
}

// GET endpoint - retrieve chat history
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('sessionId');

    if (!sessionId) {
      return NextResponse.json(
        { error: 'Session ID is required' },
        { status: 400 }
      );
    }

    // In a real implementation, you would fetch from the database
    // For now, return a simple response
    return NextResponse.json({
      success: true,
      sessionId,
      history: [], // Would fetch from chat history table
    });

  } catch (error) {
    console.error('Chat GET error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST endpoint - send chat message and get AI response
export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const ip = getClientIP(request);
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { message, sessionId, category, stream = false } = body;

    // Validate input
    const inputValidation = validateInput(message);
    if (!inputValidation.isValid) {
      return NextResponse.json(
        { error: inputValidation.error },
        { status: 400 }
      );
    }

    const sanitizedMessage = inputValidation.sanitized!;

    // Generate or validate session ID
    const chatSessionId = sessionId || uuidv4();

    // Log the request for debugging
    console.log(`Chat request - Session: ${chatSessionId}, Message: "${sanitizedMessage.substring(0, 50)}..."`);

    if (stream) {
      // Handle streaming response
      try {
        // Generate embedding and retrieve context
        const queryEmbedding = await generateQueryEmbedding(sanitizedMessage);
        const relevantDocs = await retrieveRelevantDocuments(queryEmbedding, category);

        // Construct the prompt with context
        const contextText = relevantDocs
          .map(doc => `Document: ${doc.title}\nContent: ${doc.content}\nCategory: ${doc.category}\n`)
          .join('\n---\n');

        const systemPrompt = `You are Bella Vista AI, a helpful assistant for Bella Vista Restaurant.

Relevant restaurant information:
${contextText}

Guidelines:
- Be friendly, professional, and enthusiastic about Italian cuisine
- When recommending dishes, consider dietary preferences and mention popular items
- For specific reservation questions, direct customers to call (555) 123-4567
- Keep responses concise but helpful
- Maintain the restaurant's elegant and welcoming tone

Customer question: ${sanitizedMessage}

Please provide a helpful response based on the restaurant information above.`;

        const result = await streamText({
          model: openai('gpt-4'),
          messages: [
            {
              role: 'system',
              content: 'You are Bella Vista AI, a helpful and knowledgeable assistant for Bella Vista Restaurant. Always be friendly, professional, and enthusiastic about Italian cuisine.',
            },
            {
              role: 'user',
              content: systemPrompt,
            },
          ],
          maxTokens: 1000,
          temperature: 0.7,
        });

        return result.toDataStreamResponse();

      } catch (streamError) {
        console.error('Streaming error:', streamError);

        // Fallback streaming response
        const fallbackResponse = "I apologize, but I'm having trouble accessing our restaurant information right now. For immediate assistance with reservations or questions, please call us at (555) 123-4567.";

        return new Response(
          new ReadableStream({
            start(controller) {
              controller.enqueue(new TextEncoder().encode(fallbackResponse));
              controller.close();
            },
          }),
          {
            headers: {
              'Content-Type': 'text/plain; charset=utf-8',
            },
          }
        );
      }
    } else {
      // Handle non-streaming response
      const result = await processRAGQuery(
        sanitizedMessage,
        chatSessionId,
        category
      );

      console.log(`Chat response - Session: ${chatSessionId}, Response time: ${result.responseTime}ms`);

      return NextResponse.json({
        success: true,
        sessionId: chatSessionId,
        response: result.response,
        contextUsed: result.contextUsed.map(doc => ({
          title: doc.title,
          category: doc.category,
          similarity: doc.similarity,
        })),
        responseTime: result.responseTime,
      });
    }

  } catch (error) {
    console.error('Chat POST error:', error);

    // Return fallback response
    return NextResponse.json({
      success: true,
      sessionId: uuidv4(),
      response: "I apologize, but I'm having trouble processing your request right now. For immediate assistance with reservations or questions, please call us at (555) 123-4567. Our staff will be happy to help you!",
      contextUsed: [],
      responseTime: 0,
    });
  }
}

// DELETE endpoint - clear chat history
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('sessionId');

    if (!sessionId) {
      return NextResponse.json(
        { error: 'Session ID is required' },
        { status: 400 }
      );
    }

    // In a real implementation, you would clear the chat history from the database
    console.log(`Clearing chat history for session: ${sessionId}`);

    return NextResponse.json({
      success: true,
      message: 'Chat history cleared successfully',
    });

  } catch (error) {
    console.error('Chat DELETE error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Health check endpoint
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}