# Templates

Copy into the target project, then replace every `<placeholder>` with real values. Delete sections that do not apply. Never leave a command you have not checked.

| Template | Copy to | Notes |
|---|---|---|
| `<lang>/AGENTS.md` | `AGENTS.md` | Short rules every AI agent loads. |
| `<lang>/CLAUDE.md` | `CLAUDE.md` | Imports `AGENTS.md` for Claude Code. |
| `<lang>/PROJECT_RULES.md` | `PROJECT_RULES.md` | Full project rules. |
| `<lang>/README.md` | `README.md` | Project readme skeleton. |
| `<lang>/CONTRIBUTING.md` | `CONTRIBUTING.md` | Team projects. |
| `<lang>/CHANGELOG.md` | `CHANGELOG.md` | Keep a Changelog format. |
| `<lang>/adr-template.md` | `docs/decisions/0001-<title>.md` | One file per decision. |
| `<lang>/pull_request_template.md` | `.github/pull_request_template.md` | Team projects. |
| `<lang>/SECURITY.md` | `SECURITY.md` | Public or team projects. |
| `shared/env.example` | `.env.example` | Rename with the leading dot. |
| `shared/gitignore` | `.gitignore` | Merge with the stack's own ignores. |
| `shared/editorconfig` | `.editorconfig` | Rename with the leading dot. |
| `shared/ci.yml` | `.github/workflows/ci.yml` | Adjust setup steps to the stack. |

`<lang>` is `en` (English) or `vi` (Tiếng Việt). Use the language of the user / repository.
