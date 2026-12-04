---
# Design token. Giá trị phải lấy từ code hoặc đã thống nhất với chủ dự án; giá trị phỏng đoán ghi "(inferred)".
# "code" ghi nơi đặt từng nhóm token trong mã nguồn.
status: draft            # draft (nháp) | captured (đọc từ code có sẵn) | decided (đã chốt với chủ dự án)
source: <các file đã đọc, hoặc "chốt với chủ dự án ngày YYYY-MM-DD", hoặc "chọn mẫu design-previews/a-x.html ngày YYYY-MM-DD">
updated: YYYY-MM-DD

colors:                  # code: <src/styles/tokens.css :root | tailwind theme.colors | ThemeData>
  light:
    canvas: "#ffffff"          # nền trang
    surface: "#f7f7f8"         # nền vùng
    surface-raised: "#ffffff"  # nền thẻ nổi
    border: "#e4e4e7"
    text: "#18181b"
    text-muted: "#52525b"      # chữ phụ
    text-disabled: "#a1a1aa"
    accent: "#2563eb"          # màu nhấn: nút chính, link, focus
    accent-hover: "#1d4ed8"
    accent-subtle: "#eff6ff"
    on-accent: "#ffffff"       # chữ trên màu nhấn
    focus-ring: "#2563eb"
    success: "#15803d"
    warning: "#b45309"
    danger: "#b91c1c"
    info: "#0369a1"
  dark:                  # xóa nếu sản phẩm không có giao diện tối
    canvas: "#0f0f11"
    surface: "#18181b"
    # ...cùng các vai trò như light

typography:              # code: <...>
  font-ui: "<Tên font>, system-ui, sans-serif"    # kiểm tra font hiển thị đủ dấu tiếng Việt
  font-display: "<tùy chọn, chỉ cho trang marketing>"
  font-mono: "<Tên font>, ui-monospace, monospace"
  scale:                 # tên: cỡ chữ / chiều cao dòng / độ đậm
    caption: 12px / 16px / 400
    body-sm: 14px / 20px / 400
    body: 16px / 24px / 400
    label: 14px / 20px / 500
    h4: 18px / 26px / 600
    h3: 20px / 28px / 600
    h2: 24px / 32px / 600
    h1: 30px / 38px / 700

spacing: [4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96]   # px; code: <...>
density: standard        # dense (dày) | standard (chuẩn) | spacious (thoáng)
radius: { sm: 4px, md: 8px, lg: 12px, full: 9999px }
shadow:
  raised: "0 1px 2px rgb(0 0 0 / 0.06)"
  overlay: "0 8px 24px rgb(0 0 0 / 0.12)"
motion:
  fast: 120ms            # nhấn, hover
  base: 200ms            # menu, tab
  slow: 300ms            # hộp thoại, ngăn kéo
  ease-out: "cubic-bezier(0.22, 1, 0.36, 1)"
  ease-in-out: "cubic-bezier(0.65, 0, 0.35, 1)"
breakpoints: { sm: 640px, md: 768px, lg: 1024px, xl: 1280px }
z-index: { dropdown: 1000, sticky: 1100, overlay: 1300, modal: 1400, toast: 1500, tooltip: 1600 }
---

# Thiết kế: <Tên sản phẩm>

## 1. Bối cảnh sản phẩm

- **Sản phẩm là gì:** <một câu>
- **Người dùng và việc chính:** <ai, cần làm được gì>
- **Các loại màn hình:** <màn hình → loại: thuyết phục (marketing) / thao tác (app, dashboard) / đọc (tài liệu)>
- **Nền tảng và thiết bị:** <web app, desktop, mobile; ưu tiên điện thoại hay máy tính>
- **Bối cảnh sử dụng:** <dùng ở đâu, lúc nào; vì sao mặc định sáng/tối>
- **Ngôn ngữ giao diện:** <ví dụ tiếng Việt, tiếng Anh>
- **Ràng buộc:** <tài sản thương hiệu phải giữ, mức khả năng truy cập, giới hạn hiệu năng>

