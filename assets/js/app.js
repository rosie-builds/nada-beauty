import { state, save, t, setLang, setTheme, subscribe, addToCart, setQty, removeLine, applyCoupon, toggleWishlist, placeOrder, signIn, signOut, saveProduct, deleteProduct, restoreProduct, setOrderStatus, allProducts, productById, productBySlug, pName, isAr, toast, cartCount, newProductId } from "./store.js";
import { header, footer, searchOverlay, infoModal, productCard, icon } from "./ui/components.js";
import { homePage } from "./ui/home.js";
import { shopPage, setsPage, filterProducts } from "./ui/shop.js";
import { productPage } from "./ui/product.js";
import { cartPage, checkoutPage, orderPage } from "./ui/cart.js";
import { accountPage, wishlistPage } from "./ui/account.js";
import { adminPage } from "./ui/admin.js";
import { ui, resetPdp } from "./ui/state.js";
import { art as artFn, editorialArt } from "./art.js";

const app = () => document.getElementById("app");

/* ---------------- router ---------------- */
export function navigate(path, push = true) {
  if (push && path !== location.pathname + location.search) history.pushState({}, "", path);
  render();
}

function parseRoute() {
  const path = location.pathname.replace(/\/+$/, "") || "/";
  const parts = path.split("/").filter(Boolean);
  const params = new URLSearchParams(location.search);
  return { path, parts, params };
}

function render(opts = {}) {
  const { path, parts, params } = parseRoute();
  const isAdmin = parts[0] === "admin";
  let body = "";
  let title = t("brandMark");

  if (path === "/") body = homePage();
  else if (parts[0] === "shop") {
    const cat = params.get("cat");
    if (cat && cat !== ui.filters.cat) ui.filters.cat = cat;
    body = shopPage(); title = t("nav_shop");
  } else if (parts[0] === "sets") { body = setsPage(); title = t("nav_sets"); }
  else if (parts[0] === "product") {
    const p = productBySlug(parts[1]);
    if (!p) { body = notFound(); }
    else { if (opts.freshPdp) resetPdp(p); body = productPage(parts[1]); title = pName(p); }
  } else if (parts[0] === "cart") { body = cartPage(); title = t("cart"); }
  else if (parts[0] === "checkout") { body = checkoutPage(); title = t("co_title"); }
  else if (parts[0] === "order") { body = orderPage(parts[1]) || notFound(); title = t("co_done_t"); }
  else if (parts[0] === "account") { body = accountPage(); title = t("acct_title"); }
  else if (parts[0] === "wishlist") { body = wishlistPage(); title = t("wish_title"); }
  else if (isAdmin) { body = adminPage(); title = t("admin_title"); }
  else body = notFound();

  if (isAdmin) {
    app().innerHTML = body + `<div id="toast" class="toast"></div>`;
  } else {
    app().innerHTML = `${header()}<main id="main">${body}</main>${footer()}${searchOverlay()}${infoModal()}<div id="toast" class="toast"></div>`;
  }
  document.title = title === t("brandMark") ? `${t("brandMark")} — ${t("tagline")}` : `${title} · ${t("brandMark")}`;
  document.documentElement.classList.toggle("is-admin", isAdmin);
  window.scrollTo({ top: 0, behavior: "instant" });
  observeReveals();
  bindPage();
  onScroll();
}

function notFound() {
  return `<section class="page"><div class="wrap empty empty--big">${icon("search", "ico ico--xl")}
    <h1 class="page__h">${t("not_found")}</h1>
    <a class="btn btn--solid btn--lg" href="/shop" data-nav>${t("not_found_cta")}</a></div></section>`;
}

/* ---------------- reveal + parallax ---------------- */
let io;
function observeReveals() {
  if (io) io.disconnect();
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    els.forEach(el => el.classList.add("is-in")); return;
  }
  io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
  els.forEach(el => io.observe(el));
}

function bindPage() {
  const stage = document.querySelector("[data-parallax]");
  if (!stage || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let raf = 0;
  stage.addEventListener("mousemove", (e) => {
    const r = stage.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      stage.querySelectorAll("[data-depth]").forEach(el => {
        const d = Number(el.dataset.depth);
        el.style.setProperty("--px", (x * d).toFixed(2) + "px");
        el.style.setProperty("--py", (y * d).toFixed(2) + "px");
      });
      stage.style.setProperty("--mx", (x * 22).toFixed(2) + "px");
      stage.style.setProperty("--my", (y * 22).toFixed(2) + "px");
    });
  });
  stage.addEventListener("mouseleave", () => {
    stage.querySelectorAll("[data-depth]").forEach(el => { el.style.setProperty("--px", "0px"); el.style.setProperty("--py", "0px"); });
  });
}

function onScroll() {
  const h = document.getElementById("hdr");
  if (h) h.classList.toggle("is-stuck", window.scrollY > 12);
}

