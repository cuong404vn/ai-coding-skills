# Creating a Skill / Tạo skill mới

## 1. Folder / Thư mục

```text
skills/<skill-name>/
  SKILL.md              # required / bắt buộc
  references/*.md       # optional: detail loaded on demand / chi tiết, chỉ đọc khi cần
  templates/en|vi|shared# optional: files to copy into user projects / file mẫu
  scripts/              # optional: helper scripts / script hỗ trợ
```

`<skill-name>`: lowercase letters, digits and hyphens, ≤ 64 characters, **must equal** the `name` in front matter.
Tên skill: chữ thường, số, dấu gạch ngang, tối đa 64 ký tự, **phải trùng** `name` trong front matter.

## 2. `SKILL.md`

```markdown
---
name: my-skill
description: What it does and WHEN to use it, in one paragraph (≤ 1024 chars). Include trigger phrases in English and Vietnamese.
license: MIT
metadata:
  version: "1.0.0"
---

# My Skill

Instructions for the agent...
```

Writing rules / Quy tắc viết:

- **The description decides when the skill fires.** Start with "Use when…", list concrete situations, symptoms and phrases (EN + VI). **Do not summarize the workflow** in the description: agents tend to follow the summary and skip the body. Steps belong in the body.
  Mô tả quyết định khi nào skill được gọi: bắt đầu bằng "Use when…", liệt kê tình huống và cụm từ kích hoạt (Anh + Việt). **Không tóm tắt quy trình** trong mô tả, vì agent dễ làm theo bản tóm tắt mà bỏ qua nội dung chính.
- Write instructions for the agent in **English** (one source of truth, best model performance). Tell the agent to answer in the user's language. Put user-facing templates in both `templates/en/` and `templates/vi/`.
  Hướng dẫn cho agent viết bằng **tiếng Anh**; dặn agent trả lời theo ngôn ngữ người dùng. File mẫu cho người dùng có cả bản `en` và `vi`.
- Keep `SKILL.md` under ~300 lines. Move detail to `references/` and link it with a relative path and a sentence on **when** to read it.
- Use imperative, testable rules ("Run the tests", not "It may be good to consider testing").
- No personal paths, names, keys, or tool-specific assumptions unless the skill is about that tool.
- Relative links only; the validator checks they exist.

## 3. Register / Đăng ký

1. Add `"./skills/<name>"` to the `skills` list of the `ai-coding` plugin in `.claude-plugin/marketplace.json`, so everyone who installed it gets the new skill on the next sync. Create a separate plugin only for a bundle that users should be able to install on its own.
   Thêm `"./skills/<tên>"` vào danh sách `skills` của plugin `ai-coding`, để ai đã cài sẽ nhận skill mới ở lần đồng bộ tiếp theo.
2. Add a row to the Skills table in `README.md` **and** `README.vi.md`.
3. Add an entry to `CHANGELOG.md`.

## 4. Validate / Kiểm tra

```bash
node scripts/validate.mjs
```

Then test for real: install the skill into one tool, give it 3–5 realistic prompts (including Vietnamese ones), and check that it triggers and that the result follows the rules.
Sau đó thử thật: cài vào một công cụ, đưa 3–5 yêu cầu thực tế (có cả tiếng Việt), kiểm tra skill có được gọi và kết quả có đúng quy tắc không.

## 5. Versioning / Đánh phiên bản

On every release, bump `metadata.version` in each changed `SKILL.md` **and** the `ai-coding` plugin `version` (plus `metadata.version`) in `marketplace.json`. Claude Code uses the plugin version to decide whether users get the update.
Mỗi lần phát hành, tăng `metadata.version` trong `SKILL.md` đã sửa **và** `version` của plugin `ai-coding` (cùng `metadata.version`) trong `marketplace.json`. Claude Code dựa vào version của plugin để quyết định người dùng có nhận bản mới không.
