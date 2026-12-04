# Components and States

What every component and screen must handle. Use the project's existing components first; extend them rather than creating parallel versions.

## Contents

1. Interactive states
2. Data states
3. Forms
4. Navigation and overlays
5. Tables and lists
6. Feedback
7. Content formatting and truncation
8. Stress cases

## 1. Interactive States

Every interactive element defines:

| State | Notes |
|---|---|
| Default | |
| Hover | Only on devices that hover: wrap in `@media (hover: hover) and (pointer: fine)` so touch devices do not get stuck hover styles |
| Focus-visible | Clearly visible ring (2–3 px, contrast ≥ 3:1), never removed without a replacement; not animated |
| Active / pressed | Immediate feedback, for example a slight scale (about 0.97) or darker shade |
| Selected / checked | Distinct from hover; not color alone |
| Disabled | Visibly inactive but readable; explain why if it is not obvious; avoid disabling the submit button before the user tries |
| Loading | Keep the element's size stable (label changes such as "Save" → "Saving…" must not resize the button); prevent double submission |
| Error | Message near the element, linked for assistive tech |

Touch targets: at least 44×44 px (iOS 44 pt, Android 48 dp), with at least 8 px between adjacent targets. The hit area may extend beyond the visible shape.

## 2. Data States

Every view that shows data handles:

- **Loading:** skeletons shaped like the real content (ideally the real component in a loading mode) for waits over about 300 ms; spinners only for small inline actions. Keep previous data visible while refetching.
- **Empty:** explain what will appear here and offer the next action ("No invoices yet — Create invoice"). Distinguish "nothing yet", "no results for this filter" and "no permission".
- **Error:** say what happened in plain words, what the user can do, and offer retry; never show raw error codes or stack traces.
- **Partial / offline / stale:** show what is available and mark what is missing or outdated.
- **Success:** confirm completed actions in proportion to their importance (inline change, toast, or confirmation page).

## 3. Forms

- Visible label for every field (placeholder is not a label); hint text below the label when format matters.
- Group related fields; one column for most forms; logical tab order.
- Correct input types and attributes: `type`, `inputmode`, `autocomplete`, `enterkeyhint`; input font at least 16 px on mobile to avoid zoom-on-focus.
- Validate on blur or on submit, not on every keystroke while the user is still typing; re-validate on change once a field has shown an error.
- Errors: inline next to the field (linked with `aria-describedby`), plus a summary at the top for long forms with focus moved to it; reserve space so errors do not push the layout around.
- Keep entered values after an error; never clear the form.
- Allow paste (including passwords and one-time codes); accept forgiving formats (spaces in phone numbers, different date separators) and normalize them.
- Handle IME composition: do not submit on Enter while a Vietnamese/Asian input method is composing.
- Required vs. optional clearly marked; mark the minority.
- Warn before losing unsaved changes; show success only after the server confirms.
- Destructive actions need confirmation that names the thing being deleted; prefer undo where possible.

## 4. Navigation and Overlays

- The user always knows where they are (active state in nav, page title, breadcrumbs for deep hierarchies) and how to get back.
- Back navigation restores scroll position, filters and tab state.
- Every important state has a URL (deep links) in web apps.
- Prefer inline expansion, side panels or new pages before modals. Modals for short, focused tasks only; trap focus, close on Escape, return focus to the trigger.
- Menus, popovers and tooltips must escape clipping containers (portal / native `dialog` / `popover`).
- Tooltips are supplementary; never put essential information only in a tooltip, and make them reachable by keyboard.

## 5. Tables and Lists

- Tables for comparable data; cards for heterogeneous content; lists for simple sequences.
- Right-align numbers, use tabular figures, keep units in the header.
- Sticky header for long tables; horizontal scroll inside the table container (not the page) on small screens, or a stacked card layout for mobile.
- Sorting, filtering and pagination state visible and reversible; show result counts.
- Virtualize long lists (several hundred rows and up).
- Bulk actions appear only when items are selected and show how many are selected.

## 6. Feedback

- Four kinds: status (what is going on), success, warning, error — each with consistent color, icon and placement.
- Toasts for transient confirmations that need no action; never for errors that require action. Keep them out of the way, allow dismissal, and avoid stacking many.
- Respond to every action within about 100 ms (even if only a pressed state), show progress for anything over about 1 s.

## 7. Content Formatting and Truncation

- Format numbers, currency, dates and plurals with the locale APIs (`Intl.NumberFormat`, `Intl.DateTimeFormat`, `Intl.PluralRules`). Vietnamese: `vi-VN`, currency `VND` without decimals, dates usually `dd/MM/yyyy`.
- Relative time ("5 minutes ago") for recent events; switch to an absolute date after about a week; show the exact time on hover or focus.
- Decide truncation per field:
  - Wrap anything the user needs to identify an item (names, titles in lists can clamp to 2 lines).
  - Truncate the end of secondary metadata.
  - Truncate the middle of file names, emails, paths and IDs (keep the extension or the end).
  - Never truncate numbers, money or dates.
  - Provide the full value on hover/focus or detail view.
- Avoid layout breaking on long unbroken strings: `overflow-wrap: anywhere` on user content; `min-width: 0` on flex children that contain text; `flex-shrink: 0` on avatars and icons.
- Button labels are a verb plus an object ("Create invoice", "Tạo hóa đơn"), not "OK", "Submit" or "Learn more".

## 8. Stress Cases

Design and test with worst-case content, not the perfect demo data:

- Very long names, titles, emails and words; Vietnamese text with diacritics; mixed-language text.
- Very large and very small numbers, negative values, zero.
- Empty lists, exactly one item, and thousands of items.
- Missing images and missing optional fields.
- Narrow screens (320 px), wide screens, 200 % browser zoom, large system font size.
- Slow network and failing requests.
