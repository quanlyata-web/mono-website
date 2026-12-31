/* Phần dùng chung cho mọi trang: liên hệ, chủ sở hữu, link chính sách, dải báo chưa nhận đơn */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const zaloUrl = "https://zalo.me/" + CONFIG.zalo;

if (CONFIG.chayThu) {
  $("thu").hidden = false;
  $("thu").innerHTML = `Web chưa nhận đặt hàng trực tuyến. Mua nón: <a href="${esc(zaloUrl)}" target="_blank" rel="noopener">nhắn Zalo</a> hoặc <a href="tel:${esc(CONFIG.zalo)}">gọi ${esc(CONFIG.phone)}</a>.`;
}
if (!CONFIG.choGoogle) {
  const m = document.createElement("meta");
  m.name = "robots"; m.content = "noindex";
  document.head.append(m);
}

const ownerRows = [["Tên", CONFIG.owner.name], ["Chủ hộ kinh doanh", CONFIG.owner.represent], ["Địa chỉ", CONFIG.owner.address]]
  .map(([k, v]) => `<p>${k}: ${v ? esc(v) : "đang cập nhật"}</p>`).join("");
$("fOwner").innerHTML = ownerRows + `<p><a href="/chinh-sach#chu-so-huu">Xem đầy đủ thông tin chủ sở hữu</a></p>`;
$("fPhone").textContent = "Điện thoại/Zalo: " + CONFIG.phone;
$("fMail").innerHTML = `Email: <a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a>`;
$("fAddr").textContent = CONFIG.address;
$("fPolicies").innerHTML = CONFIG.legal.map(p => `<li><a href="/chinh-sach#${esc(p.id)}">${esc(p.title)}</a></li>`).join("");
$("fLinks").innerHTML = [
  ["Zalo", zaloUrl],
  CONFIG.messenger && ["Fanpage", "https://www.facebook.com/" + CONFIG.messenger],
  CONFIG.messenger && ["Messenger", "https://m.me/" + CONFIG.messenger],
  CONFIG.shopee && ["Shopee", CONFIG.shopee],
  CONFIG.tiktok && ["TikTok", CONFIG.tiktok]
].filter(Boolean).map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${n}</a>`).join(" · ");

/* thông tin shop cho Google đọc, chỉ đặt ở trang chủ */
if (location.pathname === "/") {
  const s = document.createElement("script");
  s.type = "application/ld+json";
  s.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "OnlineStore", name: CONFIG.shop, legalName: CONFIG.owner.name,
    url: "https://monovna.vn/", logo: "https://monovna.vn/images/logo-monovna.png", email: CONFIG.email, telephone: "+84" + CONFIG.zalo.slice(1),
    address: { "@type": "PostalAddress", streetAddress: CONFIG.owner.address, addressCountry: "VN" } });
  document.head.append(s);
}
