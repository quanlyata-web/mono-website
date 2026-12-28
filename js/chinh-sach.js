/* Trang chính sách: nội dung lấy từ CONFIG.owner và CONFIG.legal trong js/du-lieu.js */
{
const fill = s => esc(s)
  .replaceAll("{phone}", esc(CONFIG.phone))
  .replaceAll("{email}", esc(CONFIG.email))
  .replaceAll("{shipFee}", CONFIG.shipFee.toLocaleString("vi-VN") + "đ")
  .replaceAll("{freeShipQty}", CONFIG.freeShipQty);
$("mucLuc").innerHTML = [{ id: "chu-so-huu", title: "Chủ sở hữu website" }, ...CONFIG.legal]
  .map(p => `<li><a href="#${esc(p.id)}">${esc(p.title)}</a></li>`).join("");
$("noiDung").innerHTML = `<h2 id="chu-so-huu">Chủ sở hữu website</h2>${ownerRows}<p>Mã số thuế: ${esc(CONFIG.owner.taxCode || "đang cập nhật")}</p><p>Điện thoại/Zalo: ${esc(CONFIG.phone)}</p><p>Email: ${esc(CONFIG.email)}</p>` +
  CONFIG.legal.map(p => `<h2 id="${esc(p.id)}">${esc(p.title)}${p.sample ? ' <span class="mau">Nội dung mẫu</span>' : ""}</h2><ul>${p.items.map(x => `<li>${fill(x)}</li>`).join("")}</ul>`).join("");
/* nội dung được tạo sau khi trang mở nên phải tự cuộn tới mục trên địa chỉ */
const target = location.hash && $(location.hash.slice(1));
if (target) target.scrollIntoView();
}
