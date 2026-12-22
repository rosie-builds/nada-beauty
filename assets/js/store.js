import { BASE_PRODUCTS, CATEGORIES } from "./data/index.js";
import { STR, COUPONS } from "./data/i18n.js";

const KEY = "nada.store.v2";
const listeners = new Set();

const DEFAULTS = {
  lang: "en",
  theme: "light",
  cart: [],
  wishlist: [],
  coupon: null,
  orders: [],
  account: null,
  custom: [],
  deleted: [],
  overrides: {},
  newsletter: false
};

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return structuredClone(DEFAULTS);
    return { ...structuredClone(DEFAULTS), ...JSON.parse(raw) };
  } catch { return structuredClone(DEFAULTS); }
}

export const state = load();
export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
  listeners.forEach(fn => fn());
}
export function subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); }

/* ---------- language ---------- */
export const isAr = () => state.lang === "ar";
export function t(key, vars) {
  let s = (STR[state.lang] && STR[state.lang][key]) ?? STR.en[key] ?? key;
  if (vars) for (const k in vars) s = s.replaceAll("{" + k + "}", vars[k]);
  return s;
}
export function setLang(lang) {
  state.lang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.documentElement.classList.toggle("lang-ar", lang === "ar");
  save();
}
export function setTheme(theme) {
  state.theme = theme;
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "dark" ? "#150e16" : "#fbf6f2");
  save();
}

/* ---------- products ---------- */
export function allProducts() {
  const base = BASE_PRODUCTS.map(p => state.overrides[p.id] ? { ...p, ...state.overrides[p.id] } : p);
  const extra = state.custom.map(p => ({ ...p }));
  return [...base, ...extra].filter(p => !state.deleted.includes(p.id));
}
export function trashedProducts() {
  return [...BASE_PRODUCTS.map(p => state.overrides[p.id] ? { ...p, ...state.overrides[p.id] } : p), ...state.custom]
    .filter(p => state.deleted.includes(p.id));
}
export const productById = id => allProducts().find(p => p.id === id) || trashedProducts().find(p => p.id === id);
export const productBySlug = slug => allProducts().find(p => p.slug === slug);
export const pName = p => (state.lang === "ar" ? p.name_ar || p.name_en : p.name_en);
export const pShort = p => (state.lang === "ar" ? p.short_ar || p.short_en : p.short_en);
export const pDesc = p => (state.lang === "ar" ? p.desc_ar || p.desc_en : p.desc_en);
export const pHow = p => (state.lang === "ar" ? p.how_ar || p.how_en : p.how_en);
export const shadeName = s => (state.lang === "ar" ? s.ar || s.en : s.en);
export const catName = id => { const c = CATEGORIES.find(c => c.id === id); return c ? (state.lang === "ar" ? c.ar : c.en) : id; };

export function priceFor(p, sizeLabel) {
  const s = (p.sizes || []).find(s => s.label === sizeLabel);
  const mult = s ? s.mult : 1;
  return Math.round(p.price * mult * 100) / 100;
}
export function defaultSize(p) { return (p.sizes && p.sizes[0] && p.sizes[0].label) || p.size || ""; }

/* ---------- cart ---------- */
export const money = n => "$" + (Math.round(n * 100) / 100).toFixed(2);
export const cartKey = (id, size, shade) => [id, size || "", shade || ""].join("|");

export function addToCart(p, { size, shade, qty = 1, silent } = {}) {
  const s = size || defaultSize(p);
  const key = cartKey(p.id, s, shade);
  const found = state.cart.find(l => l.key === key);
  if (found) found.qty += qty;
  else state.cart.push({ key, id: p.id, size: s, shade: shade || null, qty, price: priceFor(p, s) });
  save();
  if (!silent) toast(t("added"));
  return key;
}
export function setQty(key, qty) {
  const l = state.cart.find(l => l.key === key);
  if (!l) return;
  l.qty = Math.max(0, qty);
  if (l.qty === 0) state.cart = state.cart.filter(x => x.key !== key);
  save();
}
export function removeLine(key) { state.cart = state.cart.filter(l => l.key !== key); save(); }
export function clearCart() { state.cart = []; state.coupon = null; save(); }
export const cartCount = () => state.cart.reduce((n, l) => n + l.qty, 0);
export const subtotal = () => state.cart.reduce((n, l) => n + l.price * l.qty, 0);

