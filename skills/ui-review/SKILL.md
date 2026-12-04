---
name: ui-review
description: Use when the user asks to check, review, audit, critique or test a user interface — a page, screen, component, flow or whole app on web, desktop or mobile — for visual quality, consistency with the project's design system, usability, accessibility, responsiveness, edge cases, layout shift or animation quality; or when the user accepts an offer to review UI work. Also use for Vietnamese requests such as "kiểm tra giao diện", "review UI", "soát lại UI", "audit giao diện", "giao diện có ổn không", "kiểm tra responsive", "kiểm tra trên điện thoại", "có lỗi hiển thị không", "chấm điểm UI", "kiểm tra khả năng truy cập", "test giao diện với dữ liệu dài".
license: MIT
metadata:
  version: "1.0.0"
---

# UI Review

Look at the interface the way a demanding designer, a first-time user and an accessibility tester would — then report what is wrong, how much it matters, and how to fix it. **Report first; fix only what the user confirms.**

Reply in the user's language. Report template: `templates/en/ui-review-report.md` or `templates/vi/ui-review-report.md`.

## Rules

- **Only on request.** Start a review when the user asks for one or accepts an offer. Never start one on your own.
- **No edits during the review.** Findings first; changes only after the user picks which to fix ("fix all", "fix 1, 3, 5", "only P0–P1").
- **Evidence for every finding:** a location (file:line, screen and viewport, or component) and what you observed. If you could not observe it, say so.
- **Grade by user impact**, not by personal taste. Taste notes are allowed but labelled as such and ranked low.
- **Respect the project's decisions.** `DESIGN.md` and recorded decisions are the standard; a deliberate choice is not a defect. Disagree openly as a suggestion, not as a finding.
- **Honest coverage.** List what you checked, what you could not check (no browser, no device, no real data) and what you chose not to judge.
- **No padding.** Do not invent problems to look thorough; say clearly what works well.

## Step 1 — Scope and Mode

Confirm in one line what is being reviewed (screens, flow, component, the latest changes) and pick a mode. If the user did not specify, recommend one.

| Mode | Use when | Covers |
|---|---|---|
| **Quick check** | After a small or medium UI change | Consistency with `DESIGN.md`, states, phone/desktop layout, obvious accessibility issues. Short list, no scores. |
| **Full audit** | Before a release, a redesign, or "is this UI good?" | All dimensions in [references/checklist.md](references/checklist.md) with scores, plus a usability critique using [references/heuristics.md](references/heuristics.md). |
| **Stress test** | "Does it break?", data-heavy screens, i18n | Worst-case content, sizes, zoom, slow network: [references/stress-test.md](references/stress-test.md). |
| **Motion review** | Animations added or feel wrong | Motion section of the checklist: purpose, timing, easing, interruptibility, reduced motion, performance. |

## Step 2 — Gather Context

1. Read `DESIGN.md`, `AGENTS.md` / project rules, and the UI code in scope (components, styles, tokens).
2. Identify users, main tasks and surface type (persuade, operate, read) — from `DESIGN.md` or by asking one short question if unclear.
3. For a review of recent changes, look at the diff and the screens it affects, plus neighbouring screens for consistency.

## Step 3 — Observe

Prefer seeing the real UI over reading code:

- **If a browser or preview tool is available:** run the app and inspect the screens at about 375, 768, 1024 and 1440 px wide (plus 320 px and a very wide screen for a full audit). Use realistic data. Tab through with the keyboard. Check the console for errors and warnings. For a stress test, apply the scenarios in `stress-test.md`. Let animations finish before judging screenshots.
- **If not:** review from code and state clearly in the report that the visual result was not verified in a browser.
- Judge the overall impression and usability **first**, before running mechanical checks (contrast tools, linters), so the checklist does not anchor your judgment.

## Step 4 — Evaluate

Go through the relevant parts of [references/checklist.md](references/checklist.md):

1. **Consistency** with `DESIGN.md` and neighbouring screens (tokens, components, spacing, copy terms).
2. **Hierarchy and usability** — is the main task obvious and easy? (full audit: heuristics and personas).
3. **Accessibility** (WCAG 2.2 AA).
4. **Responsive and robustness** (sizes, zoom, long content, edge data).
5. **States and content** (loading, empty, error, disabled; copy quality; formatting).
6. **Performance and motion** (layout shift, image and font loading, animation quality).

For a full audit, also answer the **specificity question**: could another product use this screen unchanged? If yes, note what makes it generic.

## Step 5 — Report and Stop

Use the report template. In short:

1. **Verdict:** ✅ Ready · ⚠️ Ready after fixes · ❌ Needs rework — with one sentence why.
2. **Scores** (full audit only): each dimension 0–4, total out of 24, with the band.
3. **What works well** — brief, specific.
4. **Findings table**, most severe first:

| # | Severity | Dimension | Location | Problem (observed) | Impact on users | Suggested fix |
|---|---|---|---|---|---|---|

   Severity:
   - **P0 Blocker** — a user cannot complete a main task, content is unreadable or inaccessible, data is lost or wrong, the layout is broken on a common device.
   - **P1 High** — a serious usability or accessibility problem, clear inconsistency with the design system on a main screen, broken state (missing error/empty/loading).
   - **P2 Medium** — friction, weaker hierarchy, minor inconsistency, edge-case breakage.
   - **P3 Low** — polish, taste notes, small cleanups.

5. **Coverage** — what was checked and how (browser / code only, viewports, data), what was not verified, what was intentionally not judged.
6. **Questions** — up to three decisions only the user can make (for example "keep two button styles or unify?").
7. Ask: **"Which findings should I fix?"** — then stop.

## Step 6 — Fix After Confirmation

1. Fix only the confirmed findings, highest severity first, using `DESIGN.md` tokens and existing components (follow `ui-design` if installed).
2. If a fix needs a new token or a design decision, propose it before applying it, and record it in `DESIGN.md` once agreed.
3. Re-check each fixed item the same way it was found (same viewport, same data), and run the project's checks.
4. Report: each finding → fixed / skipped (why); what is still not verified. Record P3 items not fixed as follow-ups instead of fixing them unasked.
