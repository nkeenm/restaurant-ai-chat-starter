flowchart TD
  A[Public Home Page] --> B{Choose Action}
  B -->|Chat| C[Open Chat Interface]
  C --> D[Enter Query]
  D --> E[API Chat Endpoint]
  E --> F[Retrieve Context from Database]
  F --> G[Construct Prompt]
  G --> H[Call AI Model]
  H --> I[Stream Response]
  I --> C
  B -->|Admin| J[Go to Sign In]
  J --> K{Authenticated}
  K -->|Yes| L[Admin Dashboard]
  K -->|No| J
  L --> M[Manage Knowledge Base]
  M --> N[Update Database]