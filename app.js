/* بن عز العرب — store demo */
const WA_NUMBER = "201128289781";
const OWNER_WA = "201147729020";

const ICON_BEAN = '<svg viewBox="0 0 64 64" aria-hidden="true"><g transform="rotate(-25 32 32)"><ellipse cx="32" cy="32" rx="18" ry="26" fill="#f7f1e3"/><path d="M32 7c-8.5 9-8.5 41 0 50" stroke="#24616f" stroke-width="3.2" fill="none" stroke-linecap="round"/></g></svg>';
const ICON_CUP = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 8h11v6a5.5 5.5 0 0 1-11 0z" fill="#f7f1e3"/><path d="M16 9.5h2.2a2.8 2.8 0 0 1 0 5.6H16" stroke="#f7f1e3" stroke-width="1.8" stroke-linecap="round"/><path d="M8 5c0-1.4 1.4-1.8 1.4-3M12 4.6c0-1.4 1.4-1.8 1.4-3" stroke="#f5efde" stroke-width="1.5" stroke-linecap="round"/></svg>';

const PRODUCTS = [
  { id:"turki-mohwag-250", img:"p-mohwag.webp", name:"قهوة تركي محوج ٢٥٠ جم", cat:"بن معبأ", desc:"محوّجة بالهيل والمستكة، تحميص المحل.", weight:"٢٥٠ جم", price:175, badge:"الأكثر مبيعًا", warm:true },
  { id:"turki-sada-250", img:"p-sada.webp", name:"قهوة تركي ساده ٢٥٠ جم", cat:"بن معبأ", desc:"طحن ناعم للكنكة، من غير إضافات.", weight:"٢٥٠ جم", price:165, warm:true },
  { id:"espresso-250", img:"p-espresso.webp", name:"بن إسبريسو ٢٥٠ جم", cat:"بن معبأ", desc:"بلند المحل — تحميص غامق وكريمة حلوة.", weight:"٢٥٠ جم", price:190 },
  { id:"turki-1kg", img:"p-1kg.webp", name:"قهوة تركي ١ كجم", cat:"بن معبأ", desc:"٤ عبوات × ٢٥٠ جم — أوفر للبيت والمناسبات.", weight:"١ كجم", price:650, badge:"أوفر", badgeStyle:"teal", warm:true },
  { id:"esp-double", img:"p-double.webp", name:"إسبريسو دوبل", cat:"مشروبات", desc:"شوتين من بلند المحل، في الكافيه.", weight:"كوب", price:45 },
  { id:"cappuccino", img:"p-cappuccino.webp", name:"كابتشينو", cat:"مشروبات", desc:"إسبريسو مع رغوة لبن سخنة.", weight:"كوب", price:65 },
  { id:"turkish-cup", img:"p-turkish.webp", name:"قهوة تركي (فنجان)", cat:"مشروبات", desc:"سادة أو محوجة، على الرمل.", weight:"فنجان", price:40 },
  { id:"ice-latte", img:"p-iced.webp", name:"آيس لاتيه", cat:"مشروبات", desc:"إسبريسو بارد مع لبن مثلج.", weight:"كوب", price:75 }
];

const OFFERS = [
  { id:"offer-week", name:"عرض الأسبوع", desc:"٢ عبوة ٢٥٠ جم + عبوة محوج ١٠٠ جم — توفير ٧٠ ج.", price:420, was:490, save:"توفير ٧٠ ج" },
  { id:"offer-home", name:"باقة البيت", desc:"كيلو تركي + براد — للبيت والضيافة.", price:890, was:990, save:"توفير ١٠٠ ج" },
  { id:"offer-morning", name:"باقة الصبح", desc:"كابتشينو + كرواسون — في الكافيه أو تيك أواي.", price:85, was:105, save:"توفير ٢٠ ج" }
];

const ALL_ITEMS = [...PRODUCTS, ...OFFERS.map(o => ({ ...o, cat:"عروض", weight:"باقة" }))];

const KEY = "ezz-cart";
let cart = [];
try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { cart = []; }

const money = n => n.toLocaleString("en-US") + " ج.م";
const byId = id => ALL_ITEMS.find(i => i.id === id);
const iconFor = item => (item.cat === "مشروبات" ? ICON_CUP : ICON_BEAN);

const grid = document.getElementById("grid");
const filters = document.getElementById("filters");
const cats = ["الكل", ...new Set(PRODUCTS.map(p => p.cat))];
let activeCat = "الكل";

filters.innerHTML = cats.map(c => `<button class="chip${c === "الكل" ? " active" : ""}" data-cat="${c}">${c}</button>`).join("");

filters.addEventListener("click", e => {
  const b = e.target.closest(".chip");
  if (!b) return;
  activeCat = b.dataset.cat;
  [...filters.children].forEach(c => c.classList.toggle("active", c === b));
  renderProducts();
});

