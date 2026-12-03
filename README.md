<div align="center">

# AI Coding Skills

**Make your AI coding agent write code like a senior engineer — maintainable, secure, and easy to hand over.**

Skills for Claude Code · OpenAI Codex · Google Antigravity · Gemini CLI · Cursor · and any tool that supports the open [Agent Skills](https://agentskills.io) format.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Agent Skills](https://img.shields.io/badge/format-Agent%20Skills-8A2BE2)](https://agentskills.io)
[![Languages](https://img.shields.io/badge/lang-EN%20%7C%20VI-green)](README.vi.md)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

**English** · [Tiếng Việt](README.vi.md)

</div>

---

## Why

AI agents write code fast. Without rules, they also write code that is hard to change: everything in one file, secrets in source, no tests, no docs, a different style every session.

These skills give the agent the same playbook a good engineering team uses, so **every project it touches stays easy to upgrade, debug, secure and continue** — whether you work alone or with a team.

## Skills

| Skill | What it does |
|---|---|
| [`project-standards`](skills/project-standards/SKILL.md) | Architecture, folder layout, dependency rules, code style, security checklist, testing, git workflow (solo and team), documentation, quality gates and CI. Turns the agent into a **two-way collaborator** that clarifies, proposes and pushes back when it matters. Generates `AGENTS.md`, `CLAUDE.md`, `PROJECT_RULES.md`, README, CONTRIBUTING, ADR and PR templates in **English or Vietnamese**. |
| [`phased-plan`](skills/phased-plan/SKILL.md) | For large projects and big updates: discusses requirements with you, writes a plan file split into phases with acceptance criteria, then builds **one phase at a time**, updating the plan and stopping for your go-ahead before the next phase. Resumable across sessions. |
| [`review-changes`](skills/review-changes/SKILL.md) | Deep self-review of what the agent just changed: correct, complete, up to standard, nothing extra or missing, no bugs, logic errors, security issues or technical debt. Reports findings by severity and **fixes only after you confirm**. |

More skills are coming — see the [Roadmap](#roadmap).

## What changes when the skill is on

| Without | With `project-standards` |
|---|---|
| Logic, UI and database calls mixed in one file | Feature folders, thin routes, clear dependency direction |
| API keys pasted into code | Config validated at startup, `.env.example`, secret scanning |
| "It works on my machine" | One `check` command: format → lint → types → tests → build, same in CI |
| Bug fixed, comes back later | Failing regression test first, then the fix |
| Next developer has to ask everything | `README`, `AGENTS.md`, `PROJECT_RULES.md`, ADRs kept up to date |
| Agent says "done" without running anything | Honest report: what ran, what passed, what was not verified |
| Agent edits code based on your guess of the bug and breaks something else | Agent reads the real code first, confirms (or corrects) the cause, and waits for your OK before changing it |
| Big project built in one go, errors pile up | Agreed plan file, built and verified one phase at a time |
| Agent silently does whatever you typed, even a risky idea | Agent flags risks, offers options with a recommendation, then follows your decision |
| You must remember to ask "re-check everything" | For medium or large changes the agent asks **once** (when planning or when done) whether to run a full review; small changes are never slowed down. `review-changes` reports findings for your confirmation |

## Install

### Claude Code (recommended: plugin marketplace)

In the Claude desktop app: **Settings → Customize → Plugins → Add → Add marketplace**, paste:

```text
cuong404vn/ai-coding-skills
```

Then install the `ai-coding` plugin (it contains every skill in this repo). In the CLI:

```bash
/plugin marketplace add cuong404vn/ai-coding-skills
/plugin install ai-coding@ai-coding-skills
```

Updates: press **Sync** on the marketplace, run `/plugin marketplace update ai-coding-skills`, or turn on auto-update.

### Any tool (installer script)

```bash
git clone https://github.com/cuong404vn/ai-coding-skills.git
cd ai-coding-skills

# macOS / Linux
./scripts/install.sh --tool codex          # claude | codex | antigravity | gemini | cursor | agents | all

# Windows (PowerShell)
./scripts/install.ps1 -Tool antigravity
```

Install into one project only: `--scope project --project-dir <path>` / `-Scope project -ProjectDir <path>`.
Update: `git pull`, then run the script again.

### Any tool (community CLI)

```bash
npx skills add cuong404vn/ai-coding-skills
```

Uses the community [`skills`](https://github.com/vercel-labs/skills) CLI, which detects installed agents.

Skill folders for every tool, and what to do with tools that do not support skills yet: [docs/TOOLS.md](docs/TOOLS.md).

## Usage

The skill activates automatically when you ask for things like:

- "Create a new Node + React app for managing invoices"
- "Add a payment feature" · "Fix this bug" · "Refactor this module"
- "Review this project's structure and security"
- "Set up CI, tests and project rules for this repo"

For a review, say "re-check all the changes you just made" — or simply answer "yes" when the agent offers one at the end of a task.

You can also call skills directly: `/ai-coding:project-standards`, `/ai-coding:review-changes` in Claude Code (type `/ai-coding` and pick from the list); `$project-standards`, `$review-changes` in Codex.

**Tip:** skills load when the agent decides they are relevant. To make the collaboration and review-offer rules apply in *every* session, let `project-standards` generate `AGENTS.md` for your project — tools read that file automatically.

## Repository layout

```text
.claude-plugin/marketplace.json   # Claude Code marketplace catalog
skills/<skill-name>/              # one folder per skill (Agent Skills format)
  SKILL.md                        #   main instructions (loaded when relevant)
  references/                     #   detailed guides, loaded only when needed
  templates/en | vi | shared      #   files the agent copies into your project
scripts/                          # installers + validator
docs/                             # tool support, how to write a skill
```

## Roadmap

- [x] `project-standards` — engineering standards for any project
- [x] `review-changes` — self-review of recent changes with severity levels
- [x] `phased-plan` — phase-by-phase plan file for large work
- [ ] `code-review` — review other people's pull requests
- [ ] `security-audit` — deeper OWASP-based audit and fixes
- [ ] `release-manager` — versioning, changelog, release notes
- [ ] Stack packs: Node/React, Python/FastAPI, Tauri, Flutter

Have an idea? [Open an issue](../../issues).

## Contributing

Contributions are welcome — new skills, translations, fixes. Read [CONTRIBUTING.md](CONTRIBUTING.md) and [docs/CREATING-A-SKILL.md](docs/CREATING-A-SKILL.md). Run `node scripts/validate.mjs` before opening a PR.

## Support the project

If these skills save you time, **give the repo a ⭐** — it helps other developers find it.

## License

[MIT](LICENSE)
