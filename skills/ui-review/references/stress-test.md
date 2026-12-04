# Stress Test

Interfaces look perfect with perfect demo data. A stress test feeds them the worst plausible reality and records what breaks.

## 1. Map the Fields

List every piece of data the screen shows: field, source, and its real limits (database column length, API maximum, user input limits). Unknown limits: ask or assume generously and say so.

## 2. Build Worst-Case Data

Create plausible but extreme values (never real personal data). Inject them where the data enters the UI — a mock API response, a fixture, a seed, or a dev-only toggle — not by editing styles.

| Category | Examples |
|---|---|
| Names | Very long full names ("Nguyễn Thị Phương Thảo Hoàng Minh Châu"), single-letter names, names with diacritics and apostrophes |
| Text | Long titles without spaces, URLs, long file names (`bao-cao-tai-chinh-quy-4-nam-2026-ban-chinh-thuc-v12.xlsx`), emoji, multi-line descriptions, Vietnamese translations that are 30–40 % longer |
| Emails and IDs | Very long emails, UUIDs, order numbers |
| Numbers | 0, negative, 1,234,567,890 VND, many decimals, percentages over 100 % |
| Dates and time | Today, years ago, future dates, different time zones, "just now" |
| Collections | Empty, exactly one, 2–3, 1,000+ items, deeply nested items |
| Media | Missing image, very tall or very wide image, slow-loading image |
| Optional fields | All empty; all filled |
| States | Permission denied, expired session, offline, server error, slow response (3–10 s) |

If the project allows, propose a dev-only switch (for example `?data=worst`, `?data=empty`, `?data=one`, `?data=many`) so the cases can be re-checked later. Ask before adding it; it must never ship to production users.

## 3. Environments

Check each scenario at:

- 320 px, 375 px, 768 px, 1024 px, 1440 px and a very wide screen;
- 200 % browser zoom and large system text;
- light and dark themes;
- slow network (throttled) and cold cache;
- keyboard only;
- right-to-left only if the product supports RTL languages.

## 4. What to Look For

| Symptom | Typical cause | Typical fix |
|---|---|---|
| Text overflows its box or overlaps | Fixed widths, missing `min-width: 0` on flex children | Allow wrapping, `min-width: 0`, `overflow-wrap: anywhere` |
| Layout pushed sideways, horizontal scroll | Long unbroken strings, fixed-width tables | Wrap or truncate per field; scroll tables inside their container |
| Avatars or icons squashed | Flex shrink | `flex-shrink: 0` |
| Important text cut off (names, amounts) | Truncation applied blindly | Wrap identifiers, never truncate numbers or dates, show full value on hover/focus |
| Content jumps while loading | No reserved space for images, async content, errors | Fixed aspect ratios, skeletons with real dimensions, reserved error space |
| Button changes width when label changes | Label swap during loading | Reserve width or stack labels in one grid cell |
| Empty list shows a blank area | No empty state | Helpful empty state with next action |
| 1,000 items freeze the page | No pagination or virtualization | Paginate or virtualize |
| Wrong number formats | Manual formatting | Locale-aware formatting (`Intl`) |

## 5. Report

Use severity labels in the findings table:

- **Broken** (usually P0–P1): content unreadable, overlapping, inaccessible or wrong.
- **Ugly** (usually P2): works, but looks careless (misaligned, awkward truncation, uneven heights).
- **Fragile** (usually P2–P3): fine now, but one step from breaking (no limits, hard-coded widths).

Also list **what held up** — the cases that already work well — and **decisions for the user** (for example "wrap or truncate customer names in the table?"). Then stop and ask which findings to fix.
