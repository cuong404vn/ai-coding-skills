# UI Review Checklist

Six dimensions. For a quick check, scan the starred (★) items; for a full audit, go through everything relevant and score each dimension 0–4.

## Scoring (full audit)

| Score | Meaning |
|---|---|
| 4 | Excellent — no meaningful issues |
| 3 | Good — only minor (P2–P3) issues |
| 2 | Acceptable — several P2 or one P1 |
| 1 | Poor — multiple P1 issues |
| 0 | Failing — any P0 in this dimension |

Total out of 24: **21–24** excellent · **17–20** good · **12–16** acceptable · **7–11** poor · **0–6** failing.

Each score comes with the one or two findings that would raise it by a point.

## 1. Consistency

- ★ Colors, font sizes, spacing, radii, shadows and durations come from `DESIGN.md` tokens; no stray hard-coded values.
- ★ Components reuse the shared ones (no near-duplicate buttons, inputs, cards).
- ★ The screen matches its neighbours: same layout shell, page header pattern, spacing rhythm, icon set and sizes.
- Same action looks and is labelled the same everywhere; one term per concept.
- Variants are used for their documented purpose (one primary button per view, danger only for destructive actions).
- Dark theme (if any) is consistent with light theme in structure and meaning.

## 2. Hierarchy and Usability

- ★ The main purpose and main action of the screen are obvious within a few seconds.
- ★ Visual hierarchy guides the eye: one clear focal point, then secondary content; headings differ clearly from body.
- Related things are grouped; unrelated things are separated; alignment is consistent.
- Navigation: users know where they are and how to go back; current location is highlighted.
- Choices are manageable (about four options or fewer per decision point, or well grouped); progressive disclosure for advanced settings.
- Common tasks need few steps; frequent actions have shortcuts on desktop.
- Destructive actions are confirmed or undoable; irreversible ones say so.
- See `heuristics.md` for the full critique.

## 3. Accessibility (WCAG 2.2 AA)

- ★ Text contrast ≥ 4.5:1 (large text ≥ 3:1); controls, icons and focus indicators ≥ 3:1 — in every theme and state.
- ★ Every interactive element is reachable and operable by keyboard, in a logical order, with a clearly visible focus indicator that is not hidden by sticky headers.
- ★ Every input has a visible label; errors are announced and linked to their field.
- Semantic HTML: real buttons and links, headings in order, landmarks, lists, tables with headers.
- Images have meaningful alt text (empty alt for decorative ones); icon-only buttons have accessible names.
- Color is never the only signal (status, errors, required fields, charts).
- Touch targets at least 24×24 px (WCAG minimum), 44×44 px recommended; enough spacing between them.
- Dialogs trap focus, close with Escape, and return focus to the trigger.
- Content works at 200 % zoom and with larger system text; zoom is not disabled.
- `prefers-reduced-motion` is respected; nothing flashes more than three times per second.
- Dragging actions have a non-drag alternative; authentication does not rely only on memory puzzles.
- Language is set (`lang="vi"` / `lang="en"`), so screen readers pronounce text correctly.

## 4. Responsive and Robustness

- ★ No horizontal page scroll and no overlapping or cut-off content from 320 px to wide screens.
- ★ Layout adapts sensibly at each breakpoint (navigation collapses, tables scroll in their container or stack, images resize).
- Long names, long words, long translations (Vietnamese) and large numbers do not break the layout (see `stress-test.md`).
- Empty, one-item and many-item lists all look intentional.
- Touch devices: no hover-only features; inputs are at least 16 px to avoid automatic zoom; safe areas respected.
- Desktop apps: window resizing, high-DPI scaling (125–150 %) and OS light/dark work.

## 5. States and Content

- ★ Loading, empty, error and success states exist and are helpful; disabled states are readable and explained.
- ★ Interactive states (hover, focus-visible, active, selected) are present and distinct.
- Forms: validation timing is friendly, errors say how to fix, entered values are kept, success is shown only after it really succeeded.
- Copy: specific button labels (verb + object), plain language, consistent terms, no placeholder or lorem ipsum, no invented testimonials or metrics.
- Formatting: numbers, currency, dates and plurals localized; truncation chosen per field with the full value reachable.
- Feedback appears within about 100 ms of an action; long operations show progress.

## 6. Performance and Motion

- ★ No visible layout shift while loading or after interactions (images and embeds have reserved space, fonts do not cause jumps, errors do not push content unexpectedly).
- Images are appropriately sized and compressed; below-the-fold content is lazy-loaded.
- Fonts: only the weights used are loaded; fallback is close in size.
- Interactions feel instant on a mid-range phone; long lists are virtualized.
- **Motion:**
  - Each animation has a purpose (feedback, spatial continuity, state change); frequently repeated interactions are not slowed by animation.
  - Durations fit (most UI under 300 ms; exits faster than entrances); easing is ease-out or ease-in-out, not ease-in, no bounce in product UI.
  - Only `transform` and `opacity` animate (no `transition: all`, no layout properties).
  - Animations can be interrupted and reversed smoothly; nothing starts from `scale(0)`.
  - Content is visible without waiting for animations; reduced-motion users get a calm alternative.
  - No jank (dropped frames) when animating on a throttled CPU.
- For motion reviews, finish with a clear **keep / reduce / remove** recommendation per animation.

## Generic-Look Check (full audit)

- Could another product use this screen unchanged?
- Any of the patterns in `ui-design` → `references/anti-patterns.md` (default purple gradients, identical icon-card grids, gradient text, decorative glass, vague "Learn more" buttons, invented metrics)?
Report these as P2–P3 unless they hurt usability.
