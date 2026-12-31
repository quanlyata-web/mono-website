# Hướng dẫn website bán nón MONOVNA

## 1. Sửa thông tin shop

Mọi thông tin nằm trong một file: `js/du-lieu.js`. Chỗ ghi `[MẪU]` là nội dung ví dụ cần thay, chỗ ghi `[CHƯA CÓ]` đang để trống.

Sửa ngay trên GitHub:
1. Mở `js/du-lieu.js`, bấm biểu tượng cây bút ở góc phải.
2. Sửa chữ nằm giữa hai dấu ngoặc kép. Giữ nguyên dấu ngoặc và dấu phẩy.
3. Bấm **Commit changes**.

Thêm ảnh thật:
1. Mở thư mục `images`, bấm **Add file → Upload files**, kéo ảnh vào. Đặt tên không dấu, ví dụ `ms431-den.jpg`.
2. Trong `js/du-lieu.js`, sửa `photo` của mẫu nón thành `photo:"images/ms431.jpg"` (một ảnh chung), hoặc thêm `photos: { den: "images/ms431-den.jpg" }` (ảnh riêng từng màu). Khi đổi `photo` sang ảnh khác thì xoá phần `crops` và `trim` của mẫu đó.

Báo hết hàng: thêm màu đã hết vào `out`, ví dụ `out:["den"]`.
Ẩn một mẫu nón: thêm `an:true,` ngay sau mã nón, ví dụ `id:"ms436", an:true,`. Xoá `an:true,` là mẫu hiện lại.

## 2. Cho đơn hàng đổ về Google Sheet

1. Mở Google Sheet nhận đơn. Giữ Sheet ở chế độ riêng tư vì có thông tin khách hàng. Vào **Tệp → Cài đặt**, chọn múi giờ **(GMT+07:00) Hồ Chí Minh** để giờ đặt hàng ghi đúng.
2. Vào **Tiện ích mở rộng → Apps Script**. Xoá hết mã có sẵn, dán toàn bộ nội dung file `google-sheet-nhan-don.gs`, bấm biểu tượng **Lưu**.
3. Ở ô chọn hàm phía trên, chọn `thuNhanDon`, bấm **Chạy**, rồi cấp quyền bằng tài khoản Google của shop. Mở lại Sheet, thấy dòng "ĐƠN THỬ" là đúng.
4. Bấm **Triển khai → Tùy chọn triển khai mới**, chọn loại **Ứng dụng web**. Thực thi với tư cách **Tôi**, người có quyền truy cập **Bất kỳ ai**, rồi bấm **Triển khai**.
5. Chép URL ứng dụng web, có dạng `https://script.google.com/macros/s/.../exec`. Mở thử URL, thấy "Link nhận đơn đang hoạt động." là đúng.
6. Dán URL vào `sheetUrl` trong `js/du-lieu.js`.
7. Mở web bằng link có `?donthu=1` ở cuối, ví dụ `https://monovna.vn/?donthu=1` (khi `chayThu: true`, web chỉ nhận đơn từ link này). Khi `chayThu: false`, đơn từ mọi link đều là đơn thật, nên khi thử hãy ghi "ĐƠN THỬ" vào ô ghi chú. Đặt một đơn thử và mở Sheet xem có dòng mới không. Web chỉ báo đặt hàng thành công khi Sheet trả lời "ok".

Khi sửa đoạn mã về sau: **Triển khai → Quản lý các tùy chọn triển khai → biểu tượng bút → Phiên bản mới → Triển khai**. Làm vậy thì URL giữ nguyên.

## 3. Đo quảng cáo

- Điền ID vào `fbPixel` và `tiktokPixel` trong `js/du-lieu.js`.
- Gắn UTM vào link quảng cáo, ví dụ `https://monovna.vn/?utm_source=facebook&utm_campaign=non-tron&utm_content=video1`. Cột "Nguồn" trong Sheet cho biết đơn đến từ quảng cáo nào.

## 4. Đưa web lên mạng (Cloudflare) và nối tên miền iNET

