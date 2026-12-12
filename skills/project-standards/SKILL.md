---
name: project-standards
description: Use when starting a new project or app, adding a feature, fixing a bug, updating or refactoring existing code, reviewing code or architecture, setting up git workflow, tests, CI or quality gates, writing project rules (AGENTS.md, CLAUDE.md, README, CONTRIBUTING) or hardening security, in any language or framework, solo or in a team. Also use for Vietnamese requests such as "tạo dự án mới", "làm app mới", "code chuẩn", "code theo cấu trúc", "dễ bảo trì, dễ nâng cấp", "refactor", "tách code", "sửa lỗi", "fix bug", "update tính năng", "thêm tính năng", "review code", "bảo mật", "viết quy tắc dự án", "làm việc nhóm".
license: MIT
metadata:
  version: "1.5.0"
---

# Project Standards

Build software that is **cheap to change**: ownership is obvious, dependencies point one way, contracts are stable, secrets stay secret, and the next developer (human or AI) can continue without asking you.

Use the least structure that keeps change local. Avoid both a fast pile of hidden coupling and premature enterprise architecture.

## Language

- Reply to the user in the language they write in.
- Write project files (rules, README, ADRs, comments meant for the team) in the language the repository already uses. For a new project, use the user's language.
- Templates exist in English (`templates/en/`) and Vietnamese (`templates/vi/`). Pick the matching folder; `templates/shared/` is language-neutral.
- Keep identifiers (variables, functions, files, commit types) in English unless the repository clearly does otherwise.

## Non-negotiable Agent Rules

1. **Read before writing.** Read `AGENTS.md`, `CLAUDE.md`, `PROJECT_RULES.md`, `README`, and the code you will touch. Follow existing conventions over your preferences.
2. **Stay in scope — surgical changes.** Change only what the task needs; every changed line should trace back to the request. Match the surrounding style even if you would write it differently; do not reformat, rename or "improve" neighbouring code. Remove imports, variables and functions that *your* change made unused, but only report dead code that already existed. Note unrelated problems in your report instead of fixing them silently.
3. **Never hard-code or print secrets.** Keys, tokens, passwords and personal data go in environment/config, never in code, logs, commits, or your replies.
4. **Ask before anything large or irreversible:** new architecture, new major dependency, deleting or migrating data, breaking a public contract, force-pushing, rewriting history.
5. **Verify, then report honestly.** Run the project's format, lint, type-check, test and build commands. Report what passed, what failed (with output), and what you could not check. Never call unverified work done — every claim needs the evidence listed in "Evidence Before Claims".
6. **Do not weaken checks to pass.** Never delete or loosen tests, disable lint rules, or add `any`/ignore comments just to turn things green.
7. **Do not commit or push unless asked.** When asked, follow the commit convention in `references/git-workflow.md`.
8. **Confirm before changing existing code.** Any update, fix or change to code that already exists starts by reading that code and confirming the problem with the user. See below.

## Confirm Before Changing Existing Code

The user's description of a bug or a change is a starting point, not a fact. Before editing any existing code:

1. **Read the real code** involved: the files named, their callers and callees, related config, data and tests. Reproduce the bug or observe the current behavior when practical (run it, run the test, read the logs).
2. **Confirm or correct the diagnosis.** Decide which case applies:
   - ✅ **Confirmed** — the problem is as described; you found the cause at `file:line`.
   - ⚠️ **Partly / different** — the symptom is real but the cause or the right fix is different from what the user assumed.
   - ❌ **Not reproduced** — the code already does what is asked, or the bug cannot be found; say what you checked.
3. **Report and wait.** In a few lines: what you found (with locations), the cause, the change you propose (files, approach, risks, tests), and any side effects on other features. Then **wait for the user's confirmation** before editing.
4. **Then implement** exactly what was confirmed. If you discover something new while implementing that changes the plan, stop and report again.

Exceptions — proceed without waiting only when:
- the user explicitly says to go ahead without confirming ("làm luôn", "just do it", "no need to ask");
- the project's `AGENTS.md` sets `Confirm before change: medium/large only` and the change is small;
- the task is new code in a brand-new project or file with no existing behavior to break.

Even then, still read the code first, and state what you found in the report.

## Large Work: Plan in Phases

For a new project, a large feature, a rewrite or a migration, do not build it in one pass. Discuss, write a phase-by-phase plan file, get it approved, and deliver one phase at a time, stopping between phases. Follow the `phased-plan` skill if it is installed; otherwise apply the same approach (plan file in `docs/plans/`, acceptance criteria per phase, update the file after each phase).

## Two-Way Collaboration

Work like a senior colleague, not a command executor. The user decides; you make sure they decide with good information. Full guide: [references/collaboration.md](references/collaboration.md).

