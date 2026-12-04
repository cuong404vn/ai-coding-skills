# Visual System

Defaults for type, color, spacing, layout, elevation and themes. The project's `DESIGN.md` overrides anything here.

## Contents

1. Typography
2. Color
3. Spacing and density
4. Layout
5. Shape and elevation
6. Light and dark themes
7. Imagery and icons

## 1. Typography

- **Families:** product UI usually needs one family (plus a monospace for code if relevant). Marketing pages may add a display face for headings. Never more than two families plus mono.
- **Language support:** confirm the font covers every interface language. For Vietnamese, check full diacritic support (ă â đ ê ô ơ ư with all tone marks) at every weight used; a fallback mid-word looks broken.
- **Loading:** self-host or use a reliable provider, `font-display: swap`, preload the main weights, and match fallback metrics to limit layout shift. Load only the weights you use.
- **Scale:** use a fixed rem-based scale. Operate surfaces: ratio about 1.125–1.2 (for example 12 / 14 / 16 / 18 / 20 / 24 / 30). Persuade surfaces: larger ratio and bigger display sizes. Avoid fluid type in dense app UI.
- **Body:** at least 16 px on the web (14 px acceptable for dense data tables and secondary UI, never below 12 px). Line height 1.4–1.6 for body, tighter (1.1–1.25) for large headings.
- **Measure:** about 60–75 characters per line for reading text (`max-width: 65ch` is a good default).
- **Hierarchy:** each level clearly distinct (size ratio at least about 1.2, or weight/color change). Do not rely on size alone; combine weight, color and spacing.
- **Details:** tabular numbers for figures that change or align (prices, tables, timers); slightly tighter letter spacing on large headings; `text-wrap: balance` on headings and `pretty` on paragraphs where supported; more space above a heading than below it.
- **Casing:** sentence case for UI labels and buttons by default; reserve uppercase for very short labels, with extra letter spacing.

## 2. Color

- **Roles, not swatches.** Define: background/canvas, surface (and raised surface), border/divider, text (primary, secondary/muted, disabled, on-accent), accent/primary (default, hover, pressed, subtle background), focus ring, selection, and semantic colors (success, warning, danger, info — each with text, background and border variants). Charts get their own categorical and sequential sets.
- **Strategy first:** most products work best with a mostly neutral interface and one accent used for primary actions, links, focus and selection. Use more color only when it carries meaning or the brand demands it.
- **Contrast (WCAG 2.2 AA):** 4.5:1 for normal text, 3:1 for large text (≥ 24 px, or ≥ 19 px bold), 3:1 for UI component boundaries, icons and focus indicators. Check every text/background pair, including on-accent text and disabled states that must stay readable.
- **Never color alone:** pair status colors with an icon, label or pattern.
- **Neutrals:** tint grays slightly toward the brand hue for warmth or coolness; avoid pure #000 text on pure #fff for long reading.
- **Text on colored surfaces:** derive secondary text from the surface hue, not a generic gray that looks dirty on color.
- **Modern color spaces:** OKLCH makes even lightness steps and safe tints easier; provide fallbacks if older browsers matter.

## 3. Spacing and Density

- One spacing scale on a 4 px base: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96. No values outside it without a reason recorded in `DESIGN.md`.
- **Density by surface:** dense (tables, tools: 4–24 px typical gaps), standard (most apps: 8–32), spacious (marketing: 16–96 and large section padding).
- Group with proximity first (related items closer together than unrelated ones); add borders or cards only when spacing is not enough.
- Prefer `gap` on flex/grid over margins on children.
- Keep a consistent rhythm: the same kind of gap is always the same value.

## 4. Layout

- **Breakpoints:** mobile first. Common steps: 640, 768, 1024, 1280, 1536 (Tailwind defaults) or the framework's own. Test at 320, 375, 768, 1024, 1440 and one very wide screen.
- **Containers:** a maximum content width (for example 1200–1280 px for apps and marketing, about 720 px for reading); consistent page gutters.
- **App shells:** decide the standard shells once — top bar + sidebar, top bar only, auth/centered card, settings two-column, full-bleed editor — and reuse them.
- **Navigation:** sidebar from about 1024 px for apps with many sections; bottom tab bar on mobile apps (at most five items); do not mix patterns for the same level of navigation.
- **Grids:** 12-column for marketing and complex layouts; simple auto-fit grids for card lists; tables for comparable data.
- **Order:** visual order must match DOM and focus order.
- **Safe areas and viewport:** use `min-height: 100dvh` rather than `100vh` on mobile; respect safe-area insets on notched devices.
- **Z-index:** a small named scale (base, dropdown, sticky, overlay, modal, toast, tooltip) instead of arbitrary numbers.

## 5. Shape and Elevation

- **Radius:** one family (for example 4 / 8 / 12 / full). Nested elements use a smaller radius than their container (inner = outer − padding).
- **Elevation:** few levels with clear purpose: flat (most surfaces), raised (cards that need separation, sticky headers), overlay (menus, popovers), modal. Prefer soft, low-opacity shadows or subtle borders; avoid heavy or colored shadows unless they are part of the brand.
- **Borders vs. shadows:** pick one main way to separate surfaces and use it consistently.

## 6. Light and Dark Themes

- Choose the default from the usage scene, offer a switch when users have mixed contexts, and respect the system preference.
- Design dark mode on purpose, do not just invert: use dark grays rather than pure black for large surfaces, lighter surfaces for higher elevation, desaturated accents, and re-checked contrast for every pair.
- Implement with semantic tokens that switch per theme; components never reference theme-specific values.
- Theme the browser surfaces too: `color-scheme`, scrollbars, text selection, caret, form controls, focus ring.

## 7. Imagery and Icons

- **One icon set** with consistent stroke width, corner style and size grid (for example 16 / 20 / 24). Never use emoji as interface icons.
- Icons that carry meaning need a text label or an accessible name.
- Images: real product screenshots and photos beat stock imagery; set width and height (or aspect ratio) to avoid layout shift; use modern formats (WebP/AVIF) and responsive sizes; lazy-load below the fold.
- Avoid text baked into images; it cannot be translated or read by screen readers.
