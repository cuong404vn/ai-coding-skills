# Kế hoạch: <Tên dự án hoặc bản cập nhật>

- **Trạng thái:** 📝 Nháp | ✅ Đã duyệt | 🟡 Đang làm | ✅ Hoàn thành
- **Tạo ngày:** YYYY-MM-DD · **Cập nhật:** YYYY-MM-DD
- **Phase hiện tại:** <N — tên>
- **Rà soát toàn bộ:** sau mỗi phase | chỉ cuối cùng | không

## 1. Mục tiêu

<Hai ba câu: làm xong thì có gì, dành cho ai.>

**Ngoài phạm vi:** <những gì kế hoạch này cố ý không làm>

## 2. Yêu cầu

- [ ] <Bắt buộc 1>
- [ ] <Bắt buộc 2>
- Có thì tốt: <...>

## 3. Hướng làm

<Mô tả ngắn kiến trúc/cách làm, các module chính, mô hình dữ liệu, tích hợp bên ngoài. Dẫn tới `docs/architecture.md` nếu có.>

## 4. Ràng buộc chung

<Giá trị và quy tắc mọi phase phải theo, ghi một lần: phiên bản, giới hạn, cách đặt tên, định dạng dữ liệu, ngân sách hiệu năng.>
- <ví dụ: Node 22, PostgreSQL 16; tiền lưu dạng số nguyên VND; lỗi API dạng { code, message }>

## 5. Điểm cần chú ý khi kiểm tra

<Các đầu vào hoặc tình huống lỗi mà yêu cầu ngầm đòi hỏi nhưng chưa có test; mỗi mục gán cho một phase.>
- <ví dụ: gửi trùng cùng một đơn hàng → Phase 2>

## 6. Quyết định

| Ngày | Quyết định | Lý do |
|---|---|---|
| YYYY-MM-DD | <ví dụ: dùng PostgreSQL thay vì SQLite> | <vì sao> |

**Câu hỏi còn mở:** <các câu hỏi đang chờ trả lời>

## 7. Các phase

### Phase 1 — <Tên>  ·  ⬜ Chưa bắt đầu

**Mục tiêu:** <cuối phase này cái gì chạy được>

**Công việc**
- [ ] <việc>
- [ ] <việc>

**File:** <đường dẫn chính xác sẽ tạo hoặc sửa>

**Giao tiếp:** <hàm, endpoint, schema, component mà phase này dùng và cung cấp>

**Tiêu chí hoàn thành**
- [ ] <kết quả quan sát và kiểm tra được>
- [ ] Kiểm tra chạy qua: `<lệnh check>`

**Kiểm thử:** <test cần thêm; lệnh và kết quả mong đợi, ví dụ `npm test` → tất cả qua>

**Rủi ro:** <điều gì có thể hỏng>

**Quyết định trong lúc làm:** <điền khi làm: quyết định · lý do · thiệt hại nếu sai>

**Kết quả:** <điền khi xong: đã làm gì, kết quả kiểm tra, khác kế hoạch ở đâu, việc còn lại>

---

### Phase 2 — <Tên>  ·  ⬜ Chưa bắt đầu

<cấu trúc như trên>

---

### Phase 3 — <Tên>  ·  ⬜ Chưa bắt đầu

<cấu trúc như trên>

## 8. Nhật ký tiến độ

| Ngày | Phase | Kết quả | Commit | Test |
|---|---|---|---|---|
| YYYY-MM-DD | Kế hoạch | Đã duyệt kế hoạch | — | — |

<!-- Ký hiệu: ⬜ Chưa bắt đầu · 🟡 Đang làm · ✅ Xong · ⚠️ Xong nhưng còn vấn đề · ⛔ Bị chặn -->
