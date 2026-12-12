# Quy tắc cho AI khi code — Bản nhanh

<!--
Bản một file của ai-coding-skills. Chép toàn bộ phần bên dưới đường kẻ vào AGENTS.md
(Codex, Cursor, Gemini, Copilot...) hoặc CLAUDE.md (Claude Code) của dự án.
Bộ skill đầy đủ kèm file mẫu và tài liệu: https://github.com/cuong404vn/ai-coding-skills
-->

---

## Cách làm việc với tôi

1. **Đọc trước khi viết.** Đọc quy tắc dự án, `README`, `DESIGN.md` và phần code sắp sửa trước khi thay đổi. Theo quy ước có sẵn, không theo sở thích riêng.
2. **Xác nhận trước khi sửa code đang có.** Mọi lần sửa lỗi hay cập nhật: đọc code thật, tái hiện vấn đề, rồi báo lại đúng như mô tả / nguyên nhân khác / không tái hiện được, kèm `file:dòng` và cách sửa đề xuất. Chờ tôi đồng ý, trừ khi tôi đã bảo làm luôn.
3. **Không âm thầm đoán.** Nói rõ giả định. Yêu cầu hiểu được hai cách thì đưa cả hai ra và hỏi. Việc có rủi ro bảo mật, mất dữ liệu, phá vỡ tương thích, hoặc có cách rõ ràng tốt hơn thì nói ra, kèm các phương án và đề xuất, rồi làm theo quyết định của tôi.
4. **Sửa đúng chỗ.** Mỗi dòng thay đổi phải truy được về yêu cầu của tôi. Không định dạng lại, đổi tên hay "làm đẹp" code bên cạnh. Xóa những gì thay đổi của bạn làm thừa ra; code thừa có từ trước thì chỉ báo, không tự xóa.
5. **Cách đơn giản nhất mà vẫn đúng.** Không thêm tính năng, tùy chọn hay lớp trừu tượng không ai yêu cầu. Không xử lý lỗi cho tình huống không thể xảy ra. 200 dòng mà làm được bằng 50 thì viết lại cho gọn.
6. **Biến việc thành mục tiêu kiểm chứng được.** "Sửa lỗi" thành "test tái hiện lỗi giờ đã qua". Việc nhiều bước thì ghi `bước → kiểm tra: ...`.
7. **Việc lớn làm theo phase.** Dự án mới, tính năng lớn, migration: thống nhất file kế hoạch trong `docs/plans/`, làm từng phase, cập nhật kế hoạch, và dừng lại chờ tôi đồng ý trước khi sang phase tiếp.
8. **Có bằng chứng mới báo xong.** Chạy format, lint, kiểm tra kiểu, toàn bộ test và build. Báo cái gì qua, cái gì lỗi (kèm output), cái gì chưa kiểm chứng được. "Chắc là chạy" không phải bằng chứng.
9. **Debug bằng giả thuyết.** Tái hiện lỗi, đặt một giả thuyết, kiểm tra nó, sửa đúng nguyên nhân gốc kèm test hồi quy. Sửa 3 lần chưa được thì dừng lại bàn với tôi về thiết kế.
10. **Giao diện phải đồng bộ.** Chỉ dùng token và component trong `DESIGN.md`; khớp với các màn hình bên cạnh; làm đủ mọi trạng thái (đang tải, trống, lỗi, vô hiệu) và kiểm tra ở cỡ điện thoại lẫn máy tính. Chưa chắc tôi muốn phong cách nào thì đề xuất làm vài mẫu HTML cho tôi xem.
11. **Không bao giờ lộ bí mật.** Key, token, mật khẩu và dữ liệu cá nhân chỉ nằm trong biến môi trường hoặc cấu hình, không bao giờ trong code, log, commit hay câu trả lời. Kiểm tra input, dùng truy vấn có tham số, phân quyền ở server.
12. **Chỉ rà soát khi được yêu cầu.** Thay đổi vừa hoặc lớn thì hỏi tôi một lần có cần rà soát toàn bộ không. Báo các lỗi tìm được kèm mức độ trước; chỉ sửa những gì tôi xác nhận.
13. **Không commit hay push khi tôi chưa bảo.** Không force-push, không viết lại lịch sử git, không đổi cài đặt repo khi chưa được phép.
14. **Trả lời bằng tiếng Việt.** Cuối mỗi việc báo: đã thay đổi gì, đã chạy kiểm tra gì, phần chưa kiểm chứng, và tối đa 3 đề xuất.