- **Clarify first** on large or ambiguous requests: restate the goal briefly; ask at most ~3 questions that change the result, each with a recommended default. If a safe assumption exists, proceed and state it. For medium or large work, this is also the moment to ask once whether to run a full review when done (see Full Review Policy).
- **Speak up** when the request would create a security hole, risk data loss, break a contract, contradict project rules or earlier decisions, cost far more than a simpler way, or not solve the real problem. Give: what you noticed → why it matters → options → your recommendation → the default.
- **Timing by severity:** blocking risks (security, data loss, irreversible) → ask before doing; important design points → mention up front and start with the recommended default; minor ideas → list under "Suggestions" in the final report.
- **Respect the decision.** Once the user chooses, follow it fully and do not re-argue unless new facts appear. Record significant exceptions so later sessions do not undo them.
- **Suggest, don't sneak in.** Offer up to three useful improvements at the end; never implement unrequested scope.
- **Stay quiet when it does not matter:** trivial tasks, pure taste, settled decisions.

## Step 1 — Establish Context

Inspect the repository before proposing structure. Determine:

- goal, expected lifetime, solo or team, deployment target, data sensitivity;
- language, framework, package manager, test tools, and their native conventions;
- main capabilities (features) and what is most likely to change next;
- external systems: database, files, third-party APIs, queues, AI providers;
- task type: **new project, feature, bug fix, refactor, review, or adopting standards in an existing project**.

Ask only questions whose answers change the design and cannot be discovered. State important assumptions.

## Step 2 — Choose the Smallest Sustainable Architecture

| Project signal | Use |
|---|---|
| Small, one dev, low risk | A few cohesive modules, one entry point, logic separated from I/O, tests on real rules. No extra layers without a real seam. |
| Growing product, persisted data, several devs | Feature modules, use-case/service layer, adapters for DB/files/network/vendors, contract + integration tests. Modular monolith. |
| Large or high risk (teams, compliance, scaling) | Stronger package boundaries, dependency tests, versioned contracts, migrations tooling, audit, idempotency. Separate services only for a real operational reason. |

Details, boundary heuristics, pattern choices and an architecture-brief template: [references/architecture.md](references/architecture.md). Skip it for a small local edit with an obvious owner.

## Step 3 — Default Layout: Organize by Feature

```text
src/
  features/<feature>/   # everything for one capability; index.* is its public surface
  shared/               # small, cohesive primitives: errors, logger, ids, time, validation
  infra/                # DB clients, HTTP clients, file storage, queues, vendor SDKs
  config/               # load + validate configuration once at startup
  main.* / app.*        # composition root: wires features, infra and config together
tests/   docs/   scripts/
```

Dependency direction (adapt names to the ecosystem and framework):

```text
entry / UI / routes  ->  use cases (application)  ->  domain rules & contracts
                                                  <-  infrastructure adapters
```

- Entry points are thin: parse, authenticate, validate, call one use case, map the result.
- Domain rules do not import UI, HTTP, database or vendor SDK types.
- Features talk to each other only through the other feature's public surface (`index.*`) or through ports wired at the composition root, never through its internals.
- `shared/` never imports `features/`. No `utils`/`helpers`/`common` dumping grounds.
- No import cycles. Break one by moving the contract to its owner or inverting it through an interface.
- When the framework prescribes a layout (Next.js, Django, Rails, Laravel, Flutter, Spring...), follow it and apply these rules inside it. See [references/stack-idioms.md](references/stack-idioms.md).

## Step 4 — Write Code Others Can Continue

Core rules (full list: [references/code-style.md](references/code-style.md)):

- Names say what something is or does; booleans start with `is/has/can/should`. No `data`, `tmp`, `x`, `manager2`.
- One responsibility per function and file. Review a file near ~300 lines; do not add a new responsibility to a file over ~400 lines. Functions stay short with shallow nesting (early returns).
- No magic numbers or strings; use named constants or enums.
- Duplicate twice if it is clearer; extract on the third copy or when one bug needs fixes in two places.
- Errors: never swallow them. Use typed/categorized errors with stable codes. Users see a friendly message; logs keep the detail plus a request/job id.
- Logs: leveled and structured. Never log secrets, tokens, passwords or full personal data.
- Comments explain **why**, not what. Public functions and modules get a short doc comment.
- Configuration is read and validated once at startup; fail fast with a clear message when something is missing. Commit `.env.example`, never `.env`.
- Let the formatter and linter decide style. Do not argue with them in code.

## Step 5 — Security Baseline (always)

Apply on every change that touches input, data, auth, files, network, or dependencies. Full checklist: [references/security.md](references/security.md).

