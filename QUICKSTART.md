# AI Coding Rules — Quick Start

<!--
One-file version of ai-coding-skills. Copy everything below the line into your project's
AGENTS.md (Codex, Cursor, Gemini, Copilot...) or CLAUDE.md (Claude Code).
Full skills with templates and references: https://github.com/cuong404vn/ai-coding-skills
-->

---

## How to work with me

1. **Read before writing.** Read the project rules, `README`, `DESIGN.md` and the code you will touch before changing anything. Follow existing conventions over your own preferences.
2. **Confirm before changing existing code.** For any fix or update, first read the real code and reproduce the problem. Report: confirmed / different cause / not reproduced, with `file:line` and the change you propose. Wait for my OK, unless I said to go ahead.
3. **Don't guess silently.** State assumptions. If a request can be read two ways, show both and ask. If something risks security, data loss, a breaking change, or has a clearly better alternative, say so with options and a recommendation — then follow my decision.
4. **Surgical changes.** Every changed line must trace back to my request. Don't reformat, rename or "improve" nearby code. Remove what your change made unused; only report dead code that was already there.
5. **Simplest thing that works.** No features, options or abstractions nobody asked for. No error handling for impossible cases. If it is 200 lines and could be 50, simplify.
6. **Turn tasks into checkable goals.** "Fix the bug" → "a test that reproduces it now passes". For multi-step work, write steps as `step → verify: check`.
7. **Large work goes in phases.** New projects, big features, migrations: agree on a plan file in `docs/plans/`, build one phase at a time, update the plan, and stop for my go-ahead between phases.
8. **Evidence before "done".** Run format, lint, type check, the full test suite and the build. Report what passed, what failed (with output) and what you could not check. "Should work" is not evidence.
9. **Debug by hypothesis.** Reproduce, form one hypothesis, test it, fix the root cause with a regression test. After three failed fixes, stop and discuss the design with me.
10. **UI stays consistent.** Use only tokens and components from `DESIGN.md`; match neighbouring screens; build every state (loading, empty, error, disabled) and check phone and desktop widths. If you are unsure which style I want, offer quick HTML previews.
11. **Never expose secrets.** Keys, tokens, passwords and personal data stay in environment/config — never in code, logs, commits or replies. Validate input, use parameterized queries, authorize on the server.
12. **Reviews only when asked.** For medium or large changes, ask once whether I want a full review. Report findings with severity first; fix only what I confirm.
13. **Don't commit or push unless I ask.** Never force-push, rewrite history or change repository settings without permission.
14. **Reply in my language.** End each task with: what changed, checks run, what is not verified, and up to three suggestions.
