import { t, allProducts, pName, catName, money, isAr, addToCart, toast, priceFor, state } from "../store.js";
import { CATEGORIES } from "../data/index.js";
import { photo, catPhoto } from "../photo.js";
import { productCard, icon, marquee, editorialTile } from "./components.js";
import { ui } from "./state.js";

const HERO_IDS = ["dew-veil-serum", "velvet-blur-lipstick", "fig-salt-edp"];

function heroStage() {
  const items = HERO_IDS.map(id => allProducts().find(p => p.id === id)).filter(Boolean);
  return `<div class="stage" data-parallax>
    <div class="stage__ring stage__ring--1"></div>
    <div class="stage__ring stage__ring--2"></div>
    <div class="stage__ring stage__ring--3"></div>
    <span class="stage__orb"></span>
    <div class="stage__glow"></div>
    <figure class="stage__item stage__item--a" data-depth="18">${photo(items[0] || {}, { alt: "NĀDA serum", sizes: "(max-width:900px) 44vw, 280px", eager: true })}</figure>
    <figure class="stage__item stage__item--b" data-depth="34">${photo(items[1] || {}, { alt: "NĀDA lipstick", sizes: "(max-width:900px) 30vw, 200px", eager: true })}</figure>
    <figure class="stage__item stage__item--c" data-depth="26">${photo(items[2] || {}, { alt: "NĀDA fragrance", sizes: "(max-width:900px) 34vw, 230px", eager: true })}</figure>
    <div class="stage__badge"><b>30</b><span>${isAr() ? "منتج" : "products"}</span></div>
    <div class="stage__chip stage__chip--1">${isAr() ? "ماء أولا" : "water first"}</div>
    <div class="stage__chip stage__chip--2">${isAr() ? "ألوان معدنية" : "mineral colour"}</div>
  </div>`;
}

function hero() {
  return `<section class="hero">
    <div class="wrap hero__in">
      <div class="hero__copy">
        <span class="eyebrow">${t("hero_eyebrow")}</span>
        <h1 class="hero__h">
          <span class="ln"><span>${t("hero_l1")}</span></span>
          <span class="ln"><em><span>${t("hero_l2")}</span></em></span>
          <span class="ln"><span>${t("hero_l3")}</span></span>
        </h1>
        <p class="hero__sub">${t("hero_sub")}</p>
        <div class="hero__cta">
          <a class="btn btn--solid btn--lg" href="/shop" data-nav>${t("hero_cta")}${icon("arrow")}</a>
          <a class="btn btn--ghost btn--lg" href="/sets" data-nav>${t("hero_cta2")}</a>
        </div>
        <p class="hero__note">${icon("spark")} ${t("hero_note")}</p>
      </div>
      ${heroStage()}
    </div>
  </section>`;
}

function trust() {
  const items = [
    ["truck", isAr() ? "شحن مجاني فوق 60 دولار" : "Free shipping over $60"],
    ["leaf", isAr() ? "من غير تجارب على الحيوانات" : "Cruelty-free formulas"],
    ["check", isAr() ? "إرجاع خلال 30 يوم" : "30-day returns"],
    ["spark", isAr() ? "تلاتين منتج بس" : "Thirty products, no filler"]
  ];
  return `<div class="trust"><div class="wrap trust__in">
    ${items.map(([i, txt]) => `<span class="trust__i">${icon(i)}${txt}</span>`).join("")}
  </div></div>`;
}

function cats() {
  return `<section class="sec" id="cats">
    <div class="wrap">
      <div class="sec__head">
        <div><span class="eyebrow">${isAr() ? "الأقسام" : "Shelves"}</span>
        <h2 class="sec__h">${t("cats_title")}</h2></div>
        <p class="sec__sub">${t("cats_sub")}</p>
      </div>
      <div class="cats">
        ${CATEGORIES.map((c, i) => `<a class="cat reveal" href="/shop?cat=${c.id}" data-nav style="--i:${i};--h:${c.hue}">
          <span class="cat__art">${catPhoto(c.id, isAr() ? c.ar : c.en)}</span>
          <span class="cat__meta"><b>${catName(c.id)}</b><i>${isAr() ? c.blurb_ar : c.blurb_en}</i></span>
          <span class="cat__go">${icon("arrow")}</span>
        </a>`).join("")}
      </div>
    </div>
  </section>`;
}

function best() {
  const list = allProducts().filter(p => p.bestseller).slice(0, 8);
  return `<section class="sec sec--alt">
    <div class="wrap">
      <div class="sec__head">
        <div><span class="eyebrow">${isAr() ? "مختار" : "Picked"}</span><h2 class="sec__h">${t("best_title")}</h2></div>
        <a class="btn btn--ghost" href="/shop" data-nav>${t("view_all")}${icon("arrow")}</a>
      </div>
      <div class="grid">${list.map((p, i) => productCard(p, i)).join("")}</div>
    </div>
  </section>`;
}

