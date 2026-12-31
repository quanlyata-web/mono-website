/* Danh sách trang và chân trang dùng chung. Thêm nhóm nón mới: xem mục 6 trong HUONG-DAN.md */
const TRANG_NHOM = [
  // type phải trùng "type" của sản phẩm trong js/du-lieu.js
  { type: "Jean", url: "/non-jean", ten: "Nón jean" },
  { type: "Kaki", url: "/non-kaki", ten: "Nón kaki" },
  { type: "Snapback", url: "/non-snapback", ten: "Nón snapback" },
  { type: "Phối lưới", url: "/non-phoi-luoi", ten: "Nón phối lưới" },
  { type: "Dù", url: "/non-du", ten: "Nón dù" }
];
const TRANG_TRO_GIUP = [
  { url: "/#why", ten: "Cách đặt hàng" },
  { url: "/dat-theo-yeu-cau", ten: "Đặt nón theo yêu cầu" },
  { url: "/chon-size", ten: "Chọn size" },
  { url: "/hoi-dap", ten: "Hỏi đáp" },
  { url: "/lien-he", ten: "Liên hệ" }
];
// nhóm chưa có trang riêng thì mở trang tất cả sản phẩm, lọc sẵn theo nhóm
const urlNhom = type => (TRANG_NHOM.find(t => t.type === type) || { url: "/san-pham?loai=" + encodeURIComponent(type) }).url;

{
const ds = list => list.map(t => `<li><a href="${t.url}">${t.ten}</a></li>`).join("");
document.getElementById("chan").innerHTML = `<div class="w">
  <div><img class="logo-chan" src="/images/logo-monovna.png" width="113" height="120" alt="MONOVNA Fashion"><p>Nón kết lưỡi trai tối giản.</p></div>
  <div><b>Danh mục nón</b><ul><li><a href="/san-pham">Tất cả nón</a></li>${ds(TRANG_NHOM)}</ul></div>
  <div><b>Trợ giúp</b><ul>${ds(TRANG_TRO_GIUP)}</ul></div>
  <div><b>Chính sách</b><ul id="fPolicies"></ul></div>
  <div><b>Liên hệ</b><p id="fPhone"></p><p id="fMail"></p><p id="fAddr"></p></div>
  <div><b>Chủ sở hữu website</b><div id="fOwner"></div></div>
  <div><b>Kết nối với MONOVNA</b><p id="fLinks"></p></div>
</div>`;
}
