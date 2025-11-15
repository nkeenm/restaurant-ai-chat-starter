# Project Requirements Document: restaurant-ai-chat-starter

## 1. Project Overview

This project is a ready-made template for building a modern restaurant website with an AI-powered chat assistant. It comes with a public-facing home page, a secure admin panel, and the groundwork needed for Retrieval-Augmented Generation (RAG) chat. RAG is a method where the system retrieves relevant pieces of information from your own database (the “retrieval” step) and then feeds that data into a language model like GPT (the “generation” step) to craft accurate answers.

The goal of this template is to accelerate development so you can focus on customizing content rather than setting up boilerplate. Success will be measured by having a polished home page live, a working chat interface that answers customer questions from your own menu and FAQs, and an admin section where staff can log in and update the data that powers the AI. A smooth user experience and reliable performance are key objectives.

## 2. In-Scope vs. Out-of-Scope

**In-Scope (Version 1.0)**
- Public home page (`app/page.tsx`) with restaurant branding, menus, location and contact info.
- RAG-based chat interface under a protected dashboard (`/app/dashboard`) or optionally on the public site.
- User authentication for an admin panel (sign-up & sign-in using Better Auth).
- Database schema setup for menus, hours, FAQs, and vector embeddings (using pgvector) via Drizzle ORM.
- Next.js API route (`app/api/chat/route.ts`) that handles user queries, does retrieval from PostgreSQL, and calls an AI model.
- Responsive design built with Tailwind CSS and shadcn/ui components.
- Local development setup using Docker for the database and application.

**Out-of-Scope (Later Phases)**
- Multi-language support or localization.
- Online ordering or payment integration.
- Advanced analytics dashboards or A/B testing.
- Push notifications or SMS integrations.
- Marketing automation (email campaigns, coupon systems).

## 3. User Flow

A new visitor lands on the restaurant’s public home page. They see the hero banner with logo, a menu section listing dishes, hours of operation, and a contact form. A chat icon floats in the corner. When they click it, a chat window opens, allowing them to ask questions like “Do you have vegan options?” or “What are today’s specials?”.

Staff members log in through a secure sign-in page powered by Better Auth. Once authenticated, they access an admin dashboard where they can add or update menu items, operating hours, location details, and pre-filled FAQs. Any change they make is stored in the PostgreSQL database and immediately becomes part of the RAG system that feeds the AI responses.

## 4. Core Features

- **Public Home Page**: Customizable landing page templates, menu display, contact info, opening hours.
- **Retrieval-Augmented Generation (RAG) Chat**: Chat UI, next.js API route, database retrieval, prompt construction, AI call, streaming responses.
- **User Authentication**: Sign-up, sign-in, session management with Better Auth library.
- **Admin Panel**: Protected dashboard to manage content that powers the chat (menus, FAQs, hours).
- **Database Integration**: PostgreSQL setup, Drizzle ORM for type-safe schemas, pgvector for embeddings.
- **Design System**: shadcn/ui component library, Tailwind CSS for styling, responsive layouts.
- **Docker Environment**: Docker Compose configuration for local database and app containers.
- **Error Handling & Logging**: Graceful errors in chat API, user-friendly messages.

## 5. Tech Stack & Tools

- **Frontend Framework**: Next.js (App Router) – React-based server and client rendering.
- **Styling & Components**: Tailwind CSS, shadcn/ui (pre-built UI components).
- **Backend & API**: Next.js API Routes, TypeScript.
- **Authentication**: Better Auth library (email/password flows).
- **Database**: PostgreSQL (relational database), pgvector extension for vector search.
- **ORM**: Drizzle ORM (type-safe database queries).
- **AI Model**: OpenAI GPT-4 (or similar) for generation. Embedding endpoint for retrieval.
- **Containerization**: Docker & Docker Compose for dev environment.
- **IDE Integrations**: VS Code with TypeScript linting, Prettier formatting.

## 6. Non-Functional Requirements

- **Performance**: Homepage should load in under 2 seconds on a 3G connection. Chat responses should start streaming within 1 second of user submission.
- **Scalability**: Support up to 100 concurrent chat sessions. Database indexes on vector columns for fast similarity searches.
- **Security**: HTTPS enforced, environment variables for secrets, OWASP Top 10 mitigation (e.g., input sanitization).
- **Usability**: Accessible UI (ARIA labels, keyboard navigation), mobile-first responsive design.
- **Reliability**: 99.9% uptime target, retry logic for AI API calls, fallback error messages.

## 7. Constraints & Assumptions

- **AI Service Availability**: Assumes access to an OpenAI API key or similar service with reasonable rate limits.
- **Database Hosting**: PostgreSQL instance must support pgvector extension.
- **Browser Support**: Modern evergreen browsers (Chrome, Firefox, Safari, Edge).
- **Authentication Needs**: Only staff use the admin panel; public chat may be unauthenticated.
- **Environment Management**: `.env` file usage for storing sensitive keys.

## 8. Known Issues & Potential Pitfalls

- **API Rate Limits**: External AI calls may hit rate limits. Mitigation: implement exponential backoff and caching of frequent queries.
- **Cold Start Latency**: Serverless deployments of Next.js API routes can be slow on first call. Mitigation: keep warm or use a dedicated server.
- **Vector Search Performance**: Large datasets can slow retrieval. Mitigation: paginate context documents and limit to top-k results (e.g., top 5).
- **Error Propagation**: If database lookup or AI call fails, users could see confusing errors. Mitigation: standardized fallback messages and logging for debugging.

---

This document serves as the definitive guide for the AI model to generate detailed technical specifications, from front-end guidelines to back-end architecture. All future artifacts will be based on these clear, unambiguous requirements.