function renderProducts() {
  const list = activeCat === "الكل" ? PRODUCTS : PRODUCTS.filter(p => p.cat === activeCat);
  grid.innerHTML = list.map(p => `
    <article class="card">
      <div class="card-media">
        ${p.badge ? `<span class="badge${p.badgeStyle ? " " + p.badgeStyle : ""}">${p.badge}</span>` : ""}
        ${p.img ? `<img src="${p.img}" alt="${p.name}" loading="lazy" width="760" height="570">` : `<div class="tile${p.warm ? " warm" : ""}">${iconFor(p)}</div>`}
      </div>
      <div class="card-body">
        <span class="card-cat">${p.cat}</span>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.desc}</p>
        <div class="card-foot">
          <div class="price"><b>${money(p.price)}</b><span>${p.weight}</span></div>
          <button class="add" data-add="${p.id}" aria-label="أضف ${p.name} للسلة">+</button>
        </div>
      </div>
    </article>`).join("");
}

document.getElementById("offerGrid").innerHTML = OFFERS.map(o => `
  <article class="offer">
    <span class="save">${o.save}</span>
    <h3>${o.name}</h3>
    <p>${o.desc}</p>
    <div class="price-row"><b>${money(o.price)}</b><s>${money(o.was)}</s></div>
    <button class="btn primary" data-add="${o.id}">اطلب العرض</button>
  </article>`).join("");

const panel = document.getElementById("cartPanel");
const overlay = document.getElementById("overlay");
const cartBody = document.getElementById("cartBody");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

function openCart(){ panel.classList.add("open"); overlay.classList.add("show"); panel.setAttribute("aria-hidden","false"); }
function closeCart(){ panel.classList.remove("open"); overlay.classList.remove("show"); panel.setAttribute("aria-hidden","true"); }

document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.addEventListener("keydown", e => { if (e.key === "Escape") closeCart(); });

function addToCart(id){
  const line = cart.find(l => l.id === id);
  if (line) line.qty += 1; else cart.push({ id, qty: 1 });
  save(); toast("اتضاف للسلة ✓");
}
function changeQty(id, delta){
  const line = cart.find(l => l.id === id);
  if (!line) return;
  line.qty += delta;
  if (line.qty <= 0) cart = cart.filter(l => l.id !== id);
  save();
}
function save(){ localStorage.setItem(KEY, JSON.stringify(cart)); renderCart(); }

function renderCart(){
  const count = cart.reduce((s,l) => s + l.qty, 0);
  const total = cart.reduce((s,l) => s + (byId(l.id)?.price || 0) * l.qty, 0);
  cartCount.textContent = count;
  cartTotal.textContent = money(total);
  if (!cart.length){
    cartBody.innerHTML = `<p class="cart-empty">السلة فاضية — اختار من المنتجات أو العروض وابدأ طلبك.</p>`;
    return;
  }
  cartBody.innerHTML = cart.map(l => {
    const p = byId(l.id);
    if (!p) return "";
    return `<div class="ci">
      ${p.img ? `<img class="ci-thumb" src="${p.img}" alt="" width="54" height="54">` : `<div class="ci-img">${iconFor(p)}</div>`}
      <div class="ci-info"><b>${p.name}</b><span>${money(p.price)} · ${p.weight}</span></div>
      <div class="qty">
        <button data-qty="${l.id}" data-delta="1" aria-label="زيادة">+</button>
        <span>${l.qty}</span>
        <button data-qty="${l.id}" data-delta="-1" aria-label="تقليل">−</button>
      </div>
    </div>`;
  }).join("");
}

document.addEventListener("click", e => {
  const add = e.target.closest("[data-add]");
  if (add){ addToCart(add.dataset.add); return; }
  const q = e.target.closest("[data-qty]");
  if (q) changeQty(q.dataset.qty, Number(q.dataset.delta));
});

function orderText(){
  const lines = cart.map(l => {
    const p = byId(l.id);
    return `• ${p.name} (${p.weight}) × ${l.qty} = ${money(p.price * l.qty)}`;
  });
  const total = cart.reduce((s,l) => s + (byId(l.id)?.price || 0) * l.qty, 0);
  return `مرحبًا، عايز أطلب من بن عز العرب:\n${lines.join("\n")}\n\nالإجمالي: ${money(total)}`;
}
const waLink = text => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

document.getElementById("checkout").addEventListener("click", () => {
  if (!cart.length){ toast("السلة فاضية"); return; }
  window.open(waLink(orderText()), "_blank");
});

const direct = waLink("مرحبًا، عايز أستفسر عن بن عز العرب.");
document.getElementById("waDirect").href = direct;
document.getElementById("fab").href = direct;
document.getElementById("credit").href = `https://wa.me/${OWNER_WA}`;

let toastTimer;
const toastEl = document.getElementById("toast");
function toast(msg){
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1800);
}

renderProducts();
renderCart();
