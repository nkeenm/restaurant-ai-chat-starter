# restaurant-ai-chat-starter: Tech Stack Document

This document explains the technology choices behind the restaurant-ai-chat-starter template in everyday language. You don’t need a technical background to understand why each piece was chosen and how it helps build a fast, secure, and user-friendly restaurant website with an AI chat feature.

## Frontend Technologies

We use the following technologies to build the parts of the site that users see and interact with:

- **Next.js (App Router)**  
  A modern React-based framework that helps us build pages quickly, optimize for search engines (SEO), and split code so your site loads faster.

- **TypeScript**  
  A version of JavaScript that checks for mistakes as you write code, making the app more reliable.

- **shadcn/ui**  
  A library of pre-built visual components (buttons, menus, dialogs) styled in a consistent “New York style” design. It lets us deliver a professional look without building everything from scratch.

- **Tailwind CSS**  
  A utility-first styling tool that lets us apply design (colors, spacing, fonts) directly in our markup. This speed-runs the process of matching your restaurant’s brand (logo colors, fonts, etc.) and ensures a responsive layout on phones and tablets.

How it enhances the user experience:
- Faster page loads and smooth navigation thanks to code splitting and server-side rendering.  
- Consistent, mobile-friendly design that adapts to any screen size.  
- A maintainable UI where components can be reused across the home page and chat interface.

## Backend Technologies

These pieces handle data, user requests, and power the AI chat behind the scenes:

- **Next.js API Routes**  
  Built-in server endpoints in your Next.js app. We’ll create a `/api/chat` route to receive chat messages, fetch relevant data, and forward requests to an AI service.

- **Better Auth**  
  A secure authentication library that provides sign-up and sign-in flows. It protects your admin area where staff can log in to update menus, hours, and FAQs.

- **PostgreSQL Database**  
  A reliable place to store all your restaurant’s data—menus, opening hours, FAQs, and more.

- **Drizzle ORM**  
  A tool that lets us work with database data in a type-safe way. Instead of writing raw database queries, Drizzle ensures we get the right fields and data types, reducing errors.

- **pgvector Extension (optional)**  
  A PostgreSQL add-on that stores AI embeddings (numeric representations of text). It makes our AI chat retrieval fast and accurate by comparing these embeddings.

How they work together:
1. A customer asks a question in the chat.  
2. The request hits the Next.js API route.  
3. We use Drizzle to search PostgreSQL (and pgvector if enabled) for relevant information.  
4. We package that context into a prompt and send it to an AI service (like OpenAI) to generate a response.  
5. The AI’s answer streams back to the customer in real time.

## Infrastructure and Deployment

This is how we manage, host, and deliver your application reliably and efficiently:

- **Version Control with Git + GitHub**  
  Keeps track of all code changes, lets multiple developers collaborate, and provides backup in case you need to revert changes.

- **Docker**  
  Creates a consistent development environment on any machine. You’ll have the same setup locally as in production, simplifying database and service configuration.

- **Hosting Platform (e.g., Vercel or AWS)**  
  Vercel (the company behind Next.js) offers zero-config deployments, automatic HTTPS, and global edge caching. Alternatively, AWS can be used for more custom server setups.

- **CI/CD Pipeline with GitHub Actions**  
  Automatically builds and tests your code whenever you push changes. If everything passes, it deploys your app—keeping your live site in sync with your latest updates.

Benefits:
- Rapid, one-click deployments with no downtime.  
- Automatic scaling to handle traffic spikes (holiday menus, lunchtime rush).  
- Easy rollback to a previous version if something goes wrong.

## Third-Party Integrations

To power extra functionality without rebuilding from scratch, we integrate with:

- **AI Service API (e.g., OpenAI, Anthropic)**  
  The engine that actually generates the AI chat responses. You send it a question plus context, and it sends back a natural-language answer.

- **Better Auth (Authentication)**  
  Manages user login, password resets, and session security so you don’t have to build your own authentication logic.

- **pgvector (for semantic search)**  
  Accelerates finding the most relevant documents in your database by comparing the “meaning” of text snippets.

Optional integrations you might add:
- **Analytics (e.g., Google Analytics)** to track site visitors and chat usage.  
- **Customer Review Widgets** or **Social Media Feeds** for real-time updates.

## Security and Performance Considerations

We’ve built in several safeguards and optimizations to keep your site fast and protected:

Security Measures:
- **Authentication via Better Auth** secures your admin dashboard.  
- **Environment Variables (.env)** to store sensitive keys (database URL, AI API key) outside of code.  
- **HTTPS Everywhere** when hosted on platforms like Vercel, ensuring all data in transit is encrypted.  
- **Input Validation** on API routes to prevent unexpected or malicious data from reaching your database or AI service.

Performance Optimizations:
- **Server-side Rendering (SSR)** and **Static Generation** in Next.js for faster load times and better SEO.  
- **Code Splitting** so users only download code needed for the current page.  
- **Database Indexing** (including vector indexes if using pgvector) for lightning-fast searches.  
- **Response Streaming** from the AI service, giving users partial answers as soon as they’re available.

## Conclusion and Overall Tech Stack Summary

restaurant-ai-chat-starter brings together a coherent set of modern tools to meet your project goals:

- A **fast, SEO-friendly** public website (Next.js, SSR, Tailwind CSS).  
- A **secure admin panel** for staff (Better Auth, Next.js API Routes).  
- A **powerful RAG AI chat** (PostgreSQL + pgvector, Drizzle ORM, AI Service API).  
- **Seamless deployment** and scaling (Docker, GitHub Actions, Vercel/AWS).  
- Built-in **security** (HTTPS, env variables) and **performance** (caching, streaming, indexing).

This stack balances ease of development with professional quality. It gives you a strong foundation to build a restaurant website that looks great, performs well under load, and serves customers with intelligent AI-powered chat.

Happy building!