## 2. Nguyên tắc

<3–5 câu ngắn, kiểm tra được, ví dụ:>
- Dữ liệu là chính: bảng và con số nổi bật, trang trí tối thiểu.
- Chỉ một màu nhấn, dùng cho nút chính, link, focus và vùng chọn.
- Dày nhưng thoáng: khoảng cách nhỏ trong nhóm, khoảng cách rộng giữa các nhóm.

## 3. Công nghệ và thư viện

- Thư viện UI: <ví dụ shadcn/ui trên Radix> · Icon: <một bộ, cỡ 16/20/24, nét 1.5>
- Cách viết style: <Tailwind / CSS modules / ...> · Biểu đồ: <...> · Animation: <CSS transition / Motion>

## 4. Bố cục

- Chiều rộng nội dung tối đa: <1280px> · Lề trang: <24px máy tính, 16px điện thoại>
- Khung trang: <app: thanh trên + sidebar (240px, thu gọn được) | đăng nhập: thẻ giữa 400px | cài đặt: hai cột>
- Điều hướng: <sidebar từ lg; thanh dưới trên app mobile; breadcrumb khi sâu hơn 2 cấp>

## 5. Component

| Component | Biến thể | Trạng thái và quy tắc |
|---|---|---|
| Nút (Button) | primary, secondary, ghost, danger; cỡ sm/md | cao md 40px, bo góc md; vòng focus 2px màu focus-ring; khi loading giữ nguyên chiều rộng; mỗi màn hình một nút primary |
| Ô nhập (Input) | text, select, textarea | nhãn ở trên, gợi ý ở dưới, lỗi ở dưới màu danger; cao 40px |
| Thẻ (Card) | default, interactive | nền surface-raised, bo lg, có viền; không lồng thẻ trong thẻ |
| Bảng (Table) | default, compact | header dính; số căn phải, chữ số đều; có dòng trống và dòng đang tải |
| Hộp thoại (Dialog) | default, confirm | rộng tối đa 480px; giữ focus bên trong; Esc để đóng; xác nhận xóa phải nêu tên thứ bị xóa |
| Thông báo (Toast) | success, error, info | góc dưới phải, tự ẩn sau 5s trừ lỗi |
| <...> | | |

Mọi component tương tác phải có: default, hover, focus-visible, active, disabled, loading, error. Mọi vùng hiển thị dữ liệu phải có: đang tải, trống, lỗi.

## 6. Nội dung và giọng văn

- Giọng: <ví dụ rõ ràng, thân thiện, không dùng thuật ngữ khó>
- Nút: động từ + đối tượng ("Tạo hóa đơn") · Viết hoa: chỉ chữ đầu câu
- Thuật ngữ: <mỗi khái niệm một từ, ví dụ luôn dùng "dự án", không dùng "không gian làm việc">
- Định dạng: <ngày dd/MM/yyyy, tiền VND không có số lẻ, dùng Intl để định dạng>

## 7. Mức tối thiểu về khả năng truy cập

- Độ tương phản: chữ thường ≥ 4.5:1, chữ lớn và điều khiển ≥ 3:1, kiểm tra ở cả hai giao diện.
- Mọi phần tử tương tác có focus nhìn thấy được; dùng được hoàn toàn bằng bàn phím.
- Vùng chạm ≥ 44×44 px; không chặn phóng to.
- Tôn trọng `prefers-reduced-motion`; không dùng màu làm tín hiệu duy nhất.

## 8. Nên / Không nên

- Nên: <...>
- Không nên: <...>

## 9. Quyết định

| Ngày | Quyết định | Lý do |
|---|---|---|
| YYYY-MM-DD | <ví dụ: kiểu nút chính = nền đầy, bo tròn (trước đây lẫn lộn)> | <chủ dự án chọn; đang dùng ở hầu hết màn hình> |

## 10. Câu hỏi còn mở

- <điều chưa biết hoặc đang phỏng đoán>

## 11. Nhật ký thay đổi

| Ngày | Thay đổi |
|---|---|
| YYYY-MM-DD | Tạo mới |
