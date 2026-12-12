# Changelog

All notable changes to this repository are documented here.
Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · Versioning: [SemVer](https://semver.org/).

## [Unreleased]

## [1.6.0] - 2026-12-12

### Added
- `QUICKSTART.md` / `QUICKSTART.vi.md`: one-file version of the 14 core rules to paste into `AGENTS.md` or `CLAUDE.md`.
- `EXAMPLES.md` / `EXAMPLES.vi.md`: nine before/after examples.
- README: "Core principles" section and a "copy one file" install option.
- CREDITS: andrej-karpathy-skills.

### Changed
- `project-standards` 1.5.0: surgical-change rule (every changed line traces to the request; clean up only your own orphans), simplicity check (no handling for impossible cases), list interpretations instead of picking silently, turn vague goals into checkable ones.
- `phased-plan` 1.2.0: every task paired with `task → verify: check`.

## [1.5.0] - 2026-12-04

### Added
- `ui-design` skill: discovery for new products (platform, stack, users, surface types, brand, usage scene, languages), 2–3 design directions with a recommendation, optional **HTML style previews** with a comparison page, capturing an existing app's style into `DESIGN.md`, resolving inconsistent screens with the user, and building with tokens, full states, accessibility and purposeful motion. References: discovery, design-md, visual-system, components-states, motion, anti-patterns, platforms, previews. `DESIGN.md` templates in EN/VI.
- `ui-review` skill: on-request UI review in four modes (quick check, full audit scored /24, stress test, motion review), evidence-based findings with P0–P3 severity, coverage report, fixes only after confirmation. References: checklist, heuristics, stress-test. Report templates in EN/VI.
- `project-standards` 1.4.0: "Evidence Before Claims" table, `references/debugging.md` (stop after three failed fixes and discuss), stricter testing rules, "Receiving Feedback" in collaboration.
- `phased-plan` 1.1.0: exact files and interfaces per phase, global constraints, review focus, plan self-review, judgment-call log, progress log with commits and test results.
- `review-changes` 1.2.0: requirements pass before quality pass, severity by user impact, "not judged / cannot verify" section, full test suite runs.
- `CREDITS.md` acknowledging the open-source projects whose ideas informed these skills.

### Changed
- Skill descriptions rewritten as "Use when…" triggers without workflow summaries; `docs/CREATING-A-SKILL.md` documents the rule.
- `AGENTS.md` templates: UI work follows `DESIGN.md`.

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
