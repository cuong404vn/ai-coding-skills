# Anti-Patterns

Patterns that make an interface look generic, machine-made or careless. Each comes with what to do instead. These are defaults, not laws: if the user or `DESIGN.md` explicitly asks for one, follow them.

## Contents

1. The specificity test
2. Visual patterns
3. Layout patterns
4. Motion patterns
5. Copy patterns
6. Engineering patterns

## 1. The Specificity Test

Before finishing a screen, ask: **could a different product use this screen unchanged, just by swapping the logo?** If yes, it says nothing about this product. Fix it with real content, the product's actual objects (show the real invoice, the real code diff, the real schedule — not a generic chart), and decisions that come from this product's users.

For headings and taglines: replace the product name with a competitor's. If the sentence is still true, rewrite it with something only this product can claim.

## 2. Visual Patterns

| Avoid | Instead |
|---|---|
| The default AI palette: purple-to-blue or cyan gradients on dark backgrounds, neon glows, radial "spotlight" blobs | A palette derived from the brand and usage scene; gradients only when they carry meaning |
| Other overused looks applied by default: cream background + serif + terracotta; near-black + neon accent; hairline editorial borders + italic serif + mono labels | Use them only when the brief points there, and make them specific |
| Gradient text on headings | Solid color; emphasis through weight, size or a single accent |
| Glassmorphism and blur as decoration | Solid surfaces; translucency only for overlays where context behind matters, never light glass on light glass |
| Many accent colors with no meaning | One accent plus semantic colors |
| Emoji as icons, mixed icon sets, icons with inconsistent stroke | One icon set, consistent size and stroke |
| Heavy drop shadows on everything, colored shadows | Flat surfaces, subtle borders, soft low-opacity shadows only where elevation matters |
| Thick colored stripe on one side of rounded cards | Proper status badge, icon or background tint |
| Monospace fonts used only to look "technical" | Monospace for code, IDs and tabular data only |
| Fake data visualizations (decorative sparklines, progress rings with no real data) | Show real numbers or nothing |
| Pure black on pure white for long text | Slightly softened text color and background |

## 3. Layout Patterns

| Avoid | Instead |
|---|---|
| Every section = small uppercase label + big heading + three identical icon cards | Vary structure by content: a table, a single strong example, a step sequence, a real screenshot |
| Cards inside cards inside cards | At most two levels; use spacing and dividers to group |
| Hero with a giant metric ("10x faster", "99.9 %") that is not real | Real proof, or a clear statement of what the product does |
| Numbered section labels (01 / 02 / 03) as decoration | Numbers only for real sequences |
| Identical spacing everywhere (monotone rhythm) | Tighter spacing within groups, more between groups |
| Centered everything, including long paragraphs and forms | Left-aligned text for reading and forms; center only short headings |
| Text over busy photos with dark scrims | Text beside the image, or images chosen with calm areas |
| Modal as the first idea for every action | Inline editing, side panels, new pages; modals for short focused tasks |

## 4. Motion Patterns

| Avoid | Instead |
|---|---|
| Fade-up on scroll for every section | Content visible by default; at most one deliberate moment per page |
| Parallax, tilt cards, magnetic buttons, cursor followers | Static layout with good hierarchy |
| Bounce/elastic easing in product UI | Ease-out, short durations |
| Infinite marquees, pulsing dots, blinking cursors without purpose | Motion only to indicate a real live state, with a pause option |
| Long page-load choreography in apps | Instant content; subtle transitions on interaction |

## 5. Copy Patterns

| Avoid | Instead |
|---|---|
| Vague buttons: "Learn more", "Get started", "Submit", "Click here" | Verb + object: "See pricing", "Create invoice", "Gửi yêu cầu" |
| Buzzwords: seamless, revolutionary, next-level, unlock, supercharge, elevate, effortless | Concrete statements about what the product does |
| "Not X. Y." and "X, not Y" slogan frames, three-word fragments as headings | Plain sentences that say something specific |
| Invented stats, testimonials, customer logos, team members | Real material only; clearly marked placeholders until it exists |
| Overusing em dashes and exclamation marks | Normal punctuation |
| Inconsistent terms for the same thing ("project" / "workspace" / "space") | One term per concept, recorded in `DESIGN.md` voice section |

## 6. Engineering Patterns

| Avoid | Instead |
|---|---|
| Hard-coded hex values and pixel sizes inside components | Tokens from `DESIGN.md` |
| `transition: all` | Transition specific properties |
| `cursor: pointer` on non-interactive cards | Pointer only on things that act on click; make the whole card a link only if it is one |
| `<div onClick>` as buttons, custom dropdowns without keyboard support | Native elements or an accessible component library |
| `outline: none` without a replacement | Visible `:focus-visible` style |
| Disabling zoom (`maximum-scale=1`, `user-scalable=no`) | Never disable zoom |
| Images without dimensions, fonts without fallback metrics | Reserve space to prevent layout shift |
| A new component that duplicates an existing one with small differences | Extend the existing component with a variant |
