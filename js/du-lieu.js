/* =====================================================================
   DỮ LIỆU CỦA SHOP MONOVNA: chỉ cần sửa file này, không cần sửa file khác.
   - Chữ và link nằm giữa hai dấu ngoặc kép "...", giữ nguyên dấu ngoặc và dấu phẩy.
   - Chỗ ghi [MẪU] là nội dung ví dụ, phải thay bằng thông tin thật.
   - Chỗ ghi [CHƯA CÓ] đang để trống, chờ bổ sung.
   ===================================================================== */
const CONFIG = {
  // chayThu: true  = web chưa nhận đơn, giỏ hàng mời khách nhắn Zalo hoặc gọi shop. Đặt đơn thử bằng link có ?donthu=1.
  //          false = nhận đơn thật từ mọi khách. Muốn tạm ngừng nhận đơn thì đổi lại thành true.
  chayThu: false,
  // choGoogle: true = cho Google tìm thấy web, false = chặn Google.
  choGoogle: true,

  // ---------- LIÊN HỆ ----------
  shop: "MONOVNA",
  phone: "0902 703 045",              // SĐT hiển thị
  email: "quanly.monoshop@gmail.com",
  zalo: "0902703045",                  // SĐT Zalo (không dấu cách)
  messenger: "",                      // [CHƯA CÓ] tên hoặc ID fanpage, ví dụ "61574058930389"
  shopee: "",                          // [CHƯA CÓ] link shop Shopee
  tiktok: "",                          // [CHƯA CÓ] link TikTok Shop
  address: "TP. Hồ Chí Minh",

  // ---------- CHỦ SỞ HỮU WEBSITE ----------
  owner: {
    name: "HỘ KINH DOANH THỜI TRANG MONO", // tên hộ kinh doanh, công ty hoặc cá nhân
    represent: "",                     // [CHƯA CÓ] người đại diện
    address: "Số 98 đường B1, Khu đô thị Đông Tăng Long, Phường Long Phước, Thành phố Hồ Chí Minh",
    taxCode: ""                        // [CHƯA CÓ] mã số thuế, chỉ hiện ở trang chính sách
  },

  // ---------- NHẬN ĐƠN VÀ QUẢNG CÁO ----------
  sheetUrl: "https://script.google.com/macros/s/AKfycbx0VRvzlA3HreSLxOhveYpQaeIGUFz8rKG2iT1Lyx4cCIJDb39TiO5wLuzAONQ55bC1ng/exec",                        // URL Google Apps Script (xem HUONG-DAN.md) – đơn sẽ đổ về Google Sheet
  fbPixel: "",                         // [CHƯA CÓ] ID Facebook Pixel, vd "123456789"
  tiktokPixel: "",                     // [CHƯA CÓ] ID TikTok Pixel

  // ---------- PHÍ GIAO HÀNG ----------
  // 1 nón: tính shipFee. Từ freeShipQty nón trở lên: miễn phí.
  shipFee: 20000,
  freeShipQty: 2,                      // mua từ N nón được miễn ship

  // ---------- CHỮ QUẢNG CÁO TRÊN TRANG [MẪU] ----------
  announce: "Miễn phí giao hàng khi mua từ 2 nón · Kiểm tra hàng rồi mới trả tiền",
  // Trang chủ. sp:[mã nón, màu] lấy từ danh sách sản phẩm. Muốn dùng ảnh riêng thì thêm photo:"images/ten-anh.jpg" (ảnh vuông).
  trangChu: {
    // khung ưu đãi: 6 nón kèm giá, giá tự lấy theo danh sách sản phẩm
    uuDai: { nho:"Ưu đãi giao hàng", ten:"Mua 2 nón, miễn phí ship", non:[["ms429","do"],["ms474","xanhnhat"],["ms469","den"],["ms331","trangxanh"],["ms461","den"],["ms427","do"]] },
    anhLon: { sp:["ms475","den"], nho:"Hàng mới về", ten:"Cá tính từ chiếc nón", link:"Xem hàng mới", url:"/san-pham" },
    nhom: [
      { nho:"Nón jean & nón kaki", ten:"Dễ phối, đội mỗi ngày.", mota:"Jean bụi bặm hợp áo thun, sơ mi hay áo khoác. Kaki gọn gàng cho ngày đi làm, đi học.", o:[
        { sp:["ms466","xanhnhat"], nho:"Bụi bặm, dễ phối", link:"Xem nón jean", url:"/non-jean" },
        { sp:["ms293","do"], nho:"Gọn gàng mỗi ngày", link:"Xem nón kaki", url:"/non-kaki" } ] },
      { nho:"Snapback & nón phối lưới", ten:"Đội thoáng, chất đường phố.", mota:"Snapback lưỡi ngang cá tính. Nón phối lưới phía sau, thoáng khi đội lâu.", o:[
        { sp:["ms446","den"], nho:"Lưỡi ngang cá tính", link:"Xem nón snapback", url:"/non-snapback" },
        { sp:["ms440","trang"], nho:"Thoáng khi đội lâu", link:"Xem nón phối lưới", url:"/non-phoi-luoi" } ] },
      { nho:"Nón dù & đặt theo yêu cầu", ten:"Nhẹ khi vận động, riêng cho nhóm.", mota:"Nón dù nhẹ, hợp khi chơi thể thao. Cần nón in, thêu logo cho công ty, lớp học hay sự kiện thì đặt riêng từ 5 nón.", o:[
        { sp:["ms431","trang"], nho:"Nhẹ và thoáng", link:"Xem nón dù", url:"/non-du" },
        { sp:["ms454","den"], nho:"Từ 5 đến 1.000 nón", link:"Đặt nón theo yêu cầu", url:"/dat-theo-yeu-cau" } ] }
    ]
  },
  policies: [["Miễn phí giao hàng","Cho đơn từ 2 nón"],["Kiểm tra trước khi nhận","Ưng mới trả tiền"],["Đổi mẫu trong 7 ngày","Nón chưa qua sử dụng"],["Tư vấn qua Zalo","Chọn mẫu, chọn size"]],

  // ---------- BẢNG MÀU ----------
  // tên-không-dấu: ["Tên hiện trên web", "mã màu"]
  colors: { den:["Đen","#151515"], trang:["Trắng","#f4f4f2"], kem:["Kem","#e3d3b4"], xam:["Xám","#8b8d90"], do:["Đỏ","#b3202a"], vang:["Vàng","#eebb2d"], hong:["Hồng","#e0259b"], nau:["Nâu","#6b4a33"], reu:["Xanh rêu","#55603f"], xanh:["Xanh","#2f466f"], xanhnhat:["Xanh nhạt","#86abc9"], xanhdam:["Xanh đậm","#23426b"], xanhchuoi:["Xanh chuối","#c3e52a"], trangxanh:["Trắng xanh","#cfdce6"], dentrang:["Đen phối trắng","#3a3a3a"], denkem:["Đen phối kem","#5a5142"], trangden:["Trắng phối đen","#d5d5d3"], ranri:["Rằn ri","#6a6a3c"], nhieumau:["Nhiều màu","#c4532f"] },

  // ---------- SẢN PHẨM ----------
  // Lấy từ TikTok Shop "Nón Đẹp" ngày 28/12/2026. Tên màu ghi theo ảnh.
  // price: giá bán, old: giá gốc (xoá nếu không giảm), best:true = hiện ở "Bán chạy nhất".
  // out: các màu đang hết hàng, ví dụ out:["den"]. Hết mọi màu thì web ghi "Hết hàng" và không cho đặt.
  // an:true = ẩn mẫu nón khỏi web, xoá an:true là hiện lại.
  // photo: một ảnh chung cho mẫu nón. Có ảnh riêng từng màu thì thêm
  //   photos: { den: "images/ms431-den.jpg", trang: "images/ms431-trang.jpg" }
  // crops: vị trí từng màu trong ảnh chung, để ảnh đổi theo màu khách chọn.
  //   den:[trái, trên, cạnh] tính theo % của ảnh. Màu nào đã có trong photos thì không cần crops.
  // trim: che bao nhiêu % bên trái ảnh chung (dải chữ "NÓN ĐẸP").
  // Link ảnh hiện nằm trên máy chủ TikTok, nên thay bằng ảnh trong thư mục images trước khi mở bán.
  products: [
    { id:"ms431", name:"Nón dù thể thao MS431", type:"Dù", price:124200, old:180000, colors:["trang","den","kem"], tag:"Bán chạy", best:true, photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/ab90f0788d12488e89ee55972366fbf3~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", trim:12, crops:{ trang:[12,21.6,39.2], den:[52,23.2,39.2], kem:[25.6,57.2,39.2] }, desc:"Vải dù nhẹ, thoáng, hợp khi chơi thể thao và đi nắng. Free size 54 – 62 cm." },
    { id:"ms437", name:"Snapback lưới lưỡi bằng MS437", type:"Snapback", price:174800, old:230000, colors:["den","dentrang","denkem"], tag:"Bán chạy", best:true, photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/32e413df07fc4154a82c4493f3cba2fe~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", trim:12, crops:{ den:[10.4,23.2,38.4], dentrang:[56,23.2,38.4], denkem:[30.8,59.6,38.4] }, desc:"Dáng snapback lưỡi ngang, phong cách đường phố. Free size 54 – 62 cm." },
    { id:"ms446", name:"Snapback da phối lưới MS446", type:"Snapback", price:177100, old:230000, colors:["den","trang"], tag:"Bán chạy", best:true, photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/9954c363af4f452cb45788d6105e0513~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", trim:12, crops:{ den:[16.8,24,40], trang:[55.2,56,40] }, desc:"Da phối lưới, dáng snapback lưỡi bằng. Free size 54 – 62 cm." },
    { id:"ms430", name:"Nón dù siêu mỏng nhẹ MS430", type:"Dù", price:136800, old:180000, colors:["trang","den","trangden"], best:true, photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/1f76f47dd3ce4abdb818ec42cf842b7b~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", trim:12, crops:{ den:[12.4,19.2,38.4], trang:[55.6,19.2,38.4], trangden:[26.8,55.2,39.2] }, desc:"Vải dù nhẹ, thoáng, hợp khi chơi thể thao và đi nắng. Free size 54 – 62 cm." },
    { id:"ms476", name:"Snapback lưỡi ngang MS476", type:"Snapback", price:230000, colors:["den","trang","ranri"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/60eaf57ef893408988aa136ee01fc1aa~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", crops:{ trang:[0,36.8,32.8], den:[33.2,28.8,32.8], ranri:[66.4,20.8,32.8] }, desc:"Dáng snapback lưỡi ngang, phong cách đường phố. Free size 54 – 62 cm." },
    { id:"ms475", name:"Kaki phối lưới Chiến Kê MS475", type:"Phối lưới", price:230000, colors:["den","trang"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/d8569674dec642e08ade7d0634508086~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", crops:{ den:[3.6,12,45.6], trang:[50.4,28.8,45.6] }, desc:"Kaki phối lưới, thoáng khi đội lâu. Free size 54 – 62 cm." },
    { id:"ms474", name:"Jean thêu Chicago MS474", type:"Jean", price:174800, old:230000, colors:["xanhnhat","xanhdam","den"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/ac382cc42cd5421ab754894763366da0~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", trim:12, crops:{ xanhnhat:[6.8,20,40], xanhdam:[53.6,20.4,40], den:[30.8,57.2,38.4] }, desc:"Vải jean, dễ phối đồ hằng ngày. Free size 54 – 62 cm." },
    { id:"ms294", name:"FOUR Nửa Phật Nửa Quỷ MS294", type:"FOUR", price:304000, old:400000, colors:["den"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/071b5c056232440f96644b01be1db7c6~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", desc:"Họa tiết nổi bật, kiểu dáng cá tính. Free size 54 – 62 cm." },
    { id:"ms132", name:"FOUR họa tiết MS132", type:"FOUR", price:304000, old:400000, colors:["trang","den"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/d6a2d1a6e86948c0bec8e1e3195a94f5~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", trim:12, crops:{ den:[12.4,33.6,39.6], trang:[59.2,33.6,39.2] }, desc:"Họa tiết nổi bật, kiểu dáng cá tính. Free size 54 – 62 cm." },
    { id:"ms331", name:"Jean wax rách MS331", type:"Jean", price:136800, old:180000, colors:["trangxanh","xanhnhat"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/9b56e1c6a6994bd3954b653b8fa8dab9~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", trim:12, crops:{ xanhnhat:[12.4,35.2,42.4], trangxanh:[55.2,36,42.4] }, desc:"Vải jean, dễ phối đồ hằng ngày. Free size 54 – 62 cm." },
    { id:"ms440", name:"Kaki phối lưới Good Track MS440", type:"Phối lưới", price:174800, old:230000, colors:["trang","den"], out:["den"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/2c7a984b187f48ce8cedccf1baedd71c~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", trim:12, crops:{ trang:[6,36.8,45.6], den:[52,39.2,45.6] }, desc:"Kaki phối lưới, thoáng khi đội lâu. Free size 54 – 62 cm." },
    { id:"ms463", name:"Jean cao cấp MS463", type:"Jean", price:136800, old:180000, colors:["xanhdam","den","xanhnhat"], out:["xanhnhat"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/c901f02e25a24111aef2d8e24d9ebaf9~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", trim:12, crops:{ xanhdam:[7.2,26.4,39.2], xanhnhat:[59.2,26.4,39.2], den:[34.4,59.2,39.2] }, desc:"Vải jean, dễ phối đồ hằng ngày. Free size 54 – 62 cm." },
    { id:"ms464", name:"Snapback phối lưới Mora MS464", type:"Snapback", price:174800, old:230000, colors:["den","xam","trang"], out:["trang"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/072cbb50f5e24ae58ca9d2fcdd64fe94~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", trim:12, crops:{ den:[14.4,23.2,37.6], trang:[57.6,23.2,37.6], xam:[34.8,57.6,39.2] }, desc:"Dáng snapback lưỡi ngang, phong cách đường phố. Free size 54 – 62 cm." },
    { id:"ms412", name:"Kaki thêu họa tiết MS412", type:"FOUR", price:304000, old:400000, colors:["do","trang"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/627083a229f9476db811d4686a803219~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", trim:12, crops:{ do:[10.8,30.8,47.2], trang:[53.6,30.8,46.4] }, desc:"Họa tiết nổi bật, kiểu dáng cá tính. Free size 54 – 62 cm." },
    { id:"ms454", name:"Nón dù siêu nhẹ MS454", type:"Dù", price:136800, old:180000, colors:["den","nau","reu","trang"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/ad840c55ed814bca892fbaa660e55f21~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", trim:12, crops:{ nau:[12,20.8,38], den:[54.4,20.8,38], reu:[12.4,59.6,38], trang:[54.4,59.6,38] }, desc:"Vải dù nhẹ, thoáng, hợp khi chơi thể thao và đi nắng. Free size 54 – 62 cm." },
    { id:"ms429", name:"Kaki Hoa Cúc MS429", type:"Kaki", price:174800, old:230000, colors:["do","den","trang","vang"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/f2567b36ddc746b6bb205aacbd0095b4~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", trim:12, crops:{ den:[17.2,19.2,37.6], do:[54.8,19.2,37.6], trang:[16,56.4,37.6], vang:[54.8,56.4,37.6] }, desc:"Vải kaki, dễ phối đồ hằng ngày. Free size 54 – 62 cm." },
    { id:"ms279", name:"FOUR41 thêu hổ nút đồng MS279", type:"FOUR", price:304000, old:400000, colors:["den"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/0261b168094148348e2eff74905ee152~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", desc:"Họa tiết nổi bật, kiểu dáng cá tính. Free size 54 – 62 cm." },
    { id:"ms468", name:"Kaki Paris MS468", type:"Kaki", price:174800, old:230000, colors:["den","do","reu","kem"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/5171f5d95c9847b38cf7c47d87283968~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", trim:12, crops:{ do:[15.2,17.6,39.2], den:[58.4,17.6,39.2], reu:[15.2,56.4,39.2], kem:[58.4,56.4,39.2] }, desc:"Vải kaki, dễ phối đồ hằng ngày. Free size 54 – 62 cm." },
    { id:"ms293", name:"Kaki thêu bản đồ Việt Nam MS293", type:"Kaki", price:174800, old:230000, colors:["do","vang","den","reu","trang"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/be9cf8945a70432db0c9d0de62511b4a~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", trim:12, crops:{ vang:[6.8,20.8,33.6], do:[36.8,20.8,33.6], den:[65.6,20.8,33.6], reu:[19.6,60,34.4], trang:[54.8,60,34.4] }, desc:"Vải kaki, dễ phối đồ hằng ngày. Free size 54 – 62 cm." },
    { id:"ms473", name:"Kaki thêu America MS473", type:"Kaki", price:174800, old:230000, colors:["den","trang"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/bfef171a6a3f489197f8510c30d589ba~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", crops:{ den:[3.6,14,45.2], trang:[50.4,30,45.2] }, desc:"Vải kaki, dễ phối đồ hằng ngày. Free size 54 – 62 cm." },
    { id:"ms471", name:"FOUR41 thêu họa tiết MS471", type:"FOUR", price:304000, old:400000, colors:["den","trang","do"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/8516d12d85f04c978f57ea86d1dd391e~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", trim:12, crops:{ trang:[18.4,22.4,36.8], do:[59.2,22.4,36.8], den:[38.4,60.4,36.8] }, desc:"Họa tiết nổi bật, kiểu dáng cá tính. Free size 54 – 62 cm." },
    { id:"ms469", name:"Kaki thêu New York MS469", type:"Kaki", price:174800, old:230000, colors:["den","do","vang","kem"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/85e47ecb291d44e0ba5e2ba888b88d4b~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", trim:12, crops:{ den:[17.2,23.2,36], do:[58.4,23.2,36], vang:[15.2,58,36], kem:[58.4,58,36] }, desc:"Vải kaki, dễ phối đồ hằng ngày. Free size 54 – 62 cm." },
    { id:"ms393", name:"FOUR thêu Đại Bàng MS393", type:"FOUR", price:302480, old:398000, colors:["den"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/b7858f1d87c2451b80fccb458caa9942~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", desc:"Họa tiết nổi bật, kiểu dáng cá tính. Free size 54 – 62 cm." },
    { id:"ms467", name:"Jean thêu America MS467", type:"Jean", price:174800, old:230000, colors:["xanh","den"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/55c027207dd740ae9e1f93b9d38cf607~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", trim:12, crops:{ den:[12.8,22,44.8], xanh:[52.8,22,44.8] }, desc:"Vải jean, dễ phối đồ hằng ngày. Free size 54 – 62 cm." },
    { id:"ms466", name:"Jean logo da MS466", type:"Jean", price:174800, old:230000, colors:["xanhnhat","xanhdam","den"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/494b454cd966451897bdff67b62a7672~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", trim:12, crops:{ den:[14.8,20.4,38.8], xanhdam:[50.4,20.4,38.8], xanhnhat:[31.6,58.8,38.8] }, desc:"Vải jean, dễ phối đồ hằng ngày. Free size 54 – 62 cm." },
    { id:"ms439", name:"Kaki phối lưới Hockey MS439", type:"Phối lưới", price:205200, old:270000, colors:["den","xam","trang"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/bcb6229831b24ff88d79bcc46ff6cd47~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", trim:12, crops:{ xam:[8,18.4,40.8], den:[57.6,18.4,40.8], trang:[33.6,55.6,40.8] }, desc:"Kaki phối lưới, thoáng khi đội lâu. Free size 54 – 62 cm." },
    { id:"ms461", name:"Snapback rằn ri phối lưới MS461", type:"Snapback", price:174800, old:230000, colors:["den","xanh","xam","reu"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/83a8f51b7f25406bb51feaeeb3a22933~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", trim:12, crops:{ xanh:[18.4,20.8,37.6], xam:[60,20.8,37.6], reu:[16.4,57.6,37.6], den:[56,57.6,37.6] }, desc:"Dáng snapback lưỡi ngang, phong cách đường phố. Free size 54 – 62 cm." },
    { id:"ms449", name:"Không Cần Trình Độ, Chỉ Cần Trời Độ MS449", type:"Phối lưới", price:136800, old:180000, colors:["den"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/f0f681f8dd5848f5b8837d7dfa643b38~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", desc:"Kaki phối lưới, thoáng khi đội lâu. Free size 54 – 62 cm." },
    { id:"ms427", name:"Nón dù thể thao phối màu MS427", type:"Dù", price:136800, old:180000, colors:["do","den","xam"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/46d493494c07456ea148b9c36cd2ea6b~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", trim:12, crops:{ do:[9.6,24,39.2], den:[56.8,24,39.2], xam:[29.6,57.6,39.2] }, desc:"Vải dù nhẹ, thoáng, hợp khi chơi thể thao và đi nắng. Free size 54 – 62 cm." },
    { id:"ms443", name:"Nón dù mỏng nhẹ MS443", type:"Dù", price:136800, old:180000, colors:["den","xanh","reu","trang","nau"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/bb020399edc24ca89d09dd43e1c5edf8~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", trim:12, crops:{ xanh:[8.8,18,35.2], den:[64.8,18,35.2], reu:[37.6,40.4,35.2], trang:[10.4,59.6,35.2], nau:[64.8,59.6,35.2] }, desc:"Vải dù nhẹ, thoáng, hợp khi chơi thể thao và đi nắng. Free size 54 – 62 cm." },
    { id:"ms445", name:"Kaki in Sói MS445", type:"Kaki", price:205200, old:270000, colors:["den"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/8e70c17c6ac74860920ceab25c1a94c9~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", desc:"Vải kaki, dễ phối đồ hằng ngày. Free size 54 – 62 cm." },
    { id:"ms442", name:"Kaki phối lưới Chicago MS442", type:"Phối lưới", price:136800, old:180000, colors:["den","xam","trang"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/fcbccd12c20b4733b9f031e70836bf4d~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", trim:12, crops:{ xam:[8.8,22.4,40], trang:[58,22.4,40], den:[33.6,56,40] }, desc:"Kaki phối lưới, thoáng khi đội lâu. Free size 54 – 62 cm." },
    { id:"ms447", name:"Snapback da rằn ri phối lưới MS447", type:"Snapback", price:174800, old:230000, colors:["den","do","vang","xam"], out:["xam"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/7b150194617b4d81aab7fe25f01b7a10~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", trim:12, crops:{ den:[10.8,19.2,37.6], xam:[54,19.2,37.6], vang:[10.8,55.2,38.4], do:[54.4,55.2,38.4] }, desc:"Da rằn ri phối lưới, dáng snapback lưỡi bằng. Free size 54 – 62 cm." },
    { id:"ms450", name:"Giàu Nghèo Có Số MS450", type:"Phối lưới", price:136800, old:180000, colors:["den"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/c1c3343d39b34399b7a41d77379a7d89~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", desc:"Kaki phối lưới, thoáng khi đội lâu. Free size 54 – 62 cm." },
    { id:"ms434", name:"Nón dù nửa đầu MS434", type:"Dù", price:136800, old:180000, colors:["xanhchuoi","do","hong","den"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/43927813c9894cabb8e6e666a90da510~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", trim:12, crops:{ xanhchuoi:[12.8,19.2,36.8], do:[56.8,19.2,36.8], hong:[12.8,54.8,37.2], den:[56.8,54.8,37.2] }, desc:"Vải dù nhẹ, thoáng, hợp khi chơi thể thao và đi nắng. Free size 54 – 62 cm." },
    { id:"ms459", name:"Kaki thêu USA MS459", type:"Kaki", price:136800, old:180000, colors:["den","trang"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/0bfef6c9ff234012a309a5c7d1065a9f~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", trim:12, crops:{ den:[8.4,36,48], trang:[52,36,47.2] }, desc:"Vải kaki, dễ phối đồ hằng ngày. Free size 54 – 62 cm." },
    { id:"ms311", name:"Nón in hình Sư Minh Tuệ MS311", type:"Kaki", price:95000, old:125000, colors:["nhieumau"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/5ed2bb9ce79e4ebdb0cd24ab10543951~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", desc:"Vải nhiều màu, in hình phía trước. Free size 54 – 62 cm." },
    { id:"ms413", name:"Kaki thêu Vietnamese MS413", type:"Kaki", price:136800, old:180000, colors:["xanh","den","do","kem"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/84c8d0d3230a4df9a59578ce15ea04da~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", trim:12, crops:{ xanh:[13.2,21.6,38.8], den:[59.6,21.6,38.8], do:[12,58.8,39.2], kem:[50.4,58.8,39.2] }, desc:"Vải kaki, dễ phối đồ hằng ngày. Free size 54 – 62 cm." },
    { id:"ms436", an:true, name:"Kaki phối lưới Gà Trống MS436", type:"Phối lưới", price:136800, old:180000, colors:["trang","den","nhieumau"], out:["trang","den","nhieumau"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/5643d031ec3b4d0080cb57439481da1b~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", trim:12, crops:{ den:[8.8,18.8,38.4], trang:[59.2,18.8,38.4], nhieumau:[32.8,56,38.4] }, desc:"Kaki phối lưới, thoáng khi đội lâu. Free size 54 – 62 cm." },
    { id:"mg0342", an:true, name:"Kaki Chicago MG0342", type:"Kaki", price:205200, old:270000, colors:["trang","den"], out:["trang","den"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/9407cd3d9c6546499cab1f63dcc1842d~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", trim:12, crops:{ trang:[13.2,36,43.2], den:[56,39.2,43.2] }, desc:"Vải kaki, dễ phối đồ hằng ngày. Free size 54 – 62 cm." },
    { id:"ms458", an:true, name:"Kaki phối lưới Chicago 1972 MS458", type:"Phối lưới", price:174800, old:230000, colors:["kem","den"], out:["kem","den"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/c9d71c3965da4d66804c56dcd1ed9510~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", trim:12, crops:{ kem:[9.6,31.2,48], den:[52,31.2,47.2] }, desc:"Kaki phối lưới, thoáng khi đội lâu. Free size 54 – 62 cm." },
    { id:"ms456", an:true, name:"Jean mác da MS456", type:"Jean", price:136800, old:180000, colors:["den","xanhdam","xanhnhat"], out:["den","xanhdam","xanhnhat"], photo:"https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/79371995a18741e299c4865d11552185~tplv-aphluv4xwc-resize-jpeg:1200:1200.jpeg", trim:12, crops:{ den:[10.4,21.6,40], xanhdam:[54.4,21.6,40], xanhnhat:[32.8,58.4,39.2] }, desc:"Vải jean, dễ phối đồ hằng ngày. Free size 54 – 62 cm." }
  ],

  // ---------- CÁC DÒNG NÓN ĐẶT THEO YÊU CẦU (trang /dat-theo-yeu-cau) ----------
  // Chưa có photo thì web vẽ hình minh hoạ theo hinh (ket, snapback, luoi, taibeo, nuadau) và mau.
  // sp:[mã nón, màu] = mượn ảnh một mẫu nón có sẵn trong danh sách sản phẩm.
  // Có ảnh nón đã làm cho khách thì thêm photo:"images/dat-non-ket.jpg" (ảnh vuông), web ưu tiên ảnh này.
  datRieng: [
    { ten:"Nón kết (lưỡi trai)", mota:"Dáng cong quen thuộc, hợp làm nón đồng phục.", hinh:"ket", sp:["ms468","den"], mau:"#1f7a4d" },
    { ten:"Nón snapback", mota:"Lưỡi ngang, trẻ trung, hợp làm nón nhóm, nón thương hiệu.", hinh:"snapback", sp:["ms464","den"], mau:"#23426b" },
    { ten:"Nón phối lưới", mota:"Phía sau bằng lưới, đội thoáng khi đi ngoài trời.", hinh:"luoi", sp:["ms475","den"], mau:"#b3202a" },
    { ten:"Nón tai bèo", mota:"Vành tròn che nắng, hợp đi du lịch, dã ngoại.", hinh:"taibeo", mau:"#55603f" },
    { ten:"Nón nửa đầu", mota:"Không có phần nóc, gọn nhẹ, hợp sự kiện, chạy bộ.", hinh:"nuadau", mau:"#eebb2d" }
  ],

  // Ảnh lớn trên trang đặt nón: o1 cạnh khung giới thiệu, o2 và o3 ở phần "Nón của riêng nhóm mình".
  datAnh: {
    o1: { sp:["ms466","xanhnhat"], nho:"Logo trên nón jean", link:"Xem mẫu nón có sẵn", url:"/san-pham" },
    o2: { sp:["ms454","den"], nho:"Công ty, cửa hàng", link:"Nhắn Zalo báo giá" },
    o3: { sp:["ms293","do"], nho:"Lớp học, nhóm, sự kiện", link:"Nhắn Zalo báo giá" }
  },

  // ---------- SIZE, CÁCH MUA, HỎI ĐÁP [MẪU] ----------
  sizes: [["Free size, chỉnh được phía sau","54 – 62 cm"]],
  steps: [["Chọn mẫu và màu","Bấm vào nón, chọn màu và số lượng."],["Để lại thông tin","Tên, số điện thoại, địa chỉ – không cần tạo tài khoản."],["MONOVNA gọi xác nhận","Shop gọi lại xác nhận đơn và thời gian giao."],["Nhận hàng, kiểm tra","Xem nón ưng rồi mới trả tiền cho shipper."]],
  faqs: [["Phí giao hàng bao nhiêu?","Đơn 1 nón phí giao hàng 20.000đ. Đơn từ 2 nón trở lên được miễn phí giao hàng."],["Bao lâu thì nhận được hàng?","Nội thành TP.HCM 1–3 ngày, tỉnh khác 2–6 ngày kể từ khi shop xác nhận đơn."],["Có được xem hàng trước khi trả tiền không?","Có. Anh/chị được mở hộp kiểm tra nón rồi mới thanh toán cho shipper."],["Nón có bị chật với người đầu to không?","Khoá chỉnh phía sau nới được tới khoảng 62 cm. Nếu đầu lớn hơn, nhắn Zalo để shop tư vấn mẫu phù hợp."],["Đổi mẫu, đổi màu thế nào?","Trong 7 ngày, nón chưa qua sử dụng, còn tem – nhắn Zalo cho shop để được hướng dẫn đổi. Đổi do lỗi thì shop chịu phí giao hàng, đổi theo ý khách thì khách chịu phí giao hàng."],["Nón lỗi hoặc giao sai mà shop hết hàng để đổi thì sao?","Shop hoàn tiền cho anh/chị trong 3 ngày kể từ khi nhận lại nón và chịu phí gửi trả nón."]],

  // ---------- TRANG CHÍNH SÁCH ----------
  // sample:true = hiện nhãn "Nội dung mẫu" trên web. Xoá sample khi đã thay bằng chính sách thật.
  // Dòng nào có {shipFee}, {freeShipQty}, {phone}, {email} thì web tự điền theo số ở trên.
  legal: [
    { id:"gia", title:"Giá bán", items:[
      "Giá niêm yết là giá của một chiếc nón, tính bằng đồng Việt Nam, đã bao gồm thuế.",
      "Giá chưa gồm phí giao hàng. Đơn 1 nón: {shipFee}. Đơn từ {freeShipQty} nón trở lên: miễn phí.",
      "Phí giao hàng và tổng tiền hiện trong giỏ hàng trước khi khách bấm đặt." ] },
    { id:"thanh-toan", title:"Thanh toán", items:[
      "Thanh toán bằng tiền mặt khi nhận hàng (COD).",
      "Khách được mở hộp kiểm tra nón trước khi trả tiền.",
      "Khi hoàn tiền, shop chuyển khoản vào tài khoản ngân hàng khách cung cấp.",
      "Website không có chương trình tích điểm." ] },
    { id:"phi-giao-hang", title:"Phí giao hàng", items:[
      "Đơn 1 nón: {shipFee}. Đơn từ {freeShipQty} nón trở lên: miễn phí giao hàng.",
      "Phí giao hàng hiện trong giỏ hàng trước khi khách bấm đặt." ] },
    { id:"giao-hang", title:"Giao hàng", items:[
      "Giao toàn quốc qua đơn vị vận chuyển SPX.",
      "Thời gian dự kiến: nội thành TP.HCM 1–3 ngày, tỉnh khác 2–6 ngày kể từ khi shop xác nhận đơn." ] },
    { id:"tinh-trang-don", title:"Theo dõi đơn hàng", items:[
      "SPX cung cấp thông tin tình trạng đơn hàng. Khách hỏi tình trạng đơn qua Zalo {phone}." ] },
    { id:"doi-hang", title:"Đổi hàng", items:[
      "Khách được đổi hàng trong 7 ngày kể từ ngày nhận.",
      "Đổi do lỗi (nón bị lỗi, giao sai mẫu hoặc sai màu): shop chịu phí giao hàng.",
      "Đổi do khách muốn đổi mẫu hoặc đổi màu: khách chịu phí giao hàng. Nón phải chưa qua sử dụng và còn tem." ] },
    { id:"hoan-tien", title:"Hoàn tiền", items:[
      "Nón bị lỗi, giao sai mẫu hoặc sai màu mà shop không còn hàng để đổi thì shop hoàn tiền cho khách.",
      "Shop hoàn tiền trong 3 ngày kể từ khi nhận lại nón và chịu phí gửi trả nón.",
      "Quy định này không làm giảm các quyền khác của khách theo pháp luật bảo vệ người tiêu dùng." ] },
    { id:"doi-tra", title:"Cách yêu cầu đổi trả", items:[
      "Cách yêu cầu: nhắn Zalo {phone} kèm ảnh nón và số điện thoại đặt hàng.",
      "Shop xác nhận, nhận lại nón rồi giao nón đổi." ] },
    { id:"dieu-kien", title:"Điều kiện và giới hạn bán hàng", items:[
      "Phạm vi giao hàng: toàn quốc. Đối tượng khách hàng: không giới hạn.",
      "Mỗi mẫu và màu đặt tối đa 20 chiếc trong một lần chọn. Mua nhiều hơn, khách nhắn Zalo {phone}.",
      "Khách đặt hàng trên website được cả ngày. Shop gọi xác nhận trước khi giao.",
      "Shop có thể tạm ngừng nhận đơn khi hết hàng, bảo trì hoặc gặp sự kiện bất khả kháng, và báo cho khách đã đặt." ] },
    { id:"quyen-nghia-vu", title:"Quyền và nghĩa vụ của hai bên", items:[
      "Shop cung cấp đúng mẫu, màu, giá đã đăng, chịu trách nhiệm về hàng đã bán, bảo vệ thông tin khách và giải quyết khiếu nại.",
      "Khách cung cấp đúng tên, số điện thoại, địa chỉ để nhận hàng và thanh toán đủ khi nhận.",
      "Khách được huỷ đơn khi shop gọi xác nhận hoặc trước khi hàng được gửi đi." ] },
    { id:"thu-tu", title:"Thứ tự hiển thị sản phẩm", items:[
      "Mặc định, nón hiện theo thứ tự shop sắp xếp. Khách có thể tự xếp lại theo giá.",
      "Mục \"Bán chạy nhất\" do shop chọn." ] },
    { id:"bao-mat", title:"Bảo mật thông tin khách hàng", items:[
      "Thông tin thu thập khi đặt hàng: họ tên, số điện thoại, địa chỉ, ghi chú, sản phẩm đã đặt và nguồn truy cập (ví dụ từ quảng cáo nào).",
      "Mục đích: xác nhận đơn, giao hàng, đổi trả và đánh giá hiệu quả quảng cáo. Shop chỉ dùng thông tin cho các mục đích này.",
      "Thời gian lưu: 24 tháng kể từ ngày đặt hàng, hoặc đến khi khách yêu cầu xoá, trừ dữ liệu pháp luật buộc phải lưu.",
      "Nơi lưu: bảng tính Google của shop, chỉ mở cho người được phân quyền.",
      "Bên được tiếp cận: chủ hộ và người xử lý đơn của shop. Đơn vị vận chuyển SPX nhận tên, số điện thoại, địa chỉ để giao hàng.",
      "Khi shop bật công cụ đo quảng cáo của Facebook và TikTok, hai bên này nhận thông tin về lượt xem và lượt đặt hàng trên web.",
      "Khách muốn xem, sửa, xoá hoặc hạn chế xử lý thông tin thì nhắn Zalo {phone}. Shop xác minh số điện thoại đặt hàng rồi thực hiện trong 3 ngày.",
      "Khiếu nại về bảo mật được giải quyết theo mục Phản ánh và khiếu nại." ] },
    { id:"khieu-nai", title:"Phản ánh và khiếu nại", items:[
      "Kênh tiếp nhận: Zalo và điện thoại {phone}, email {email}.",
      "Khách gửi nội dung, số điện thoại đặt hàng và hình ảnh nếu có.",
      "Shop xác nhận đã nhận, kiểm tra đơn, đề xuất cách xử lý và thống nhất với khách, sau đó thực hiện và báo kết quả.",
      "Shop phản hồi lần đầu trong 24 giờ.",
      "Thời hạn giải quyết dự kiến: hàng lỗi hoặc giao sai 7 ngày; giao chậm 3 ngày; dữ liệu cá nhân 3 ngày.",
      "Nếu hai bên không thống nhất, khách có quyền đề nghị cơ quan bảo vệ người tiêu dùng hoặc toà án giải quyết." ] }
  ]
};