/* ---------------- interactions ---------------- */
document.addEventListener("click", (e) => {
  const nav = e.target.closest("[data-nav]");
  if (nav) {
    const href = nav.getAttribute("href");
    if (href && href.startsWith("/")) { e.preventDefault(); navigate(href); return; }
  }
  const el = e.target.closest("[data-act]");
  if (!el) return;
  const act = el.dataset.act;
  const id = el.dataset.id;
  const v = el.dataset.v;

  switch (act) {
    case "lang": {
      setLang(isAr() ? "en" : "ar");
      render({ freshPdp: false });
      break;
    }
    case "theme": setTheme(state.theme === "dark" ? "light" : "dark"); break;
    case "menu": {
      const nav = document.getElementById("nav");
      if (nav) nav.classList.toggle("is-open");
      break;
    }
    case "search": {
      const ov = document.getElementById("searchOv");
      if (ov) { ov.hidden = false; requestAnimationFrame(() => ov.classList.add("is-on")); document.getElementById("searchInput").focus(); searchRun(""); }
      break;
    }
    case "search-close": {
      const ov = document.getElementById("searchOv");
      if (ov) { ov.classList.remove("is-on"); setTimeout(() => { ov.hidden = true; }, 200); }
      break;
    }
    case "info": {
      const m = document.getElementById("modal");
      if (m) { document.getElementById("modalBody").innerHTML = `<h3>${t("footer_legal")}</h3><p>${t("footer_note")}</p><p class="muted sm">${t("co_demo")}</p>`; m.hidden = false; requestAnimationFrame(() => m.classList.add("is-on")); }
      break;
    }
    case "modal-close": {
      const m = document.getElementById("modal");
      if (m) { m.classList.remove("is-on"); setTimeout(() => { m.hidden = true; }, 200); }
      break;
    }
    case "wish": toggleWishlist(id); rerenderSoft(); break;
    case "add": { const p = productById(id); if (p) addToCart(p, {}); rerenderSoft(); break; }
    case "pdp-add": {
      const p = productById(id);
      if (p) {
        const shade = p.shades ? p.shades[ui.pdp.shade] : null;
        addToCart(p, { size: ui.pdp.size, shade: shade ? shade.en : null, qty: ui.pdp.qty });
        ui.pdp.qty = 1; rerenderSoft();
      }
      break;
    }
    case "qty": { ui.pdp.qty = Math.max(1, ui.pdp.qty + Number(el.dataset.d)); const q = document.getElementById("qtyVal"); if (q) q.textContent = ui.pdp.qty; break; }
    case "pick-shade": { ui.pdp.shade = Number(el.dataset.i); render(); break; }
    case "pick-size": { ui.pdp.size = v; render(); break; }
    case "shade": { ui.pdp.shade = Number(el.dataset.i); navigate("/product/" + el.dataset.slug); break; }
    case "thumb": {
      const p = productBySlug(parseRoute().parts[1]);
      const main = document.getElementById("pdpMain");
      if (p && main) {
        const i = Number(el.dataset.i);
        const shade = p.shades ? p.shades[ui.pdp.shade] : null;
        main.innerHTML = i === 0 ? artOf(p, shade) : i === 1 ? artOf({ ...p, hue: (p.hue + 26) % 360 }, shade) : editorialOf(p);
        document.querySelectorAll(".thumb").forEach(x => x.classList.remove("is-on"));
        el.classList.add("is-on");
      }
      break;
    }
    case "line-qty": { const l = state.cart.find(x => x.key === el.dataset.key); if (l) setQty(el.dataset.key, l.qty + Number(el.dataset.d)); render(); break; }
    case "line-del": removeLine(el.dataset.key); render(); break;
    case "co-back": ui.co.step = Math.max(1, ui.co.step - 1); render(); break;
    case "bundle": {
      if (ui.bundle.includes(id)) ui.bundle = ui.bundle.filter(x => x !== id);
      else if (ui.bundle.length < 3) ui.bundle.push(id);
      render();
      break;
    }
    case "bundle-add": {
      const items = ui.bundle.map(x => productById(x)).filter(Boolean);
      items.forEach(p => addToCart(p, { silent: true }));
      ui.bundle = [];
      toast(t("bundle_add"));
      navigate("/cart");
      break;
    }
    case "f-cat": ui.filters.cat = v; if (v === "all") navigate("/shop"); else navigate("/shop?cat=" + v); break;
    case "f-price": ui.filters.price = v; render(); break;
    case "f-tag": ui.filters.tag = v; render(); break;
    case "f-clear": ui.filters = { cat: "all", price: "all", tag: "all", q: "", sort: "featured" }; navigate("/shop"); break;
    case "f-toggle": { const f = document.getElementById("filters"); if (f) f.classList.toggle("is-open"); break; }
    case "signout": signOut(); render(); break;
    case "a-tab": ui.admin.tab = v; ui.admin.editing = null; render(); break;
    case "p-edit": ui.admin.editing = id; render(); break;
    case "p-new": ui.admin.editing = "new"; render(); break;
    case "p-cancel": ui.admin.editing = null; render(); break;
    case "p-del": deleteProduct(id); toast(t("admin_deleted")); render(); break;
    case "p-restore": restoreProduct(id); toast(t("admin_restored")); render(); break;
  }
});

