<div align="center">

# AI Coding Skills

**Giúp AI agent làm phần mềm như một kỹ sư và nhà thiết kế lâu năm: dễ bảo trì, an toàn, giao diện đồng bộ, người khác đọc là làm tiếp được.**

Skill dùng cho Claude Code · OpenAI Codex · Google Antigravity · Gemini CLI · Cursor · và mọi công cụ hỗ trợ chuẩn mở [Agent Skills](https://agentskills.io).

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Agent Skills](https://img.shields.io/badge/format-Agent%20Skills-8A2BE2)](https://agentskills.io)
[![Languages](https://img.shields.io/badge/lang-EN%20%7C%20VI-green)](README.md)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

[English](README.md) · **Tiếng Việt**

</div>

---

## Vì sao cần

AI agent viết code rất nhanh. Nhưng nếu không có quy tắc, code đó cũng rất khó sửa: mọi thứ dồn vào một file, key nằm trong code, không có test, không có tài liệu, mỗi lần làm lại theo một kiểu khác.

Các skill ở đây trao cho agent bộ quy tắc mà một đội kỹ sư tốt vẫn dùng. Nhờ vậy **mọi dự án agent đụng vào đều dễ nâng cấp, dễ sửa lỗi, an toàn và dễ bàn giao**, dù bạn làm một mình hay làm nhóm.

## Nguyên tắc cốt lõi

1. **Đọc trước khi viết, xác nhận trước khi sửa.** Agent đọc code thật và xác nhận vấn đề với bạn trước khi chỉnh.
2. **Sửa đúng chỗ, giữ đơn giản.** Mỗi dòng thay đổi đều truy được về yêu cầu của bạn; không thêm tính năng hay lớp trừu tượng "để dành".
3. **Trao đổi hai chiều, không làm theo mù quáng.** Agent nêu giả định, rủi ro và cách tốt hơn, rồi làm theo quyết định của bạn.
4. **Có bằng chứng mới báo xong.** Test, build và các bước kiểm tra được chạy và báo cáo trung thực; việc lớn làm theo từng phase có kiểm chứng.
5. **Giao diện đồng bộ.** Một file `DESIGN.md` giữ mọi màn hình cùng phong cách; chỉ rà soát khi bạn yêu cầu.

Xem cách áp dụng thực tế: [ví dụ trước và sau](EXAMPLES.vi.md).

## Danh sách skill

| Skill | Chức năng |
|---|---|
| [`project-standards`](skills/project-standards/SKILL.md) | Kiến trúc, cấu trúc thư mục, quy tắc phụ thuộc, cách viết code, checklist bảo mật, test, quy trình git (cá nhân và nhóm), tài liệu, cổng chất lượng và CI. Biến agent thành **người cộng sự trao đổi hai chiều**: biết hỏi lại, đề xuất và phản biện khi cần. Tạo sẵn `AGENTS.md`, `CLAUDE.md`, `PROJECT_RULES.md`, README, CONTRIBUTING, mẫu ADR và mẫu PR bằng **tiếng Anh hoặc tiếng Việt**. |
| [`phased-plan`](skills/phased-plan/SKILL.md) | Cho dự án lớn và bản cập nhật lớn: trao đổi yêu cầu với bạn, viết file kế hoạch chia theo phase kèm tiêu chí hoàn thành, rồi làm **từng phase một**, cập nhật file kế hoạch và dừng lại chờ bạn đồng ý trước khi sang phase tiếp. Phiên sau mở lại vẫn làm tiếp được. |
| [`ui-design`](skills/ui-design/SKILL.md) | Làm và chỉnh giao diện cho website, web app, dashboard, app desktop và mobile. Với sản phẩm mới: hỏi nền tảng, công nghệ, người dùng, phong cách; đề xuất 2–3 hướng và có thể làm **mẫu HTML để bạn mở xem rồi chọn**. Với app có sẵn: học phong cách từ các màn hình khác, ghi vào **`DESIGN.md`** và giữ giao diện mới đồng bộ. Bao gồm token, trạng thái, form, khả năng truy cập, animation và các kiểu UI "trông như AI làm" cần tránh. |
| [`ui-review`](skills/ui-review/SKILL.md) | Kiểm tra giao diện khi bạn yêu cầu: kiểm tra nhanh, audit đầy đủ (chấm điểm /24 gồm đồng bộ, dễ dùng, khả năng truy cập, responsive, trạng thái, hiệu năng và animation), stress test với dữ liệu xấu nhất, hoặc soát animation. Lỗi nào cũng có bằng chứng, chia mức P0–P3, **chỉ sửa sau khi bạn xác nhận**. |
| [`review-changes`](skills/review-changes/SKILL.md) | Tự rà soát sâu những gì agent vừa thay đổi: đúng, đủ, chuẩn, không thừa, không thiếu, không có bug, lỗi logic, lỗ hổng bảo mật hay nợ kỹ thuật. Báo kết quả theo mức độ nghiêm trọng và **chỉ sửa sau khi bạn xác nhận**. |

Sẽ còn thêm nhiều skill nữa, xem [Lộ trình](#lộ-trình).

## Khác biệt khi bật skill

| Khi không có skill | Khi có `project-standards` |
|---|---|
| Logic, giao diện, gọi database trộn chung một file | Chia thư mục theo tính năng, route mỏng, hướng phụ thuộc rõ ràng |
| Dán API key thẳng vào code | Cấu hình kiểm tra ngay khi khởi động, có `.env.example`, có quét bí mật |
| "Máy tôi chạy được mà" | Một lệnh `check`: format → lint → kiểm tra kiểu → test → build, CI chạy y hệt |
| Sửa bug xong một thời gian bug quay lại | Viết test tái hiện lỗi trước, rồi mới sửa |
| Người sau vào phải hỏi lại mọi thứ | `README`, `AGENTS.md`, `PROJECT_RULES.md`, ADR luôn được cập nhật |
| Agent báo "xong" mà chưa chạy gì | Báo cáo trung thực: đã chạy gì, qua gì, chưa kiểm chứng được gì |
| Agent sửa code theo phỏng đoán của bạn về lỗi, rồi làm hỏng chỗ khác | Agent đọc code thật trước, xác nhận (hoặc chỉ ra) đúng nguyên nhân, chờ bạn đồng ý mới sửa |
| Dự án lớn làm một lèo, lỗi chồng lỗi | Có file kế hoạch được duyệt, làm và kiểm tra xong từng phase một |
| Agent cứ thế làm theo lời nhắn, kể cả ý tưởng rủi ro | Agent nêu rủi ro, đưa phương án kèm đề xuất, rồi làm theo quyết định của bạn |
| Bạn phải nhớ nhắn "đọc lại toàn bộ xem đúng đủ chưa" | Với thay đổi vừa hoặc lớn, agent hỏi **một lần** (lúc lên kế hoạch hoặc khi xong) có cần rà soát toàn bộ không; việc nhỏ thì không hỏi để khỏi mất thời gian. `review-changes` báo kết quả để bạn xác nhận |

## Cài đặt

### Nhanh nhất: chép một file

Không cần cài gì: chép nội dung [QUICKSTART.vi.md](QUICKSTART.vi.md) (hoặc bản tiếng Anh [QUICKSTART.md](QUICKSTART.md)) vào file `AGENTS.md` hoặc `CLAUDE.md` của dự án. Bạn có ngay 14 quy tắc cốt lõi; cài skill như hướng dẫn bên dưới để có đầy đủ quy trình, file mẫu và tài liệu tham khảo.

### Claude Code (khuyên dùng: plugin marketplace)

Trong app Claude desktop: **Cài đặt → Tùy chỉnh → Plugin → Thêm → Thêm marketplace**, dán:

```text
cuong404vn/ai-coding-skills
```

Sau đó cài plugin `ai-coding` (chứa toàn bộ skill trong repo). Nếu dùng CLI:

```bash
/plugin marketplace add cuong404vn/ai-coding-skills
/plugin install ai-coding@ai-coding-skills
```

Cập nhật: bấm **Đồng bộ** ở marketplace, hoặc chạy `/plugin marketplace update ai-coding-skills`, hoặc bật tự động cập nhật.

### Công cụ khác (script cài đặt)

```bash
git clone https://github.com/cuong404vn/ai-coding-skills.git
cd ai-coding-skills

# macOS / Linux
./scripts/install.sh --tool codex          # claude | codex | antigravity | gemini | cursor | agents | all

# Windows (PowerShell)
./scripts/install.ps1 -Tool antigravity
```

Chỉ cài cho một dự án: thêm `--scope project --project-dir <đường dẫn>` hoặc `-Scope project -ProjectDir <đường dẫn>`.
Cập nhật: `git pull` rồi chạy lại script.

### Công cụ khác (CLI cộng đồng)

```bash
npx skills add cuong404vn/ai-coding-skills
```

Lệnh này dùng CLI cộng đồng [`skills`](https://github.com/vercel-labs/skills), tự nhận diện các agent đã cài trên máy.

Thư mục skill của từng công cụ, và cách dùng với công cụ chưa hỗ trợ skill: [docs/TOOLS.md](docs/TOOLS.md).

## Cách dùng

Skill tự kích hoạt khi bạn yêu cầu những việc như:

- "Tạo app quản lý hóa đơn bằng Node + React"
- "Thêm tính năng thanh toán" · "Sửa lỗi này" · "Tách code module này"
- "Review cấu trúc và bảo mật của dự án"
- "Thiết lập CI, test và quy tắc dự án cho repo này"
- "Thiết kế dashboard cho đội bán hàng" · "Thêm tab cài đặt cho đồng bộ với các tab khác"
- "Làm vài mẫu giao diện cho tôi xem trước khi chọn" · "Kiểm tra giao diện trang này trên điện thoại"

Muốn rà soát thì nhắn "đọc lại toàn bộ update xem đã đúng, đủ chưa", hoặc chỉ cần trả lời "có" khi agent hỏi ở cuối mỗi việc.

Bạn cũng có thể gọi trực tiếp: trong Claude Code gõ `/ai-coding` rồi chọn skill (ví dụ `/ai-coding:ui-design`); trong Codex gõ `$ui-design`, `$review-changes`...

**Mẹo:** skill chỉ được nạp khi agent thấy liên quan. Để quy tắc trao đổi hai chiều và hỏi rà soát áp dụng ở *mọi* phiên làm việc, hãy để `project-standards` tạo file `AGENTS.md` cho dự án, vì các công cụ tự động đọc file này.

## Cấu trúc repo

```text
.claude-plugin/marketplace.json   # danh mục marketplace cho Claude Code
skills/<tên-skill>/               # mỗi skill một thư mục (chuẩn Agent Skills)
  SKILL.md                        #   hướng dẫn chính (nạp khi cần)
  references/                     #   hướng dẫn chi tiết, chỉ đọc khi cần
  templates/en | vi | shared      #   file mẫu agent chép vào dự án của bạn
scripts/                          # script cài đặt + kiểm tra
docs/                             # công cụ được hỗ trợ, cách viết skill, kế hoạch
QUICKSTART.md, QUICKSTART.vi.md    # bản một file của các quy tắc cốt lõi
EXAMPLES.md, EXAMPLES.vi.md        # ví dụ trước và sau
CREDITS.md                        # các dự án đã truyền cảm hứng cho bộ skill
```

## Lộ trình

- [x] `project-standards`: chuẩn kỹ thuật cho mọi dự án
- [x] `review-changes`: tự rà soát thay đổi vừa làm, phân mức độ nghiêm trọng
- [x] `phased-plan`: file kế hoạch chia phase cho việc lớn
- [x] `ui-design`: làm giao diện với DESIGN.md, đề xuất phong cách và mẫu HTML
- [x] `ui-review`: audit giao diện, stress test, soát animation
- [ ] `code-review`: review pull request của người khác
- [ ] `security-audit`: kiểm tra bảo mật sâu theo OWASP và sửa lỗi
- [ ] `release-manager`: đánh phiên bản, changelog, ghi chú phát hành
- [ ] Gói theo stack: Node/React, Python/FastAPI, Tauri, Flutter

Có ý tưởng? [Mở issue](../../issues).

## Ghi nguồn

Các skill được viết mới hoàn toàn, có tham khảo ý tưởng từ một số dự án mã nguồn mở. Xem [CREDITS.md](CREDITS.md).

## Đóng góp

Mọi đóng góp đều được chào đón: skill mới, bản dịch, sửa lỗi. Đọc [CONTRIBUTING.md](CONTRIBUTING.md) và [docs/CREATING-A-SKILL.md](docs/CREATING-A-SKILL.md). Chạy `node scripts/validate.mjs` trước khi mở PR.

## Ủng hộ dự án

Nếu các skill này giúp bạn tiết kiệm thời gian, **hãy tặng repo một ⭐** để nhiều dev khác cùng tìm thấy.

## Giấy phép

[MIT](LICENSE)
