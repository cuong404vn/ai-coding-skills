# Architecture

Use when choosing or revisiting the overall structure. Start from **what will change**, not from pattern names.

## Contents

1. Scale tiers
2. When to create a boundary
3. Module contracts
4. Pattern choices
5. Extension points
6. Evolving data and contracts
7. Warning signs
8. Architecture brief template

## 1. Scale Tiers

### Small and low risk
Signals: one developer, short life, few integrations, simple state, low security risk.

- A handful of cohesive modules and one entry/composition point.
- Business logic separated from I/O where it has real rules.
- Unit tests on non-trivial rules.
- No repository/service/interface layers without a real seam.

### Growing product
Signals: several capabilities, repeated releases, persisted user data, more than one developer, background jobs, external services.

- Feature/domain modules with a public surface each.
- Use-case (application) layer that orchestrates; domain layer that decides.
- Explicit adapters for database, filesystem, network, queues and vendor SDKs.
- Contract and integration tests; registries/strategies for credible variants.
- Documented ownership and dependency direction.
- Prefer a **modular monolith** unless separate deployment is independently valuable.

### Large or high risk
Signals: several teams, compliance, high availability, independent scaling, complex concurrency, expensive migrations.

Add selectively:
- package/workspace boundaries and automated dependency rules;
- versioned contracts and migration tooling;
- audit trails, idempotency keys, retries with backoff, failure isolation;
- asynchronous messaging where temporal decoupling is required;
- separately deployed services only for justified operational boundaries.

## 2. When to Create a Boundary

Create a module/boundary when at least one is true:

- it changes for a different business reason than its neighbours;
- it owns a distinct data model and invariants;
- it needs its own security, failure handling or performance profile;
- the underlying technology is likely to be replaced (DB, payment provider, AI model vendor);
- several variants implement one stable contract;
- a separate person or team can own it through a small public surface.

Do **not** create one when it only mirrors a database table, a UI screen or a technical noun with no policy of its own.

## 3. Module Contracts

For each module, be able to answer:

1. Responsibility — and explicitly what it does **not** do.
2. Inputs, outputs, errors and invariants.
3. Public surface: functions, commands, events, HTTP routes, schemas.
4. Owned state and persistence.
5. Allowed dependencies and forbidden reverse dependencies.
6. How the next likely variant is added.
7. Failure behavior and what gets logged.
8. Tests that protect it.

Keep domain decisions independent from UI, transport, database, filesystem and vendor SDK details when practical. Put integration-specific code behind narrow adapters.

Prefer explicit construction at a composition root (or the framework's DI container) over hidden globals and service locators.

## 4. Pattern Choices

| Pattern | Choose when | Watch out for |
|---|---|---|
| Feature modules | Most product apps. | Features reaching into each other's internals. |
| Layered (presentation / application / data) | Framework conventions fit, modest domain. | Layers becoming global buckets organized only by file type. |
| Ports and adapters (hexagonal) | Domain must survive changes of UI, DB, vendor. | Interfaces that duplicate one class and add no seam. |
| Pipeline / stages | Media processing, ETL, compilers, workflows. | Stages sharing hidden mutable state; give each an input/output contract. |
| Plugin / registry | New variants should be added locally. | Orchestrator growing type-specific branches. |
| Event-driven | Producers and consumers need decoupling in time or failure. | Undefined ordering, retries, idempotency, dead letters, schema evolution. |
| Separate services | Independent ownership, release, scaling, data or failure isolation. | Network, consistency, testing and ops cost outweighing the benefit. |

## 5. Extension Points

Predict only the next **credible** change.

- Add a new variant by creating one local module plus one registration line where possible.
- Keep generic orchestrators free of growing `if/else`/`switch` on type.
- Do not add a plugin system when only one implementation exists and no second is credible.
- Turn legacy entry points into thin adapters over the new implementation instead of keeping two copies.
- Reject unsupported variants explicitly; never silently produce a different result.

## 6. Evolving Data and Contracts

Treat these as compatibility contracts: public APIs, CLI flags, events, persisted schemas (DB, JSON, files), configuration keys, environment variables, plugin ids, error codes.

- New persisted fields get defaults so old data still loads.
- Normalize legacy forms at the boundary; always write one canonical form.
- Breaking changes need a version, a migration, a rollback path and tests with old data.
- Database migrations are versioned files in the repo, run by a tool, never by hand in production.
- Separate user configuration/intent from runtime state.
- Never mutate user data, source assets or existing output as a side effect.

## 7. Warning Signs

- One small feature requires edits in many unrelated folders.
- Controllers, UI components or CLI commands contain business rules.
- The same rule is implemented in UI, backend and a batch job.
- Domain code imports database, framework or UI types everywhere.
- `utils`/`common` packages own unrelated behavior and everything depends on them.
- Public contracts change accidentally during internal refactors.
- Tests need the whole app running to check a simple rule.
- A microservice exists without an operational reason.

## 8. Architecture Brief Template

Keep it short and concrete; put it in `docs/architecture.md` or the PR description.

```markdown
# Architecture Brief

## Context and constraints
Lifetime / team size / deployment / data sensitivity:

## Capabilities and ownership
| Capability | Responsibility | Owned data | Public surface |
|---|---|---|---|

## Dependency direction
Allowed module edges and the composition root.

## External adapters
Database, files, APIs, queues, binaries, AI providers.

## Extension points
Likely next variants and how one is added locally.

## Compatibility and migration
Public/persisted contracts and their versioning policy.

## Quality gate
Format, lint, type check, tests, build, smoke, CI.

## Risks and deferred decisions
Decisions postponed on purpose and what will trigger them.
```
