import { t, allProducts, pName, catName, money, isAr, priceFor } from "../store.js";
import { CATEGORIES } from "../data/index.js";
import { TAGS } from "../data/i18n.js";
import { productCard, icon } from "./components.js";
import { ui } from "./state.js";

export function filterProducts() {
  const f = ui.filters;
  let list = allProducts();
  if (f.cat !== "all") list = list.filter(p => p.cat === f.cat);
  if (f.tag !== "all") list = list.filter(p => (p.tags || []).includes(f.tag));
  if (f.price === "under30") list = list.filter(p => p.price < 30);
  if (f.price === "30-60") list = list.filter(p => p.price >= 30 && p.price <= 60);
  if (f.price === "over60") list = list.filter(p => p.price > 60);
  if (f.q) {
    const q = f.q.toLowerCase();
    list = list.filter(p => [p.name_en, p.name_ar, p.short_en, p.short_ar, p.cat, ...(p.tags || [])].join(" ").toLowerCase().includes(q));
  }
  if (f.sort === "price_asc") list.sort((a, b) => a.price - b.price);
  if (f.sort === "price_desc") list.sort((a, b) => b.price - a.price);
  if (f.sort === "new") list.sort((a, b) => (b.is_new ? 1 : 0) - (a.is_new ? 1 : 0));
  if (f.sort === "featured") list.sort((a, b) => (b.bestseller ? 1 : 0) - (a.bestseller ? 1 : 0));
  return list;
}

function chips() {
  const f = ui.filters;
  const all = [{ id: "all", en: "All", ar: "الكل" }, ...CATEGORIES];
  return `<div class="chips">
    ${all.map(c => `<button class="chip ${f.cat === c.id ? "is-on" : ""}" data-act="f-cat" data-v="${c.id}">${c.id === "all" ? (isAr() ? "الكل" : "All") : catName(c.id)}</button>`).join("")}
  </div>`;
}

function sidebar() {
  const f = ui.filters;
  const prices = [["all", t("price_all")], ["under30", t("under30")], ["30-60", t("p30_60")], ["over60", t("over60")]];
  const tagList = Object.entries(TAGS).filter(([k]) => allProducts().some(p => (p.tags || []).includes(k)));
  return `<aside class="filters" id="filters">
    <div class="filters__grp">
      <h4>${t("cat")}</h4>
      <button class="fopt ${f.cat === "all" ? "is-on" : ""}" data-act="f-cat" data-v="all">${t("price_all") === "All" ? "All" : isAr() ? "الكل" : "All"}</button>
      ${CATEGORIES.map(c => `<button class="fopt ${f.cat === c.id ? "is-on" : ""}" data-act="f-cat" data-v="${c.id}">${catName(c.id)}<i>${allProducts().filter(p => p.cat === c.id).length}</i></button>`).join("")}
    </div>
    <div class="filters__grp">
      <h4>${t("price")}</h4>
      ${prices.map(([v, l]) => `<button class="fopt ${f.price === v ? "is-on" : ""}" data-act="f-price" data-v="${v}">${l}</button>`).join("")}
    </div>
    <div class="filters__grp">
      <h4>${t("tags")}</h4>
      <button class="fopt ${f.tag === "all" ? "is-on" : ""}" data-act="f-tag" data-v="all">${isAr() ? "الكل" : "All"}</button>
      ${tagList.map(([k, v]) => `<button class="fopt ${f.tag === k ? "is-on" : ""}" data-act="f-tag" data-v="${k}">${isAr() ? v.ar : v.en}</button>`).join("")}
    </div>
    <button class="btn btn--ghost btn--sm" data-act="f-clear">${t("clear")}</button>
  </aside>`;
}

export function shopPage() {
  const list = filterProducts();
  const cat = ui.filters.cat === "all" ? (isAr() ? "كل المنتجات" : "All products") : catName(ui.filters.cat);
  return `<section class="page page--shop">
    <div class="wrap">
      <div class="shop__head">
        <div>
          <span class="eyebrow">${isAr() ? "المتجر" : "The shop"}</span>
          <h1 class="page__h">${cat}</h1>
        </div>
        <div class="shop__tools">
          <label class="field field--search">
            ${icon("search")}
            <input id="shopQ" type="search" value="${ui.filters.q}" placeholder="${t("search_ph")}" aria-label="${t("search")}">
          </label>
          <label class="field field--select">
            <span>${t("sort")}</span>
            <select id="shopSort">
              ${[["featured", t("sort_featured")], ["price_asc", t("sort_price_asc")], ["price_desc", t("sort_price_desc")], ["new", t("sort_new")]]
                .map(([v, l]) => `<option value="${v}" ${ui.filters.sort === v ? "selected" : ""}>${l}</option>`).join("")}
            </select>
          </label>
          <button class="btn btn--ghost btn--sm filters__toggle" data-act="f-toggle">${icon("filter")} ${t("filters")}</button>
        </div>
      </div>
      ${chips()}
      <div class="shop__body">
        ${sidebar()}
        <div class="shop__main">
          <p class="shop__count">${t("results", { n: list.length })}</p>
          ${list.length ? `<div class="grid grid--4">${list.map((p, i) => productCard(p, i)).join("")}</div>`
            : `<div class="empty"><p>${t("empty_shop")}</p><button class="btn btn--solid" data-act="f-clear">${t("clear")}</button></div>`}
        </div>
      </div>
    </div>
  </section>`;
}

export function setsPage() {
  const sets = allProducts().filter(p => p.cat === "sets");
  const rest = allProducts().filter(p => p.cat !== "sets" && p.bestseller).slice(0, 4);
  return `<section class="page">
    <div class="wrap">
      <div class="shop__head"><div><span class="eyebrow">${isAr() ? "أطقم" : "Sets"}</span><h1 class="page__h">${isAr() ? "روتين جاهز" : "Ready-made rituals"}</h1></div></div>
      <div class="grid grid--3">${sets.map((p, i) => productCard(p, i)).join("")}</div>
      <div class="sec__head" style="margin-top:64px"><div><h2 class="sec__h">${isAr() ? "اعمل طقمك" : "Or build your own"}</h2></div></div>
      <div class="grid grid--4">${rest.map((p, i) => productCard(p, i)).join("")}</div>
    </div>
  </section>`;
}
