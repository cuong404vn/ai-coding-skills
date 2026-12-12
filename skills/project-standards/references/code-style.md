# Code Style

Rules that make code readable by the next person. The project's formatter, linter and existing conventions win over anything here.

## Contents

1. Naming
2. Size and shape
3. Constants and types
4. Duplication
5. Errors
6. Logging and observability
7. Comments and docs
8. Configuration
9. Dependencies
10. Async, concurrency and resources
11. Files and data safety

## 1. Naming

- Names describe intent: `calculateInvoiceTotal`, `activeUsers`, `retryDelayMs`.
- Booleans: `isPaid`, `hasAccess`, `canRetry`, `shouldNotify`.
- Functions are verbs, data are nouns, collections are plurals.
- Include units when ambiguous: `timeoutMs`, `sizeBytes`, `priceVnd`.
- Avoid: `data`, `info`, `tmp`, `obj`, `handle2`, `doStuff`, cryptic abbreviations.
- Follow the language's casing convention (camelCase, snake_case, PascalCase) consistently.
- Files are named after the one thing they own: `invoice-service.ts`, `invoice_repository.py`.

## 2. Size and Shape

These are review signals, not laws:

- Function: aim for one screen (≈ 40 lines), ≤ 3 levels of nesting, ≤ 4 parameters (group the rest into an options object/struct).
- File: review near ~300 lines; do not add a new responsibility to a file over ~400 lines.
- Prefer early returns over nested `if/else`.
- Separate pure decision logic from I/O so it can be unit-tested.
- One level of abstraction per function: orchestration calls named steps; steps do the detail.

## 3. Constants and Types

- No magic numbers/strings: `if (order.status === OrderStatus.Paid)`, not `=== 3`.
- Use the type system: enums/unions for closed sets, value objects for money, ids and dates.
- Money is never a float; use integer minor units or a decimal type.
- Time is stored in UTC with timezone-aware types; convert only for display.
- In typed languages avoid `any`/`object`/`interface{}` escapes; in dynamic languages add type hints or JSDoc for public functions.

## 4. Duplication

- Two clear copies are acceptable; extract on the third, or as soon as one bug needs the same fix in two places.
- Extract to the module that owns the concept, not to a generic `utils`.
- Do not create abstractions "for later".

**Simplicity check:** write the least code that fully solves the request. No features, options or configurability nobody asked for; no wrapper layers around a single call; no error handling for situations that cannot happen (handle real failures, not imagined ones). If the solution is much longer than the problem seems to need — 200 lines where 50 would do — stop and simplify before reporting. Ask: would a senior engineer reviewing this call it overcomplicated?

## 5. Errors

- Never swallow errors (`catch {}` / `except: pass`). Handle, wrap with context, or let them propagate.
- Use typed or categorized errors with stable codes: `VALIDATION_FAILED`, `NOT_FOUND`, `CONFLICT`, `UPSTREAM_TIMEOUT`.
- Validate early at the boundary; inside the domain, trust validated types.
- User-facing message: short, actionable, no internals. Log message: full context and cause.
- Distinguish expected failures (return a result/error value) from bugs (throw/panic) according to language idioms.
- External calls have timeouts; retries use backoff and only for idempotent operations.
- Clean up resources on failure (`finally`, `defer`, `using`, context managers).

## 6. Logging and Observability

- Use the project logger, never ad-hoc `print`/`console.log` in committed code (CLI output is not logging).
- Levels: `debug` (dev detail), `info` (business events), `warn` (recoverable problem), `error` (needs attention).
- Structured fields (`userId`, `orderId`, `requestId`, `durationMs`) instead of string concatenation.
- Every request/job carries a correlation id through logs.
- **Never log** passwords, tokens, API keys, session ids, full card numbers, or full personal data. Mask when needed.
- Long-running jobs report progress and a clear final status.

## 7. Comments and Docs

- Comment **why**: business reason, workaround with link, non-obvious trade-off.
- Do not comment **what** the code obviously does; rename instead.
- Public functions/modules get a short doc comment: purpose, params, return, errors.
- `TODO` includes an owner or issue link: `TODO(#123): ...`. No anonymous TODO piles.
- Remove commented-out code; git keeps history.

## 8. Configuration

- One config module reads environment/config files once at startup and validates them with a schema.
- Missing or invalid config fails fast with a clear message naming the key.
- `.env.example` lists every key with a safe placeholder and a comment; `.env` is git-ignored.
- Separate settings per environment (development, test, staging, production) without code branches like `if (prod)` scattered around.
- Feature flags are named, documented, and removed when no longer needed.

## 9. Dependencies

- Before adding a package: is it maintained, widely used, licensed compatibly, small enough? Could the standard library do it?
- Commit the lockfile. Pin major versions. Update regularly in small steps.
- Wrap vendor SDKs that are likely to change behind an adapter.
- Remove unused dependencies.

## 10. Async, Concurrency and Resources

- Never fire-and-forget without error handling.
- Bound concurrency (pools, semaphores, queues); do not spawn unbounded tasks.
- Make background jobs idempotent and safe to retry.
- Support cancellation/timeouts for long operations.
- Close files, connections and handles deterministically.

## 11. Files and Data Safety

- Build paths with the platform path API; never concatenate user input into paths. Resolve and check they stay inside the allowed directory.
- Write important files atomically (write temp, then rename).
- Never overwrite user files or existing output without explicit intent; use collision-safe names.
- Keep data locations in one module so they can be changed and tested with a temp directory.