export function couponObj() { return COUPONS.find(c => c.code === state.coupon) || null; }
export function discount() {
  const c = couponObj();
  if (!c || c.type !== "percent") return 0;
  return Math.round(subtotal() * c.value) / 100;
}
export function shippingCost(method = "std") {
  const sub = subtotal();
  const c = couponObj();
  if (!state.cart.length) return 0;
  if (method === "exp") return 14;
  if (c && c.type === "shipping") return 0;
  return sub >= 60 ? 0 : 6;
}
export function orderTotal(method = "std") { return Math.max(0, subtotal() - discount() + shippingCost(method)); }

export function applyCoupon(raw) {
  const code = String(raw || "").trim().toUpperCase();
  const c = COUPONS.find(c => c.code === code);
  if (!c) { toast(t("coupon_bad"), "bad"); return false; }
  if (subtotal() < c.min) { toast(t("coupon_min", { code, n: c.min }), "bad"); return false; }
  state.coupon = code; save();
  toast(t("coupon_ok", { code }), "good");
  return true;
}
export function clearCoupon() { state.coupon = null; save(); }

/* ---------- wishlist ---------- */
export const inWishlist = id => state.wishlist.includes(id);
export function toggleWishlist(id) {
  if (inWishlist(id)) state.wishlist = state.wishlist.filter(x => x !== id);
  else { state.wishlist.push(id); toast(t("saved")); }
  save();
}

/* ---------- orders ---------- */
export function placeOrder(info) {
  const id = "ND-" + String(1000 + state.orders.length + 1) + "-" + Math.random().toString(36).slice(2, 5).toUpperCase();
  const order = {
    id,
    at: new Date().toISOString(),
    items: state.cart.map(l => ({ ...l, name: pName(productById(l.id) || { name_en: l.id }) })),
    subtotal: subtotal(),
    discount: discount(),
    shipping: shippingCost(info.method),
    total: orderTotal(info.method),
    coupon: state.coupon,
    method: info.method,
    status: "pending",
    customer: info.customer,
    email: info.email,
    account: state.account ? state.account.email : null
  };
  state.orders.unshift(order);
  clearCart();
  save();
  return order;
}
export function setOrderStatus(id, status) {
  const o = state.orders.find(o => o.id === id);
  if (o) { o.status = status; save(); }
}

/* ---------- account ---------- */
export function signIn(name, email) { state.account = { name, email, since: new Date().toISOString() }; save(); }
export function signOut() { state.account = null; save(); }

/* ---------- admin catalogue ---------- */
export function saveProduct(data) {
  const isBase = BASE_PRODUCTS.some(p => p.id === data.id);
  if (isBase) { state.overrides[data.id] = { ...(state.overrides[data.id] || {}), ...data }; }
  else {
    const i = state.custom.findIndex(p => p.id === data.id);
    if (i >= 0) state.custom[i] = { ...state.custom[i], ...data };
    else state.custom.push(data);
  }
  save();
}
export function deleteProduct(id) {
  if (!state.deleted.includes(id)) state.deleted.push(id);
  state.cart = state.cart.filter(l => l.id !== id);
  save();
}
export function restoreProduct(id) {
  state.deleted = state.deleted.filter(x => x !== id);
  save();
}
export function newProductId(nameEn) {
  const base = String(nameEn || "product").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "product";
  let id = base, n = 2;
  while (productById(id)) id = base + "-" + n++;
  return id;
}

/* ---------- toast ---------- */
let toastTimer;
export function toast(msg, kind = "good") {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.dataset.kind = kind;
  el.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-on"), 2600);
}
