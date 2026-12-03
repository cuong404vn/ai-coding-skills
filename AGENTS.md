# Agent Rules — ai-coding-skills

This repository publishes Agent Skills. Rules for any AI agent editing it:

- Each skill lives in `skills/<name>/` with a `SKILL.md` whose `name` equals the folder name.
- Agent instructions are written in English; user-facing templates exist in `templates/en/` and `templates/vi/`.
- Every skill must be listed in the `ai-coding` plugin in `.claude-plugin/marketplace.json` and in the Skills table of `README.md` and `README.vi.md`.
- Skill folder paths per tool are defined in three places that must stay in sync: `scripts/install.ps1`, `scripts/install.sh`, `docs/TOOLS.md`.
- On a release, bump `metadata.version` in the skill and `version` in `marketplace.json`, and update `CHANGELOG.md`.
- Never add personal data, private paths, keys or tokens.
- Run `node scripts/validate.mjs` before reporting; it must pass.
- Do not commit or push unless asked.
