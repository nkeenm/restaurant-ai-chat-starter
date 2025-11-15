# Security Guidelines for `restaurant-ai-chat-starter`

This document establishes security best practices and guidelines tailored to the `restaurant-ai-chat-starter` repository—a modern Next.js full-stack template with RAG-powered AI chat, user authentication, and database integration.

## 1. Purpose and Scope

- Ensure a secure foundation for the public website, AI chat interface, and admin dashboard.  
- Address common web, API, and AI-related security threats.  
- Cover secure coding, configuration, data protection, and operational practices.

## 2. Core Security Principles

1. **Security by Design**: Embed security in every feature—public home page, RAG chat, admin panel—from the outset.  
2. **Least Privilege**: Grant minimal permissions to database roles, API routes, and cloud resources.  
3. **Defense in Depth**: Layer controls (web headers, validation, authentication, encryption).  
4. **Input Validation & Output Encoding**: Treat all user queries and uploaded data as untrusted.  
5. **Fail Securely**: On errors (AI service failure, DB timeout), return generic messages and log details securely.  
6. **Secure Defaults**: Ship with strong CORS, CSP, cookie attributes, and disabled debug in production.

## 3. Authentication & Access Control

- **Better Auth Configuration**  
  • Enforce strong password policies (min. 12 chars, complexity).  
  • Use bcrypt/Argon2 with per-user salts.  
  • Disable weak algorithms; never accept JWTs with `alg=none`.

- **Session Management**  
  • Use `Secure`, `HttpOnly`, `SameSite=Strict` cookies.  
  • Implement both idle and absolute timeouts.  
  • Invalidate sessions on logout and credential change.

- **Role-Based Access Control (RBAC)**  
  • Define roles: `public`, `authenticated`, `admin`.  
  • Protect `/app/dashboard` and admin API routes with server-side checks.  
  • Do not rely on client flags—verify roles in each API handler.

- **Multi-Factor Authentication (MFA)** (optional)  
  • Consider TOTP or SMS for admin users managing the knowledge base.

## 4. Input Handling & Processing

- **Prevent Injection**  
  • Use Drizzle ORM (parameterized queries) for all PostgreSQL access.  
  • Validate and sanitize user’s chat queries before embedding them into prompts.  
  • Never interpolate raw input into SQL or shell commands.

- **RAG Prompt Construction**  
  • Escape user content when building prompt templates.  
  • Use a fixed prompt schema to avoid template injection.

- **File Uploads (if added)**  
  • Restrict types (e.g., images only) and max size.  
  • Scan files for malware and store outside webroot with randomized filenames.

- **Server-Side Validation**  
  • Enforce schema validation (e.g., using `zod`) on every API endpoint.  
  • Reject unexpected fields; apply strict type checks.

## 5. Data Protection & Privacy

- **Encryption in Transit**  
  • Enforce HTTPS with HSTS (`max-age=63072000; includeSubDomains; preload`).  
  • Redirect HTTP → HTTPS at the load-balancer or Next.js level.

- **Encryption at Rest**  
  • Use a managed database with encryption-at-rest enabled.  
  • Encrypt backups and snapshots.

- **Secret Management**  
  • Store API keys (OpenAI, database creds) in a vault (e.g., AWS Secrets Manager).  
  • Do not commit any secret to source control or `.env` files.

- **Logging & Monitoring**  
  • Avoid logging PII or full AI prompts/responses.  
  • Anonymize or mask sensitive data.  
  • Integrate with a centralized log service and set alerts on anomalies.

## 6. API & Service Security

- **Rate Limiting & Throttling**  
  • Protect `/api/chat` from abuse (e.g., 20 requests/min per IP or API key).  
  • Use in-memory or Redis-backed rate-limiters.

- **CORS**  
  • Restrict origins to your domain(s).  
  • Disallow wildcards in production.

- **HTTP Methods & Status Codes**  
  • Use GET for read-only, POST for state-changing operations.  
  • Return appropriate 4xx/5xx codes for client/server errors.

- **API Versioning**  
  • Prefix endpoints with `/v1/` for future changes.

## 7. Web Application Security Hygiene

- **Cross-Site Scripting (XSS)**  
  • Escape all dynamic data in React components.  
  • Adopt a strict Content Security Policy:  
    ```text
    default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline';
    ```

- **Cross-Site Request Forgery (CSRF)**  
  • For any non-JSON form submissions, implement anti-CSRF tokens.  
  • For JSON APIs, require a custom header (e.g., `X-CSRF-Token`).

- **Security Headers**  
  • `X-Frame-Options: DENY`  
  • `X-Content-Type-Options: nosniff`  
  • `Referrer-Policy: strict-origin-when-cross-origin`

## 8. Infrastructure & Configuration Management

- **Docker & Deployment**  
  • Use minimal base images (e.g., `node:18-alpine`).  
  • Run containers as non-root users.  
  • Lock container ports to only what’s needed.

- **Environment Segregation**  
  • Separate dev, staging, and prod.  
  • Enforce stricter logging and monitoring in prod.

- **TLS/SSL Configuration**  
  • Disable SSLv2/3, TLS1.0/1.1.  
  • Use strong cipher suites only.

- **Disable Debug in Production**  
  • Ensure `NEXT_PUBLIC_NODE_ENV=production`.  
  • Remove any debug or verbose error pages.

## 9. Dependency Management

- **Lockfiles**  
  • Commit `package-lock.json` or `yarn.lock`.  
  • Use `npm ci`/`yarn --frozen-lockfile` in CI for reproducible builds.

- **Vulnerability Scanning**  
  • Automate SCA (e.g., GitHub Dependabot, Snyk).  
  • Address critical/high CVEs before merge.

- **Minimal Footprint**  
  • Remove unused packages and code paths.  
  • Vet new dependencies for maintenance and security track record.

## 10. CI/CD & Testing

- **Automated Tests**  
  • Unit tests for API routes, RAG logic, and utilities.  
  • Integration tests simulating chat flows and admin operations.

- **Static Analysis & Linters**  
  • ESLint with security plugins (e.g., `eslint-plugin-security`).  
  • Prettier for consistent formatting.

- **Pre-Deployment Checks**  
  • Run `npm audit --production`.  
  • Enforcement of branch protection rules and mandatory PR reviews.

## 11. Incident Response & Monitoring

- **Alerting**  
  • Monitor 5xx rates, unusual API traffic spikes.  
  • Trigger PagerDuty or Slack alerts for critical incidents.

- **Recovery**  
  • Maintain regular backups of database and volumes.  
  • Document rollback procedures.

## 12. Ongoing Security Practices

- **Periodic Security Reviews**  
  • Conduct threat modeling when major features are added.  
  • Perform annual penetration tests or engage a 3rd-party audit.

- **Developer Training**  
  • Share secure coding checklists.  
  • Hold brown-bag sessions on RAG-specific risks (prompt injections).

---

By adhering to these guidelines, the `restaurant-ai-chat-starter` project will maintain a robust security posture throughout development, deployment, and operation.