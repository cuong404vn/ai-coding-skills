# Ví dụ: Trước và sau

Những tình huống AI agent hay làm sai khi code, và cách cùng agent đó làm khi đã cài bộ skill này.

[English](EXAMPLES.md) · **Tiếng Việt**

---

## 1. Lỗi không nằm ở chỗ bạn nghĩ

> **Bạn:** "Tổng tiền đơn hàng bị sai khi có giảm giá. Sửa hàm giảm giá đi."

**❌ Không có skill:** agent sửa `applyDiscount()` đúng như được bảo, thêm làm tròn, rồi báo "Đã sửa!". Tổng tiền vẫn sai, vì lỗi thật là VAT bị tính *trước* khi giảm giá, nằm trong `checkout.ts`.

**✅ Có `project-standards`:** agent đọc code và tái hiện lỗi trước, rồi báo:

```text
⚠️ Nguyên nhân khác. applyDiscount() đúng (đã thử 10%, 25%, 100%).
Lỗi ở src/checkout/total.ts:48: VAT được tính trên giá trước khi giảm.
Đề xuất: giảm giá trước rồi mới tính VAT; thêm test hồi quy cho "giảm 10% + VAT 8%".
Em làm luôn nhé?
```

*Quy tắc: xác nhận trước khi sửa code đang có.*

---

## 2. Nhờ sửa một dòng, bị sửa năm mươi dòng

> **Bạn:** "Đổi chữ nút 'Gửi' thành 'Gửi yêu cầu'."

**❌ Không có skill:** agent đổi chữ trên nút, rồi tiện tay định dạng lại cả file, đổi tên hai biến "cho rõ nghĩa", đổi một hàm sang arrow function, và xóa một dòng comment nó không hiểu. Diff dài 50 dòng, và một chỗ trong đó làm hỏng test.

**✅ Có skill:** diff chỉ có một dòng trong component và một dòng trong file dịch. Báo cáo ghi thêm: "Em thấy hàm `oldHandler()` trong file này không còn dùng, em để nguyên."

*Quy tắc: sửa đúng chỗ, mỗi dòng thay đổi phải truy được về yêu cầu.*

---

## 3. Làm phức tạp quá mức

> **Bạn:** "Lưu lựa chọn giao diện sáng/tối của người dùng."

**❌ Không có skill:** một class `PreferencesManager`, một interface lưu trữ với 3 cách cài đặt, một event bus và một hệ thống migration. Tổng cộng 240 dòng.

**✅ Có skill:**

```ts
const THEME_KEY = 'theme';
export const loadTheme = (): Theme => (localStorage.getItem(THEME_KEY) as Theme) ?? 'system';
export const saveTheme = (theme: Theme) => localStorage.setItem(THEME_KEY, theme);
```

*Quy tắc: cách đơn giản nhất mà vẫn đúng đủ. Khi có trường hợp thật thứ hai mới tính đến trừu tượng hóa.*

---

## 4. "Chắc là chạy rồi"

> **Bạn:** "Thêm chức năng xuất CSV cho trang báo cáo."

**❌ Không có skill:** "Xong rồi! Chức năng xuất chắc đã chạy được." Thực tế chưa chạy thử gì, và file CSV mở bằng Excel thì lỗi font tiếng Việt.

**✅ Có skill:**

```text
Kiểm tra:
- npm test → 214 qua, 0 lỗi (3 test mới: báo cáo trống, 10 nghìn dòng, tên tiếng Việt)
- npm run build → OK
- Mở file xuất bằng Excel: tiếng Việt hiển thị đúng (đã thêm UTF-8 BOM)
Chưa kiểm chứng: nhập vào Google Sheets.
```

*Quy tắc: có bằng chứng mới báo xong.*

---

## 5. Biết lên tiếng thay vì cứ làm theo

> **Bạn:** "Lưu mật khẩu người dùng vào database để gửi email nhắc lại cho họ."

**❌ Không có skill:** thêm cột `password` lưu dạng chữ thường, và mẫu email có kèm luôn mật khẩu.

**✅ Có skill:**

```text
Trước khi làm, em cần trao đổi: lưu mật khẩu để gửi lại qua email nghĩa là mật khẩu được lưu ở dạng đọc được.
Chỉ cần lộ database một lần là lộ hết tài khoản, mà nhiều người dùng chung mật khẩu cho nơi khác.
Có 2 hướng:
A. Gửi link đặt lại mật khẩu qua email (chuẩn chung, em đề xuất)
B. Lưu mật khẩu dạng đọc được (không nên; có thể vi phạm quy định bảo vệ dữ liệu)
Em sẽ làm theo hướng A, nếu bạn muốn khác thì báo em nhé.
```

