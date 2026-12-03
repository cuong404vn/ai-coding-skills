# Stack Idioms

Apply the general rules **inside** the framework's own conventions. When the framework prescribes a structure, keep it and add feature grouping where it allows.

## TypeScript / JavaScript

- `strict: true` in `tsconfig`; no `any` without a comment explaining why.
- Validate input with a schema library (Zod, Valibot) at API and form boundaries; infer types from schemas.
- Feature folders with `index.ts` as the public surface; import other features only through it (enforce with ESLint `no-restricted-imports` or dependency-cruiser).
- One typed API client module on the frontend; components do not call `fetch` directly.
- **React**: components render; hooks hold state/effects; data fetching through one layer (TanStack Query or framework loaders). Keep components small.
- **Next.js / Nuxt / SvelteKit / Remix**: keep the framework's routing folders; put business logic in `src/features/*` or `src/server/*`, never inside route files beyond wiring. Server-only code stays server-only.
- **Node backends (Express, Fastify, NestJS, Hono)**: routes → use cases → repositories; NestJS modules map to features.
- Package manager lockfile committed; one package manager per repo.

## Python

- `pyproject.toml` with `src/` layout; Ruff for format + lint; mypy or pyright for types.
- Type hints on public functions; Pydantic/dataclasses for data shapes.
- **Django**: one app per feature; business logic in services/use cases, not in views or signals; migrations committed.
- **FastAPI / Flask**: routers per feature; dependency injection for DB sessions and clients; Pydantic models at the boundary.
- Virtual environment and locked dependencies (uv, Poetry, pip-tools).

## Go

- Standard layout: `cmd/<app>/main.go`, `internal/<feature>/`, small interfaces defined by the consumer.
- Return errors with context (`fmt.Errorf("load user: %w", err)`); no panics for expected failures.
- `context.Context` first parameter for anything doing I/O.

## Rust

- Workspace crates for real boundaries; `thiserror` for library errors, `anyhow` at the application edge.
- `clippy -D warnings` in CI; no `unwrap()` on fallible paths outside tests.
- **Tauri**: commands are thin; logic in plain Rust modules testable without the app.

## Java / Kotlin

- Package by feature, not by layer (`com.app.orders`, not `com.app.controllers`).
- Spring: constructor injection; controllers thin; transactions at use-case level.
- Kotlin: prefer immutable data classes and sealed result types.

## C# / .NET

- Solution split by boundary (`App.Api`, `App.Application`, `App.Domain`, `App.Infrastructure`) only when the project is large enough; otherwise feature folders.
- Nullable reference types enabled; `TreatWarningsAsErrors` in CI.
- Options pattern for configuration with validation on start.

## PHP

- **Laravel**: Form Requests for validation, Policies for authorization, Actions/Services for business logic, thin controllers; Eloquent only in repositories/models.
- Strict types declared; PHPStan at a meaningful level.

## Dart / Flutter

- Feature-first folders (`lib/features/<feature>/{data,domain,presentation}`).
- One state-management approach per app (Riverpod, Bloc...); widgets stay presentational.
- `flutter analyze` clean; secrets never in the app bundle.

## Desktop and Local Apps (Electron, Tauri, local web UIs)

- Separate the UI from the core logic process; communicate through a typed, minimal IPC/API surface.
- Local servers bind to `127.0.0.1` and validate an auth token.
- One module owns data/app-data paths so tests can use a temp directory.
- Windows: handle paths with spaces and non-ASCII characters; write `.bat`/`.ps1` with the correct line endings (CRLF).

## AI / LLM Applications

- Provider SDK behind an adapter; model names and limits in config, not scattered in code.
- Prompts in versioned files, not string literals spread across the codebase.
- Log token usage and cost per request; set timeouts, retries and budget limits.
- Treat model output as untrusted input (see `security.md`).
