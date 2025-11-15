import { pgTable, text, timestamp, vector, real, integer } from "drizzle-orm/pg-core";

export const restaurantDocuments = pgTable("restaurant_documents", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  category: text("category").notNull(), // 'menu', 'faq', 'policy', 'general'
  metadata: text("metadata"), // JSON string for additional metadata
  embedding: vector("embedding", { dimensions: 1536 }).notNull(),
  createdAt: timestamp("created_at")
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => new Date())
    .notNull(),
});

export const chatHistory = pgTable("chat_history", {
  id: text("id").primaryKey(),
  sessionId: text("session_id").notNull(),
  userMessage: text("user_message").notNull(),
  aiResponse: text("ai_response").notNull(),
  contextUsed: text("context_used"), // JSON string of retrieved documents
  timestamp: timestamp("timestamp")
    .$defaultFn(() => new Date())
    .notNull(),
});

export const chatAnalytics = pgTable("chat_analytics", {
  id: text("id").primaryKey(),
  sessionId: text("session_id").notNull(),
  query: text("query").notNull(),
  responseTime: integer("response_time").notNull(), // in milliseconds
  satisfaction: real("satisfaction"), // optional user satisfaction score
  timestamp: timestamp("timestamp")
    .$defaultFn(() => new Date())
    .notNull(),
});

export type RestaurantDocument = typeof restaurantDocuments.$inferSelect;
export type NewRestaurantDocument = typeof restaurantDocuments.$inferInsert;
export type ChatHistory = typeof chatHistory.$inferSelect;
export type NewChatHistory = typeof chatHistory.$inferInsert;
export type ChatAnalytics = typeof chatAnalytics.$inferSelect;
export type NewChatAnalytics = typeof chatAnalytics.$inferInsert;