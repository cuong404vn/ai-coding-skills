# Contributing to <Project Name>

## Setup

1. Install <requirements>.
2. `cp .env.example .env` and fill in development values.
3. `<install command>`
4. `<check command>` — must pass before you start.

## Workflow

1. Pick or open an issue. For large changes, discuss first (issue or ADR in `docs/decisions/`).
2. Branch from `main`: `feat/<short-name>`, `fix/<issue>`, `refactor/...`, `docs/...`.
3. Make small commits using [Conventional Commits](https://www.conventionalcommits.org/).
4. Add or update tests. Bug fixes start with a failing test.
5. Run `<check command>`.
6. Open a pull request using the template. Keep it focused (aim < 400 changed lines).
7. Address review comments; a maintainer merges after approval and green CI.

## Rules

Read [PROJECT_RULES.md](PROJECT_RULES.md) — especially the folder map, dependency rules and "Where does code go".

## Reviews

Reviewers check correctness and security first, then data safety and contracts, design, tests, and readability. Mark non-blocking suggestions with `nit:`.

## Reporting Security Issues

Do not open a public issue. See [SECURITY.md](SECURITY.md).