function artOf(p, shade) { return artFn(p, { color: shade ? shade.hex : null }); }
function editorialOf(p) { return editorialArt(3, p.hue); }

document.addEventListener("change", (e) => {
  const el = e.target;
  if (el.id === "shopSort") { ui.filters.sort = el.value; render(); }
  if (el.dataset && el.dataset.act === "o-status") { setOrderStatus(el.dataset.id, el.value); toast(t("admin_status_saved")); }
  if (el.name === "method" && el.type === "radio") { ui.co.method = el.value; render(); }
});

document.addEventListener("input", (e) => {
  if (e.target.id === "shopQ") {
    ui.filters.q = e.target.value;
    const grid = document.querySelector(".shop__main");
    if (grid) {
      const list = filterProducts();
      grid.querySelector(".shop__count").textContent = t("results", { n: list.length });
      const g = grid.querySelector(".grid");
      if (g) g.innerHTML = list.map((p, i) => productCard(p, i)).join("");
      observeReveals();
    }
  }
  if (e.target.id === "searchInput") searchRun(e.target.value);
});

document.addEventListener("submit", (e) => {
  const form = e.target;
  const act = form.dataset.act;
  if (!act && form.id !== "coForm") return;
  e.preventDefault();
  const fd = new FormData(form);

  if (act === "news") { save(); toast(t("news_ok")); form.reset(); return; }
  if (act === "coupon") { if (applyCoupon(fd.get("code"))) render(); else render(); return; }
  if (act === "auth") {
    signIn(String(fd.get("name") || "").trim(), String(fd.get("email") || "").trim());
    render(); return;
  }
  if (act === "p-save") {
    const data = {
      id: form.dataset.id,
      name_en: String(fd.get("name_en")), name_ar: String(fd.get("name_ar")),
      price: Number(fd.get("price")), stock: Number(fd.get("stock")),
      cat: String(fd.get("cat")), shape: String(fd.get("shape")), size: String(fd.get("size")),
      desc_en: String(fd.get("desc_en")), desc_ar: String(fd.get("desc_ar"))
    };
    const existing = productById(data.id);
    const slug = existing ? existing.slug : data.name_en.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const hueMap = { skin: 196, colour: 344, fragrance: 268, body: 26, hair: 168, sets: 8 };
    saveProduct({ ...(existing || {}), ...data, slug, hue: (existing && existing.hue) || hueMap[data.cat] || 200, sizes: [{ label: data.size, mult: 1 }], tags: (existing && existing.tags) || [], short_en: (existing && existing.short_en) || data.desc_en.slice(0, 70), short_ar: (existing && existing.short_ar) || data.desc_ar.slice(0, 70) });
    ui.admin.editing = null; toast(t("admin_saved")); render(); return;
  }
  if (form.id === "coForm") {
    const step = Number(form.querySelector("[data-step]").dataset.step);
    const required = [...form.querySelectorAll("input[required], textarea[required]")];
    const bad = required.find(i => !i.value.trim());
    if (bad) { toast(t("co_required"), "bad"); bad.focus(); return; }
    ui.co.data = { ...ui.co.data, ...Object.fromEntries(fd.entries()) };
    if (step < 3) { ui.co.step = step + 1; render(); return; }
    const d = ui.co.data;
    const order = placeOrder({ method: ui.co.method, customer: `${d.first} ${d.last}`.trim(), email: d.email });
    ui.co = { step: 1, method: "std", data: {} };
    navigate("/order/" + order.id);
  }
});

function searchRun(q) {
  const box = document.getElementById("searchRes");
  if (!box) return;
  const query = String(q || "").toLowerCase().trim();
  const list = allProducts().filter(p => !query || [p.name_en, p.name_ar, p.cat, ...(p.tags || [])].join(" ").toLowerCase().includes(query)).slice(0, 8);
  box.innerHTML = list.length
    ? list.map(p => `<a class="sres" href="/product/${p.slug}" data-nav>
        <span class="sres__art">${artFn(p)}</span>
        <span class="sres__t"><b>${pName(p)}</b><i>${p.size}</i></span>
        <span class="sres__p">$${p.price}</span>
      </a>`).join("")
    : `<p class="muted">${t("search_none")}</p>`;
}

function rerenderSoft() {
  // update header counters + wishlist states without a full re-render
  const hdr = document.querySelector(".hdr");
  if (hdr) hdr.outerHTML = header();
  document.querySelectorAll("[data-act='wish']").forEach(btn => {
    btn.classList.toggle("is-on", state.wishlist.includes(btn.dataset.id));
  });
}

window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("popstate", () => render());

/* ---------------- boot ---------------- */
export function boot() {
  document.documentElement.dataset.theme = state.theme;
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  document.documentElement.classList.toggle("lang-ar", state.lang === "ar");
  render({ freshPdp: true });
  subscribe(() => {});
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  }
}
