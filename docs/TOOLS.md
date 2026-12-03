# Supported Tools / Công cụ được hỗ trợ

Every skill follows the open [Agent Skills](https://agentskills.io) format: a folder with a `SKILL.md` (YAML front matter `name` + `description`) plus optional `references/`, `templates/` and `scripts/`. Any tool that supports this format can use it.

Mọi skill theo chuẩn mở [Agent Skills](https://agentskills.io): một thư mục chứa `SKILL.md` (front matter `name` + `description`) và các thư mục phụ. Công cụ nào hỗ trợ chuẩn này đều dùng được.

## Skill folders / Thư mục skill

| Tool | User (all projects) | Project (one repo) | Installer flag |
|---|---|---|---|
| Claude Code (CLI, desktop, IDE) | `~/.claude/skills/` — or the plugin marketplace | `.claude/skills/` | `claude` |
| OpenAI Codex | `~/.agents/skills/` | `.agents/skills/` | `codex` |
| Google Antigravity | `~/.gemini/config/skills/` (older versions: `~/.gemini/antigravity/skills/`) | `.agents/skills/` | `antigravity` |
| Gemini CLI | `~/.gemini/skills/` | `.gemini/skills/` | `gemini` |
| Cursor | `~/.cursor/skills/` | `.cursor/skills/` | `cursor` |
| Other tools using the shared folder | `~/.agents/skills/` | `.agents/skills/` | `agents` |

Codex and Antigravity paths come from their official docs (December 2026); Gemini CLI and Cursor paths come from community references. Tools change; if a skill is not picked up, check the tool's docs for its current skills folder and open an issue so we can update this table.

Đường dẫn của Codex và Antigravity lấy từ tài liệu chính thức (12/2026); Gemini CLI và Cursor lấy từ nguồn cộng đồng. Công cụ có thể thay đổi; nếu skill không được nhận, hãy xem tài liệu mới nhất của công cụ đó và mở issue để bảng này được cập nhật.

## Tools without skill support / Công cụ chưa hỗ trợ skill

Copy the content of `skills/<name>/SKILL.md` (without the front matter) into the tool's rules file, and keep the `references/` folder next to it:

| Tool | Rules file |
|---|---|
| Any tool reading `AGENTS.md` | `AGENTS.md` at the repo root |
| GitHub Copilot | `.github/copilot-instructions.md` |
| Windsurf | `.windsurf/rules/` |
| Cline | `.clinerules/` |

## Updating / Cập nhật

| Install method | Update |
|---|---|
| Claude Code marketplace | Marketplace **Sync / Đồng bộ** button, or `/plugin marketplace update ai-coding-skills`, or enable auto-update |
| `scripts/install.*` | `git pull` then run the script again |
| `npx skills` | Run the same `npx skills add ...` command again (see that tool's docs) |
