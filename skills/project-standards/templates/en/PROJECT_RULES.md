# Project Rules — <Project Name>

Applies to every human and AI agent that changes code, tests, data, configuration or docs in this repository.

- **MUST** — required for a change to be done.
- **MUST NOT** — forbidden without a documented exception.
- **SHOULD** — default; explain in the PR when not followed.

## 1. Goal and Scope

- What the project does: <one or two sentences>
- Users: <who>
- Out of scope: <what it deliberately does not do>
- Team: <solo / N developers> · Lifetime: <prototype / long-term> · Data sensitivity: <low / personal data / payments>

## 2. Stack

| Part | Technology | Version |
|---|---|---|
| Language | <> | <> |
| Framework | <> | <> |
| Database / storage | <> | <> |
| Tests | <> | <> |
| Package manager | <> | <> |

## 3. Folder Map

```text
<paste the real tree, 2 levels deep, with one-line descriptions>
```

## 4. Dependency Rules

```text
entry / UI / routes -> use cases -> domain rules & contracts <- infrastructure adapters
```

- Features import other features only through their public surface (`index.*`).
- `shared/` MUST NOT import `features/`.
- Domain code MUST NOT import UI, HTTP, database or vendor SDK types.
- Composition root: `<path>` — the only place that wires everything together.
- Enforced by: <ESLint rule / dependency-cruiser / import-linter / architecture test / review only>

## 5. Where Does Code Go

| I need to... | Put it in |
|---|---|
| Add a page / route / command | `<path>` (thin: validate, call use case, map result) |
| Add business logic | `src/features/<feature>/` |
| Call a new external API | `src/infra/<service>/` adapter + interface used by the feature |
| Add a config value | `src/config/` + `.env.example` |
| Add a shared primitive (error, logger, id) | `src/shared/` — only if used by 3+ features |
| Add a DB change | `<migrations path>` as a new migration file |

## 6. Protected Areas

Changes here MUST be approved by the owner and covered by tests:

- <auth / permissions>
- <payments / licensing>
- <database migrations / persisted formats>
- <security configuration / CI / deployment>

## 7. Data Rules

- Data locations are owned by `<module>`; nothing else builds data paths.
- Persisted formats are contracts: new fields have defaults; breaking changes need a version, migration and rollback.
- Tests and development MUST NOT use real user data or production services.
- Never overwrite user files or existing output without explicit intent.

## 8. Coding Rules

- Follow [the formatter and linter]; do not fight them.
- Clear names; no magic numbers; no `utils` dumping grounds.
- Review files near ~300 lines; no new responsibility in files over ~400 lines.
- Errors are never swallowed; user messages are friendly, logs are detailed, secrets are never logged.
- Configuration is validated at startup.
- <project-specific rules: UI style, i18n, accessibility, performance budgets...>

## 9. Security

- Validate all untrusted input with schemas at the boundary.
- Parameterized queries; no shell/eval with input.
- Server-side authorization on every action and object.
- Secrets only in environment/secret manager; `.env` is never committed.
- Dependencies locked and audited in CI.

## 10. Git

- Conventional Commits (`feat:`, `fix:`, `refactor:`, `docs:`, `test:`, `chore:`).
- Branches: `feat/...`, `fix/...`; `main` always releasable.
- <Team: PR + 1 review + green CI required; no direct push to main.>
- Releases: SemVer tags + `CHANGELOG.md`.

## 11. Quality Gate

```text
<check command>   # format check -> lint -> type check -> tests -> build
```

A check that could not run is reported as **not verified**, never as passed.

## 12. Definition of Done

- [ ] Code lives in the owning module; dependency rules intact.
- [ ] Contracts and persisted data preserved or migrated deliberately.
- [ ] Input validation, authorization, secrets and errors handled.
- [ ] Tests added/updated; regression test for bugs.
- [ ] Quality gate passes.
- [ ] README / PROJECT_RULES / CHANGELOG updated if needed.
- [ ] Unverified risks reported.

## 13. Exceptions

To break a rule, write in the PR (or an ADR): the rule, why the normal way fails, alternatives considered, risks, and whether the rule should change permanently.