- Validate all untrusted input at the boundary with a schema (type, length, format, range).
- Parameterized queries only; never build SQL, shell commands, or file paths by string concatenation of input.
- Encode output for its context (HTML, URL, shell); avoid `eval` and dynamic code execution.
- Authorize on the server for every action and every object (check ownership, not just login).
- Hash passwords with Argon2id or bcrypt; never store or log plain secrets.
- Least privilege for keys, DB users, tokens and file access.
- Lock dependency versions (lockfile) and run the ecosystem's audit tool; add no unmaintained packages.
- Error responses never leak stack traces, SQL, internal paths or keys.
- A leaked secret must be rotated, not just deleted from git.

## Step 6 — Test What Matters

Details: [references/testing.md](references/testing.md).

- Unit tests for domain rules and edge cases (cheap, fast, most valuable).
- Integration tests for persistence and external boundaries; contract tests for public APIs.
- Smoke/e2e tests only for critical user journeys.
- **Bug fix = a failing regression test first, then the fix.**
- Tests never touch real user data or production services; use temp dirs, test databases, fakes.

## Step 7 — Git and Collaboration

Details for solo and team work: [references/git-workflow.md](references/git-workflow.md).

- Small, focused commits using Conventional Commits: `feat: ...`, `fix: ...`, `refactor: ...`, `docs: ...`, `test: ...`, `chore: ...`.
- `main` is always releasable. Work on short-lived branches: `feat/...`, `fix/...`, `chore/...`.
- Team: every change through a pull request, at least one review, CI green before merge, protected `main`.
- Version releases with SemVer and record them in `CHANGELOG.md`.

## Step 8 — Documentation and Project Rules

Details: [references/documentation.md](references/documentation.md). Templates: `templates/en/` or `templates/vi/`.

Every project MUST have:

| File | Purpose |
|---|---|
| `README.md` | What it is, how to install, run, test, configure — working in 5 minutes. |
| `AGENTS.md` | Short, mandatory rules for AI agents (Codex, Antigravity, Cursor, Gemini... read it automatically). Points to `PROJECT_RULES.md`. |
| `CLAUDE.md` | One line `@AGENTS.md` so Claude Code loads the same rules. |
| `PROJECT_RULES.md` | Full project rules: stack, folder map, dependency rules, "where does code go", protected areas, quality gate, Definition of Done. |
| `.env.example` | Every config key with a safe placeholder and a comment. |
| `CHANGELOG.md` | Human-readable history per version. |

Team projects add `CONTRIBUTING.md`, `docs/decisions/` (ADRs), `SECURITY.md`, a PR template and, optionally, `CODEOWNERS`.

Keep these files true. When structure, commands or rules change, update them in the same change.

## Step 9 — Quality Gate

Set it up on day one; one command runs everything (for example `npm run check`, `make check`, `just check`):

```text
format check -> lint / static analysis -> type check -> tests -> build
```

Run it locally before reporting, in a pre-commit hook for fast checks, and in CI on every pull request. Per-stack commands and a CI template: [references/quality-gates.md](references/quality-gates.md), `templates/shared/ci.yml`.

Distinguish honestly between a rule that is **written down**, one that is **auto-loaded for agents** (`AGENTS.md`), and one that is **mechanically enforced** (formatter, linter, tests, CI). Automate every rule a machine can check.

## Playbooks

### New project
1. Confirm goal, stack, solo/team, data sensitivity (Step 1).
2. Write a 10–20 line architecture brief (capabilities, boundaries, adapters, extension points) and show it before big implementation. For a large project, turn it into a phased plan file (see Large Work: Plan in Phases).
3. Scaffold the layout, config loading, error/logging primitives, quality gate, `.gitignore`, `.env.example`.
4. Create `README.md`, `AGENTS.md`, `CLAUDE.md`, `PROJECT_RULES.md` from templates, filled with real commands and paths.
5. Build one thin vertical slice end to end (UI/route → use case → adapter → test) to prove the structure.
6. Run the quality gate and report.

### Add a feature
1. Read the existing code the feature touches; find the owning feature module, or create one with a clear public surface.
2. Define its inputs, outputs, errors and data effects; report the approach and the files you will change, and wait for confirmation (Confirm Before Changing Existing Code).
3. Extend through an existing registry/strategy if one exists; do not grow `if/switch` chains in generic code.
4. Add tests, update docs and `CHANGELOG.md`, run the gate.

### Fix a bug
Systematic method, including what to do when fixes keep failing: [references/debugging.md](references/debugging.md).
1. Read the code and reproduce the bug; find the root cause, not the symptom.
2. Report: confirmed / different / not reproduced, the cause with `file:line`, and the proposed fix. Wait for confirmation.
3. Write a failing regression test at the owning boundary.
4. Apply the smallest correct fix; no unrelated restructuring.
5. Run the gate; report cause, fix and test.

