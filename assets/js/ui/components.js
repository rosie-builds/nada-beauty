import { t, state, money, cartCount, pName, pShort, catName, priceFor, inWishlist, isAr } from "../store.js";
import { photo, editorialPhoto } from "../photo.js";
import { PHOTO_CREDITS } from "../data/photos.js";
import { CATEGORIES } from "../data/index.js";

const P = {
  bag: '<path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9.5 8V6.5a2.5 2.5 0 0 1 5 0V8"/>',
  heart: '<path d="M12 20s-7-4.3-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.7-7 9-7 9Z"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>',
  check: '<path d="m5 13 4.5 4.5L19 7"/>',
  trash: '<path d="M4 7h16M9 7V5h6v2M7 7l1 13h8l1-13"/>',
  edit: '<path d="M4 20h4l10-10-4-4L4 16v4Z"/><path d="m14 6 4 4"/>',
  chev: '<path d="m9 6 6 6-6 6"/>',
  globe: '<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4a14 14 0 0 1 0 16 14 14 0 0 1 0-16Z"/>',
  spark: '<path d="M12 3v6M12 15v6M3 12h6M15 12h6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
  user: '<circle cx="12" cy="9" r="3.4"/><path d="M5 20c1.2-3.4 3.8-5 7-5s5.8 1.6 7 5"/>',
  truck: '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/>',
  leaf: '<path d="M20 4c-8 0-14 4-14 11a5 5 0 0 0 5 5c7 0 9-8 9-16Z"/><path d="M6 20c2-6 6-9 11-11"/>'
};
export const icon = (n, cls = "ico") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ""}</svg>`;

export function productCard(p, i = 0) {
  const price = priceFor(p, p.sizes && p.sizes[0] ? p.sizes[0].label : p.size);
  const badge = p.is_new ? `<span class="badge badge--new">${isAr() ? "جديد" : "New"}</span>`
    : p.compare ? `<span class="badge badge--sale">-${Math.round((1 - p.price / p.compare) * 100)}%</span>` : "";
  const sw = (p.shades || []).slice(0, 6).map(s => `<i class="dot" style="--c:${s.hex}"></i>`).join("");
  return `<article class="card reveal" style="--i:${i % 8}">
    <a class="card__media" href="/product/${p.slug}" data-nav aria-label="${pName(p)}">
      ${photo(p, { alt: pName(p), sizes: "(max-width:700px) 92vw, 340px" })}
      ${badge}
      <span class="card__glow"></span>
    </a>
    <button class="card__wish ${inWishlist(p.id) ? "is-on" : ""}" data-act="wish" data-id="${p.id}" aria-label="${t("wishlist")}">${icon("heart")}</button>
    <div class="card__body">
      <div class="card__top"><span class="card__cat">${catName(p.cat)}</span><span class="card__price">${money(price)}</span></div>
      <h3 class="card__name"><a href="/product/${p.slug}" data-nav>${pName(p)}</a></h3>
      <p class="card__short">${pShort(p)}</p>
      <div class="card__foot">
        ${sw ? `<div class="dots">${sw}${(p.shades || []).length > 6 ? `<i class="dot dot--more">+${p.shades.length - 6}</i>` : ""}</div>` : `<span class="card__size">${p.size}</span>`}
        <button class="btn btn--tiny" data-act="add" data-id="${p.id}">${t("quick_add")}</button>
      </div>
    </div>
  </article>`;
}

export function header() {
  const n = cartCount(), w = state.wishlist.length;
  return `<div class="announce"><div class="announce__track">
    <span>${t("announce")}</span><span class="announce__dot">✦</span><span>${t("announce")}</span>
  </div></div>
  <header class="hdr" id="hdr">
    <div class="wrap hdr__in">
      <button class="hdr__burger" data-act="menu" aria-label="${t("menu")}">${icon("menu")}</button>
      <a class="logo" href="/" data-nav aria-label="${t("brandMark")}">
        <span class="logo__mark">${t("brandMark")}</span><span class="logo__dot"></span>
      </a>
      <nav class="hdr__nav" id="nav">
        <a href="/shop" data-nav>${t("nav_shop")}</a>
        <a href="/sets" data-nav>${t("nav_sets")}</a>
        <a href="/shop?cat=colour" data-nav>${isAr() ? "المكياج" : "Colour"}</a>
        <a href="/shop?cat=fragrance" data-nav>${isAr() ? "العطور" : "Fragrance"}</a>
      </nav>
      <div class="hdr__act">
        <button class="ico-btn" data-act="search" aria-label="${t("search")}">${icon("search")}</button>
        <button class="pill" data-act="lang" aria-label="${t("lang")}">${t("lang")}</button>
        <button class="ico-btn theme-btn" data-act="theme" aria-label="${t("theme_dark")}">
          <span class="theme-btn__sun">${icon("sun")}</span><span class="theme-btn__moon">${icon("moon")}</span>
        </button>
        <a class="ico-btn" href="/wishlist" data-nav aria-label="${t("wishlist")}">${icon("heart")}${w ? `<b class="cnt">${w}</b>` : ""}</a>
        <a class="ico-btn ico-btn--bag" href="/cart" data-nav aria-label="${t("cart")}">${icon("bag")}${n ? `<b class="cnt">${n}</b>` : ""}</a>
      </div>
    </div>
  </header>`;
}

export function footer() {
  return `<footer class="ftr">
    <div class="wrap ftr__in">
      <div class="ftr__brand">
        <div class="logo logo--lg"><span class="logo__mark">${t("brandMark")}</span><span class="logo__dot"></span></div>
        <p>${t("tagline")}</p>
        <p class="ftr__note">${t("footer_note")}</p>
      </div>
      <div class="ftr__col">
        <h4>${t("footer_shop")}</h4>
        <a href="/shop" data-nav>${isAr() ? "كل المنتجات" : "All products"}</a>
        ${CATEGORIES.map(c => `<a href="/shop?cat=${c.id}" data-nav>${catName(c.id)}</a>`).join("")}
      </div>
      <div class="ftr__col">
        <h4>${t("nav_account")}</h4>
        <a href="/account" data-nav>${t("acct_title")}</a>
        <a href="/wishlist" data-nav>${t("wishlist")}</a>
        <a href="/cart" data-nav>${t("cart")}</a>
        <button class="linkish" data-act="info">${t("footer_legal")}</button>
        <a href="/credits" data-nav>${isAr() ? "حقوق الصور" : "Photo credits"}</a>
      </div>
      <div class="ftr__col ftr__col--news">
        <h4>${t("news_title")}</h4>
        <p>${t("news_sub")}</p>
        <form class="news" data-act="news">
          <input type="email" required placeholder="${t("news_ph")}" aria-label="${t("news_ph")}">
          <button class="btn btn--solid" type="submit">${t("news_btn")}</button>
        </form>
      </div>
    </div>
    <div class="wrap ftr__bot">
      <span>© ${new Date().getFullYear()} ${t("brandMark")}</span>
      <span>${isAr() ? "مصنوع كبورتفوليو" : "Built as a portfolio demo"}</span>
    </div>
  </footer>`;
}

export function marquee(words) {
  const row = words.map(w => `<span class="mq__w">${w}</span><span class="mq__s">✦</span>`).join("");
  return `<div class="mq"><div class="mq__track">${row}${row}</div></div>`;
}

export function searchOverlay() {
  return `<div class="search-ov" id="searchOv" hidden>
    <div class="search-ov__box">
      <div class="search-ov__bar">
        ${icon("search")}
        <input id="searchInput" type="search" placeholder="${t("search_ph")}" aria-label="${t("search")}">
        <button class="ico-btn" data-act="search-close" aria-label="${t("close")}">${icon("close")}</button>
      </div>
      <div class="search-ov__res" id="searchRes"></div>
    </div>
  </div>`;
}

export function infoModal() {
  return `<div class="modal" id="modal" hidden>
    <div class="modal__box">
      <button class="ico-btn modal__x" data-act="modal-close" aria-label="${t("close")}">${icon("close")}</button>
      <div id="modalBody"></div>
    </div>
  </div>`;
}

export function editorialTile(hue, i) {
  return `<figure class="ed reveal" style="--i:${i}">${editorialPhoto(i, isAr() ? "لمسة من الاستوديو" : "Studio note")}<figcaption>${isAr() ? "من المعمل" : "Studio note"} 0${i + 1}</figcaption></figure>`;
}

export function creditsPage() {
  const rows = PHOTO_CREDITS.map(c => `<li><a href="${c.page}" target="_blank" rel="noopener">${c.by.replace(/^\/@/, "@")}</a><span>${c.file.replace(/^products\//, "").replace(/^editorial\//, "studio ").replace(/\.webp$/, "")}</span></li>`).join("");
  return `<section class="page"><div class="wrap">
    <nav class="crumbs"><a href="/" data-nav>${t("brandMark")}</a><span>/</span><b>${isAr() ? "حقوق الصور" : "Photo credits"}</b></nav>
    <div class="sec__head"><div><h1 class="sec__h">${isAr() ? "حقوق الصور" : "Photo credits"}</h1>
    <p class="sec__sub">${isAr() ? "كل الصور في المتجر صور حقيقية من Unsplash، مستخدمة تحت رخصة Unsplash: الاستخدام مجاني تجاري وغير تجاري من غير إذن. اسم المصور ورابط الصورة مذكورين تحت." : "Every product photograph in this store is a real photograph from Unsplash, used under the Unsplash License: free to use for commercial and non-commercial work, no permission needed. Photographer and photo page are listed below."}</p></div></div>
    <ul class="credits">${rows}</ul>
    <p class="muted sm">${isAr() ? "الصور مقصوصة ومصغرة ومحولة لـ webp وموجودة جوه الريبو نفسه، مفيش ربط مباشر بـ Unsplash." : "Images are cropped, resized to webp and stored inside this repo; nothing is hotlinked from Unsplash."}</p>
  </div></section>`;
}
