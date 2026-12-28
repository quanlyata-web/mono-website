# Hướng dẫn website bán nón Mono

## 1. Sửa thông tin shop

Mọi thông tin nằm trong một file: `js/du-lieu.js`. Chỗ ghi `[MẪU]` là nội dung ví dụ cần thay, chỗ ghi `[CHƯA CÓ]` đang để trống.

Sửa ngay trên GitHub:
1. Mở `js/du-lieu.js`, bấm biểu tượng cây bút ở góc phải.
2. Sửa chữ nằm giữa hai dấu ngoặc kép. Giữ nguyên dấu ngoặc và dấu phẩy.
3. Bấm **Commit changes**.

Thêm ảnh thật:
1. Mở thư mục `images`, bấm **Add file → Upload files**, kéo ảnh vào. Đặt tên không dấu, ví dụ `basic-den.jpg`.
2. Trong `js/du-lieu.js`, thêm vào mẫu nón: `photos: { den: "images/basic-den.jpg" }`.

## 2. Cho đơn hàng đổ về Google Sheet

1. Tạo Google Sheet mới, đặt tên "Mono – Đơn hàng web".
2. Vào **Tiện ích mở rộng → Apps Script**, xoá mã có sẵn, dán nội dung file `google-sheet-nhan-don.gs`, bấm Lưu.
3. Bấm **Triển khai → Tùy chọn triển khai mới → Ứng dụng web**. Chọn thực thi với tư cách **Tôi**, người có quyền truy cập **Bất kỳ ai**.
4. Cấp quyền rồi chép URL ứng dụng web (dạng `https://script.google.com/macros/s/.../exec`).
5. Dán URL vào `sheetUrl` trong `js/du-lieu.js`.
6. Đặt một đơn thử và mở Sheet xem có dòng mới không. Web không biết được khi đoạn mã trong Sheet bị lỗi, nên bước này bắt buộc.

## 3. Đo quảng cáo

- Điền ID vào `fbPixel` và `tiktokPixel` trong `js/du-lieu.js`.
- Gắn UTM vào link quảng cáo, ví dụ `https://ten-mien.vn/?utm_source=facebook&utm_campaign=non-tron&utm_content=video1`. Cột "Nguồn" trong Sheet cho biết đơn đến từ quảng cáo nào.

## 4. Trước khi mở bán

- [ ] Không còn chỗ nào ghi `[MẪU]`, `[CHƯA CÓ]`, `[Cần bổ sung]` hoặc `sample:true` trong `js/du-lieu.js`.
- [ ] Đơn thử đã về Google Sheet.
- [ ] Website đã được xác nhận thông báo theo Điều 14 Luật Thương mại điện tử 122/2025/QH15 và Điều 23 Nghị định 248/2026/NĐ-CP.
- [ ] Đổi `chayThu: true` thành `chayThu: false`.