Đưa web lên:
1. Đăng nhập https://dash.cloudflare.com, vào **Workers & Pages → Create application → From Git repository → GitHub**.
2. Cho phép Cloudflare đọc riêng kho `mono-website`, rồi chọn kho đó.
3. Tên dự án: `mono-website` (phải trùng `name` trong `wrangler.jsonc`). Git branch: `main`. Build command: để trống. Deploy command: `npx wrangler deploy`. Root directory: để trống hoặc `/`.
4. Bấm **Save and Deploy**. Web có địa chỉ kết thúc bằng `workers.dev`. Từ đó, mỗi lần nhánh `main` thay đổi thì web tự cập nhật.

File `.assetsignore` quy định chỉ các trang web, `css`, `js` và `images` được đưa lên mạng. Thêm trang `.html` mới thì ghi thêm một dòng vào file này.

Nối tên miền monovna.vn (đã mua ở iNET):
1. Trong cùng tài khoản Cloudflare đó, vào **Domains → Onboard a domain**, nhập `monovna.vn`, bấm **Continue**, chọn gói **Free**. Ở bảng bản ghi DNS, xoá các dòng có sẵn của `monovna.vn` và `www` (trang tạm của iNET), rồi bấm **Continue**. Cloudflare cấp 2 nameserver.
2. Ở iNET, nếu tên miền đang bật DNSSEC thì tắt trước. Mở chi tiết tên miền, khối **Nameserver và bản ghi → Cập nhật DNS**. Để trống ô **Tự động bật OneShield**, thay nameserver cũ bằng 2 nameserver của Cloudflare, bấm **Cập nhật DNS**. Thường mất vài phút đến vài giờ.
3. Khi Cloudflare báo tên miền đã hoạt động, mở dự án `mono-website` → **Settings → Domains & Routes → Add → Custom Domain**, nhập `monovna.vn`, bấm **Add Custom Domain**. Làm lại một lần cho `www.monovna.vn`.

## 5. Trước khi mở bán

- [ ] Không còn chỗ nào ghi `[MẪU]`, `[CHƯA CÓ]`, `[Cần bổ sung]` hoặc `sample:true` trong `js/du-lieu.js`.
- [ ] Ảnh nón đã chép vào thư mục `images`, không còn link `ibyteimg.com` (máy chủ của TikTok).
- [ ] Giá và tình trạng còn hàng đã đối chiếu lại với shop.
- [ ] Đơn thử đã về Google Sheet, giờ ghi đúng, và đã xoá các dòng đơn thử.
- [ ] Website đã được xác nhận thông báo theo Điều 14 Luật Thương mại điện tử 122/2025/QH15 và Điều 23 Nghị định 248/2026/NĐ-CP.
- [x] Đổi `chayThu: true` thành `chayThu: false` để web nhận đơn thật.

## 6. Các trang con và Google

Mỗi nhóm nón có một trang riêng (ví dụ `/non-jean`), tự lấy sản phẩm từ `js/du-lieu.js` theo `type`. Thêm hoặc bớt sản phẩm thì trang tự cập nhật, không cần sửa trang.

Thêm trang cho một nhóm mới:
1. Chép `non-jean.html` thành file mới, ví dụ `non-tron.html`. Sửa tiêu đề, mô tả, địa chỉ `/non-jean`, đoạn giới thiệu và `data-nhom` (phải trùng `type` của sản phẩm).
2. Thêm một dòng vào `TRANG_NHOM` trong `js/khung.js`, một dòng vào `sitemap.xml` và một dòng vào `.assetsignore`.
3. Muốn hiện trên menu đầu trang thì thêm link vào thẻ `<nav>` của các file `.html`.

Google tìm thấy web khi `choGoogle: true` trong `js/du-lieu.js`; đổi thành `false` thì mọi trang đều chặn Google. Việc này không phụ thuộc `chayThu` (nhận đơn hay chưa). `robots.txt` vẫn cho Google đọc trang, vì Google phải đọc được trang mới thấy dấu chặn.
