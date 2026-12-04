# Usability Critique

Used in a full audit to judge how well the interface works for people, beyond technical correctness. Based on widely used usability heuristics (Nielsen's ten), cognitive-load principles and persona walkthroughs.

## 1. Heuristics

For each, note concrete observations. Score 0–4 only if the user wants a detailed critique; otherwise fold the findings into the Hierarchy and Usability dimension.

| # | Heuristic | Ask |
|---|---|---|
| 1 | Visibility of system status | Does the user always know what is happening (loading, saving, saved, failed, offline)? |
| 2 | Match with the real world | Are words, icons and order familiar to these users (their language, their domain terms, local formats)? |
| 3 | User control and freedom | Can users cancel, undo, go back, and leave flows without losing work? |
| 4 | Consistency and standards | Same things look and behave the same; platform conventions followed? |
| 5 | Error prevention | Are mistakes prevented (constraints, defaults, confirmations for destructive actions)? |
| 6 | Recognition rather than recall | Are options visible, with recent items, sensible defaults and inline help, rather than relying on memory? |
| 7 | Flexibility and efficiency | Shortcuts, bulk actions, saved filters for frequent users without confusing beginners? |
| 8 | Aesthetic and minimalist design | Does every element earn its place? Is important content competing with noise? |
| 9 | Help users recover from errors | Do error messages say what happened and how to fix it, in plain language, next to the problem? |
| 10 | Help and documentation | Is help available where needed (empty states, tooltips, onboarding) without being required? |

## 2. Cognitive Load

- Count the choices at each decision point; more than about four ungrouped options slows people down.
- Is there one obvious next step on each screen?
- Are similar items grouped and labelled, with progressive disclosure for rare options?
- Does the user have to remember information from a previous screen?
- Are numbers and text scannable (alignment, units, formatting)?

## 3. Persona Walkthroughs

Pick two or three that fit the interface (or the real users described in `DESIGN.md`) and walk through the main task as each:

| Persona | Focus |
|---|---|
| First-time user | Is it clear what to do first? Is jargon explained? Is the empty state helpful? |
| Frequent power user | Can they work fast: keyboard, bulk actions, density, remembered settings? |
| Keyboard / screen-reader user | Can they complete the task without a mouse and understand every control? |
| Mobile user in a hurry | One-handed use, touch targets, slow network, interruptions |
| Stress tester | Strange input, double clicks, back button mid-flow, expired session |
| Older or low-vision user | Text size, contrast, clear labels, no time pressure |

Record red flags per persona as findings with severity.

## 4. Specificity Verdict

Answer in one or two sentences: could a different product use this screen unchanged? What would make it unmistakably this product (its real objects, its real data, its own words)?

## 5. Questions for the User

End the critique with up to three questions where the answer depends on product intent, each with options, for example:
- "Is speed for expert users or guidance for newcomers the priority on this screen?"
- "Should the dashboard show everything at once (dense) or focus on three key numbers?"
