# Platforms and Libraries

Apply the design rules inside each platform's own conventions. Users expect a Windows app to behave like Windows, an iPhone app like iOS.

## Contents

1. Choosing a UI library
2. Web
3. Desktop apps
4. Mobile apps
5. Email and print

## 1. Choosing a UI Library

1. **Check what is installed first** (`package.json` or the manifest). Use it. Never replace an installed library, or add a second one for the same job, without asking.
2. If nothing is installed, recommend **one** option with a reason and an alternative, and let the user decide.
3. Prefer libraries that are accessible by default (keyboard, focus management, ARIA), actively maintained, and themeable with tokens.

Typical choices (verify they are still maintained before recommending):

| Need | Common options |
|---|---|
| React components you own and theme | shadcn/ui (on Radix or Base UI primitives) |
| Unstyled accessible primitives | Radix UI, Base UI, React Aria, Headless UI |
| Full component suite (admin, enterprise) | MUI, Ant Design, Mantine, Chakra |
| Vue | Nuxt UI, PrimeVue, Vuetify, Element Plus, Radix Vue / Reka UI |
| Svelte | Bits UI, Skeleton, shadcn-svelte |
| Angular | Angular Material, PrimeNG, Spartan |
| Icons | Lucide, Heroicons, Phosphor, Tabler, Material Symbols — one set per product |
| Toasts / command palette / drawers | Sonner, cmdk, Vaul (React); equivalents in other ecosystems |
| Charts | Recharts, ECharts, Chart.js, Visx; Tremor for dashboards |
| Animation | CSS transitions first; Motion (Framer Motion) or GSAP only when CSS is not enough |
| Tables | TanStack Table; AG Grid for heavy enterprise grids |

Do not write a custom dropdown, combobox, date picker or dialog when an accessible library component exists.

## 2. Web

- **Tailwind:** put tokens in the theme (`@theme` or `tailwind.config`), not arbitrary values (`text-[13px]`, `bg-[#123456]`); use `cva` or the library's variant system for component variants; keep class order consistent (Prettier plugin).
- **CSS variables** for theme tokens even when using a framework, so light/dark and brand changes happen in one place.
- **Next.js / Nuxt / SvelteKit / Remix:** keep the framework's routing; put shared UI in a `components/ui` or feature folders; use the framework's image and font components to avoid layout shift.
- **Server vs. client:** keep interactive UI in client components; keep static content server-rendered for speed.
- **Performance:** limit font weights, compress images, lazy-load below the fold, avoid huge animation libraries for small effects; watch Core Web Vitals (LCP, CLS under 0.1, INP).
- **Internationalization:** use logical properties (`margin-inline-start`) if right-to-left languages may come; never concatenate translated strings.

## 3. Desktop Apps (Electron, Tauri, native)

- Follow the host OS for window controls, menus, shortcuts (Ctrl on Windows/Linux, Cmd on macOS), context menus and file dialogs.
- Desktop users expect: keyboard shortcuts for frequent actions (shown in menus and tooltips), right-click menus, drag and drop, resizable panels, multi-selection with Shift/Ctrl, remembering window size and layout.
- Default to a denser layout than a website; content-first, chrome-light.
- Respect the OS theme (light/dark) and accent color where appropriate; render crisply on high-DPI and scaled displays (125 %, 150 % on Windows).
- Handle Windows paths with spaces and non-ASCII (Vietnamese) characters in any file UI.
- Local web UIs (a server on localhost opened in a browser) follow web rules plus desktop expectations for density and shortcuts.

## 4. Mobile Apps

- **iOS (SwiftUI/UIKit):** follow Human Interface Guidelines: tab bar for top-level sections, navigation stack, sheets for focused tasks, SF Symbols, Dynamic Type, 44 pt touch targets, safe areas, haptics for meaningful feedback.
- **Android (Jetpack Compose/Views):** follow Material 3: navigation bar or rail, top app bar, Material You dynamic color where appropriate, 48 dp touch targets, system back behavior, edge-to-edge with insets.
- **Cross-platform (Flutter, React Native/Expo):** use platform-adaptive components where conventions differ (date pickers, switches, back navigation, dialogs); one design system underneath.
- Bottom navigation: at most five items; the main action within thumb reach.
- Respect system font size, dark mode, reduced motion and reduced transparency settings.
- Design for interruptions and poor networks: optimistic UI with rollback, offline states, retry.
- Never rely on hover; long-press only for shortcuts, not for essential actions.

## 5. Email and Print

- **Email:** table-based layout, inline styles, system fonts, 600 px width, images with alt text and dimensions, dark-mode-safe colors, a plain-text version.
- **Print:** a print stylesheet that hides navigation and buttons, uses dark text on white, shows link URLs where useful, and avoids breaking tables and cards across pages.
