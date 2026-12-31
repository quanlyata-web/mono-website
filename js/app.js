/* Hiển thị sản phẩm, giỏ hàng, đặt hàng cho trang chủ và các trang con. Dữ liệu nằm ở js/du-lieu.js.
   Trang nào không có một khối (banner, lưới nón...) thì khối đó được bỏ qua. */
{
document.body.insertAdjacentHTML("beforeend", `<div class="float" id="float"></div>

<div class="ov" id="ov"></div>
<div class="modal" id="pm" role="dialog" aria-modal="true" aria-label="Chi tiết sản phẩm"></div>
<aside class="modal" id="cart" role="dialog" aria-modal="true" aria-label="Giỏ hàng">
  <div class="top"><h3 id="cartTitle">Giỏ hàng</h3><button class="x" id="closeCart" aria-label="Đóng">×</button></div>
  <div class="body">
    <div id="lines"></div>
    <div id="checkout">
      <div id="sums" style="margin-top:12px"></div>
      <div id="chuaNhan" hidden>
        <p class="note">Web chưa nhận đặt hàng trực tuyến. Anh/chị nhắn Zalo hoặc gọi shop, cho biết mẫu và màu trong giỏ để shop tư vấn và lên đơn.</p>
        <a class="btn r" id="nhanZalo" style="width:100%" target="_blank" rel="noopener">Nhắn Zalo cho shop</a>
        <a class="btn o" id="goiShop" style="width:100%;margin-top:8px"></a>
      </div>
      <form id="f" novalidate>
        <label for="ten">Họ tên</label><input id="ten" name="ten" autocomplete="name" required>
        <label for="sdt">Số điện thoại</label><input id="sdt" name="sdt" type="tel" inputmode="tel" autocomplete="tel" required>
        <label for="diachi">Địa chỉ nhận hàng</label><textarea id="diachi" name="diachi" autocomplete="street-address" required></textarea>
        <label for="ghichu">Ghi chú (không bắt buộc)</label><input id="ghichu" name="ghichu">
        <div class="err" id="err" role="alert"></div>
        <button class="btn r" id="send" style="width:100%;margin-top:8px">Đặt hàng – thanh toán khi nhận</button>
        <p class="note">MONOVNA sẽ gọi xác nhận đơn trước khi giao. Thông tin anh/chị nhập được dùng theo <a href="/chinh-sach#bao-mat" target="_blank">chính sách bảo mật</a>.</p>
      </form>
    </div>
    <div class="ok" id="ok" hidden></div>
  </div>
</aside>
<div class="toast" id="toast"></div>`);
const put = (id, html) => { if ($(id)) $(id).innerHTML = html; };
const on = (id, ev, fn) => { if ($(id)) $(id).addEventListener(ev, fn); };
const NHOM = document.body.dataset.nhom || ""; // trang của một nhóm nón, ví dụ "Jean"
const TRANG_CHU = !!$("slider");
const vnd = n => n.toLocaleString("vi-VN") + "đ";
const P = Object.fromEntries(CONFIG.products.map(p => [p.id, p]));
let uid = 0;

/* hình nón vẽ bằng SVG */
function cap(hex, o = {}) {
  const k = "c" + (++uid), light = /^#(f|e|d)/i.test(hex);
  const seam = light ? "rgba(0,0,0,.18)" : "rgba(255,255,255,.18)";
  const brim = o.flat
    ? `<path d="M150 92 L204 92 C206 92 206 102 202 102 L146 102 Z" fill="${hex}"/><path d="M150 92 L204 92 C206 92 206 102 202 102 L146 102 Z" fill="rgba(0,0,0,.2)"/>`
    : `<path d="M148 86 C176 82 202 90 203 100 C204 110 172 112 140 104 Z" fill="${hex}"/><path d="M148 86 C176 82 202 90 203 100 C204 110 172 112 140 104 Z" fill="rgba(0,0,0,.18)"/>`;
  const crown = o.flat ? "M36 98 C34 44 70 16 108 16 C146 16 158 46 156 98 Z" : "M38 98 C38 50 70 24 106 24 C142 24 160 52 158 96 Z";
  return `<svg viewBox="0 0 220 140" role="img" aria-label="Nón ${esc(o.label||"")}">
    <defs><clipPath id="${k}"><path d="${crown}"/></clipPath>
    <pattern id="${k}m" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.4" fill="rgba(0,0,0,.35)"/></pattern>
    <pattern id="${k}c" width="5" height="10" patternUnits="userSpaceOnUse"><rect width="2" height="10" fill="rgba(0,0,0,.12)"/></pattern></defs>
    <ellipse cx="116" cy="118" rx="88" ry="8" fill="rgba(0,0,0,.12)"/>
    <path d="${crown}" fill="${hex}"/>
    <g clip-path="url(#${k})">
      ${o.mesh ? `<rect x="30" y="10" width="62" height="100" fill="#f2f2f2"/><rect x="30" y="10" width="62" height="100" fill="url(#${k}m)"/>` : ""}
      ${o.cord ? `<rect x="20" y="0" width="160" height="120" fill="url(#${k}c)"/>` : ""}
      ${o.wash ? `<rect x="20" y="0" width="160" height="120" fill="rgba(255,255,255,.08)"/>` : ""}
      <path d="M106 24 C96 50 94 76 96 100" stroke="${seam}" stroke-width="2" fill="none"/>
      <path d="M106 24 C80 46 64 72 60 100" stroke="${seam}" stroke-width="2" fill="none"/>
      <path d="M38 94 C80 86 120 84 158 90" stroke="rgba(0,0,0,.2)" stroke-width="5" fill="none"/>
    </g>
    <circle cx="78" cy="52" r="2.5" fill="${seam}"/><circle cx="130" cy="48" r="2.5" fill="${seam}"/>
    ${brim}
    <ellipse cx="${o.flat?108:106}" cy="${o.flat?17:25}" rx="7" ry="3.5" fill="${hex}"/><ellipse cx="${o.flat?108:106}" cy="${o.flat?17:25}" rx="7" ry="3.5" fill="rgba(0,0,0,.2)"/>
    ${o.logo ? `<text x="${o.logo === true ? 110 : 101}" y="72" font-family="Be Vietnam Pro,sans-serif" font-weight="800" font-size="15" fill="${light?"#111":"#fff"}" transform="rotate(-4 110 72)">${o.logo === true ? "MONOVNA" : esc(o.logo)}</text>` : ""}
  </svg>`;
}
/* hình minh hoạ cho các dòng nón đặt theo yêu cầu */
function hinhDat(d) {
  const chu = (x, y) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Be Vietnam Pro,sans-serif" font-weight="800" font-size="16" fill="${/^#(f|e|d)/i.test(d.mau) ? "#111" : "#fff"}">LOGO</text>`;
  const khung = trong => `<svg viewBox="0 0 220 140" role="img" aria-label="${esc(d.ten)}"><ellipse cx="110" cy="120" rx="92" ry="8" fill="rgba(0,0,0,.12)"/>${trong}</svg>`;
  if (d.hinh === "taibeo") {
    const vanh = "M58 78 C84 88 136 88 162 78 L198 108 C172 126 48 126 22 108 Z", than = "M58 80 L68 32 C74 20 146 20 152 32 L162 80 C136 90 84 90 58 80 Z";
    return khung(`<path d="${vanh}" fill="${d.mau}"/><path d="${vanh}" fill="rgba(0,0,0,.18)"/><path d="M42 94 C80 108 140 108 178 94 M32 102 C74 118 146 118 188 102" stroke="rgba(255,255,255,.22)" stroke-width="1.5" fill="none"/><path d="${than}" fill="${d.mau}"/><path d="M68 34 C84 42 136 42 152 34" stroke="rgba(255,255,255,.22)" stroke-width="2" fill="none"/>${chu(110, 66)}`);
  }
  if (d.hinh === "nuadau") {
    const luoi = "M44 88 C80 74 140 74 176 88 C190 104 184 116 172 118 C140 104 80 104 48 118 C36 116 30 104 44 88 Z", bang = "M36 56 C76 42 144 42 184 56 L178 92 C140 78 80 78 42 92 Z";
    return khung(`<path d="M36 56 C60 28 160 28 184 56 C144 42 76 42 36 56 Z" fill="${d.mau}"/><path d="M36 56 C60 28 160 28 184 56 C144 42 76 42 36 56 Z" fill="rgba(0,0,0,.35)"/><path d="${luoi}" fill="${d.mau}"/><path d="${luoi}" fill="rgba(0,0,0,.15)"/><path d="${bang}" fill="${d.mau}"/>${chu(110, 69)}`);
  }
  return cap(d.mau, { flat: d.hinh === "snapback", mesh: d.hinh === "luoi", logo: "LOGO", label: d.ten });
}
const photoOf = (p, c) => (p.photos && p.photos[c]) || p.photo;
const inStock = (p, c) => !(p.out || []).includes(c);
const firstColor = p => p.colors.find(c => inStock(p, c)) || p.colors[0];
const soldOut = p => p.colors.every(c => !inStock(p, c));
// ảnh chung nhiều màu: phóng vào đúng chiếc nón màu c
const cropOf = (p, c) => {
  const [x, y, s] = p.crops[c], pct = n => (n / s * 100).toFixed(2) + "%";
  return `<span class="crop"><img src="${esc(p.photo)}" referrerpolicy="no-referrer" alt="${esc(p.name+" "+CONFIG.colors[c][0])}" loading="lazy" style="width:${pct(100)};height:${pct(100)};left:${pct(-x)};top:${pct(-y)};clip-path:inset(0 0 0 ${p.trim || 0}%)"></span>`;
};
const hasCrop = (p, c) => p.crops && p.crops[c] && !(p.photos && p.photos[c]);
const capOf = (p, c) => hasCrop(p, c) ? cropOf(p, c) : photoOf(p, c) ? `<img src="${esc(photoOf(p, c))}" referrerpolicy="no-referrer" alt="${esc(p.name+" "+CONFIG.colors[c][0])}" loading="lazy">` : cap(CONFIG.colors[c][1], { flat:p.flat, mesh:p.mesh, cord:p.cord, wash:p.type==="Wash", logo:p.logo, label:p.name+" "+CONFIG.colors[c][0] });

/* liên hệ */
$("ann").textContent = CONFIG.announce;
if (TRANG_CHU) {
const slideTile = ({ id, color, crop: [x, y, w] }) => {
  const p = P[id], pct = n => (n / w * 100).toFixed(2) + "%", h = w * 1.25;
  return `<button class="tile" data-p="${id}" data-c="${color}" aria-label="Xem ${esc(p.name)}, màu ${esc(CONFIG.colors[color][0])}, ${vnd(p.price)}">
    <img src="${esc(p.photo.replace("1200:1200", "1600:1600"))}" referrerpolicy="no-referrer" alt="" style="width:${pct(100)};left:${pct(-x)};top:${(-y / h * 100).toFixed(2)}%">
    <span>${vnd(p.price)}</span></button>`;
};
$("slider").innerHTML = CONFIG.slides.map((x,i) => `<div class="slide" style="background:${x.bg}" aria-label="Banner ${i+1}"><div class="w">
  <div class="txt"><span class="eyebrow">${esc(x.tag)}</span>${i ? `<h2>${esc(x.title)}</h2>` : `<h1>${esc(x.title)}</h1>`}<p>${esc(x.text)}</p>
  <a class="btn" href="#shop" data-type="${esc(x.type)}">${esc(x.btn)}</a></div>
  <div class="tiles">${x.items.map(slideTile).join("")}</div></div></div>`).join("");
$("slider").addEventListener("click", e => { const t = e.target.closest("[data-p]"); if (t) return openP(t.dataset.p, t.dataset.c); const a = e.target.closest("[data-type]"); if (a && a.dataset.type) { filter = a.dataset.type; drawGrid(); } });
const slides = [...$("slider").children];
let si = 0;
const go = i => { si = (i + slides.length) % slides.length; $("slider").scrollTo({ left: slides[si].offsetLeft, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }); };
$("sctl").innerHTML = `<button data-s="-1" aria-label="Banner trước">‹</button>${slides.map((_,i) => `<button class="dot" data-d="${i}" aria-label="Banner ${i+1}"></button>`).join("")}<button data-s="1" aria-label="Banner sau">›</button>`;
$("sctl").onclick = e => { const b = e.target.closest("button"); if (!b) return; b.dataset.d ? go(+b.dataset.d) : go(si + +b.dataset.s); };
$("slider").addEventListener("keydown", e => { if (e.key==="ArrowRight") go(si+1); if (e.key==="ArrowLeft") go(si-1); });
const dotsSync = () => { si = Math.round($("slider").scrollLeft / Math.max(1,$("slider").clientWidth)); $("sctl").querySelectorAll(".dot").forEach((d,i) => d.setAttribute("aria-current", i===si)); };
$("slider").addEventListener("scroll", () => requestAnimationFrame(dotsSync)); dotsSync();
if (!matchMedia("(prefers-reduced-motion:reduce)").matches) setInterval(() => { if (!document.hidden && !$("slider").matches(":hover,:focus-within")) go(si+1); }, 5000);
}
const icons = ['<path d="M4 12h20v14H4zM24 17h7l5 5v4H24z" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="11" cy="28" r="3"/><circle cx="30" cy="28" r="3"/>','<path d="M8 20l8 8 16-16" fill="none" stroke="currentColor" stroke-width="3"/>','<path d="M30 14a12 12 0 1 0 2 10M30 6v8h-8" fill="none" stroke="currentColor" stroke-width="2.5"/>','<path d="M6 8h28v18H16l-8 6v-6H6z" fill="none" stroke="currentColor" stroke-width="2.5"/>'];
put("pol", CONFIG.policies.map(([a,b],i) => `<div><svg viewBox="0 0 40 36" style="color:var(--acc)" fill="currentColor" aria-hidden="true">${icons[i%4]}</svg><div><b>${esc(a)}</b><span>${esc(b)}</span></div></div>`).join(""));
$("float").innerHTML = `<a href="${esc(zaloUrl)}" target="_blank" rel="noopener" style="background:#0068ff" aria-label="Chat Zalo">Zalo</a>` +
  (CONFIG.messenger ? `<a href="https://m.me/${esc(CONFIG.messenger)}" target="_blank" rel="noopener" style="background:#7a3cff" aria-label="Chat Messenger">Chat</a>` : "");
put("steps", CONFIG.steps.map(([a,b]) => `<div><b>${esc(a)}</b><p>${esc(b)}</p></div>`).join(""));
put("sizes", CONFIG.sizes.map(([a,b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join(""));
put("faqs", CONFIG.faqs.map(([q,a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join(""));

/* danh sách sản phẩm */
const types = ["Tất cả", ...new Set(CONFIG.products.map(p => p.type))];
const hoi = new URLSearchParams(location.search);
let filter = NHOM || (!TRANG_CHU && types.includes(hoi.get("loai")) ? hoi.get("loai") : "Tất cả"), query = TRANG_CHU || NHOM ? "" : (hoi.get("tim") || "").trim(), sort = "";
const pick = {};
const norm = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").toLowerCase();
function card(p) {
  const c = pick[p.id] || firstColor(p), gone = !inStock(p, c), off = p.old ? Math.round((1 - p.price/p.old)*100) : 0;
  return `<div class="card" data-id="${p.id}">
    <button class="open" data-p="${p.id}" aria-label="Xem ${esc(p.name)}"><div class="pic">${capOf(p, c)}${soldOut(p) ? `<span class="tag het">Hết hàng</span>` : p.tag ? `<span class="tag">${esc(p.tag)}</span>` : ""}${off ? `<span class="off">-${off}%</span>` : ""}</div></button>
    <button class="quick" data-q="${p.id}"${gone ? " disabled" : ""}>${gone ? "Hết hàng" : "+ Thêm nhanh"}</button>
    <div class="in"><div class="dots">${p.colors.map(k => `<button data-sw="${p.id}" data-c="${k}" aria-pressed="${k===c}" style="background:${CONFIG.colors[k][1]}" aria-label="Màu ${CONFIG.colors[k][0]}" title="${CONFIG.colors[k][0]}"></button>`).join("")}</div>
      <h3>${esc(p.name)}</h3>
      <div class="price">${vnd(p.price)}${p.old ? `<s>${vnd(p.old)}</s>` : ""}</div>
    </div></div>`;
}
function drawGrid() {
  // trang chủ lọc tại chỗ, các trang còn lại dẫn sang trang của từng nhóm
  put("chips", types.map(t => TRANG_CHU ? `<button data-t="${esc(t)}" aria-pressed="${t===filter}">${esc(t)}</button>`
    : `<a href="${t==="Tất cả" ? "/san-pham" : urlNhom(t)}"${t===filter ? ' aria-current="page"' : ""}>${esc(t)}</a>`).join(""));
  let list = CONFIG.products.filter(p => (filter==="Tất cả" || p.type===filter) && (!query || norm(p.name+" "+p.type+" "+p.desc).includes(norm(query))));
  if (sort) list = [...list].sort((a,b) => sort==="asc" ? a.price-b.price : b.price-a.price);
  put("grid", list.length ? list.map(card).join("") : `<p style="color:var(--mute)">Không tìm thấy mẫu nào phù hợp.</p>`);
  put("best", CONFIG.products.filter(p => p.best).map(card).join(""));
}
put("cats", types.slice(1).map(t => { const p = CONFIG.products.find(x => x.type===t); return `<a class="cat" href="${urlNhom(t)}">${capOf(p, firstColor(p))}Nón ${esc(t === t.toUpperCase() ? t : t.toLowerCase())}</a>`; }).join(""));
on("chips", "click", e => { const b = e.target.closest("button"); if (b) { filter = b.dataset.t; drawGrid(); } });
on("sort", "change", e => { sort = e.target.value; drawGrid(); });
// trang có đủ sản phẩm thì tìm ngay khi gõ, trang khác bấm Enter để sang trang tất cả sản phẩm
const timTaiCho = $("grid") && !NHOM;
$("q").value = query;
$("q").addEventListener("input", e => { if (!timTaiCho) return; query = e.target.value.trim(); filter = "Tất cả"; drawGrid(); });
$("q").addEventListener("keydown", e => { if (e.key!=="Enter") return; if (timTaiCho) $("shop").scrollIntoView(); else if (e.target.value.trim()) location.href = "/san-pham?tim=" + encodeURIComponent(e.target.value.trim()); });
$("openSearch").onclick = () => { const on = $("srch").classList.toggle("on"); $("openSearch").setAttribute("aria-expanded", on); if (on) $("q").focus(); };
const onCards = e => {
  const sw = e.target.closest("[data-sw]");
  if (sw) { pick[sw.dataset.sw] = sw.dataset.c; const id = sw.dataset.sw, c = sw.dataset.c; drawGrid(); const f = e.currentTarget.querySelector(`[data-sw="${id}"][data-c="${c}"]`); f && f.focus(); return; }
  const q = e.target.closest("[data-q]");
  if (q) { const p = P[q.dataset.q]; add(p.id, pick[p.id] || firstColor(p), 1); track("AddToCart", { content_name: p.name, value: p.price, currency: "VND" }); toast("Đã thêm " + p.name + " vào giỏ"); return; }
  const o = e.target.closest("[data-p]"); if (o) openP(o.dataset.p, pick[o.dataset.p]);
};
on("grid", "click", onCards); on("best", "click", onCards);

/* chi tiết sản phẩm */
let cur = null, lastFocus = null;
function openP(id, color, qty = 1) {
  const p = P[id]; cur = { id, color: color || firstColor(p), qty };
  lastFocus = document.activeElement;
  drawP(); show("pm");
  track("ViewContent", { content_name: p.name, value: p.price, currency: "VND" });
}
function drawP() {
  const p = P[cur.id], gone = !inStock(p, cur.color);
  $("pm").innerHTML = `<button class="x" data-a="close" aria-label="Đóng">×</button><div class="pmw">
    <div class="pic">${capOf(p, cur.color)}</div>
    <div class="in"><h2 style="font-size:30px">${esc(p.name)}</h2>
      <div class="price">${vnd(p.price)}${p.old ? `<s>${vnd(p.old)}</s>` : ""}</div>
      <p style="margin:0;color:var(--mute)">${esc(p.desc)}</p>
      <b>Màu: ${CONFIG.colors[cur.color][0]}${gone ? " (hết hàng)" : ""}</b>
      <div class="sw">${p.colors.map(c => `<button data-c="${c}" aria-pressed="${c===cur.color}"><span style="background:${CONFIG.colors[c][1]}"></span>${CONFIG.colors[c][0]}</button>`).join("")}</div>
      <div class="qty"><button data-a="-" aria-label="Bớt">−</button><output>${cur.qty}</output><button data-a="+" aria-label="Thêm">+</button></div>
      <div style="display:flex;flex-wrap:wrap;gap:10px">${gone ? `<button class="btn o" disabled>Hết hàng</button>` : `<button class="btn o" data-a="add">Thêm vào giỏ</button><button class="btn r" data-a="buy">Đặt ngay</button>`}</div>
    </div></div>`;
}
$("pm").onclick = e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.c) { cur.color = b.dataset.c; drawP(); $("pm").querySelector(`[data-c="${cur.color}"]`).focus(); return; }
  const a = b.dataset.a;
  if (a === "close") return hideAll();
  if (a === "-" || a === "+") { cur.qty = Math.max(1, Math.min(20, cur.qty + (a==="+"?1:-1))); drawP(); $("pm").querySelector(`[data-a="${a}"]`).focus(); return; }
  if (a === "add" || a === "buy") {
    add(cur.id, cur.color, cur.qty);
    track("AddToCart", { content_name: P[cur.id].name, value: P[cur.id].price*cur.qty, currency: "VND" });
    if (a === "buy") { hideAll(); openCart(); } else { hideAll(); toast("Đã thêm vào giỏ"); }
  }
};

/* giỏ hàng */
let cart = [];
try { cart = JSON.parse(localStorage.getItem("mono-cart") || "[]").filter(l => P[l.id] && P[l.id].colors.includes(l.color) && inStock(P[l.id], l.color)); } catch {}
const save = () => { try { localStorage.setItem("mono-cart", JSON.stringify(cart)); } catch {} drawCart(); };
function add(id, color, qty) { const l = cart.find(x => x.id===id && x.color===color); l ? l.qty += qty : cart.push({ id, color, qty }); save(); }
const totals = () => { const q = cart.reduce((s,l) => s+l.qty, 0), sub = cart.reduce((s,l) => s+l.qty*P[l.id].price, 0), ship = !q || q>=CONFIG.freeShipQty ? 0 : CONFIG.shipFee; return { q, sub, ship, total: sub+ship }; };
function drawCart() {
  const t = totals();
  $("cnt").textContent = t.q;
  $("lines").innerHTML = cart.length ? cart.map((l,i) => { const p = P[l.id]; return `<div class="line"><div class="th">${capOf(p,l.color)}</div>
    <div><b>${esc(p.name)}</b><small>${CONFIG.colors[l.color][0]} · ${vnd(p.price)}</small>
    <div class="qty" style="margin-top:6px"><button data-i="${i}" data-a="-" aria-label="Bớt">−</button><output>${l.qty}</output><button data-i="${i}" data-a="+" aria-label="Thêm">+</button></div></div>
    <button class="rm" data-i="${i}" data-a="rm">Xoá</button></div>`; }).join("")
    : `<p style="padding:24px 0;color:var(--mute)">Giỏ hàng đang trống.</p><a class="btn" href="${$("shop") ? "#shop" : "/san-pham"}" data-a="shop">Chọn nón</a>`;
  $("checkout").hidden = !cart.length;
  $("sums").innerHTML = `<div class="sum"><span>Tạm tính (${t.q} nón)</span><span>${vnd(t.sub)}</span></div>
    <div class="sum"><span>Phí giao hàng</span><span>${t.ship ? vnd(t.ship) : "Miễn phí"}</span></div>
    ${t.ship ? `<div class="note" style="margin:0">Mua thêm ${CONFIG.freeShipQty - t.q} nón để được miễn ship.</div>` : ""}
    <div class="sum t"><span>Tổng thanh toán</span><span>${vnd(t.total)}</span></div>`;
}
$("lines").onclick = e => {
  const b = e.target.closest("[data-a]"); if (!b) return;
  if (b.dataset.a === "shop") return hideAll();
  const i = +b.dataset.i, l = cart[i];
  if (b.dataset.a === "rm") cart.splice(i,1);
  else l.qty = Math.max(1, Math.min(20, l.qty + (b.dataset.a==="+"?1:-1)));
  save();
  const again = $("lines").querySelector(`[data-i="${i}"][data-a="${b.dataset.a}"]`); again && again.focus();
};
function openCart() { lastFocus = lastFocus || document.activeElement; $("ok").hidden = true; $("lines").hidden = false; drawCart(); show("cart"); track("InitiateCheckout", { value: totals().total, currency: "VND" }); }
$("openCart").onclick = () => { lastFocus = $("openCart"); openCart(); };
$("closeCart").onclick = hideAll;

/* đặt hàng */
const utm = (() => { const q = new URLSearchParams(location.search); const v = ["utm_source","utm_campaign","utm_content"].map(k => q.get(k)).filter(Boolean).join(" / ");
  try { if (v) sessionStorage.setItem("mono-utm", v); return v || sessionStorage.getItem("mono-utm") || ""; } catch { return v; } })();
// khi web chưa nhận đơn, chỉ nhận đơn thử khi mở bằng link có ?donthu=1, để không ghi thông tin của khách lạ
const donThu = (() => { const on = new URLSearchParams(location.search).get("donthu") === "1";
  try { if (on) sessionStorage.setItem("mono-donthu", "1"); return on || sessionStorage.getItem("mono-donthu") === "1"; } catch { return on; } })();
const chuaNhan = CONFIG.chayThu && !donThu;
$("f").hidden = chuaNhan; $("chuaNhan").hidden = !chuaNhan;
$("nhanZalo").href = zaloUrl; $("goiShop").href = "tel:" + CONFIG.zalo; $("goiShop").textContent = "Gọi " + CONFIG.phone;
$("f").addEventListener("submit", async e => {
  e.preventDefault();
  const ten = $("ten").value.trim(), sdt = $("sdt").value.replace(/[\s.\-]/g,"").replace(/^\+84/,"0"), diachi = $("diachi").value.trim();
  const bad = !ten ? ["ten","Vui lòng nhập họ tên."] : !/^0(3|5|7|8|9)\d{8}$/.test(sdt) ? ["sdt","Số điện thoại chưa đúng (10 số, bắt đầu bằng 03, 05, 07, 08, 09)."] : diachi.length < 8 ? ["diachi","Vui lòng nhập địa chỉ đầy đủ để shop giao hàng."] : null;
  if (bad) { $("err").textContent = bad[1]; $(bad[0]).focus(); return; }
  if (chuaNhan) { $("err").textContent = "Web chưa nhận đặt hàng trực tuyến. Muốn mua hàng, anh/chị nhắn Zalo hoặc gọi " + CONFIG.phone + "."; return; }
  if (!CONFIG.sheetUrl && !CONFIG.chayThu) { $("err").textContent = "Chưa đặt được hàng trên web. Anh/chị nhắn Zalo " + CONFIG.phone + " để shop lên đơn."; return; }
  $("err").textContent = ""; $("send").disabled = true; $("send").textContent = "Đang gửi đơn…";
  const t = totals();
  const order = { thoiGian: new Date().toLocaleString("vi-VN"), ten, sdt, diachi, ghichu: (CONFIG.chayThu ? "[ĐƠN THỬ] " : "") + $("ghichu").value.trim(),
    sanPham: cart.map(l => `${P[l.id].name} - ${CONFIG.colors[l.color][0]} x${l.qty}`).join("; "),
    soLuong: t.q, tamTinh: t.sub, phiShip: t.ship, tong: t.total, nguon: utm || document.referrer || "Trực tiếp" };
  let sent = false;
  if (CONFIG.sheetUrl) {
    // đọc câu trả lời của Google Sheet: chỉ "ok" mới tính là đã ghi đơn
    try { const r = await fetch(CONFIG.sheetUrl, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(order) }); sent = (await r.text()).trim() === "ok"; } catch {}
  }
  $("send").disabled = false; $("send").textContent = "Đặt hàng – thanh toán khi nhận";
  if (CONFIG.sheetUrl && !sent) { $("err").textContent = "Shop chưa ghi nhận được đơn. Anh/chị nhắn Zalo hoặc gọi " + CONFIG.phone + " để shop kiểm tra và lên đơn."; return; }
  if (sent && !CONFIG.chayThu) { track("Lead", { value: t.total, currency: "VND" }); track("Purchase", { value: t.total, currency: "VND" }); }
  cart = []; save(); $("f").reset();
  $("lines").hidden = true; $("checkout").hidden = true; $("ok").hidden = false;
  $("ok").innerHTML = (sent && CONFIG.chayThu ? `<div class="big">✓</div><h3 style="font-size:26px">Đơn thử đã về bảng của shop</h3>
    <p>Web chưa nhận đặt hàng trực tuyến nên shop không giao đơn này. Muốn mua hàng, anh/chị nhắn Zalo cho shop. Tổng của đơn thử: <b>${vnd(t.total)}</b>.</p>`
    : sent ? `<div class="big">✓</div><h3 style="font-size:26px">MONOVNA đã nhận đơn của ${esc(ten)}</h3>
    <p>Shop sẽ gọi số <b>${esc(sdt)}</b> để xác nhận trong giờ làm việc. Tổng thanh toán khi nhận hàng: <b>${vnd(t.total)}</b>.</p>`
    : `<h3 style="font-size:26px">Đơn thử, chưa gửi cho shop</h3>
    <p>Website đang chạy thử và chưa nối nơi nhận đơn. Muốn mua hàng, anh/chị nhắn Zalo cho shop. Tổng của đơn thử: <b>${vnd(t.total)}</b>.</p>`) +
    `<a class="btn o" href="${esc(zaloUrl)}" target="_blank" rel="noopener">Nhắn Zalo cho shop</a>`;
});

/* pixel quảng cáo (chỉ chạy khi có ID) */
if (CONFIG.fbPixel) { !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js'); fbq('init', CONFIG.fbPixel); fbq('track','PageView'); }
if (CONFIG.tiktokPixel) { !function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"];ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.load=function(e){var n="https://analytics.tiktok.com/i18n/pixel/events.js";var a=d.createElement("script");a.type="text/javascript";a.async=!0;a.src=n+"?sdkid="+e+"&lib="+t;var s=d.getElementsByTagName("script")[0];s.parentNode.insertBefore(a,s)};ttq.load(CONFIG.tiktokPixel);ttq.page()}(window,document,'ttq'); }
function track(ev, data) {
  try { window.fbq && fbq("track", ev, data); } catch {}
  try { const m = { ViewContent:"ViewContent", AddToCart:"AddToCart", InitiateCheckout:"InitiateCheckout", Lead:"SubmitForm", Purchase:"CompletePayment" }; window.ttq && ttq.track(m[ev], data); } catch {}
}

/* modal helpers */
function show(id) { $("ov").classList.add("on"); $(id).classList.add("on"); document.body.style.overflow = "hidden"; ($(id).querySelector(".x")).focus(); }
function hideAll() { ["ov","pm","cart"].forEach(i => $(i).classList.remove("on")); document.body.style.overflow = ""; lastFocus && lastFocus.focus && lastFocus.focus(); lastFocus = null; }
$("ov").onclick = hideAll;
addEventListener("keydown", e => { if (e.key === "Escape" && $("ov").classList.contains("on")) hideAll(); });
let tt; function toast(m) { $("toast").textContent = m; $("toast").classList.add("on"); clearTimeout(tt); tt = setTimeout(() => $("toast").classList.remove("on"), 1800); }

/* ảnh của trang đặt nón: ảnh thật, hoặc ảnh mẫu có sẵn, hoặc hình vẽ */
const anhDat = d => d.photo ? `<img src="${esc(d.photo)}" alt="${esc(d.ten || d.nho)}" loading="lazy">` : d.sp && P[d.sp[0]] ? capOf(P[d.sp[0]], d.sp[1]) : hinhDat(d);
put("datRieng", CONFIG.datRieng.map(d => `<div class="card"><div class="pic">${anhDat(d)}</div><div class="in"><h3>${esc(d.ten)}</h3><p>${esc(d.mota)}</p></div></div>`).join(""));
document.querySelectorAll("[data-anh]").forEach(o => {
  const d = CONFIG.datAnh[o.dataset.anh];
  o.innerHTML = `${anhDat(d)}<span class="chu-o"><small>${esc(d.nho)}</small><u>${esc(d.link)}</u></span>`;
  o.href = d.url || zaloUrl;
  if (!d.url) { o.target = "_blank"; o.rel = "noopener"; }
});
put("datZalo", `<a class="btn r" href="${esc(zaloUrl)}" target="_blank" rel="noopener">Nhắn Zalo ${esc(CONFIG.phone)}</a>`);
put("lienHe", `<p>Điện thoại/Zalo: <a href="tel:${esc(CONFIG.zalo)}">${esc(CONFIG.phone)}</a></p><p>Email: <a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a></p>
  <h2>Chủ sở hữu website</h2>${ownerRows}<p><a class="btn" href="${esc(zaloUrl)}" target="_blank" rel="noopener">Nhắn Zalo cho shop</a></p>`);

drawGrid(); drawCart();
/* nội dung được tạo sau khi trang mở nên phải tự cuộn tới mục trên địa chỉ */
const muc = location.hash && $(location.hash.slice(1));
if (muc) muc.scrollIntoView();
}
