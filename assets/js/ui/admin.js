import { t, state, money, allProducts, trashedProducts, productById, pName, catName, isAr, saveProduct, deleteProduct, restoreProduct, setOrderStatus, newProductId } from "../store.js";
import { COUPONS } from "../data/i18n.js";
import { CATEGORIES } from "../data/index.js";
import { smallPhoto } from "../photo.js";
import { icon } from "./components.js";
import { ui } from "./state.js";

const SHAPES = ["dropper", "jar", "tube", "pump", "bottle", "flacon", "lipstick", "compact", "pencil", "gloss", "spray", "pouch", "set"];

function stats() {
  const orders = state.orders;
  const revenue = orders.filter(o => o.status !== "cancelled").reduce((n, o) => n + o.total, 0);
  const products = allProducts();
  const low = products.filter(p => (p.stock || 0) <= 20).length;
  return `<div class="stats">
    <div class="stat"><span>${t("admin_order_count")}</span><b>${orders.length}</b></div>
    <div class="stat"><span>${t("admin_revenue")}</span><b>${money(revenue)}</b></div>
    <div class="stat"><span>${t("admin_product_count")}</span><b>${products.length}</b></div>
    <div class="stat"><span>${t("admin_low")}</span><b>${low}</b></div>
  </div>`;
}

function ordersTab() {
  if (!state.orders.length) return `<p class="muted">${t("admin_no_orders")}</p>`;
  const sts = ["pending", "packed", "shipped", "delivered", "cancelled"];
  return `<div class="tbl">
    <div class="tbl__head"><span>#</span><span>${t("order_date")}</span><span>${isAr() ? "العميل" : "Customer"}</span><span>${t("order_items")}</span><span>${t("order_total")}</span><span>${t("order_status")}</span></div>
    ${state.orders.map(o => `<div class="tbl__row">
      <span><b>${o.id}</b></span>
      <span>${new Date(o.at).toLocaleDateString(isAr() ? "ar-EG" : "en-GB")}</span>
      <span>${o.customer || "-"}<i>${o.email || ""}</i></span>
      <span>${o.items.map(l => `${l.name} ×${l.qty}`).join(", ")}</span>
      <span><b>${money(o.total)}</b></span>
      <span><select class="mini" data-act="o-status" data-id="${o.id}">
        ${sts.map(s => `<option value="${s}" ${o.status === s ? "selected" : ""}>${{ pending: t("st_pending"), packed: t("st_packed"), shipped: t("st_shipped"), delivered: t("st_delivered"), cancelled: t("st_cancelled") }[s]}</option>`).join("")}
      </select></span>
    </div>`).join("")}
  </div>`;
}

function productForm(p) {
  const isNew = !p;
  const d = p || { id: newProductId("new-product"), name_en: "", name_ar: "", price: 30, stock: 20, cat: "skin", shape: "jar", desc_en: "", desc_ar: "", hue: 200, sizes: [{ label: "50 ml", mult: 1 }], tags: [], slug: "" };
  return `<form class="pform" data-act="p-save" data-id="${d.id}">
    <div class="pform__head">
      <h3>${isNew ? t("admin_new") : t("admin_edit")}</h3>
      <button class="ico-btn" type="button" data-act="p-cancel" aria-label="${t("close")}">${icon("close")}</button>
    </div>
    <div class="f2">
      <label class="field"><span>${t("admin_name_en")}</span><input name="name_en" value="${d.name_en}" required></label>
      <label class="field"><span>${t("admin_name_ar")}</span><input name="name_ar" value="${d.name_ar}" required></label>
    </div>
    <div class="f3">
      <label class="field"><span>${t("admin_price")}</span><input name="price" type="number" min="1" step="1" value="${d.price}" required></label>
      <label class="field"><span>${t("admin_stock")}</span><input name="stock" type="number" min="0" step="1" value="${d.stock}" required></label>
      <label class="field"><span>${t("admin_cat")}</span><select name="cat">${CATEGORIES.map(c => `<option value="${c.id}" ${d.cat === c.id ? "selected" : ""}>${catName(c.id)}</option>`).join("")}</select></label>
    </div>
    <div class="f2">
      <label class="field"><span>${t("admin_shape")}</span><select name="shape">${SHAPES.map(s => `<option value="${s}" ${d.shape === s ? "selected" : ""}>${s}</option>`).join("")}</select></label>
      <label class="field"><span>${t("size")}</span><input name="size" value="${d.size || "50 ml"}"></label>
    </div>
    <label class="field"><span>${t("admin_desc_en")}</span><textarea name="desc_en" rows="2">${d.desc_en || ""}</textarea></label>
    <label class="field"><span>${t("admin_desc_ar")}</span><textarea name="desc_ar" rows="2">${d.desc_ar || ""}</textarea></label>
    <div class="pform__foot">
      <button class="btn btn--ghost" type="button" data-act="p-cancel">${t("admin_cancel")}</button>
      <button class="btn btn--solid" type="submit">${t("admin_save")}</button>
    </div>
  </form>`;
}

