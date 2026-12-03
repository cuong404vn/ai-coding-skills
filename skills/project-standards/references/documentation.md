# Documentation

Docs exist so the next person — or the next AI session — can continue without asking. Keep them short, true and next to the code.

## Required Files

| File | Who reads it | Must contain |
|---|---|---|
| `README.md` | Everyone | One-paragraph purpose, requirements, install, run, test, configure, project layout overview, link to rules. |
| `AGENTS.md` | AI agents (Codex, Antigravity, Cursor, Gemini CLI, Copilot, Windsurf...) | Mandatory short rules + exact commands; points to `PROJECT_RULES.md`. Under ~80 lines. |
| `CLAUDE.md` | Claude Code | `@AGENTS.md` (imports the same rules) plus Claude-only notes if any. |
| `PROJECT_RULES.md` | Humans and agents | Full rules: goals, stack, folder map, dependency rules, "where does code go" table, protected areas, data rules, coding rules, quality gate, Definition of Done. |
| `.env.example` | Developers | Every config key, safe placeholder, one-line comment. |
| `CHANGELOG.md` | Users, team | Changes per version ([Keep a Changelog](https://keepachangelog.com/)). |

Team projects also add:

| File | Purpose |
|---|---|
| `CONTRIBUTING.md` | Setup, branch/commit/PR rules, how to run checks, review expectations. |
| `docs/architecture.md` | Architecture brief and a simple diagram of modules and data flow. |
| `docs/decisions/NNNN-title.md` | Architecture Decision Records (ADRs). |
| `SECURITY.md` | How to report a vulnerability privately. |
| `.github/pull_request_template.md` | PR checklist. |
| `CODEOWNERS` | Review ownership of sensitive paths. |

Templates for all of these: `templates/en/`, `templates/vi/`, `templates/shared/`.

## Writing Rules

- Write commands exactly as they are typed; test them.
- Describe current reality, not plans. Mark planned items as planned.
- Prefer tables and short lists over long prose.
- One source of truth: link instead of copying the same rule into several files.
- Update docs in the same change that makes them outdated.
- Keep `AGENTS.md` short: agents load it every session; detail belongs in `PROJECT_RULES.md` or `docs/`.

## Architecture Decision Records

Write an ADR when a decision is expensive to reverse: choice of framework, database, auth provider, architecture style, data format, major dependency, deployment model.

An ADR has: context, decision, alternatives considered, consequences, status (proposed / accepted / superseded by NNNN). Never edit an accepted ADR's decision; write a new one that supersedes it.

## How AI Tools Find Project Rules

| Tool | Reads automatically |
|---|---|
| Claude Code | `CLAUDE.md` (use `@AGENTS.md` inside to share rules) |
| OpenAI Codex | `AGENTS.md` |
| Google Antigravity / Gemini CLI | `GEMINI.md`; `AGENTS.md` where supported or configured (Gemini CLI: `context.fileName` setting) |
| Cursor | `AGENTS.md`, `.cursor/rules/` |
| GitHub Copilot | `AGENTS.md`, `.github/copilot-instructions.md` |
| Windsurf, Cline, others | `AGENTS.md` and their own rules folders |

Keep `AGENTS.md` as the single source and make the tool-specific files point to it, so rules never drift apart. Tool behavior changes over time; check each tool's docs if a file is not picked up.
