# Backend Structure Document

This document provides a clear overview of the backend setup for the `restaurant-ai-chat-starter` project. It explains the architecture, data handling, APIs, hosting, infrastructure, security, and maintenance strategies in everyday language.

## 1. Backend Architecture

- Overall design:
  - **Next.js App Router** serves both frontend and backend logic in a single framework. API routes are built alongside pages.
  - **Modular pattern**: separate folders for pages (`app/`), API routes (`app/api/`), and database schemas (`db/schema/`).
  - **Layered structure**:
    - Presentation: React components in `app/` and `components/`
    - Business logic: Next.js API routes handle RAG workflow and data operations
    - Data access: Drizzle ORM interfaces with PostgreSQL

- Scalability:
  - Stateless API routes can be scaled horizontally by adding more server instances.
  - Using Docker ensures identical environments from development to production.
  - Database connection pooling supports many concurrent requests.

- Maintainability:
  - TypeScript + Drizzle ORM provide end-to-end type safety, reducing bugs.
  - Clear separation of concerns (UI vs. API vs. data models).
  - Environment variables (`.env`) centralize configuration.

- Performance:
  - Built-in Vercel edge caching for static pages and assets.
  - pgvector in PostgreSQL enables quick similarity searches for RAG.
  - Potential to add in-memory caching (Redis) for hot data.

## 2. Database Management

- Database type: **Relational (SQL)**
- Specific system: **PostgreSQL** (with optional `pgvector` extension)
- ORM: **Drizzle ORM** for type-safe queries and migrations

- Data structure and access:
  - Tables represent menus, opening hours, locations, FAQs, and vector embeddings.
  - Use Drizzle migrations to evolve schema safely across environments.
  - Queries performed via API routes using Drizzle’s query builder.

- Data practices:
  - Store sensitive credentials in environment variables.
  - Periodic backups (on RDS or managed database provider).
  - Version control for migration files.

## 3. Database Schema

Human-readable schema:

- **menus**: stores menu items
  - id (primary key)
  - name
  - description
  - price
  - category (e.g., appetizer, main)

- **hours**: business hours per day
  - id (primary key)
  - day_of_week
  - open_time
  - close_time

- **locations**: restaurant address data
  - id (primary key)
  - address_line1
  - address_line2
  - city, state, zip
  - phone_number

- **faqs**: common questions and answers
  - id (primary key)
  - question_text
  - answer_text

- **vectors** (optional, for RAG): embeddings of text documents
  - id (primary key)
  - document_id (references menus, faqs, etc.)
  - embedding (vector type)

If using PostgreSQL, the SQL schema might look like this:
```sql
CREATE TABLE menus (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price NUMERIC(6,2) NOT NULL,
  category TEXT
);

CREATE TABLE hours (
  id SERIAL PRIMARY KEY,
  day_of_week VARCHAR(10) NOT NULL,
  open_time TIME NOT NULL,
  close_time TIME NOT NULL
);

CREATE TABLE locations (
  id SERIAL PRIMARY KEY,
  address_line1 TEXT NOT NULL,
  address_line2 TEXT,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  zip VARCHAR(10) NOT NULL,
  phone_number VARCHAR(20)
);

CREATE TABLE faqs (
  id SERIAL PRIMARY KEY,
  question_text TEXT NOT NULL,
  answer_text TEXT NOT NULL
);

-- Optional for semantic search:
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE vectors (
  id SERIAL PRIMARY KEY,
  document_id INT NOT NULL,
  embedding VECTOR(1536),
  FOREIGN KEY (document_id) REFERENCES faqs(id)
);
``` 

## 4. API Design and Endpoints

- API style: **RESTful** using Next.js API routes
- Base path: `/api/`

Key endpoints:

- **POST /api/chat**
  - Purpose: Handle incoming user messages in the AI chat.
  - Workflow:
    1. Accept JSON with `message` and optionally `userId`.
    2. Query PostgreSQL via Drizzle to retrieve relevant context (RAG retrieval step).
    3. Construct prompt combining user message and retrieved context.
    4. Call external AI service (e.g., OpenAI) for response.
    5. Stream AI response back to client.

- **GET /api/menus**
  - Purpose: Retrieve all menu items for the public site.
  - Response: JSON array of menu records.

- **POST /api/admin/menus**
  - Purpose: Create or update menu items (requires authentication).
  - Body: JSON with menu details.

- **GET /api/hours** and **POST /api/admin/hours**
- **GET /api/locations** and **POST /api/admin/locations**
- **GET /api/faqs** and **POST /api/admin/faqs**

- Authentication endpoints provided by **Better Auth**:
  - `/api/auth/signup`
  - `/api/auth/signin`

## 5. Hosting Solutions

- **Frontend & API**: Hosted on Vercel for seamless Next.js integration.
- **Database**: Hosted on a managed PostgreSQL service (e.g., AWS RDS, Supabase, or Neon).
- **Containerization**: Docker setup for local development and optional on-premise deployment.

Benefits:
- Automatic global CDN and edge caching (Vercel).
- Automated database backups and scaling (managed service).
- Cost-effective pay-as-you-go model.

## 6. Infrastructure Components

- **Load Balancer**: Vercel’s built-in routing balances incoming requests across instances.
- **Caching**:
  - CDN caching for static assets and pre-rendered pages (Vercel Edge Network).
  - Optional Redis cache for frequent DB queries.
- **Content Delivery Network (CDN)**:
  - Vercel Edge Network delivers assets close to users for low latency.
- **Vector Search Engine** (optional): pgvector extension for semantic similarity queries.

## 7. Security Measures

- **Authentication & Authorization**:
  - Better Auth library handles secure sign-up/sign-in, password hashing, and session management.
  - Role-based access control: public vs. admin endpoints.
- **Data Encryption**:
  - TLS/HTTPS enforced for all client-server communication.
  - Database connections use SSL/TLS.
- **Environment Variables**:
  - All secrets (DB credentials, API keys) stored in `.env` and managed by the hosting platform.
- **Input Validation & Sanitization**:
  - Validate all incoming payloads in API routes to prevent injection attacks.
- **Compliance**:
  - Adhere to GDPR and local data-protection laws by allowing data deletion and export.

## 8. Monitoring and Maintenance

- **Monitoring tools**:
  - Vercel Analytics for performance and usage metrics.
  - Sentry or LogRocket for error tracking in API routes.
  - Database metrics via managed service dashboard (CPU, connections, slow queries).
- **Logging**:
  - Structured logs from API routes (timestamp, endpoint, status).
  - Centralized log storage (e.g., LogDNA, Datadog).
- **Maintenance strategies**:
  - Scheduled database backups and automated failover.
  - Regular dependency updates and security patching.
  - Drizzle migrations to apply schema changes in a controlled manner.
  - Test suite for API endpoints, including RAG scenarios.

## 9. Conclusion and Overall Backend Summary

The `restaurant-ai-chat-starter` backend is built on a modern, full-stack Next.js foundation that unifies frontend and API logic. PostgreSQL with Drizzle ORM ensures reliable, type-safe data management. The RESTful API routes, combined with Better Auth authentication, provide a secure interface for both public content and admin operations. Hosting on Vercel and a managed database service delivers high availability, global performance, and streamlined maintenance. Optional pgvector support empowers fast semantic search for your AI chat. Together, these components form a scalable, maintainable, and secure backend tailored for a restaurant website with advanced RAG-powered AI chat capabilities.