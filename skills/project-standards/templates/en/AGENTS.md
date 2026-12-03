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

- Re-read your own diff once before reporting; remove debug code and fix obvious gaps.
- Report: what changed, checks run and results, what is not verified, suggestions.
- For anything beyond a trivial edit, ask: "Do you want me to re-read all these changes to check they are correct, complete, with nothing extra or missing, and no bugs, logic errors or technical debt?" Report findings first; fix only after the owner confirms.

## Must Not

- Hard-code or log secrets, tokens, passwords or personal data.
- Import another feature's internals; add to `shared/` anything feature-specific.
- Add a dependency, change architecture, migrate/delete data or break a public contract without asking.
- Delete, skip or weaken tests or lint rules to make checks pass.
- Commit, push, force-push or change repository settings unless asked.
- Touch protected areas without approval: <list protected paths, e.g. auth/, payments/, migrations/>.
