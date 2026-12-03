# Changelog

All notable changes to this repository are documented here.
Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · Versioning: [SemVer](https://semver.org/).

## [Unreleased]

## [1.4.0] - 2026-12-03

### Added
- `phased-plan` skill: discuss large work, write a plan file in `docs/plans/` split into phases with acceptance criteria, build one phase at a time, update the plan after each phase and stop for approval before the next. Resumable across sessions. EN/VI plan templates.
- `project-standards`: "Confirm Before Changing Existing Code" — read the real code, reproduce, report confirmed / different / not reproduced with locations and the proposed change, and wait for confirmation before editing.
- `project-standards`: "Large Work: Plan in Phases" section linking to `phased-plan`.
- `AGENTS.md` templates (EN/VI): confirm-before-change policy (`always` / `medium/large only`) and phased work rules.

### Changed
- Bug-fix and feature playbooks now include the read-and-confirm step.

## [1.3.0] - 2026-12-03

### Changed
- Full review is never auto-run. `project-standards` now sizes each task (small / medium / large) and, for medium or large work only, asks **once** — at the start when planning, or at the end if not asked earlier. A "yes" at the start means the review runs when the code is done without asking again.
- Projects can set a standing policy in `AGENTS.md`: `ask` (default), `always for medium/large`, or `never`.
- The pre-report self-check is now a quick glance over the diff, not a re-read.
- `review-changes` starts only on request or after the user agrees.

## [1.2.0] - 2026-12-03

### Changed
- **Breaking for Claude Code users:** the `project-standards` and `review-changes` plugins are merged into one plugin, `ai-coding`. Uninstall the old plugins, sync the marketplace and install `ai-coding@ai-coding-skills`. Skills are now called as `/ai-coding:project-standards` and `/ai-coding:review-changes`. Other tools are unaffected.

## [1.1.0] - 2026-12-03

### Added
- `review-changes` skill: deep self-review of recent changes (correct, complete, up to standard, extra, missing, bugs, logic errors, security, technical debt), severity-ranked report, fixes only after user confirmation.
- `project-standards`: two-way collaboration rules (clarify, speak up, propose options, respect decisions) with `references/collaboration.md`.
- `project-standards`: quick self-check before reporting, "Suggestions" section, and an offer of a full review after each non-trivial task.
- `AGENTS.md` templates (EN/VI): collaboration and end-of-milestone review rules.

## [1.0.0] - 2026-12-03

### Added
- `project-standards` skill: architecture, code style, security, testing, git workflow, documentation, quality gates, stack idioms.
- Project templates in English and Vietnamese: `AGENTS.md`, `CLAUDE.md`, `PROJECT_RULES.md`, README, CONTRIBUTING, CHANGELOG, ADR, PR template, SECURITY; shared `.env.example`, `.gitignore`, `.editorconfig`, GitHub Actions CI.
- Claude Code plugin marketplace (`.claude-plugin/marketplace.json`).
- Installers for Claude Code, Codex, Antigravity, Gemini CLI, Cursor and the shared `.agents/skills` folder (`scripts/install.ps1`, `scripts/install.sh`).
- Repository validator (`scripts/validate.mjs`) and CI workflow.
