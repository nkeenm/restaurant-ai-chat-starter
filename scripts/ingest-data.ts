import 'dotenv/config';
import { OpenAI } from 'openai';
import { db } from '../db/index';
import { restaurantDocuments } from '../db/schema/rag';
import { generateId } from 'better-auth';
import { v4 as uuidv4 } from 'uuid';

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Restaurant data to be ingested
const restaurantData = {
  menu: [
    {
      title: "Appetizers - Bruschetta Classica",
      content: "Traditional Italian bruschetta made with toasted bread, fresh tomatoes, basil, garlic, and extra virgin olive oil. Price: $12. Vegetarian option available.",
      metadata: { price: "$12", category: "appetizer", dietary: ["vegetarian"], popular: false },
    },
    {
      title: "Appetizers - Calamari Fritti",
      content: "Golden-fried squid rings served with homemade marinara sauce and lemon wedges. Fresh squid, lightly breaded and fried to perfection. Price: $16.",
      metadata: { price: "$16", category: "appetizer", dietary: [], popular: false },
    },
    {
      title: "Appetizers - Caprese Salad",
      content: "Fresh mozzarella cheese, ripe tomatoes, and fresh basil leaves drizzled with aged balsamic glaze and extra virgin olive oil. Price: $14. Vegetarian and gluten-free.",
      metadata: { price: "$14", category: "appetizer", dietary: ["vegetarian", "gluten-free"], popular: false },
    },
    {
      title: "Appetizers - Antipasto Bella Vista",
      content: "A selection of Italian cured meats including prosciutto and salami, assorted cheeses, marinated olives, and roasted vegetables. Perfect for sharing. Price: $22. Vegetarian options available.",
      metadata: { price: "$22", category: "appetizer", dietary: [], popular: true },
    },
    {
      title: "Pasta - Spaghetti Carbonara",
      content: "Classic Roman dish with spaghetti, crispy pancetta, egg yolk, Pecorino Romano cheese, and black pepper. Made fresh to order. Price: $24. Contains pork and eggs.",
      metadata: { price: "$24", category: "pasta", dietary: [], popular: true },
    },
    {
      title: "Pasta - Linguine alle Vongole",
      content: "Fresh linguine pasta with clams, garlic, white wine, parsley, and red pepper flakes. Available with both fresh and canned clams. Price: $28. Contains shellfish.",
      metadata: { price: "$28", category: "pasta", dietary: [], popular: false },
    },
    {
      title: "Pasta - Truffle Risotto",
      content: "Creamy arborio rice risotto infused with black truffle and finished with Parmigiano-Reggiano cheese. A luxurious and popular dish. Price: $32. Vegetarian option available.",
      metadata: { price: "$32", category: "pasta", dietary: ["vegetarian"], popular: true },
    },
    {
      title: "Pasta - Penne all'Arrabbiata",
      content: "Spicy tomato sauce with garlic, red chili peppers, and fresh basil over penne pasta. Can be made milder or spicier upon request. Price: $20. Vegetarian and can be made vegan.",
      metadata: { price: "$20", category: "pasta", dietary: ["vegetarian", "vegan"], popular: false },
    },
    {
      title: "Pasta - Lasagna Bolognese",
      content: "Traditional lasagna with layers of pasta, rich meat sauce (ragù), creamy béchamel sauce, and melted mozzarella and Parmesan cheese. Price: $26. Contains beef and dairy.",
      metadata: { price: "$26", category: "pasta", dietary: [], popular: false },
    },
    {
      title: "Main Courses - Osso Buco",
      content: "Braised veal shanks in a rich tomato and wine sauce with gremolata (parsley, lemon zest, and garlic) topping. Served with saffron risotto. Price: $42. Our signature dish.",
      metadata: { price: "$42", category: "main", dietary: [], popular: true },
    },
    {
      title: "Main Courses - Sea Bass Piccata",
      content: "Pan-seared sea bass with capers, lemon juice, white wine, and butter sauce. Served with roasted vegetables and risotto. Price: $38. Gluten-free option available.",
      metadata: { price: "$38", category: "main", dietary: ["gluten-free"], popular: false },
    },
    {
      title: "Main Courses - Chicken Marsala",
      content: "Chicken breast pounded thin, dredged in flour, and sautéed with mushrooms in a Marsala wine sauce. Served with mashed potatoes. Price: $32. Contains dairy.",
      metadata: { price: "$32", category: "main", dietary: [], popular: false },
    },
    {
      title: "Main Courses - Filetto di Manzo",
      content: "Grilled beef tenderloin (filet mignon) with roasted seasonal vegetables and red wine reduction sauce. Price: $48. Can be cooked to preference.",
      metadata: { price: "$48", category: "main", dietary: [], popular: true },
    },
    {
      title: "Main Courses - Eggplant Parmigiana",
      content: "Breaded and fried eggplant slices layered with marinara sauce and melted mozzarella and Parmesan cheese. Baked until golden. Price: $24. Vegetarian.",
      metadata: { price: "$24", category: "main", dietary: ["vegetarian"], popular: false },
    },
    {
      title: "Desserts - Tiramisu",
      content: "Classic Italian dessert with layers of coffee-soaked ladyfingers, mascarpone cream, cocoa powder, and a hint of Marsala wine. Price: $12. Contains coffee and alcohol (minimal).",
      metadata: { price: "$12", category: "dessert", dietary: [], popular: true },
    },
    {
      title: "Desserts - Panna Cotta",
      content: "Silky vanilla custard topped with mixed berry compote. Cooked cream with vanilla bean and gelatin. Price: $10. Vegetarian and gluten-free.",
      metadata: { price: "$10", category: "dessert", dietary: ["vegetarian", "gluten-free"], popular: false },
    },
    {
      title: "Desserts - Cannoli Siciliani",
      content: "Crispy fried pastry tubes filled with sweet ricotta cheese, chocolate chips, and candied orange peel. Price: $11. Contains dairy.",
      metadata: { price: "$11", category: "dessert", dietary: [], popular: false },
    },
    {
      title: "Desserts - Gelato Selection",
      content: "Three scoops of your choice from our daily selection of authentic Italian gelato flavors including pistachio, stracciatella, and hazelnut. Price: $9. Vegetarian and gluten-free options available.",
      metadata: { price: "$9", category: "dessert", dietary: ["vegetarian", "gluten-free"], popular: false },
    },
  ],
  faq: [
    {
      title: "Restaurant Hours and Location",
      content: "Bella Vista Restaurant is located at 123 Sunset Boulevard in the Downtown District. We are closed on Mondays. Tuesday through Thursday we're open from 5:00 PM to 10:00 PM. Friday and Saturday we're open from 5:00 PM to 11:00 PM. Sunday we serve from 4:00 PM to 9:00 PM. We recommend making reservations, especially for weekend dining.",
    },
    {
      title: "Reservations and Booking",
      content: "Reservations are highly recommended, especially for Friday and Saturday evenings. You can make reservations by calling (555) 123-4567 or by using the contact form on our website. For parties of 6 or more, please call at least 24 hours in advance. We accommodate special dietary restrictions with advance notice. Walk-ins are welcome based on availability.",
    },
    {
      title: "Dietary Accommodations",
      content: "We offer various vegetarian options throughout our menu. Many dishes can be made gluten-free upon request. We can accommodate other dietary restrictions including vegan, nut allergies, and dairy-free options with advance notice. Please inform us of any allergies or dietary requirements when making your reservation. Our staff is trained to handle food allergies safely.",
    },
    {
      title: "Parking and Accessibility",
      content: "We offer validated parking at the City Center Garage located one block from the restaurant. Street parking is also available after 6 PM. The restaurant is fully wheelchair accessible with an accessible entrance and restrooms. Please let us know if you need any special accommodations when making your reservation.",
    },
    {
      title: "Private Events and Catering",
      content: "We host private events and special occasions including birthdays, anniversaries, and corporate dinners. Our private dining room can accommodate up to 30 guests. We also offer off-site catering for events. Please contact our events coordinator at (555) 123-4568 or events@bellavista.com for more information and custom menus.",
    },
    {
      title: "Payment and Policies",
      content: "We accept all major credit cards, debit cards, and cash. We do not accept personal checks. A 18% gratuity is automatically added for parties of 6 or more. We have a 24-hour cancellation policy for reservations of 4 or more guests. No-shows may be charged a fee. Gift cards are available in any denomination and do not expire.",
    },
  ],
  general: [
    {
      title: "About Bella Vista Restaurant",
      content: "Bella Vista Restaurant has been serving authentic Italian cuisine in the heart of downtown for over 15 years. Our chef, Marco Rossi, brings decades of experience from Italy's finest restaurants. We specialize in traditional Italian dishes with a modern twist, using only the finest imported and local ingredients. Our wine cellar features over 200 selections from Italy's best vineyards.",
    },
    {
      title: "Our Philosophy and Values",
      content: "At Bella Vista, we believe in honoring Italian culinary traditions while embracing innovation. We source our ingredients from local farmers and Italian importers to ensure the highest quality. Our pasta is made fresh daily in-house, and our sauces simmer for hours to develop deep, complex flavors. We are committed to providing an exceptional dining experience in an elegant yet comfortable atmosphere.",
    },
    {
      title: "Awards and Recognition",
      content: "Bella Vista has been recognized with several awards including 'Best Italian Restaurant' by Downtown Magazine for three consecutive years, 'Wine Spectator Award of Excellence' for our wine selection, and 'Chef of the Year' for Marco Rossi. We are proud members of the Italian-American Culinary Association and actively support local community events and charities.",
    },
    {
      title: "Sustainability Practices",
      content: "We are committed to sustainability and environmental responsibility. We partner with local organic farms, use biodegradable takeout containers, implement comprehensive recycling programs, and minimize food waste through careful inventory management. Our energy-efficient kitchen and LED lighting help reduce our carbon footprint.",
    },
  ],
};

