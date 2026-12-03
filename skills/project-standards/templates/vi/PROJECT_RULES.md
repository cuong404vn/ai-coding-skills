# Quy tắc dự án — <Tên dự án>

Áp dụng cho mọi người và mọi AI agent thay đổi code, test, dữ liệu, cấu hình hoặc tài liệu trong repo này.

- **PHẢI** — bắt buộc thì thay đổi mới được coi là xong.
- **KHÔNG ĐƯỢC** — cấm, trừ khi có ngoại lệ được ghi rõ.
- **NÊN** — mặc định; nếu không làm thì giải thích trong PR.

## 1. Mục tiêu và phạm vi

- Dự án làm gì: <một hai câu>
- Người dùng: <ai>
- Ngoài phạm vi: <những gì cố ý không làm>
- Nhóm: <một mình / N dev> · Vòng đời: <thử nghiệm / dài hạn> · Độ nhạy dữ liệu: <thấp / dữ liệu cá nhân / thanh toán>

## 2. Công nghệ

| Phần | Công nghệ | Phiên bản |
|---|---|---|
| Ngôn ngữ | <> | <> |
| Framework | <> | <> |
| Database / lưu trữ | <> | <> |
| Test | <> | <> |
| Quản lý gói | <> | <> |

## 3. Bản đồ thư mục

```text
<dán cây thư mục thật, 2 cấp, mỗi dòng một mô tả ngắn>
```

## 4. Quy tắc phụ thuộc

```text
entry / UI / route -> use case -> quy tắc nghiệp vụ & hợp đồng <- adapter hạ tầng
```

- Feature chỉ import feature khác qua cửa công khai (`index.*`).
- `shared/` KHÔNG ĐƯỢC import `features/`.
- Code nghiệp vụ KHÔNG ĐƯỢC import kiểu của UI, HTTP, database hay SDK bên thứ ba.
- Composition root: `<đường dẫn>` — nơi duy nhất ghép mọi thứ lại.
- Được ép bằng: <ESLint rule / dependency-cruiser / import-linter / test kiến trúc / chỉ review>

## 5. Code đặt ở đâu

| Tôi cần... | Đặt vào |
|---|---|
| Thêm trang / route / lệnh | `<đường dẫn>` (mỏng: kiểm tra input, gọi use case, trả kết quả) |
| Thêm logic nghiệp vụ | `src/features/<feature>/` |
| Gọi một API bên ngoài mới | adapter trong `src/infra/<dịch-vụ>/` + interface để feature dùng |
| Thêm giá trị cấu hình | `src/config/` + `.env.example` |
| Thêm thành phần dùng chung (lỗi, logger, id) | `src/shared/` — chỉ khi 3+ feature cùng dùng |
| Thay đổi database | file migration mới trong `<đường dẫn migrations>` |

## 6. Vùng được bảo vệ

Thay đổi ở đây PHẢI được chủ dự án duyệt và có test:

- <xác thực / phân quyền>
- <thanh toán / bản quyền>
- <migration database / định dạng dữ liệu đã lưu>
- <cấu hình bảo mật / CI / triển khai>

## 7. Quy tắc dữ liệu

- Vị trí lưu dữ liệu do `<module>` quản lý; nơi khác không tự ghép đường dẫn dữ liệu.
- Định dạng dữ liệu đã lưu là hợp đồng: trường mới phải có giá trị mặc định; thay đổi phá vỡ cần version, migration và đường lùi.
- Test và môi trường dev KHÔNG ĐƯỢC dùng dữ liệu thật của người dùng hay dịch vụ production.
- Không ghi đè file người dùng hoặc kết quả có sẵn khi không có chủ đích rõ ràng.

## 8. Quy tắc viết code

- Theo [formatter và linter]; không chống lại chúng.
- Tên rõ nghĩa; không số ma thuật; không có thư mục `utils` kiểu bãi rác.
- Xem lại file khi gần ~300 dòng; không thêm trách nhiệm mới vào file trên ~400 dòng.
- Không nuốt lỗi; thông báo cho người dùng thân thiện, log chi tiết, không bao giờ log bí mật.
- Cấu hình được kiểm tra ngay khi khởi động.
- <quy tắc riêng: giao diện, đa ngôn ngữ, khả năng truy cập, hiệu năng...>

## 9. Bảo mật

- Kiểm tra mọi input không tin cậy bằng schema ở biên.
- Truy vấn có tham số; không dùng shell/eval với input.
- Phân quyền ở server cho mọi hành động và mọi đối tượng.
- Bí mật chỉ nằm trong biến môi trường/trình quản lý bí mật; không bao giờ commit `.env`.
- Thư viện được khóa phiên bản và quét lỗ hổng trong CI.

## 10. Git

- Conventional Commits (`feat:`, `fix:`, `refactor:`, `docs:`, `test:`, `chore:`).
- Nhánh: `feat/...`, `fix/...`; `main` luôn ở trạng thái phát hành được.
- <Làm nhóm: bắt buộc PR + 1 review + CI xanh; không push thẳng lên main.>
- Phát hành: tag SemVer + `CHANGELOG.md`.

## 11. Cổng chất lượng

```text
<lệnh check>   # kiểm tra format -> lint -> kiểm tra kiểu -> test -> build
```

Bước nào không chạy được thì báo là **chưa kiểm chứng**, không bao giờ coi là đã qua.

## 12. Định nghĩa "Xong"

- [ ] Code nằm đúng module sở hữu; quy tắc phụ thuộc còn nguyên.
- [ ] Hợp đồng và dữ liệu đã lưu được giữ nguyên hoặc migrate có chủ đích.
- [ ] Đã xử lý kiểm tra input, phân quyền, bí mật và lỗi.
- [ ] Đã thêm/cập nhật test; có test hồi quy cho bug.
- [ ] Cổng chất lượng chạy qua.
- [ ] Đã cập nhật README / PROJECT_RULES / CHANGELOG nếu cần.
- [ ] Đã báo các rủi ro chưa kiểm chứng.

## 13. Ngoại lệ

Muốn phá một quy tắc, ghi trong PR (hoặc ADR): quy tắc nào, vì sao cách thông thường không được, đã cân nhắc phương án nào, rủi ro, và có nên đổi quy tắc vĩnh viễn không.
