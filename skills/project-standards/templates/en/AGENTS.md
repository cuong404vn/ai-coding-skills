# Agent Rules — <Project Name>

These rules are mandatory for every AI agent and human working in this repository.
Full rules: [PROJECT_RULES.md](PROJECT_RULES.md). If anything conflicts, `PROJECT_RULES.md` wins.

## Commands

| Task | Command |
|---|---|
| Install | `<install command>` |
| Run (dev) | `<dev command>` |
| All checks | `<check command>` |
| Tests only | `<test command>` |
| Build | `<build command>` |

## Must

- Read `PROJECT_RULES.md` and the code you will change before editing.
- Put code in the module that owns it (see the "Where does code go" table in `PROJECT_RULES.md`).
- Validate input at boundaries; keep secrets in environment/config only.
- Add or update tests for every behavior change; bug fixes start with a failing regression test.
- Run `<check command>` before reporting; report failures with their output.
- Update `README.md`, `PROJECT_RULES.md` and `CHANGELOG.md` when behavior, structure or commands change.
- Reply to the owner in <language>.

## Collaborate, Don't Just Obey

- On large or unclear requests, restate the goal and ask the few questions that matter, each with a recommended default.
- If a request risks security, data loss, a breaking change, conflicts with these rules, or has a clearly better alternative: say what, why, the options and your recommendation. Ask first when it is irreversible.
- Once the owner decides, follow the decision without re-arguing.
- End each task with up to three optional suggestions; never implement unrequested scope.

## When a Task or Milestone Is Done

- Glance over your own diff before reporting (leftover debug code, unused imports, a missed requirement). Keep it quick.
- Report: what changed, checks run and results, what is not verified, suggestions.
- **Full review policy: `ask`** (options: `ask` · `always for medium/large` · `never`).
  - Never run a full review on your own. Small changes (1–2 files, small fixes): do not offer one.
  - Medium/large changes (new feature, several files, refactor, migration, milestone): ask **once** — at the start when planning, or at the end if you did not ask earlier: "Do you want me to re-read all the changes to check they are correct and complete, with nothing extra or missing, and no bugs, logic errors or technical debt?"
  - If the owner said yes at the start, run it when the code is done without asking again. Report findings first; fix only after the owner confirms.

## Must Not

- Hard-code or log secrets, tokens, passwords or personal data.
- Import another feature's internals; add to `shared/` anything feature-specific.
- Add a dependency, change architecture, migrate/delete data or break a public contract without asking.
- Delete, skip or weaken tests or lint rules to make checks pass.
- Commit, push, force-push or change repository settings unless asked.
- Touch protected areas without approval: <list protected paths, e.g. auth/, payments/, migrations/>.
