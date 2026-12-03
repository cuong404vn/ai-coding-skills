# Contributing / Đóng góp

Thanks for helping! / Cảm ơn bạn đã đóng góp!

## Ways to help / Cách đóng góp

- Report a skill that triggers wrongly or gives bad advice — open an issue with the prompt and the result.
- Improve a rule or reference, with a reason or source.
- Improve the Vietnamese or English templates.
- Propose or add a new skill — read [docs/CREATING-A-SKILL.md](docs/CREATING-A-SKILL.md).
- Fix a skill folder path for a tool in [docs/TOOLS.md](docs/TOOLS.md) and both installers.

## Workflow / Quy trình

1. Fork, then branch: `feat/<skill-or-topic>`, `fix/<topic>`, `docs/<topic>`.
2. Keep changes focused; one skill or topic per PR.
3. Run `node scripts/validate.mjs` (Node 18+). It must pass.
4. Update `README.md` + `README.vi.md` and `CHANGELOG.md` if you add or rename something.
5. Use [Conventional Commits](https://www.conventionalcommits.org/): `feat(project-standards): ...`, `fix: ...`, `docs: ...`.
6. Open a PR describing what changed, why, and how you tested it in a real tool.

## Rules for skill content / Quy tắc nội dung

- Agent instructions in English; user-facing templates in English **and** Vietnamese.
- No personal data, private paths, API keys or tokens anywhere.
- Prefer rules that a tool can check (formatter, linter, tests) over opinions.
- Keep `SKILL.md` short; put detail in `references/`.

## Code of conduct / Ứng xử

Be respectful and constructive. Harassment is not tolerated. / Tôn trọng và xây dựng. Không chấp nhận quấy rối.
