# Discovery

How to learn enough about a product to propose a good design direction, without wasting the user's time.

## Contents

1. Detect before asking
2. Running the conversation
3. Question bank
4. Surface types
5. Playing back
6. Before building: the builder check

## 1. Detect Before Asking

Answer these from the repository when you can, and only ask about what remains:

| Signal | Where to look |
|---|---|
| Stack and framework | `package.json`, `pubspec.yaml`, `Package.swift` / `.xcodeproj`, `build.gradle`, `composer.json`, `Cargo.toml` (Tauri), `*.csproj` |
| UI library already installed | dependencies: shadcn/ui, Radix, Base UI, MUI, Ant Design, Chakra, Mantine, Vuetify, Element, Flutter Material/Cupertino... |
| Styling approach | Tailwind config, CSS modules, CSS-in-JS, SCSS, design-token files |
| Brand | logo files, favicon, existing colors and fonts, marketing copy |
| Languages | i18n folders, locale files, existing text |
| Product purpose | README, `PROJECT_RULES.md`, route names, data models |

Never assume a stack you could not detect; ask.

## 2. Running the Conversation

- One question per message by default. Bundle up to three only when they are short and closely related (for example colors, fonts and logo).
- Start open, then narrow: first "what should a visitor do here?", later "card grid or table?".
- Offer a recommended default with each closed question so the user can answer "ok".
- Do not ask about things that do not change the design.
- Never ask for CSS values ("what border radius?"). Ask about feelings, users and constraints; translate them into values yourself.
- Stop discovery when you can describe the users, the main tasks, the surfaces and the constraints in a few sentences. Do not interrogate.

## 3. Question Bank

Pick what is still unknown; do not ask everything.

**Product and users**
- What is the product, in one sentence? Who uses it, and what is the one thing they must be able to do?
- Is it new, or replacing something users already know?
- How often do people use it: once (sign-up page), weekly, or all day (internal tool)?

**Platform and devices**
- Website, landing page, web app, desktop app or mobile app? Several?
- Mostly phone, mostly desktop, or both equally?
- Any offline, kiosk, TV or printing needs?

**Brand and tone**
- Existing logo, colors or fonts that must stay?
- Three adjectives for how it should feel (for example: calm, precise, friendly).
- Products or sites you like, and ones you do not want to look like — and why.

**Usage scene**
- Where and when is it used? (Office daylight, on the move, at night, shared screen.) This decides the default theme. Is a theme switch needed?

**Content and language**
- Interface language(s)? Vietnamese text is often 20–40 % longer than English and uses diacritics: check the chosen font supports Vietnamese fully.
- Is real content available (copy, product photos, data), or will placeholders be used for now?

**Constraints**
- Accessibility or legal requirements (WCAG level, government, healthcare, finance)?
- Performance limits (low-end phones, slow networks)?
- Deadline or scope: one screen, a full site, an app?

## 4. Surface Types

Decide per screen, not per product: an app's landing page is a persuade surface even if the app is an operate surface.

| Type | Examples | Design posture |
|---|---|---|
| **Persuade** | Landing, pricing, product pages | More expressive: stronger type contrast, bigger imagery, one memorable moment. Clear single call to action. |
| **Operate** | Dashboards, admin, editors, tools, settings | Restrained and dense: one UI font, compact spacing, quick motion (150–250 ms), no decorative choreography, strong states and keyboard support. |
| **Read** | Docs, articles, help centers | Typography first: comfortable measure (about 60–75 characters), generous line height, clear heading hierarchy, minimal chrome. |
| **Experience** | Games, showcases, campaigns | Most freedom; still keep accessibility and performance. |

## 5. Playing Back

Before proposing directions, summarize in short chunks (a few lines each):

- Users and main tasks.
- Surfaces and their types.
- Constraints (brand, devices, languages, accessibility).
- What you assumed — clearly marked as assumptions.

End with "What is wrong or missing?". Fix the summary before moving on.

When a layout question is easier to answer by seeing it, offer a simple text wireframe in the chat. For choosing a whole visual direction, offer HTML previews the user can open and compare (see `previews.md`).

## 6. Before Building: the Builder Check

Before writing `DESIGN.md` or code, list the questions a developer would have to guess at to build this. Sort them:

- **Answered** — already decided.
- **Your call** — minor; decide, and mark the choice in `DESIGN.md`.
- **Only the user can answer** — ask these together, in one message.
