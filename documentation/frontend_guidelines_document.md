# Frontend Guidelines Document

This document outlines the frontend architecture, design principles, and technologies used in the `restaurant-ai-chat-starter` project. It’s written in plain language so anyone can understand how the frontend is set up, how it works, and how to build on it.

## 1. Frontend Architecture

### 1.1 Overview
- **Framework**: Next.js (App Router) provides server-side rendering, dynamic routing, and SEO benefits out of the box. It handles both our public home page and the protected dashboard for the AI chat.
- **UI Library**: shadcn/ui is a collection of accessible, customizable components that speed up interface development and ensure consistency.
- **Styling**: Tailwind CSS offers utility-first styling, letting us rapidly apply designs that map directly to our brand without writing verbose custom CSS.

### 1.2 Scalability, Maintainability & Performance
- **Scalability**: The Next.js App Router divides features into folders (`app/page.tsx`, `app/dashboard`, etc.). You can add new sections or swap out components without affecting the rest of the app.
- **Maintainability**: Components live in a central `components/` folder and follow clear naming conventions. Utility classes from Tailwind keep style concerns close to the markup, avoiding large, hard-to-track CSS files.
- **Performance**: Next.js automatically optimizes pages (server-side rendering, static props). Tailwind’s JIT compiler only includes the CSS you actually use, keeping bundle sizes small. We also lean on image and asset optimization built into Next.js.

## 2. Design Principles

### 2.1 Key Principles
1. **Usability**: Clear call-to-action buttons, straightforward navigation, and readable typography make the site easy for visitors.
2. **Accessibility**: Components from shadcn/ui come with proper ARIA attributes. We ensure color contrast meets WCAG standards.
3. **Responsiveness**: Mobile-first layouts using Tailwind’s responsive utilities ensure the site adapts fluidly across devices.

### 2.2 Applying These Principles
- Use semantic HTML (`<nav>`, `<main>`, `<button>`, etc.).
- Provide focus states on interactive elements for keyboard users.
- Test components at multiple viewport widths to ensure content doesn’t overflow or get cut off.

## 3. Styling and Theming

### 3.1 Styling Approach
- **Methodology**: Utility-first with Tailwind CSS—no custom BEM or SMACSS is needed.
- **CSS-in-JS**: We avoid heavy CSS-in-JS libraries; styling lives in classes on JSX elements.

### 3.2 Theming
- We maintain a single color palette and font stack in `tailwind.config.js`. Changing these values updates the entire app’s look.

### 3.3 Visual Style & Color Palette
- Overall style: **Modern, flat design** with minimal shadows and clean spacing.

Color Palette:
- **Primary**: `#1E3A8A` (deep blue)
- **Secondary**: `#F59E0B` (warm amber)
- **Accent**: `#10B981` (emerald green)
- **Background**: `#F3F4F6` (light gray)
- **Text**: `#1F2937` (dark gray)
- **Error**: `#EF4444` (red)

### 3.4 Typography
- **Font Family**: `Inter, sans-serif` for clean, readable text.
- **Headings**: Bold weights, consistent spacing.
- **Body Text**: Regular weight, 16px–18px base size for readability.

## 4. Component Structure

### 4.1 Organization
- `app/` contains page-level folders (e.g., `page.tsx`, `dashboard/`).
- `components/` holds reusable UI pieces: cards, buttons, form fields, chat bubbles, etc.

### 4.2 Reusability & Maintainability
- Every component is a self-contained folder or file with its own styles, tests, and documentation.
- Props are well-typed in TypeScript, making it easy to understand and reuse components.

## 5. State Management

### 5.1 Approach
- **Local State**: React’s `useState` and `useReducer` cover most UI interactions (form inputs, modal toggles, chat history).
- **Shared State**: React Context is used for global concerns like user authentication status.
- **Optional**: You can introduce a lightweight library like Zustand if the app grows and you need more structured state.

### 5.2 Data Flow
1. User actions (e.g., typing in the chat) trigger state updates in local components.
2. Auth context ensures that only signed-in users can access the dashboard.
3. API calls (to `/api/chat`) push and pull data; responses update the chat state for display.

## 6. Routing and Navigation

- **Next.js App Router**: File-based routing (`app/page.tsx`, `app/dashboard/page.tsx`).
- **Client-side Navigation**: Use `next/link` or `useRouter` for smooth transitions without full page reloads.
- **Protected Routes**: Dashboard pages check the auth context; if the user isn’t signed in, they’re redirected to the sign-in page.

## 7. Performance Optimization

### 7.1 Techniques
- **Code Splitting**: Next.js automatically splits code per page. Use dynamic imports (`next/dynamic`) for rarely used components.
- **Lazy Loading**: Images via `next/image`, components via dynamic imports.
- **Asset Optimization**: Tailwind JIT, compressed SVGs, optimized fonts (subset of Inter). 
- **Caching**: Leverage Next.js  caching headers on static assets and API responses when appropriate.

### 7.2 Impact
These strategies reduce initial load times, minimize JavaScript execution, and ensure a snappy user experience, even on slower connections.

## 8. Testing and Quality Assurance

### 8.1 Testing Strategy
1. **Unit Tests**: Jest + React Testing Library for individual components (buttons, inputs, chat bubbles).
2. **Integration Tests**: Test page-level interactions (form submissions, chat flow) using Testing Library.
3. **End-to-End Tests**: Cypress or Playwright to simulate real user journeys (visiting the home page, logging in, chatting).

### 8.2 Tools & Setup
- **Jest** with `ts-jest` for type-safe tests.
- **React Testing Library** for DOM-based assertions.
- **Cypress** (or Playwright) for E2E: define tests under `cypress/`.
- **Linting & Formatting**: ESLint and Prettier enforce code style and catch errors early.

## 9. Conclusion and Summary

This frontend setup combines Next.js, shadcn/ui, and Tailwind CSS to deliver a fast, maintainable, and visually appealing restaurant website with an AI chat feature. By following these guidelines—keeping components modular, leveraging built-in performance features, and adhering to clear design principles—you can confidently extend and maintain the project as it grows. The structured folder layout, comprehensive testing strategy, and consistent styling approach ensure that any member of your team, technical or not, can pick up the codebase and understand how it all fits together.

Happy coding!