function productsTab() {
  const editing = ui.admin.editing;
  return `${editing !== null ? productForm(editing === "new" ? null : productById(editing)) : ""}
    <div class="prow prow--head"><span></span><span>${isAr() ? "المنتج" : "Product"}</span><span>${t("admin_cat")}</span><span>${t("admin_price")}</span><span>${t("admin_stock")}</span><span></span></div>
    ${allProducts().map(p => `<div class="prow">
      <span class="prow__art">${smallPhoto(p, "44px")}</span>
      <span><b>${pName(p)}</b><i>${p.slug}</i></span>
      <span>${catName(p.cat)}</span>
      <span>${money(p.price)}</span>
      <span class="${(p.stock || 0) <= 20 ? "low" : ""}">${p.stock ?? "-"}</span>
      <span class="prow__act">
        <button class="ico-btn" data-act="p-edit" data-id="${p.id}" aria-label="${t("admin_edit")}">${icon("edit")}</button>
        <button class="ico-btn" data-act="p-del" data-id="${p.id}" aria-label="${t("admin_delete")}">${icon("trash")}</button>
      </span>
    </div>`).join("")}
    <button class="btn btn--solid" data-act="p-new" style="margin-top:16px">${icon("plus")} ${t("admin_new")}</button>`;
}

function couponsTab() {
  return `<div class="tbl tbl--cp">
    <div class="tbl__head"><span>${t("admin_code")}</span><span>${t("admin_type")}</span><span>${t("admin_value")}</span><span>${t("admin_min")}</span><span>${isAr() ? "استخدامات" : "Used"}</span></div>
    ${COUPONS.map(c => `<div class="tbl__row">
      <span><b>${c.code}</b></span>
      <span>${c.type}</span>
      <span>${c.type === "percent" ? c.value + "%" : isAr() ? "شحن" : "shipping"}</span>
      <span>${c.min ? money(c.min) : "-"}</span>
      <span>${state.orders.filter(o => o.coupon === c.code).length}</span>
    </div>`).join("")}
  </div>
  <p class="muted sm">${isAr() ? "الكوبونات دي شغالة فعلا على السلة." : "These codes work on the cart right now."}</p>`;
}

function trashTab() {
  const list = trashedProducts();
  if (!list.length) return `<p class="muted">${t("admin_empty_trash")}</p>`;
  return `<div class="prow prow--head"><span></span><span>${isAr() ? "المنتج" : "Product"}</span><span>${t("admin_cat")}</span><span>${t("admin_price")}</span><span></span><span></span></div>
    ${list.map(p => `<div class="prow">
      <span class="prow__art">${smallPhoto(p, "44px")}</span>
      <span><b>${pName(p)}</b></span>
      <span>${catName(p.cat)}</span>
      <span>${money(p.price)}</span><span></span>
      <span><button class="btn btn--ghost btn--sm" data-act="p-restore" data-id="${p.id}">${t("admin_restore")}</button></span>
    </div>`).join("")}`;
}

export function adminPage() {
  const tab = ui.admin.tab;
  const tabs = [["orders", t("admin_orders")], ["products", t("admin_products")], ["coupons", t("admin_coupons")], ["trash", t("admin_trash")]];
  return `<div class="admin">
    <div class="admin__bar">
      <div class="wrap admin__barin">
        <div class="logo logo--sm"><span class="logo__mark">${t("brandMark")}</span><span class="logo__dot"></span></div>
        <span class="admin__tag">${t("admin")}</span>
        <div class="admin__right">
          <button class="pill" data-act="lang">${t("lang")}</button>
          <button class="ico-btn theme-btn" data-act="theme"><span class="theme-btn__sun">${icon("sun")}</span><span class="theme-btn__moon">${icon("moon")}</span></button>
          <a class="btn btn--ghost btn--sm" href="/" data-nav>${t("back_site")}</a>
        </div>
      </div>
    </div>
    <div class="wrap admin__body">
      <div class="admin__head">
        <div><h1 class="page__h">${t("admin_title")}</h1><p class="muted">${t("admin_sub")}</p></div>
      </div>
      ${stats()}
      <div class="tabs">${tabs.map(([id, l]) => `<button class="tab ${tab === id ? "is-on" : ""}" data-act="a-tab" data-v="${id}">${l}</button>`).join("")}</div>
      <div class="admin__panel">
        ${tab === "orders" ? ordersTab() : tab === "products" ? productsTab() : tab === "coupons" ? couponsTab() : trashTab()}
      </div>
    </div>
  </div>`;
}
