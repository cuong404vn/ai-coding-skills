---
# Design tokens. Values must come from code or be agreed with the owner; mark guesses "(inferred)".
# "code" says where each group lives in the codebase.
status: draft            # draft | captured (read from existing code) | decided (agreed with owner)
source: <files scanned, or "agreed with owner on YYYY-MM-DD", or "preview design-previews/a-x.html chosen on YYYY-MM-DD">
updated: YYYY-MM-DD

colors:                  # code: <src/styles/tokens.css :root | tailwind theme.colors | ThemeData>
  light:
    canvas: "#ffffff"
    surface: "#f7f7f8"
    surface-raised: "#ffffff"
    border: "#e4e4e7"
    text: "#18181b"
    text-muted: "#52525b"
    text-disabled: "#a1a1aa"
    accent: "#2563eb"
    accent-hover: "#1d4ed8"
    accent-subtle: "#eff6ff"
    on-accent: "#ffffff"
    focus-ring: "#2563eb"
    success: "#15803d"
    warning: "#b45309"
    danger: "#b91c1c"
    info: "#0369a1"
  dark:                  # remove if the product has no dark theme
    canvas: "#0f0f11"
    surface: "#18181b"
    # ...same roles as light

typography:              # code: <...>
  font-ui: "<Family>, system-ui, sans-serif"      # confirm full Vietnamese diacritic support if UI is Vietnamese
  font-display: "<optional, marketing only>"
  font-mono: "<Family>, ui-monospace, monospace"
  scale:                 # name: size / line-height / weight
    caption: 12px / 16px / 400
    body-sm: 14px / 20px / 400
    body: 16px / 24px / 400
    label: 14px / 20px / 500
    h4: 18px / 26px / 600
    h3: 20px / 28px / 600
    h2: 24px / 32px / 600
    h1: 30px / 38px / 700

spacing: [4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96]   # px; code: <...>
density: standard        # dense | standard | spacious
radius: { sm: 4px, md: 8px, lg: 12px, full: 9999px }
shadow:
  raised: "0 1px 2px rgb(0 0 0 / 0.06)"
  overlay: "0 8px 24px rgb(0 0 0 / 0.12)"
motion:
  fast: 120ms            # press, hover
  base: 200ms            # menus, tabs
  slow: 300ms            # dialogs, drawers
  ease-out: "cubic-bezier(0.22, 1, 0.36, 1)"
  ease-in-out: "cubic-bezier(0.65, 0, 0.35, 1)"
breakpoints: { sm: 640px, md: 768px, lg: 1024px, xl: 1280px }
z-index: { dropdown: 1000, sticky: 1100, overlay: 1300, modal: 1400, toast: 1500, tooltip: 1600 }
---

# Design: <Product Name>

## 1. Product Context

- **What it is:** <one sentence>
- **Users and main task:** <who, what they must accomplish>
- **Surfaces:** <screen → type: persuade / operate / read>
- **Platforms and devices:** <web app, desktop, mobile; phone-first or desktop-first>
- **Usage scene:** <where and when; why the default theme is light/dark>
- **Interface language(s):** <e.g. Vietnamese, English>
- **Constraints:** <brand assets that must stay, accessibility level, performance limits>

## 2. Principles

<3–5 short, testable statements, for example:>
- Data first: tables and numbers dominate; decoration is minimal.
- One accent color, used only for primary actions, links, focus and selection.
- Dense but calm: compact spacing, generous grouping gaps.

## 3. Stack and Libraries

- UI library: <e.g. shadcn/ui on Radix> · Icons: <one set, sizes 16/20/24, stroke 1.5>
- Styling: <Tailwind / CSS modules / ...> · Charts: <...> · Animation: <CSS transitions / Motion>

## 4. Layout

- Max content width: <1280px> · Page gutter: <24px desktop, 16px mobile>
- Shells: <app: top bar + sidebar (240px, collapsible) | auth: centered card 400px | settings: two-column>
- Navigation: <sidebar from lg; bottom bar on mobile app; breadcrumbs for depth > 2>

## 5. Components

| Component | Variants | States and rules |
|---|---|---|
| Button | primary, secondary, ghost, danger; sizes sm/md | height md 40px, radius md; focus ring 2px focus-ring; loading keeps width; one primary per view |
| Input | text, select, textarea | label above, hint below, error below with danger text; height 40px |
| Card | default, interactive | surface-raised, radius lg, border; no nested cards |
| Table | default, compact | sticky header, numbers right-aligned tabular; empty and loading rows |
| Dialog | default, confirm | max-width 480px; focus trap; Escape closes; destructive confirm names the item |
| Toast | success, error, info | bottom-right, auto-dismiss 5s except errors |
| <...> | | |

Every interactive component defines: default, hover, focus-visible, active, disabled, loading, error. Every data view defines: loading, empty, error.

## 6. Content and Voice

- Tone: <e.g. clear, friendly, no jargon>
- Buttons: verb + object · Casing: sentence case
- Terms: <one word per concept, e.g. "project" never "workspace">
- Formats: <dates dd/MM/yyyy, currency VND without decimals, Intl formatting>

## 7. Accessibility Floor

- Contrast: text ≥ 4.5:1, large text and controls ≥ 3:1, checked in both themes.
- Visible focus on every interactive element; full keyboard access.
- Touch targets ≥ 44×44 px; no zoom blocking.
- `prefers-reduced-motion` respected; color never the only signal.

## 8. Do / Don't

- Do: <...>
- Don't: <...>

## 9. Decisions

| Date | Decision | Why |
|---|---|---|
| YYYY-MM-DD | <e.g. primary button style = filled rounded (was mixed)> | <owner's choice; used on most screens> |

## 10. Open Questions

- <what is still unknown or inferred>

## 11. Change Log

| Date | Change |
|---|---|
| YYYY-MM-DD | Created |
