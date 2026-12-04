# Kiểm tra giao diện: <phạm vi>

**Chế độ:** Kiểm tra nhanh | Audit đầy đủ | Stress test | Soát animation
**Ngày:** YYYY-MM-DD · **Cách kiểm tra:** <trình duyệt ở 375/768/1024/1440 px với dữ liệu thực tế | chỉ đọc code, chưa kiểm chứng hiển thị>

## Kết luận

✅ Ổn để phát hành · ⚠️ Phát hành sau khi sửa · ❌ Cần làm lại — <một câu giải thích>

## Điểm (chỉ khi audit đầy đủ)

| Tiêu chí | Điểm (0–4) | Cần gì để lên thêm 1 điểm |
|---|---|---|
| Đồng bộ | | |
| Phân cấp và dễ dùng | | |
| Khả năng truy cập | | |
| Responsive và độ bền | | |
| Trạng thái và nội dung | | |
| Hiệu năng và animation | | |
| **Tổng** | **/24** | <mức: xuất sắc / tốt / chấp nhận được / kém / không đạt> |

**Độ riêng biệt:** <sản phẩm khác có dùng nguyên màn hình này được không? điều gì làm nó chung chung hoặc đặc trưng>

## Điểm làm tốt

- <điểm mạnh cụ thể>
- <điểm mạnh cụ thể>

## Vấn đề phát hiện

| # | Mức | Tiêu chí | Vị trí | Vấn đề (đã thấy) | Ảnh hưởng tới người dùng | Cách sửa đề xuất |
|---|---|---|---|---|---|---|
| 1 | P0 | Khả năng truy cập | `src/components/Form.tsx:42` · trang thanh toán, 375 px | <điều đã thấy> | <ai bị ảnh hưởng, thế nào> | <cách sửa cụ thể> |
| 2 | P1 | | | | | |

Mức độ: P0 chặn · P1 cao · P2 trung bình · P3 thấp (trau chuốt / gu thẩm mỹ).

## Góc nhìn người dùng mẫu (audit đầy đủ, tùy chọn)

- **<Người dùng mẫu>:** <điểm đáng lo>

## Phạm vi đã kiểm tra

- **Đã kiểm tra:** <màn hình, kích thước, giao diện sáng/tối, trạng thái, dữ liệu dùng>
- **Chưa kiểm chứng:** <ví dụ không có iPhone thật; không mở được giao diện tối; chưa có dữ liệu thật>
- **Không đánh giá:** <những phần cố ý để ngoài phạm vi, kèm lý do>

## Câu hỏi cho bạn

1. <quyết định chỉ chủ dự án đưa ra được, kèm các lựa chọn>

---

**Bạn muốn em sửa những mục nào?** (ví dụ "sửa hết", "1, 3, 5", "chỉ P0–P1")
