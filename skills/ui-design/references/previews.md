# HTML Style Previews

When the user cannot choose between design directions from descriptions alone, offer to build quick HTML previews they can open, compare and pick from. Seeing beats describing.

## When to Offer

Offer once, in its own short message, when any of these is true:

- the user says they are unsure or "show me" ("chưa biết chọn", "làm mẫu cho xem");
- the directions differ in ways that are hard to judge in words (layout, density, color mood, type character);
- it is a new product, a redesign, or a major new screen.

Do not offer for small, well-defined changes. If the user declines, do not offer again for this decision.

Example wording:
- EN: "Would you like me to build 2–3 quick HTML previews of the main screen in these styles, so you can open them in a browser and pick one?"
- VI: "Bạn có muốn em làm 2–3 mẫu giao diện bằng HTML cho màn hình chính theo các phong cách này, để bạn mở trình duyệt xem rồi chọn không?"

## What to Build

- **One screen, several styles.** Pick the most representative screen (for an existing app: the screen the user is working on, rebuilt from its real structure and content; for a new product: the main screen agreed in discovery). Every preview shows **the same screen with the same content**, so only the style differs.
- **2–3 directions**, matching the options you proposed. More than four is overwhelming.
- **Real content:** the product's real labels, data shapes and text in the interface language (Vietnamese if the UI is Vietnamese). No lorem ipsum, no invented testimonials or brand logos.
- **Key states visible:** at least one hover/focus example, a filled and an empty or error state where relevant.
- **Responsive:** each preview works at phone and desktop width.
- **Theme:** include a light/dark toggle if the direction involves a theme choice.
- **Self-contained:** plain HTML + CSS (+ minimal JS for toggles), one file per direction, no build step, no framework. Web fonts from a public CDN are fine; everything else inline. Must open by double-clicking the file.
- **Tokens at the top:** put each direction's colors, fonts, spacing and radius as CSS variables at the top of the file, so the chosen one can be copied straight into `DESIGN.md` and the real theme.

## Where to Put Them

```text
design-previews/
  index.html          # comparison page: links or tabs to each preview, side-by-side frames, short notes per direction
  a-<name>.html       # e.g. a-calm-minimal.html
  b-<name>.html
  c-<name>.html
```

- Keep them out of production source folders. Ask whether to add `design-previews/` to `.gitignore` (default: yes).
- Never overwrite a previous round: revised versions are new files (`a-calm-minimal-v2.html`).
- If a browser preview tool is available, open `index.html` for the user; otherwise give the file path.

## Comparison Page

`index.html` shows, for each direction:

- the name and one-line idea;
- palette swatches, font names, density and radius in a small legend;
- the preview in an iframe at desktop width, with a button to switch to phone width;
- the trade-offs and your recommendation.

## After the User Chooses

1. The user may pick one, or mix ("layout of A with the colors of B"). Restate the final choice in one or two lines and confirm.
2. Write the chosen tokens and rules into `DESIGN.md` (status: decided, source: "preview <file> chosen on YYYY-MM-DD").
3. Build the real UI in the project's stack using those tokens. The preview is a reference, not code to paste into production.
4. Ask whether to keep or delete `design-previews/`.

## Limits

- Previews are throwaway. Do not spend time on backend logic, real data fetching or full navigation.
- Keep each file small (a single screen). If the user wants a clickable multi-screen prototype, treat that as a separate, larger task and agree on scope first.