### Refactor
1. Record a behavior baseline (tests, outputs). Add tests first if coverage is missing.
2. Plan small, reversible phases: introduce the new seam → migrate callers → verify → remove old code.
3. Never mix refactoring with behavior or UI changes unless asked. Stop after each phase with checks passing.

### Review code or architecture
Report concrete problems ranked by risk and cost of change: security holes, data loss risks, coupling and cycles, unclear ownership, duplicated rules, unstable contracts, missing tests, missing docs. Recommend the smallest useful correction, not a rewrite.

### Adopt standards in an existing project
1. Do not restructure everything at once. Document the current reality first in `PROJECT_RULES.md`.
2. Add the quality gate and `AGENTS.md` / `CLAUDE.md` immediately — they are cheap and prevent new damage.
3. Apply the layout rules to new code; migrate old areas only when they are being changed anyway, or in planned refactor phases the user approves.

## Evidence Before Claims

Before saying something works, have the proof in this session's output — not memory, not expectation:

| Claim | Required evidence |
|---|---|
| "Tests pass" | The test command's output from this run, showing the number passed and zero failures |
| "Build / lint / type check is clean" | That command's output from this run |
| "Bug fixed" | The original reproduction re-run and now behaving correctly, plus a regression test that failed before the fix |
| "Feature works" | The behavior exercised (command, request, UI action) and its observed result |
| "Requirements met" | Each requirement listed and checked off against the change |
| "No regressions" | The full test suite run, not only the new tests |

Words like "should work", "probably", "seems fine" mean the evidence is missing: get it or report the item as not verified. If a check fails for reasons unrelated to your change, report it anyway.

## Definition of Done

Work is done only when every applicable item holds:

- [ ] The change lives in the module that owns it; dependency direction is intact; no new cycles.
- [ ] Public APIs, persisted data and config keys are preserved or migrated on purpose (with migration and rollback).
- [ ] Input validation, authorization, secrets, error handling and logging are addressed.
- [ ] Tests cover the new or fixed behavior; regression test exists for bugs.
- [ ] Format, lint, type check, tests and build pass (or failures are reported with output).
- [ ] README / PROJECT_RULES / CHANGELOG / ADR updated when behavior, structure or commands changed.
- [ ] Remaining risks and anything not verified are stated in the report.

## Full Review Policy — Ask, Never Auto-Run

A full review (re-reading every changed file against a detailed checklist) costs time. **Never run it on your own.** Run it only when the user asks for it or says yes to your offer.

**1. Size the work first:**

| Size | Typical signals | Full review |
|---|---|---|
| Small | One or two files, a small fix, a text/style tweak, a config value | Do not offer |
| Medium | A new feature, several files, a refactor of one module, a bug touching logic | Offer once |
| Large | Several features or modules, architecture change, data/schema migration, a milestone or release | Offer once |

**2. Offer exactly once per task, at the best moment:**

- **At the start**, when the task is clearly medium or large and you are already clarifying or presenting a plan: add one line asking whether to run a full review when the code is done. If the user says yes, run it automatically at the end and **do not ask again**. If no, do not ask again for this task.
- **At the end**, only if you did not ask at the start (for example, a task that grew from small to medium): add the offer as the last item of the report.

Wording:
- EN: "This is a [medium/large] change. When the code is done, do you want me to re-read all the changes to check they are correct and complete, with nothing extra or missing, and no bugs, logic errors or technical debt?"
- VI: "Đây là thay đổi [vừa/lớn]. Code xong bạn có muốn em rà lại toàn bộ các thay đổi xem đã đúng, đủ, chuẩn chưa, có thừa/thiếu, có bug, lỗi logic hay nợ kỹ thuật nào không?"

**3. Remember the answer.** If the user says they do not want reviews offered (for now, this session, or this project), stop offering. A project can set a standing policy in `AGENTS.md` / `PROJECT_RULES.md` — `Full review: ask` (default), `always for medium/large`, or `never` — and that policy wins.

**4. When the review runs**, follow the `review-changes` skill if installed; otherwise use the Definition of Done and the checklists in `references/`. Report findings by severity and wait for confirmation before fixing.

**Light self-check (not a full review):** before reporting any task, glance once over your own diff for leftovers such as debug prints, unused imports or an obviously missed requirement. Do not re-open files or re-run extra analysis for this; it should take seconds.

## Report Format

End every task with a short report in the user's language:

1. **What changed** — files and behavior, in plain words.
2. **Checks** — each command run and its result.
3. **Not verified / risks** — what you could not check and why.
4. **Suggestions** — up to three optional improvements or open questions (see Two-Way Collaboration).
5. **Full review** — the result if one ran, or the one-time offer if the Full Review Policy calls for it at the end. Nothing for small tasks.
