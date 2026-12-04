# Motion

Animation is a tool for understanding, not decoration. Zero animation is a valid, often correct, outcome.

## 1. Should It Animate?

Ask two questions:

**How often will the user see it?**

| Frequency | Rule |
|---|---|
| Hundreds of times a day (typing, keyboard shortcuts, list navigation, command palettes) | No animation |
| Many times a day (menus, tabs, toggles) | Very short and subtle, or none |
| Occasionally (dialogs, drawers, page changes) | Standard motion |
| Rarely (onboarding, first success, celebration) | Room for a richer moment |

**What job does it do?** Valid jobs: confirm an action (feedback), show where something came from or went (spatial continuity), show a state change, soften an abrupt change, explain a concept, or a rare moment of delight. If it has no job, do not animate.

Content the user is reading or working with never moves for style.

## 2. Timing

| Interaction | Duration |
|---|---|
| Press / hover feedback | 100–160 ms |
| Tooltip, small popover | 125–200 ms |
| Dropdown, menu, tab indicator | 150–250 ms |
| Dialog, drawer, sheet, page transition | 200–400 ms (up to 500 ms for large sheets) |
| Rare focal entrance (marketing) | 400–800 ms |

- Keep most UI motion under 300 ms. Operate surfaces (apps, dashboards): 150–250 ms and no page-load choreography.
- Exits are faster than entrances (about 60–75 % of the entrance duration).
- Reuse the project's motion tokens; record new ones in `DESIGN.md`.

## 3. Easing

- Entering or appearing: ease-out (fast start, gentle stop).
- Moving within the screen: ease-in-out.
- Hover and color changes: a simple ease.
- Never ease-in for UI (it feels sluggish at the start).
- Avoid bounce and elastic curves in product UI; use springs only for direct manipulation (drag, swipe) and keep bounce low.
- A good default ease-out: `cubic-bezier(0.22, 1, 0.36, 1)` or the project's own.

## 4. Craft

- Animate `transform` and `opacity`. Avoid animating layout properties (width, height, top, left, margin) except with techniques built for it; never use `transition: all`.
- Do not scale from 0: start around 0.95 with opacity 0, so elements appear to grow from somewhere real.
- Set `transform-origin` toward the trigger for menus and popovers; centered for dialogs.
- Make motion interruptible: use transitions or springs that can reverse from the current position, not fixed keyframes, for anything the user can toggle quickly.
- Stagger lists lightly (about 30–50 ms per item, total under about 300 ms) and only for occasional entrances, never for frequently updated lists.
- Content is visible by default; animation enhances an already-visible state. Never hide content until a script or scroll trigger runs.
- Keep `will-change` for elements that actually animate, and remove it afterwards.
- Anything that moves for more than about 5 seconds needs a way to pause it.

## 5. Reduced Motion

Respect `prefers-reduced-motion: reduce` with a real alternative, not a global kill switch:

- Remove movement (slides, zooms, parallax, auto-playing loops).
- Keep meaningful feedback through opacity and color changes.
- Make choreographed sequences appear together.

## 6. Direct Manipulation (drag, swipe, sheets)

- Track the pointer 1:1 while dragging; no easing during the drag.
- On release, continue with the release velocity into the target position.
- Decide dismiss/commit by distance (about 40–50 % of travel) or a quick flick.
- Resist beyond edges (rubber-band) instead of stopping hard.
- Require a small movement threshold (about 8–10 px) before starting a drag so taps still work.

## 7. Performance Check

- Aim for 60 fps (16.7 ms per frame), 120 fps on capable devices; test on a mid-range phone with CPU throttling.
- Avoid animating large blurred areas or many shadows; animate a pseudo-element's opacity instead of a shadow.
- Watch for layout shift during and after animations.
