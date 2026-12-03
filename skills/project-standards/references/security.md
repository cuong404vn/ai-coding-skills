# Security Checklist

Apply the sections that match what the change touches. Based on common OWASP guidance; follow stricter rules if the project or its industry requires them.

## Contents

1. Secrets
2. Input and output
3. Authentication
4. Authorization
5. Data protection
6. Files and processes
7. Web and API
8. Dependencies and supply chain
9. Logging and errors
10. AI / LLM features
11. If a secret leaks

## 1. Secrets

- Never in source code, tests, fixtures, docs, screenshots, commit messages, or logs.
- Store in environment variables or a secret manager; commit only `.env.example` with placeholders.
- `.gitignore` covers `.env`, `.env.*` (except `.env.example`), key files, credential JSON.
- Add a secret scanner to pre-commit or CI (e.g. gitleaks, trufflehog, GitHub secret scanning).
- Use separate keys per environment; give each key the least privilege it needs.
- Client-side code (browser, mobile, desktop bundles) is public: never ship private keys in it.

## 2. Input and Output

- Validate every untrusted input at the boundary with a schema: type, length, format, range, allowed values. Reject unknown fields where practical.
- "Untrusted" includes request bodies, query strings, headers, cookies, files, webhooks, environment from users, data from third-party APIs and LLM output.
- SQL: parameterized queries or a safe query builder/ORM. Never string-concatenate input into queries.
- Shell: avoid shells; call programs with an argument array. Never pass input to `exec`, `system`, `eval`.
- HTML: rely on the framework's auto-escaping; avoid raw HTML injection (`innerHTML`, `dangerouslySetInnerHTML`, `|safe`) unless sanitized.
- Deserialize only safe formats (JSON); never unpickle/unserialize untrusted data.
- Limit sizes: request body, upload size, array length, string length, pagination.

## 3. Authentication

- Use a well-known library or provider; do not invent crypto or session schemes.
- Passwords: Argon2id or bcrypt with sane cost; never MD5/SHA-1/plain SHA-256.
- Rate-limit and add lockout/backoff on login, OTP, password reset.
- Sessions: secure, HttpOnly, SameSite cookies; rotate on login; expire on logout and inactivity.
- Tokens (JWT etc.): short expiry, verify signature and algorithm, never trust unsigned claims.
- Offer MFA for admin and sensitive accounts.

## 4. Authorization

- Check permissions on the server for **every** action — hidden buttons are not security.
- Check object ownership (`order.userId == currentUser.id`) to prevent IDOR.
- Deny by default; grant explicitly by role/permission.
- Keep authorization logic in one place per feature, covered by tests.

## 5. Data Protection

- HTTPS everywhere; HSTS for web apps.
- Encrypt sensitive data at rest when the platform supports it.
- Collect only the personal data you need; define retention and deletion.
- Backups exist, are encrypted, and restoring them has been tested.
- Do not put personal or secret data in URLs (they end up in logs and history).

## 6. Files and Processes

- Resolve file paths and verify they stay inside the allowed root (prevent `../` traversal).
- Validate uploads by content type and size; store outside the web root with generated names.
- Run with the least OS privileges; never require admin/root without reason.
- Desktop/local apps: bind local servers to `127.0.0.1`, not `0.0.0.0`, and protect them with a token if other local software could call them.

## 7. Web and API

- CORS: allow specific origins, not `*` with credentials.
- CSRF protection for cookie-based sessions.
- Security headers: Content-Security-Policy, X-Content-Type-Options, frame-ancestors / X-Frame-Options, Referrer-Policy.
- Rate limiting and request size limits on public endpoints.
- Webhooks: verify signatures and timestamps.
- Server-side requests to user-supplied URLs: allow-list hosts to prevent SSRF.

## 8. Dependencies and Supply Chain

- Commit lockfiles; install with the locked mode in CI (`npm ci`, `pip install --require-hashes`, `cargo build --locked`...).
- Run the audit tool in CI: `npm audit`, `pnpm audit`, `pip-audit`, `cargo audit`, `govulncheck`, `dotnet list package --vulnerable`, `composer audit`.
- Enable Dependabot/Renovate for security updates.
- Pin GitHub Actions to a version or commit SHA; give workflows the minimum `permissions`.
- Do not download and execute scripts from the internet in build steps without checksum verification.

## 9. Logging and Errors

- Production errors return a generic message plus a reference id — no stack traces, SQL, file paths or config values.
- Log security events: login success/failure, permission denied, password change, admin actions.
- Logs never contain secrets or full personal data.

## 10. AI / LLM Features

- Treat model output and retrieved documents as untrusted input (prompt injection): validate before acting on it.
- Tools the model can call get the least privilege; destructive actions need explicit confirmation.
- Never put secrets in prompts; keep API keys on the server.
- Set spending and rate limits on AI provider keys.

## 11. If a Secret Leaks

1. **Revoke/rotate it immediately** at the provider — deleting the commit is not enough; forks and caches keep it.
2. Check provider logs for misuse.
3. Remove it from history only after rotation, if required.
4. Add a scanner rule so it cannot happen again.
