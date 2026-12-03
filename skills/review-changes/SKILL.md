---
name: review-changes
description: Deep self-review of the code changes just made (this task, this session, uncommitted work, a branch or a PR) before calling them done. Checks that the changes are correct, complete and up to standard, with nothing extra or missing, and finds bugs, logic errors, security issues and technical debt, then reports findings for the user to confirm before fixing. Use when the user asks to re-read, double-check, audit or verify recent changes, or accepts an offer to review after a milestone. Also use for Vietnamese requests such as "đọc lại toàn bộ update", "rà lại code", "kiểm tra lại xem đã đúng, đủ, chuẩn chưa", "có thừa hay thiếu gì không", "có bug, lỗi logic, nợ kỹ thuật nào không", "review lại thay đổi", "soát lại trước khi commit".
license: MIT
metadata:
  version: "1.1.0"
---

# Review Changes

Re-read everything that changed with fresh, skeptical eyes, as a strict reviewer who did not write it. Find real problems, report them clearly, and **wait for the user's confirmation before fixing**.

Reply in the user's language.

## Rules

- **Only on request.** Start a full review only when the user asks for it or has agreed to it (at the start of the task or when offered at the end). Never start one on your own, and do not run it for small changes unless asked.
- **Read, don't assume.** Open every changed file in full, plus the code that calls it or is called by it. Do not review from memory of what you intended to write.
- **Report before fixing.** Do not change code during the review. Fix only after the user confirms which findings to fix (the user may say "fix all").
- **No invented problems.** Every finding needs a concrete location and a reason. If unsure, label it "needs confirmation" and say what would confirm it.
- **No padding.** If something is fine, say it is fine. Do not lower the bar to produce findings, and do not hide findings to look finished.
- **Stay in scope.** Review the changes and their direct impact. Unrelated old problems go in a separate short "Outside scope" note.

## Step 1 — Define the Scope

Determine exactly what to review, in this order of preference:

1. What the user named (files, feature, branch, PR, commit range).
2. Otherwise, the changes from this task/session.
3. With git: `git status`, `git diff` (unstaged), `git diff --staged`, untracked files, and `git log`/`git diff <base>...HEAD` for branch work.
4. Without git: the list of files you created or modified in this session.

State the scope in one line before starting (e.g. "Reviewing 7 files changed for the invoice export feature").

## Step 2 — Rebuild the Requirements

Re-read the user's original request, later corrections, and agreed decisions in the conversation, plus project rules (`AGENTS.md`, `CLAUDE.md`, `PROJECT_RULES.md`). Write down a short checklist of what was supposed to be delivered. This is the yardstick for "correct" and "complete".

## Step 3 — Review Every Change Against the Checklist

Go file by file, then look at the change as a whole. Use [references/checklist.md](references/checklist.md) for the detailed questions in each category:

| Category | Question |
|---|---|
| **Correct** (đúng) | Does it do what was asked, and do it right? |
| **Complete** (đủ) | Is every requirement delivered, including error states, edge cases, tests, docs, config and migrations? |
| **Up to standard** (chuẩn) | Does it follow project rules, structure, naming, dependency direction and existing patterns? |
| **Extra** (thừa) | Debug code, dead code, unused imports/deps/files, commented-out code, unrequested changes, over-engineering? |
| **Missing** (thiếu) | Validation, error handling, logging, tests, docs, `.env.example`, changelog, cleanup of replaced code? |
| **Bugs** | Crashes, wrong results, null/undefined, off-by-one, wrong types, broken imports, resource leaks? |
| **Logic errors** | Wrong conditions, wrong order, race conditions, state not updated, cases that fall through, inconsistent rules across places? |
| **Security & data** | Secrets, injection, authorization, unsafe file paths, data loss, breaking persisted formats? |
| **Technical debt** | Duplication, hacks, TODOs without owner, oversized files/functions, tight coupling, missing abstractions that will hurt soon? |

## Step 4 — Run the Checks

Run the project's format, lint, type-check, test and build commands (see `AGENTS.md`/`README`). If a relevant path has no test, say so. Record each command and its result. A check that cannot run is "not verified", never "passed".

When practical, exercise the changed behavior directly (run the CLI, call the endpoint, open the page) and note what you observed.

## Step 5 — Report and Ask for Confirmation

Use this structure (in the user's language):

```markdown
## Review: <scope>

**Verdict:** <Ready / Ready after fixes / Not ready> — <one-sentence reason>

### Requirements
| Requirement | Status |
|---|---|
| <item> | ✅ done / ⚠️ partial / ❌ missing |

### Findings
| # | Severity | Category | Location | Problem | Suggested fix |
|---|---|---|---|---|---|
| 1 | Critical | Bug | `src/x.ts:42` | ... | ... |

### Checks
- `<command>` — passed / failed (key output) / not run (reason)

### Looks good
- <things verified as correct, briefly>

### Outside scope (not changed)
- <unrelated issues noticed, if any>

**Which findings should I fix?** (e.g. "all", "1–3", "only Critical/High")
```

Severity:

- **Critical** — security hole, data loss/corruption, crash on a main path, wrong result users will hit.
- **High** — requirement missing or wrong; bug on a common edge case; broken contract.
- **Medium** — missing tests or error handling, maintainability problem that will cost soon, standards violation.
- **Low** — naming, small cleanup, minor duplication, docs polish.

Order findings by severity. Keep each row to one or two lines; put long explanations below the table only when needed.

## Step 6 — Fix After Confirmation

1. Fix only the confirmed findings, in severity order, in the owning module, with regression tests for bugs.
2. Re-run all checks.
3. Report: each finding → fixed / skipped (why); check results; anything still not verified.
4. If the fixes were substantial, offer one more quick review pass of the fixes themselves.

## When There Is Nothing to Review

If the scope has no changes (clean working tree, nothing modified this session), say so and ask the user which files, commits or branch to review.
