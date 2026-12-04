# DESIGN.md

`DESIGN.md` is the project's design memory: product context, tokens, component rules and decisions, written so any agent or developer can build new UI that matches the old. It sits at the repository root next to `AGENTS.md`.

Template: `templates/en/DESIGN.md` or `templates/vi/DESIGN.md`.

## Contents

1. Principles
2. Creating it for a new product
3. Capturing it from an existing project
4. Handling inconsistencies
5. Keeping it current
6. Linking it for agents

## 1. Principles

- **Short and scannable.** Aim for 150–250 lines. Tokens first, prose short. Long prose gets ignored.
- **Semantic names.** `color.text.muted`, `color.surface.raised`, `space.4` — never `blue-500` or "the gray we use".
- **Every token maps to code.** Record where it lives: CSS variable name, Tailwind theme key, Flutter `ThemeData` field.
- **Only verified values.** A value is either read from code, decided with the user, or marked `(inferred)`. Never guess numbers and present them as fact.
- **Components list all states:** default, hover, focus-visible, active, disabled, loading, error, empty — referencing tokens, not raw values.
- **Decisions have reasons.** A one-line "why" keeps the next session from undoing them.

## 2. Creating It for a New Product

After the user picks a direction (see `discovery.md` and SKILL.md Step 4):

1. Fill the template: product context, principles, tokens, components to build first, do/don't.
2. Set `status: decided` and `source: agreed with the user on YYYY-MM-DD`.
3. Show the user a summary (palette roles, type scale, spacing, radius, density, motion level) and get confirmation.
4. Implement the tokens in code first (theme file / CSS variables), then build screens on top of them.

## 3. Capturing It from an Existing Project

Scan in this order and stop when you have enough:

1. CSS custom properties (`:root`, `[data-theme]`), design-token files (`tokens.json`, `theme.ts`).
2. Framework theme: `tailwind.config.*` / `@theme`, MUI/Chakra/Mantine theme, Flutter `ThemeData`, SwiftUI/Compose theme.
3. Global styles: base font, body size, line height, link styles, focus styles.
4. Shared components: Button, Input, Select, Card, Table, Dialog, Toast, Navigation, Tabs, Badge.
5. Representative screens: two or three of the most used, plus the ones next to the area being changed.
6. If a browser is available, look at computed styles of real elements to confirm.

Record what you find with `status: captured`, the `source` files, and `(inferred)` on anything not explicit in code. Present a short summary to the user before relying on it.

If a `DESIGN.md` already exists, never overwrite it silently. Offer: **refresh** (update values that drifted), **merge** (add missing sections), or **leave as is**.

## 4. Handling Inconsistencies

Existing projects often have several versions of the same thing. For each conflict:

| Conflict | Example | What to do |
|---|---|---|
| Duplicate tokens | `#1f6feb` and `#2563eb` both used as primary | List both with usage counts and locations; recommend one |
| Component variants | Rounded filled buttons on one tab, square outlined on another | Show where each appears; recommend the one used most or best fitting the product |
| One-off values | `padding: 13px` in a single place | Map to the nearest scale value when touching that code |
| Mixed patterns | Tabs on one page, sidebar sections on another for the same kind of navigation | Ask which pattern is the standard |

Ask the user in one message, record the decisions under "Decisions", and fix old screens only if the user asks (it is a separate change).

## 5. Keeping It Current

- Add or change tokens and component rules **in the same change** that introduces them.
- Prefer reusing an existing token over adding a near-duplicate. If a new one is needed, name it semantically and note why.
- When the user corrects a design choice that should apply elsewhere, propose a rule (see SKILL.md "Remember the User's Taste").
- Keep a short change log at the bottom: date, change, reason.
- Remove rules that no longer apply; stale rules are worse than none.

## 6. Linking It for Agents

Make sure agents load it: add a line to `AGENTS.md` (and therefore `CLAUDE.md`), for example:

```markdown
- UI work: read and follow `DESIGN.md`. Use only its tokens and component rules; update it in the same change when adding tokens.
```
