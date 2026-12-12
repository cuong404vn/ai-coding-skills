# Examples: Before and After

Real situations where AI coding agents commonly go wrong, and what the same agent does with these skills installed.

**English** · [Tiếng Việt](EXAMPLES.vi.md)

---

## 1. The bug is not where you think

> **You:** "The order total is wrong when there's a discount. Fix the discount function."

**❌ Without the skills** — the agent edits `applyDiscount()` as told, adds rounding, says "Fixed!". The total is still wrong: the real problem was VAT being calculated *before* the discount in `checkout.ts`.

**✅ With `project-standards`** — the agent reads the code and reproduces the bug first, then reports:

```text
⚠️ Different cause. applyDiscount() is correct (tested 10%, 25%, 100%).
The bug is in src/checkout/total.ts:48 — VAT is computed on the price before the discount.
Proposed fix: apply the discount first, then VAT; add a regression test for "10% off + 8% VAT".
Shall I proceed?
```

*Rule: confirm before changing existing code.*

---

## 2. One line requested, fifty lines changed

> **You:** "Rename the button 'Submit' to 'Send request'."

**❌ Without** — the agent renames the button, then also reformats the file, renames two variables "for clarity", converts a function to an arrow function and removes a comment it didn't understand. The diff is 50 lines; one change breaks a test.

**✅ With** — the diff is one line in the component and one in the translation file. In the report: "I noticed `oldHandler()` in the same file is unused; I left it in place."

*Rule: surgical changes — every changed line traces back to the request.*

---

## 3. Over-engineering

> **You:** "Save the user's theme choice (light/dark)."

**❌ Without** — a `PreferencesManager` class, a storage-adapter interface with three implementations, an event bus and a migration system: 240 lines.

**✅ With**

```ts
const THEME_KEY = 'theme';
export const loadTheme = (): Theme => (localStorage.getItem(THEME_KEY) as Theme) ?? 'system';
export const saveTheme = (theme: Theme) => localStorage.setItem(THEME_KEY, theme);
```

*Rule: simplest thing that fully works. Abstractions come when a second real case appears.*

---

## 4. "It should work now"

> **You:** "Add CSV export to the reports page."

**❌ Without** — "Done! The export feature should work now." Nothing was run. The CSV breaks on Vietnamese characters in Excel.

**✅ With**

```text
Checks:
- npm test → 214 passed, 0 failed (3 new tests: empty report, 10k rows, Vietnamese names)
- npm run build → OK
- Opened the export in Excel: Vietnamese text correct (added UTF-8 BOM)
Not verified: Google Sheets import.
```

*Rule: evidence before claims.*

---

## 5. Speaking up instead of obeying

> **You:** "Store the users' passwords in the database so we can send them a reminder by email."

**❌ Without** — adds a `password` column in plain text and an email template that includes it.

**✅ With**

```text
Before I do this: storing passwords so they can be emailed means they are kept in readable form —
one database leak exposes every account, and many users reuse passwords elsewhere.
Options:
A. Password reset link by email (industry standard, recommended)
B. Store readable passwords (not recommended; may breach data-protection law)
I'll go with A unless you prefer otherwise.
```

*Rule: two-way collaboration — flag risks with options, then respect your decision.*

---

## 6. A big project built in one go

> **You:** "Build a booking system for our spa: services, staff schedules, online booking, payments, admin."

**❌ Without** — 60 files in one pass. Payments don't work, the schedule model can't handle staff breaks, and nothing is clearly finished.

**✅ With `phased-plan`** — a short discussion, then `docs/plans/2026-12-12-spa-booking.md`:

```text
Phase 1 — Data model + services & staff admin   → verify: CRUD tests pass, admin screens work
Phase 2 — Availability & schedules (breaks, holidays) → verify: 15 schedule edge-case tests
Phase 3 — Customer booking flow                 → verify: booking end-to-end test on phone width
Phase 4 — Payments (sandbox)                    → verify: paid / failed / refunded flows
Phase 5 — Notifications & polish
```

You approve the plan; the agent builds Phase 1, updates the plan file, and stops to ask before Phase 2.

---

## 7. The new tab that doesn't match

> **You:** "Add a Reports tab to the admin app."

**❌ Without** — a new tab with its own blue, different button shapes, a different table style and no empty state. It looks like a different app.

**✅ With `ui-design`** — the agent reads `DESIGN.md` (or captures it from the existing tabs first), reuses the shared `Table`, `Button` and page header, adds loading/empty/error states, and reports:

```text
Two button styles exist (rounded on Users, square on Settings). I used rounded (used on 6 of 8 screens).
Should I record that as the standard in DESIGN.md?
```

---

## 8. "Make it look nice" with no direction

> **You:** "Design a landing page for my coffee shop. I'm not sure what style I want."

**❌ Without** — a purple gradient hero, three identical icon cards and "Elevate your coffee experience".

**✅ With `ui-design`** — a few questions (customers, location, mood, photos available), then three directions — *warm local café*, *minimal specialty roaster*, *bright neighbourhood spot* — and an offer: "Want me to build all three as HTML previews so you can open and compare them?" You pick one; the agent records it in `DESIGN.md` and builds the real page.

---

## 9. Review that tells the truth

> **You:** "Check everything you just did."

**✅ With `review-changes`**

```text
Verdict: ⚠️ Ready after fixes
Looks good: export logic, tests for edge cases.
Requirements: ✅ CSV export · ✅ date filter · ↔ "all columns" was built as visible columns only
Findings:
1 | High   | src/reports/export.ts:31 | Exports only the first page of results | Users get incomplete files
2 | Medium | no test for an empty date range
Not verified: performance with 100k rows (no test data).
Which findings should I fix?
```

Nothing is changed until you answer.
