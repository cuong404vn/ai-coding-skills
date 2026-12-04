# Debugging

Find the cause before changing code. Guess-and-patch fixes create new bugs and hide the real one.

## 1. Reproduce

- Get a reliable reproduction: exact steps, input, environment, and the observed versus expected result.
- Shrink it to the smallest case that still fails (a test, a script, a single request).
- If it cannot be reproduced, collect more evidence (logs, error reports, user steps, versions) instead of guessing. Report to the user what you tried.

## 2. Gather Evidence

- Read the full error message and stack trace; note the first frame in the project's own code.
- Check what changed recently (`git log`, `git diff`, dependency updates, config, data).
- In systems with several layers (UI → API → service → database, or app → queue → worker), log or inspect what enters and leaves each layer to find where correct data turns wrong.
- Compare with a working case: a similar feature that works, an older version, another environment.

## 3. One Hypothesis at a Time

- State it explicitly: "X causes the bug because Y."
- Design the smallest experiment that would prove or disprove it.
- Change one thing at a time; revert experiments that did not confirm the hypothesis.
- When confirmed, you have the root cause — report it to the user with `file:line` and the evidence before fixing (see "Confirm Before Changing Existing Code").

## 4. Fix

- Write a regression test that fails for the same reason the bug happens.
- Apply the smallest fix at the root cause, not where the symptom appears.
- Re-run the original reproduction and the full test suite.
- Look for the same mistake elsewhere (same pattern, copied code) and report — do not silently fix unrelated places.

## 5. When Fixes Keep Failing

After **three** attempted fixes that did not solve the problem, stop patching:

- Summarize what was tried and what each attempt showed.
- Question the assumptions: is the design itself wrong (shared mutable state, wrong boundary, race condition, wrong data model)?
- Discuss with the user before trying more — the right fix may be a design change, which is a larger decision.

## 6. Red Flags

- "Let me just try…" without a hypothesis.
- Several changes at once, then "it works now" without knowing which one helped.
- Catching and ignoring the error to make it disappear.
- Adding a delay or retry to hide a timing problem without understanding it.
- Fixing the test instead of the code (unless the test is proven wrong — say so explicitly).
