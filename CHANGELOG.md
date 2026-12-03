# Changelog

All notable changes to this repository are documented here.
Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · Versioning: [SemVer](https://semver.org/).

## [Unreleased]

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
