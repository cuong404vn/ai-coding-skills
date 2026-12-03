# Review Checklist

Detailed questions per category. Skip sections that do not apply to the change.

## Contents

1. Correct
2. Complete
3. Up to standard
4. Extra
5. Missing
6. Bugs
7. Logic errors
8. Security and data
9. Technical debt
10. Whole-change view

## 1. Correct (đúng)

- Does each change match the requirement and the agreed decisions, not an earlier or imagined version?
- Are calculations, conditions, formats, units, timezones and rounding right?
- Do UI texts, messages and labels say the right thing in the right language?
- Do renamed or moved things still work everywhere they are used (search all references)?

## 2. Complete (đủ)

- Every item in the requirement checklist is delivered.
- Empty, loading, error and permission-denied states are handled where there is a UI.
- New config keys are in `.env.example` and the config schema.
- Database/persisted format changes have a migration and a default for old data.
- Tests exist for new behavior and regression tests for fixed bugs.
- README / PROJECT_RULES / CHANGELOG updated if behavior, structure or commands changed.
- Old code paths replaced by the change are removed or redirected, not left half-alive.

## 3. Up to Standard (chuẩn)

- Code is in the module that owns it; dependency direction respected; no new import cycles.
- Follows existing patterns of the project instead of inventing a parallel one.
- Naming is clear and consistent with the codebase.
- Functions and files stay within reasonable size; no new responsibility added to an oversized file.
- Errors are typed/categorized, not swallowed; logs are structured and contain no secrets.
- Formatter and linter clean.

## 4. Extra (thừa)

- Leftover `console.log`/`print`/debug flags, temporary files, test data.
- Unused imports, variables, functions, files, dependencies.
- Commented-out code.
- Changes unrelated to the request (formatting churn in untouched files, drive-by refactors).
- Abstractions, options or configurability nobody asked for and nothing uses.
- Duplicate implementations of something that already exists in the codebase.

## 5. Missing (thiếu)

- Input validation at boundaries.
- Authorization checks on new endpoints/actions.
- Error handling for external calls (timeouts, failures, retries where safe).
- Cleanup of resources (files, connections, listeners, timers, subscriptions).
- Accessibility basics for new UI (labels, keyboard, contrast) when relevant.
- Logging for important events and failures.

## 6. Bugs

- Null/undefined/None/empty collections not handled.
- Off-by-one, wrong boundaries (`<` vs `<=`), wrong indexes.
- Wrong types or implicit conversions (string vs number, int vs float, money as float).
- Async: missing `await`, unhandled promise rejections, fire-and-forget without error handling.
- Broken imports/paths, case-sensitive file names, Windows vs Unix path issues.
- Resource leaks, infinite loops, unbounded growth (lists, caches, retries).
- Copy-paste errors: wrong variable reused from a copied block.

## 7. Logic Errors

- Conditions inverted or incomplete; `switch`/`if` chains missing a case or a default.
- Operations in the wrong order (validate after save, notify before commit).
- State not updated or updated twice; stale cache; UI not refreshed after change.
- Race conditions: concurrent requests, double-click submits, parallel jobs on the same record.
- Idempotency: retries or repeated calls create duplicates or double charges.
- The same rule implemented differently in two places (frontend vs backend, two services).
- Behavior on partial failure: is the system left consistent?

## 8. Security and Data

- No secrets, tokens or personal data in code, logs, tests or commits.
- Queries parameterized; no shell/eval/path building from input.
- Object-level authorization (user can only access their own records).
- File paths stay inside allowed directories; uploads validated.
- No destructive operation on user data without confirmation or backup.
- Persisted formats and public APIs stay backward compatible, or are versioned and migrated.
- New dependencies are maintained, licensed compatibly, and not vulnerable.

## 9. Technical Debt

- Duplication that should be extracted (third copy, or one bug needing two fixes).
- Hacks, workarounds or magic values without explanation.
- `TODO`/`FIXME` without owner or issue.
- Tight coupling: a feature reaching into another's internals; UI holding business rules.
- Hard-coded values that belong in config.
- Missing tests around complex logic that will be risky to change later.
- Files or functions that grew past review thresholds.

For each debt item, say whether it should be fixed now (cheap, related) or recorded for later (with a suggested issue title).

## 10. Whole-Change View

- Does the change as a whole make sense, or is it a patch on top of a patch?
- Is there a simpler way to achieve the same result?
- What will the next developer misunderstand when reading this?
- What is the riskiest part, and is it tested?