function colourEdit() {
  const p = allProducts().find(p => p.id === "velvet-blur-lipstick");
  if (!p) return "";
  return `<section class="sec colour">
    <div class="wrap colour__in">
      <div class="colour__copy">
        <span class="eyebrow">${isAr() ? "اللون" : "Colour"}</span>
        <h2 class="sec__h">${t("colour_title")}</h2>
        <p class="sec__sub">${t("colour_sub")}</p>
        <div class="colour__sw">
          ${p.shades.map((s, i) => `<button class="swatch" data-act="shade" data-slug="${p.slug}" data-i="${i}" style="--c:${s.hex};--i:${i}"><span></span><b>${isAr() ? s.ar : s.en}</b></button>`).join("")}
        </div>
        <a class="btn btn--solid" href="/product/${p.slug}" data-nav>${t("details")}${icon("arrow")}</a>
      </div>
      <div class="colour__art">
        ${photo(p, { shadeIndex: 0, alt: pName(p), sizes: "(max-width:900px) 60vw, 460px" })}
        <span class="colour__ring"></span>
      </div>
    </div>
  </section>`;
}

function bundle() {
  const pool = ["dew-veil-serum", "cloud-cream", "barrier-milk-spf", "velvet-blur-lipstick", "silk-body-oil", "fig-salt-edp"]
    .map(id => allProducts().find(p => p.id === id)).filter(Boolean);
  const chosen = ui.bundle.map(id => allProducts().find(p => p.id === id)).filter(Boolean);
  const sub = chosen.reduce((n, p) => n + priceFor(p, p.sizes[0].label), 0);
  const setPrice = Math.round(sub * 0.85 * 100) / 100;
  return `<section class="sec sec--alt" id="bundle">
    <div class="wrap">
      <div class="sec__head">
        <div><span class="eyebrow">${isAr() ? "طقمك" : "Your set"}</span><h2 class="sec__h">${t("bundle_title")}</h2></div>
        <p class="sec__sub">${t("bundle_sub")}</p>
      </div>
      <div class="bundle">
        <div class="bundle__pool">
          ${pool.map((p, i) => `<button class="pick ${ui.bundle.includes(p.id) ? "is-on" : ""}" data-act="bundle" data-id="${p.id}" style="--i:${i}">
            <span class="pick__art">${photo(p, { alt: pName(p), sizes: "140px" })}</span>
            <span class="pick__meta"><b>${pName(p)}</b><i>${money(priceFor(p, p.sizes[0].label))}</i></span>
            <span class="pick__tick">${icon("check")}</span>
          </button>`).join("")}
        </div>
        <aside class="bundle__sum">
          <span class="bundle__count">${ui.bundle.length}/3</span>
          <h3>${t("bundle_total")}</h3>
          <div class="bundle__lines">
            ${chosen.map(p => `<span>${pName(p)}</span>`).join("") || `<span class="muted">${t("bundle_need", { n: 3 })}</span>`}
          </div>
          <div class="bundle__price">
            ${sub ? `<s>${money(sub)}</s>` : ""}
            <b>${sub ? money(setPrice) : "$0.00"}</b>
          </div>
          <button class="btn btn--solid btn--lg" data-act="bundle-add" ${ui.bundle.length === 3 ? "" : "disabled"}>
            ${ui.bundle.length === 3 ? t("bundle_add") : t("bundle_need", { n: 3 - ui.bundle.length })}
          </button>
          <p class="muted sm">${isAr() ? "خصم 15% بيتحسب على الطقم." : "15% comes off the three together."}</p>
        </aside>
      </div>
    </div>
  </section>`;
}

function approach() {
  const cards = [1, 2, 3].map(n => ({ t: t("approach" + n + "_t"), b: t("approach" + n + "_b") }));
  return `<section class="sec" id="approach">
    <div class="wrap">
      <div class="sec__head">
        <div><span class="eyebrow">${isAr() ? "المعايير" : "Standards"}</span><h2 class="sec__h">${t("approach_title")}</h2></div>
        <p class="sec__sub">${t("approach_sub")}</p>
      </div>
      <div class="approach">
        ${cards.map((c, i) => `<article class="ap reveal" style="--i:${i}">
          <span class="ap__n">0${i + 1}</span>
          <h3>${c.t}</h3><p>${c.b}</p>
        </article>`).join("")}
      </div>
    </div>
  </section>`;
}

function editorial() {
  return `<section class="sec sec--tight">
    <div class="wrap">
      <div class="sec__head"><div><span class="eyebrow">${isAr() ? "دفتر" : "Notebook"}</span><h2 class="sec__h">${t("journal_title")}</h2></div></div>
      <div class="ed-grid">${[0, 1, 2].map(i => editorialTile(200 + i * 44, i)).join("")}</div>
    </div>
  </section>`;
}

export function homePage() {
  const words = isAr()
    ? ["ترطيب", "ألوان معدنية", "عطور هادية", "من غير حشو", "تلاتين منتج"]
    : ["hydration", "mineral colour", "quiet fragrance", "no filler", "thirty products"];
  return `${hero()}${marquee(words)}${trust()}${cats()}${best()}${colourEdit()}${bundle()}${approach()}${editorial()}`;
}