// Text chunking function
function chunkText(text: string, maxChunkSize: number = 800, overlap: number = 100): string[] {
  const chunks: string[] = [];
  let start = 0;

  while (start < text.length) {
    let end = start + maxChunkSize;

    if (end >= text.length) {
      chunks.push(text.slice(start));
      break;
    }

    // Try to break at sentence boundaries
    const lastPeriod = text.lastIndexOf('.', end);
    const lastNewline = text.lastIndexOf('\n', end);
    const breakPoint = Math.max(lastPeriod, lastNewline);

    if (breakPoint > start) {
      chunks.push(text.slice(start, breakPoint + 1).trim());
      start = breakPoint + 1;
    } else {
      chunks.push(text.slice(start, end).trim());
      start = end;
    }

    // Add overlap for context
    start = Math.max(0, start - overlap);
  }

  return chunks.filter(chunk => chunk.length > 50);
}

// Generate embeddings for text
async function generateEmbedding(text: string): Promise<number[]> {
  try {
    const response = await openai.embeddings.create({
      model: "text-embedding-3-small",
      input: text,
    });

    return response.data[0].embedding;
  } catch (error) {
    console.error('Error generating embedding:', error);
    throw error;
  }
}

// Main ingestion function
async function ingestData() {
  console.log('Starting data ingestion...');

  try {
    // Clear existing data
    await db.delete(restaurantDocuments);
    console.log('Cleared existing documents');

    let totalDocuments = 0;

    // Process each category
    for (const [category, items] of Object.entries(restaurantData)) {
      console.log(`Processing ${category} category...`);

      for (const item of items) {
        // Create chunks for better retrieval
        const chunks = chunkText(item.content);

        for (let i = 0; i < chunks.length; i++) {
          const chunk = chunks[i];
          const chunkTitle = chunks.length > 1 ? `${item.title} (Part ${i + 1})` : item.title;

          // Generate embedding
          console.log(`Generating embedding for: ${chunkTitle}`);
          const embedding = await generateEmbedding(chunk);

          // Insert into database
          await db.insert(restaurantDocuments).values({
            id: uuidv4(),
            title: chunkTitle,
            content: chunk,
            category: category,
            metadata: JSON.stringify({
              ...item.metadata,
              originalTitle: item.title,
              chunkIndex: i,
              totalChunks: chunks.length,
            }),
            embedding: embedding,
          });

          totalDocuments++;
        }
      }
    }

    console.log(`✅ Successfully ingested ${totalDocuments} documents into the database`);
    console.log('Data ingestion completed successfully!');

  } catch (error) {
    console.error('❌ Error during data ingestion:', error);
    process.exit(1);
  }
}

// Run the ingestion
if (require.main === module) {
  ingestData()
    .then(() => {
      console.log('Ingestion completed. Exiting...');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Ingestion failed:', error);
      process.exit(1);
    });
}

export { ingestData, chunkText, generateEmbedding };