import { t, allProducts, pName, pShort, pDesc, pHow, catName, money, priceFor, isAr, shadeName, inWishlist } from "../store.js";
import { art, editorialArt } from "../art.js";
import { productCard, icon } from "./components.js";
import { ui } from "./state.js";

export function productPage(slug) {
  const p = allProducts().find(x => x.slug === slug);
  if (!p) return null;
  const size = ui.pdp.size || (p.sizes[0] ? p.sizes[0].label : p.size);
  const price = priceFor(p, size);
  const shade = p.shades ? p.shades[Math.min(ui.pdp.shade, p.shades.length - 1)] : null;
  const accent = shade ? shade.hex : null;
  const pairs = allProducts().filter(x => x.id !== p.id && (x.cat === p.cat || x.bestseller)).slice(0, 4);
  return `<section class="page pdp">
    <div class="wrap">
      <nav class="crumbs"><a href="/shop" data-nav>${t("nav_shop")}</a><span>/</span><a href="/shop?cat=${p.cat}" data-nav>${catName(p.cat)}</a><span>/</span><b>${pName(p)}</b></nav>
      <div class="pdp__in">
        <div class="pdp__gal">
          <figure class="pdp__main" id="pdpMain">${art(p, { color: accent })}</figure>
          <div class="pdp__thumbs">
            <button class="thumb is-on" data-act="thumb" data-i="0">${art(p, { color: accent })}</button>
            <button class="thumb" data-act="thumb" data-i="1">${art(p, { hue: (p.hue + 26) % 360, color: accent })}</button>
            <button class="thumb" data-act="thumb" data-i="2">${editorialArt(3, p.hue)}</button>
          </div>
        </div>
        <div class="pdp__info">
          <span class="eyebrow">${catName(p.cat)}</span>
          <h1 class="pdp__h">${pName(p)}</h1>
          <div class="pdp__price">
            <b>${money(price)}</b>
            ${p.compare ? `<s>${money(p.compare)}</s>` : ""}
            <span class="pdp__stock">${icon("check")} ${t("in_stock")}</span>
          </div>
          <p class="pdp__short">${pShort(p)}</p>
          ${p.shades ? `<div class="pdp__opt">
            <div class="opt__head"><h4>${t("shade")}</h4><span>${shadeName(shade)}</span></div>
            <div class="shades">
              ${p.shades.map((s, i) => `<button class="shade ${i === ui.pdp.shade ? "is-on" : ""}" data-act="pick-shade" data-i="${i}" style="--c:${s.hex}" aria-label="${shadeName(s)}"><span></span></button>`).join("")}
            </div>
          </div>` : ""}
          ${p.sizes && p.sizes.length > 1 ? `<div class="pdp__opt">
            <div class="opt__head"><h4>${t("size")}</h4></div>
            <div class="sizes">
              ${p.sizes.map(s => `<button class="size ${s.label === size ? "is-on" : ""}" data-act="pick-size" data-v="${s.label}">${s.label}<i>${money(priceFor(p, s.label))}</i></button>`).join("")}
            </div>
          </div>` : `<p class="pdp__size">${p.size}</p>`}
          <div class="pdp__buy">
            <div class="qty">
              <button data-act="qty" data-d="-1" aria-label="-">${icon("minus")}</button>
              <span id="qtyVal">${ui.pdp.qty}</span>
              <button data-act="qty" data-d="1" aria-label="+">${icon("plus")}</button>
            </div>
            <button class="btn btn--solid btn--lg pdp__add" data-act="pdp-add" data-id="${p.id}">${t("add")}</button>
            <button class="ico-btn ico-btn--wish ${inWishlist(p.id) ? "is-on" : ""}" data-act="wish" data-id="${p.id}" aria-label="${t("wishlist")}">${icon("heart")}</button>
          </div>
          <div class="pdp__meta">
            <span>${icon("truck")} ${isAr() ? "شحن مجاني فوق 60 دولار" : "Free shipping over $60"}</span>
            <span>${icon("leaf")} ${isAr() ? "بدون تجارب على الحيوانات" : "Cruelty-free"}</span>
          </div>
          <div class="acc">
            <details open><summary>${t("details")}<span>+</span></summary><p>${pDesc(p)}</p></details>
            <details><summary>${t("how_to")}<span>+</span></summary><p>${pHow(p)}</p></details>
            <details><summary>${t("ingredients")}<span>+</span></summary><ul>${(p.notes_en || []).map(n => `<li>${n}</li>`).join("")}</ul></details>
          </div>
        </div>
      </div>
      <div class="sec__head" style="margin-top:72px"><div><h2 class="sec__h">${t("pairs")}</h2></div><a class="btn btn--ghost" href="/shop" data-nav>${t("view_all")}${icon("arrow")}</a></div>
      <div class="grid grid--4">${pairs.map((x, i) => productCard(x, i)).join("")}</div>
    </div>
  </section>`;
}
