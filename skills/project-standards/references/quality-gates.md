# Quality Gates

One command runs every check locally, the same checks run in CI, and the fast ones run before each commit.

```text
format check -> lint / static analysis -> type check -> tests -> build
```

## Levels of Enforcement

| Level | Example | Strength |
|---|---|---|
| Written | `PROJECT_RULES.md`, `CONTRIBUTING.md` | Depends on memory and goodwill |
| Auto-loaded for agents | `AGENTS.md`, `CLAUDE.md` | Agents see it every session |
| Mechanical | Formatter, linter, type checker, tests, dependency rules, pre-commit, CI, branch protection | Cannot be skipped by accident |

Automate every rule a machine can check. Keep judgment rules in the review checklist. Never claim a written rule is enforced.

## Per-Stack Commands

Use the tools the project already has. Defaults for a new project:

| Stack | Format | Lint / static | Types | Test | Audit |
|---|---|---|---|---|---|
| TypeScript / JS | `prettier --check .` | `eslint .` | `tsc --noEmit` | `vitest run` / `jest` | `npm audit` |
| Python | `ruff format --check` | `ruff check` | `mypy` / `pyright` | `pytest` | `pip-audit` |
| Go | `gofmt -l .` (empty) | `go vet ./...`, `golangci-lint run` | (compiler) | `go test ./...` | `govulncheck ./...` |
| Rust | `cargo fmt --check` | `cargo clippy -- -D warnings` | (compiler) | `cargo test` | `cargo audit` |
| Java / Kotlin | Spotless / ktlint | Checkstyle, SpotBugs, detekt | (compiler) | `./gradlew test` | OWASP dependency-check |
| C# / .NET | `dotnet format --verify-no-changes` | analyzers, `TreatWarningsAsErrors` | (compiler) | `dotnet test` | `dotnet list package --vulnerable` |
| PHP | PHP-CS-Fixer / Pint | PHPStan / Psalm | (PHPStan) | PHPUnit / Pest | `composer audit` |
| Dart / Flutter | `dart format --set-exit-if-changed .` | `flutter analyze` | (analyzer) | `flutter test` | — |

## One Entry Command

Expose a single command named the same way in every project:

- Node: `"check": "npm run format:check && npm run lint && npm run typecheck && npm test && npm run build"` in `package.json`.
- Python: `make check` or `just check`, or a `tox`/`nox` session.
- Others: `Makefile`, `justfile`, or a `scripts/check.(sh|ps1)` pair for Windows + Unix.

Also expose `dev`, `test`, `lint`, `format`, `build` so humans and agents never guess.

## Pre-commit Hooks

Fast checks only (seconds): format, lint on staged files, secret scan.

- JS/TS: Husky + lint-staged.
- Python and polyglot: [pre-commit](https://pre-commit.com/).
- Add a secret scanner (gitleaks) hook.

## CI

Start from `templates/shared/ci.yml` (GitHub Actions). Requirements:

- Runs on every pull request and on pushes to `main`.
- Uses locked installs (`npm ci`, `uv sync --locked`, `cargo build --locked`).
- Runs the same `check` command as local development.
- Minimum `permissions:`; pinned action versions; caches dependencies.
- Required status check on protected `main` for teams.

## Reporting

When a check cannot run (tool missing, no network, no tests yet), report it as **not verified** with the reason. Never treat a skipped check as passing.
