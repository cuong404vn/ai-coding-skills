# Git Workflow

## Contents

1. Commits
2. Branches
3. Solo workflow
4. Team workflow
5. Pull requests and review
6. Versioning and releases
7. Things an agent must never do without asking

## 1. Commits

Use [Conventional Commits](https://www.conventionalcommits.org/):

```text
<type>(<optional scope>): <short summary in imperative mood>

<optional body: why the change was needed, what alternatives were rejected>

<optional footer: Closes #123, BREAKING CHANGE: ...>
```

| Type | Use for |
|---|---|
| `feat` | New user-facing capability |
| `fix` | Bug fix |
| `refactor` | Code change without behavior change |
| `perf` | Performance improvement |
| `test` | Adding or fixing tests |
| `docs` | Documentation only |
| `build` / `ci` | Build system, dependencies, CI config |
| `chore` | Maintenance that fits nothing above |

Rules:
- One logical change per commit; the project builds and tests pass at every commit.
- Summary ≤ 72 characters, no trailing period.
- Never commit secrets, `.env`, build output, `node_modules`, large binaries (use Git LFS or releases).
- Breaking change: `feat!: ...` or a `BREAKING CHANGE:` footer.

## 2. Branches

- `main` is always releasable and deployable.
- Short-lived branches: `feat/<short-name>`, `fix/<issue-or-name>`, `refactor/...`, `docs/...`, `chore/...`.
- Merge or delete branches within days, not months. Rebase or merge `main` in often to avoid big conflicts.
- Tags mark releases: `v1.4.2`.

## 3. Solo Workflow

Even alone, git is your undo button:

1. Branch for anything bigger than a one-line fix.
2. Commit small and often with clear messages.
3. Run the quality gate before merging to `main`.
4. Tag releases and update `CHANGELOG.md`.
5. Push to a remote regularly (backup). Keep CI on — it catches what you forgot.

## 4. Team Workflow

- Protect `main`: no direct pushes, required PR, required review, required green CI, no force-push.
- One person owns a branch; coordinate before touching the same files as someone else.
- `CODEOWNERS` routes reviews to the right people for sensitive areas (auth, payments, infra).
- Agree on merge style (squash merge is a good default: one clean commit per PR).
- Discuss big changes first: open an issue or write an ADR before a large PR.
- Changes to shared contracts (APIs, schemas, config keys) are announced and, if breaking, deprecated before removal.

## 5. Pull Requests and Review

A good PR:
- does one thing and is small enough to review in ~15 minutes (aim < 400 changed lines);
- explains **what** and **why**, how it was tested, and any risk or migration;
- links the issue; includes screenshots for UI changes;
- has CI green before asking for review.

Reviewers check, in order: correctness and security → data safety and contracts → design and ownership → tests → readability. Be specific and kind; separate blocking issues from suggestions (`nit:`).

Use `templates/<lang>/pull_request_template.md`.

## 6. Versioning and Releases

[Semantic Versioning](https://semver.org/) `MAJOR.MINOR.PATCH`:
- `MAJOR` — breaking change for users or integrators;
- `MINOR` — new backward-compatible capability;
- `PATCH` — backward-compatible fix.

Release steps: update `CHANGELOG.md` (Keep a Changelog format) → bump version → tag → build artifacts from CI, not from a developer laptop → write release notes.

## 7. Never Without Explicit Permission

- `git push --force` / rewriting published history;
- deleting branches or tags others may use;
- committing or pushing on the user's behalf when not asked;
- changing branch protection, CI secrets or repository settings;
- bypassing hooks (`--no-verify`) or signing.
