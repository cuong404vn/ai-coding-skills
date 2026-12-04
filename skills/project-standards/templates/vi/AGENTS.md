# Quy tắc cho Agent — <Tên dự án>

Quy tắc này bắt buộc với mọi AI agent và mọi người làm việc trong repo.
Quy tắc đầy đủ: [PROJECT_RULES.md](PROJECT_RULES.md). Nếu có mâu thuẫn, `PROJECT_RULES.md` được ưu tiên.

## Lệnh

| Việc | Lệnh |
|---|---|
| Cài đặt | `<lệnh cài>` |
| Chạy (dev) | `<lệnh dev>` |
| Kiểm tra toàn bộ | `<lệnh check>` |
| Chỉ chạy test | `<lệnh test>` |
| Build | `<lệnh build>` |

## Bắt buộc

- Đọc `PROJECT_RULES.md` và phần code sắp sửa trước khi chỉnh.
- Đặt code vào đúng module sở hữu nó (xem bảng "Code đặt ở đâu" trong `PROJECT_RULES.md`).
- Kiểm tra hợp lệ input ở biên; bí mật chỉ nằm trong biến môi trường/cấu hình.
- Mọi thay đổi hành vi phải thêm hoặc cập nhật test; sửa bug thì bắt đầu bằng một test tái hiện lỗi.
- Chạy `<lệnh check>` trước khi báo cáo; nếu lỗi thì báo kèm output.
- Cập nhật `README.md`, `PROJECT_RULES.md`, `CHANGELOG.md` khi hành vi, cấu trúc hoặc lệnh thay đổi.
- Làm giao diện: đọc và theo `DESIGN.md` (nếu có); chỉ dùng token và quy tắc component trong đó, thêm token mới thì cập nhật `DESIGN.md` trong cùng lần thay đổi.
- Trả lời chủ dự án bằng tiếng Việt.

## Xác nhận trước khi sửa code đang có

- **Xác nhận trước khi sửa: `luôn luôn`** (tùy chọn: `luôn luôn` · `chỉ với thay đổi vừa/lớn`).
- Trước mọi lần update hay fix code đang có: đọc code thật (file liên quan, nơi gọi, cấu hình, test), tái hiện lỗi nếu làm được, rồi báo lại: ✅ đúng như mô tả / ⚠️ nguyên nhân khác / ❌ không tái hiện được, kèm vị trí `file:dòng`, cách sửa đề xuất và ảnh hưởng tới phần khác. **Chờ chủ dự án xác nhận rồi mới sửa.**
- Chỉ bỏ qua bước chờ khi chủ dự án bảo làm luôn không cần hỏi. Dù vậy vẫn phải đọc code trước.

## Việc lớn thì làm theo phase

- Dự án mới, tính năng lớn, viết lại, migration: trao đổi trước, viết file kế hoạch trong `docs/plans/`, được duyệt rồi mới làm, và làm **từng phase một**. Xong mỗi phase thì cập nhật file kế hoạch và dừng lại chờ chủ dự án đồng ý mới sang phase tiếp theo.
- Khi làm tiếp ở phiên mới, đọc file kế hoạch trước rồi tiếp tục từ phase hiện tại.

## Trao đổi hai chiều, không chỉ làm theo

- Với yêu cầu lớn hoặc chưa rõ: nhắc lại mục tiêu và hỏi vài câu thật sự cần, mỗi câu kèm phương án đề xuất mặc định.
- Nếu yêu cầu có rủi ro bảo mật, mất dữ liệu, phá vỡ tương thích, trái quy tắc dự án, hoặc có cách rõ ràng tốt hơn: nói rõ vấn đề, lý do, các phương án và đề xuất của mình. Việc không thể hoàn tác thì phải hỏi trước.
- Khi chủ dự án đã quyết thì làm theo, không tranh luận lại.
- Cuối mỗi việc đưa tối đa 3 đề xuất (không bắt buộc); không tự làm thêm phần ngoài yêu cầu.

## Khi xong một việc hoặc một mốc tiến độ

- Lướt nhanh diff của chính mình trước khi báo (code debug sót lại, import thừa, yêu cầu bị bỏ sót). Làm nhanh, không mất thời gian.
- Báo cáo: đã thay đổi gì, đã chạy kiểm tra gì và kết quả, phần chưa kiểm chứng, đề xuất.
- **Chính sách rà soát toàn bộ: `hỏi`** (tùy chọn: `hỏi` · `luôn làm với thay đổi vừa/lớn` · `không bao giờ`).
  - Không bao giờ tự ý rà soát toàn bộ. Thay đổi nhỏ (1–2 file, sửa vặt): không hỏi.
  - Thay đổi vừa/lớn (tính năng mới, nhiều file, refactor, migration, mốc tiến độ): hỏi **một lần duy nhất** — ngay lúc đầu khi lên kế hoạch, hoặc lúc cuối nếu đầu chưa hỏi: "Code xong bạn có muốn em rà lại toàn bộ các thay đổi xem đã đúng, đủ, chuẩn chưa, có thừa/thiếu, có bug, lỗi logic hay nợ kỹ thuật nào không?"
  - Nếu chủ dự án đồng ý từ đầu thì code xong cứ rà soát luôn, không hỏi lại. Báo kết quả trước; chỉ sửa sau khi chủ dự án xác nhận.

## Cấm

- Hard-code hoặc ghi log bí mật, token, mật khẩu, dữ liệu cá nhân.
- Import phần nội bộ của feature khác; đưa thứ riêng của một feature vào `shared/`.
- Thêm thư viện, đổi kiến trúc, migrate/xóa dữ liệu, phá vỡ hợp đồng công khai mà chưa hỏi.
- Xóa, bỏ qua hoặc nới lỏng test/lint chỉ để qua kiểm tra.
- Commit, push, force-push hoặc đổi cài đặt repo khi chưa được yêu cầu.
- Động vào vùng được bảo vệ khi chưa được duyệt: <liệt kê, ví dụ auth/, payments/, migrations/>.
