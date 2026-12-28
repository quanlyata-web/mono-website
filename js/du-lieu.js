/* =====================================================================
   DỮ LIỆU CỦA SHOP MONO: chỉ cần sửa file này, không cần sửa file khác.
   - Chữ và link nằm giữa hai dấu ngoặc kép "...", giữ nguyên dấu ngoặc và dấu phẩy.
   - Chỗ ghi [MẪU] là nội dung ví dụ, phải thay bằng thông tin thật.
   - Chỗ ghi [CHƯA CÓ] đang để trống, chờ bổ sung.
   ===================================================================== */
const CONFIG = {
  // true  = hiện dải vàng "BẢN CHẠY THỬ" và chặn Google tìm thấy trang.
  // false = mở bán thật. Chỉ đổi khi hết [MẪU] và website đã được xác nhận thông báo.
  chayThu: true,

  // ---------- LIÊN HỆ ----------
  shop: "Mono",
  phone: "0902 703 045",              // SĐT hiển thị
  zalo: "0902703045",                  // SĐT Zalo (không dấu cách)
  messenger: "monovna",                  // username Fanpage, vd "mono.non" -> m.me/mono.non
  shopee: "",                          // [CHƯA CÓ] link shop Shopee
  tiktok: "",                          // [CHƯA CÓ] link TikTok Shop
  address: "TP. Hồ Chí Minh",

  // ---------- CHỦ SỞ HỮU WEBSITE [CHƯA CÓ] ----------
  owner: {
    name: "",                          // tên hộ kinh doanh, công ty hoặc cá nhân
    represent: "",                     // người đại diện
    address: "",                       // địa chỉ đầy đủ
    taxCode: ""                        // mã số thuế
  },

  // ---------- NHẬN ĐƠN VÀ QUẢNG CÁO [CHƯA CÓ] ----------
  sheetUrl: "",                        // URL Google Apps Script (xem HUONG-DAN.md) – đơn sẽ đổ về Google Sheet
  fbPixel: "",                         // ID Facebook Pixel, vd "123456789"
  tiktokPixel: "",                     // ID TikTok Pixel

  // ---------- PHÍ GIAO HÀNG [MẪU] ----------
  shipFee: 30000,
  freeShipQty: 2,                      // mua từ N nón được miễn ship

  // ---------- CHỮ QUẢNG CÁO TRÊN TRANG [MẪU] ----------
  announce: "Miễn phí giao hàng khi mua từ 2 nón · Kiểm tra hàng rồi mới trả tiền",
  slides: [
    { title:"Nón kết trơn, đội hằng ngày.", text:"Form đẹp, khoá chỉnh vừa mọi vòng đầu, nhiều màu dễ phối cho cả nam và nữ.", bg:"#111111", cap:"#e5322d", btn:"Mua ngay" },
    { title:"Bộ sưu tập Wash vintage", text:"Kaki wash mềm, màu bạc nhẹ – càng đội càng đẹp.", bg:"#1f2c4c", cap:"#d9c7a7", btn:"Xem bộ sưu tập", type:"Wash" },
    { title:"Mua 2 nón, miễn phí giao hàng", text:"Chọn 2 mẫu bất kỳ, Mono giao tận nơi không tính phí ship.", bg:"#e5322d", cap:"#151515", btn:"Chọn 2 nón" }
  ],
  policies: [["Miễn phí giao hàng","Cho đơn từ 2 nón"],["Kiểm tra trước khi nhận","Ưng mới trả tiền"],["Đổi mẫu trong 7 ngày","Nón chưa qua sử dụng"],["Tư vấn qua Zalo","Chọn mẫu, chọn size"]],

  // ---------- BẢNG MÀU ----------
  // tên-không-dấu: ["Tên hiện trên web", "mã màu"]
  colors: { den:["Đen","#151515"], trang:["Trắng","#f4f4f2"], be:["Be","#d9c7a7"], navy:["Xanh navy","#1f2c4c"], xam:["Xám","#8b8d90"], reu:["Xanh rêu","#55603f"], do:["Đỏ đô","#7b1f26"], nau:["Nâu","#6b4a33"] },

  // ---------- SẢN PHẨM [MẪU] ----------
  // price: giá bán, old: giá gốc (xoá nếu không giảm), best:true = hiện ở "Bán chạy nhất".
  // Ảnh thật: chép ảnh vào thư mục images rồi thêm vào mẫu nón, ví dụ
  //   photos: { den: "images/basic-den.jpg", trang: "images/basic-trang.jpg" }
  // Màu nào chưa có ảnh thì web tự dùng hình vẽ.
  products: [
    { id:"basic",  name:"Mono Basic",       type:"Trơn",     price:159000, old:199000, colors:["den","trang","be","navy","xam"], tag:"Bán chạy", best:true, desc:"Nón kết trơn cotton dày, form cong vừa, khoá kim loại phía sau. Dễ đội, dễ phối nhất." },
    { id:"wash",   name:"Mono Wash",        type:"Wash",     price:189000, colors:["den","xam","be","navy"], desc:"Vải kaki wash mềm, màu bạc nhẹ kiểu vintage, càng đội càng đẹp." },
    { id:"theu",   name:"Mono Thêu chữ",    type:"Thêu",     price:199000, colors:["den","trang","be"], logo:true, tag:"Mới", best:true, desc:"Thêu chữ mono nổi phía trước, chỉ dày không xù." },
    { id:"snap",   name:"Mono Snapback",    type:"Snapback", price:219000, colors:["den","navy","do"], flat:true, desc:"Lưỡi trai phẳng, đỉnh cao, khoá bấm snapback. Hợp phong cách đường phố." },
    { id:"trucker",name:"Mono Trucker",     type:"Trucker",  price:179000, colors:["den","trang","reu"], mesh:true, best:true, desc:"Phía sau lưới thoáng, mát khi đi nắng, đi phượt." },
    { id:"nhung",  name:"Mono Nhung tăm",   type:"Nhung",    price:229000, colors:["nau","be","reu","den"], cord:true, best:true, desc:"Vải nhung tăm ấm và sang, hợp mùa lạnh và đồ tối màu." }
  ],

  // ---------- SIZE, CÁCH MUA, HỎI ĐÁP [MẪU] ----------
  sizes: [["Khoá kim loại / khoá dán","54 – 60 cm"],["Khoá bấm snapback","55 – 61 cm"],["Nón trẻ em (đặt riêng)","50 – 54 cm"]],
  steps: [["Chọn mẫu và màu","Bấm vào nón, chọn màu và số lượng."],["Để lại thông tin","Tên, số điện thoại, địa chỉ – không cần tạo tài khoản."],["Mono gọi xác nhận","Shop gọi lại xác nhận đơn và thời gian giao."],["Nhận hàng, kiểm tra","Xem nón ưng rồi mới trả tiền cho shipper."]],
  faqs: [["Bao lâu thì nhận được hàng?","Nội thành TP.HCM thường 1–2 ngày, tỉnh khác 2–4 ngày tuỳ đơn vị vận chuyển."],["Có được xem hàng trước khi trả tiền không?","Có. Anh/chị được mở hộp kiểm tra nón rồi mới thanh toán cho shipper."],["Nón có bị chật với người đầu to không?","Khoá chỉnh phía sau nới được tới khoảng 60 cm. Nếu đầu lớn hơn, nhắn Zalo để shop tư vấn mẫu phù hợp."],["Đổi mẫu, đổi màu thế nào?","Trong 7 ngày, nón chưa qua sử dụng, còn tem – nhắn Zalo cho shop để được hướng dẫn đổi."]],

  // ---------- TRANG CHÍNH SÁCH ----------
  // sample:true = hiện nhãn "Nội dung mẫu" trên web. Xoá sample khi đã thay bằng chính sách thật.
  // Dòng nào có {shipFee}, {freeShipQty}, {phone} thì web tự điền theo số ở trên.
  legal: [
    { id:"gia", title:"Giá bán", sample:true, items:[
      "Giá niêm yết là giá của một chiếc nón, tính bằng đồng Việt Nam, chưa gồm phí giao hàng.",
      "Phí giao hàng và tổng tiền hiện trong giỏ hàng trước khi khách bấm đặt." ] },
    { id:"thanh-toan", title:"Thanh toán", sample:true, items:[
      "Thanh toán bằng tiền mặt khi nhận hàng (COD).",
      "Khách được mở hộp kiểm tra nón trước khi trả tiền." ] },
    { id:"giao-hang", title:"Giao hàng", sample:true, items:[
      "Giao toàn quốc qua đơn vị vận chuyển.",
      "Thời gian dự kiến: nội thành TP.HCM 1–2 ngày, tỉnh khác 2–4 ngày kể từ khi shop xác nhận đơn.",
      "Phí giao hàng {shipFee} mỗi đơn, miễn phí khi mua từ {freeShipQty} nón." ] },
    { id:"doi-tra", title:"Đổi trả và hoàn tiền", sample:true, items:[
      "Đổi mẫu hoặc đổi màu trong 7 ngày kể từ ngày nhận, nón chưa qua sử dụng và còn tem.",
      "Shop nhận lại nón giao sai mẫu, sai màu, bị lỗi hoặc không đúng nội dung đã đăng trên web.",
      "Cách yêu cầu: nhắn Zalo {phone} kèm ảnh nón và số điện thoại đặt hàng.",
      "[Cần bổ sung: ai trả phí gửi lại, hoàn tiền bằng cách nào, trong bao lâu]" ] },
    { id:"dieu-kien", title:"Điều kiện và giới hạn bán hàng", sample:true, items:[
      "Mỗi mẫu và màu đặt tối đa 20 chiếc trong một lần chọn. Mua nhiều hơn, khách nhắn Zalo {phone}.",
      "Đơn chỉ được giao sau khi shop gọi xác nhận." ] },
    { id:"quyen-nghia-vu", title:"Quyền và nghĩa vụ của hai bên", sample:true, items:[
      "Shop cung cấp đúng mẫu, màu, giá đã đăng và chịu trách nhiệm về hàng đã bán.",
      "Khách cung cấp đúng tên, số điện thoại, địa chỉ để nhận hàng.",
      "Khách được huỷ đơn khi shop gọi xác nhận hoặc trước khi hàng được gửi đi." ] },
    { id:"thu-tu", title:"Thứ tự hiển thị sản phẩm", sample:true, items:[
      "Mặc định, nón hiện theo thứ tự shop sắp xếp. Khách có thể tự xếp lại theo giá.",
      "Mục \"Bán chạy nhất\" do shop chọn." ] },
    { id:"bao-mat", title:"Bảo mật thông tin khách hàng", sample:true, items:[
      "Thông tin thu thập khi đặt hàng: họ tên, số điện thoại, địa chỉ, ghi chú, sản phẩm đã đặt và nguồn truy cập (ví dụ từ quảng cáo nào).",
      "Mục đích: xác nhận đơn, giao hàng, đổi trả và đánh giá hiệu quả quảng cáo.",
      "Nơi lưu: bảng tính Google của shop. Tên, số điện thoại, địa chỉ được chuyển cho đơn vị vận chuyển để giao hàng.",
      "Khi shop bật công cụ đo quảng cáo của Facebook và TikTok, hai bên này nhận thông tin về lượt xem và lượt đặt hàng trên web.",
      "Khách muốn xem, sửa hoặc xoá thông tin thì nhắn Zalo {phone}.",
      "[Cần bổ sung: lưu thông tin bao lâu, ai trong shop được xem, biện pháp bảo mật]" ] },
    { id:"khieu-nai", title:"Phản ánh và khiếu nại", sample:true, items:[
      "Khách gửi phản ánh qua Zalo hoặc điện thoại {phone}, hoặc nhắn tin cho fanpage.",
      "[Cần bổ sung: thời hạn shop trả lời]" ] }
  ]
};
