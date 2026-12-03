# Đóng góp cho <Tên dự án>

## Cài đặt

1. Cài <yêu cầu>.
2. `cp .env.example .env` rồi điền giá trị cho môi trường dev.
3. `<lệnh cài>`
4. `<lệnh check>` — phải chạy qua trước khi bắt đầu.

## Quy trình

1. Chọn hoặc mở một issue. Thay đổi lớn thì thảo luận trước (issue hoặc ADR trong `docs/decisions/`).
2. Tạo nhánh từ `main`: `feat/<tên-ngắn>`, `fix/<issue>`, `refactor/...`, `docs/...`.
3. Commit nhỏ, theo [Conventional Commits](https://www.conventionalcommits.org/).
4. Thêm hoặc cập nhật test. Sửa bug thì bắt đầu bằng test tái hiện lỗi.
5. Chạy `<lệnh check>`.
6. Mở pull request theo mẫu. Giữ PR gọn (nên dưới 400 dòng thay đổi).
7. Xử lý góp ý review; maintainer merge khi đã duyệt và CI xanh.

## Quy tắc

Đọc [PROJECT_RULES.md](PROJECT_RULES.md), nhất là phần bản đồ thư mục, quy tắc phụ thuộc và "Code đặt ở đâu".

## Review

Người review kiểm tra theo thứ tự: đúng và an toàn → an toàn dữ liệu và hợp đồng → thiết kế → test → dễ đọc. Góp ý không bắt buộc thì đánh dấu `nit:`.

## Báo lỗi bảo mật

Không mở issue công khai. Xem [SECURITY.md](SECURITY.md).