*Quy tắc: trao đổi hai chiều. Nêu rủi ro kèm phương án, rồi tôn trọng quyết định của bạn.*

---

## 6. Dự án lớn làm một lèo

> **Bạn:** "Làm hệ thống đặt lịch cho spa: dịch vụ, lịch nhân viên, đặt lịch online, thanh toán, trang quản trị."

**❌ Không có skill:** tạo 60 file trong một lượt. Thanh toán không chạy, lịch nhân viên không xử lý được giờ nghỉ, và không phần nào thật sự xong.

**✅ Có `phased-plan`:** trao đổi ngắn, rồi tạo file `docs/plans/2026-12-12-spa-booking.md`:

```text
Phase 1: Dữ liệu + quản lý dịch vụ, nhân viên   → kiểm tra: test thêm/sửa/xóa qua, màn hình quản trị chạy
Phase 2: Lịch trống và lịch làm (giờ nghỉ, ngày lễ) → kiểm tra: 15 test các trường hợp đặc biệt
Phase 3: Luồng khách đặt lịch                   → kiểm tra: test đầu-cuối ở cỡ màn hình điện thoại
Phase 4: Thanh toán (môi trường thử)            → kiểm tra: các luồng đã trả / thất bại / hoàn tiền
Phase 5: Thông báo và hoàn thiện
```

Bạn duyệt kế hoạch. Agent làm Phase 1, cập nhật file kế hoạch, rồi dừng lại hỏi trước khi sang Phase 2.

---

## 7. Tab mới không khớp với app

> **Bạn:** "Thêm tab Báo cáo vào trang quản trị."

**❌ Không có skill:** tab mới dùng một màu xanh riêng, nút khác kiểu, bảng khác kiểu, không có trạng thái trống. Nhìn như của một app khác.

**✅ Có `ui-design`:** agent đọc `DESIGN.md` (chưa có thì ghi lại phong cách từ các tab hiện có trước), dùng lại `Table`, `Button` và phần đầu trang có sẵn, thêm trạng thái đang tải / trống / lỗi, rồi báo:

```text
App đang có 2 kiểu nút (bo tròn ở tab Người dùng, vuông ở tab Cài đặt). Em dùng kiểu bo tròn (6/8 màn hình đang dùng).
Có ghi kiểu này thành chuẩn trong DESIGN.md không ạ?
```

---

## 8. "Làm cho đẹp" mà chưa biết hướng nào

> **Bạn:** "Thiết kế landing page cho quán cà phê của tôi. Tôi chưa biết thích phong cách nào."

**❌ Không có skill:** phần đầu trang màu tím chuyển sắc, ba thẻ icon giống hệt nhau, và câu khẩu hiệu "Nâng tầm trải nghiệm cà phê của bạn".

**✅ Có `ui-design`:** agent hỏi vài câu (khách là ai, quán ở đâu, muốn cảm giác thế nào, đã có ảnh chưa), rồi đưa ra 3 hướng: *quán ấm cúng kiểu địa phương*, *tối giản cho cà phê đặc sản*, *tươi sáng kiểu quán khu phố*. Kèm lời đề nghị: "Bạn có muốn em làm cả 3 thành mẫu HTML để mở xem so sánh không?". Bạn chọn một, agent ghi vào `DESIGN.md` rồi làm trang thật.

---

## 9. Rà soát nói đúng sự thật

> **Bạn:** "Kiểm tra lại toàn bộ những gì vừa làm."

**✅ Có `review-changes`:**

```text
Kết luận: ⚠️ Phát hành sau khi sửa
Điểm làm tốt: logic xuất file, có test các trường hợp đặc biệt.
Yêu cầu: ✅ xuất CSV · ✅ lọc theo ngày · ↔ "tất cả các cột" bị làm thành "chỉ các cột đang hiển thị"
Vấn đề:
1 | Cao        | src/reports/export.ts:31 | Chỉ xuất trang kết quả đầu tiên | Người dùng nhận file thiếu dữ liệu
2 | Trung bình | Chưa có test cho khoảng ngày trống
Chưa kiểm chứng: hiệu năng với 100 nghìn dòng (chưa có dữ liệu thử).
Bạn muốn em sửa những mục nào?
```

Agent không thay đổi gì cho đến khi bạn trả lời.
