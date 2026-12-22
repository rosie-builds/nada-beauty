import { t, state, money, subtotal, discount, shippingCost, orderTotal, productById, pName, catName, isAr, shadeName, couponObj } from "../store.js";
import { smallPhoto } from "../photo.js";
import { icon } from "./components.js";
import { ui } from "./state.js";

function lineArt(p, color) { return p ? smallPhoto(p, "56px") : ""; }

export function cartPage() {
  const lines = state.cart;
  if (!lines.length) {
    return `<section class="page"><div class="wrap empty empty--big">
      ${icon("bag", "ico ico--xl")}
      <h1 class="page__h">${t("cart_title")}</h1>
      <p>${t("cart_empty")}</p>
      <a class="btn btn--solid btn--lg" href="/shop" data-nav>${t("cart_empty_cta")}</a>
    </div></section>`;
  }
  const sub = subtotal();
  const left = Math.max(0, 60 - sub);
  return `<section class="page">
    <div class="wrap">
      <h1 class="page__h">${t("cart_title")}</h1>
      <div class="cart">
        <div class="cart__lines">
          <div class="shipbar ${left === 0 ? "is-done" : ""}">
            <span>${left === 0 ? t("free_ship_ok") : t("free_ship_left", { n: money(left) })}</span>
            <div class="shipbar__track"><i style="width:${Math.min(100, (sub / 60) * 100)}%"></i></div>
          </div>
          ${lines.map(l => {
            const p = productById(l.id); if (!p) return "";
            const sh = l.shade && p.shades ? p.shades.find(s => s.en === l.shade || s.ar === l.shade) : null;
            return `<article class="line">
              <a class="line__art" href="/product/${p.slug}" data-nav>${lineArt(p, sh ? sh.hex : null)}</a>
              <div class="line__info">
                <span class="line__cat">${catName(p.cat)}</span>
                <h3><a href="/product/${p.slug}" data-nav>${pName(p)}</a></h3>
                <p class="line__var">${l.size}${sh ? " · " + (isAr() ? sh.ar : sh.en) : ""}</p>
                <div class="line__act">
                  <div class="qty qty--sm">
                    <button data-act="line-qty" data-key="${l.key}" data-d="-1" aria-label="-">${icon("minus")}</button>
                    <span>${l.qty}</span>
                    <button data-act="line-qty" data-key="${l.key}" data-d="1" aria-label="+">${icon("plus")}</button>
                  </div>
                  <button class="linkish" data-act="line-del" data-key="${l.key}">${t("remove")}</button>
                </div>
              </div>
              <div class="line__price">${money(l.price * l.qty)}</div>
            </article>`;
          }).join("")}
          <a class="btn btn--ghost" href="/shop" data-nav>${icon("arrow")} ${t("continue")}</a>
        </div>
        <aside class="sum">
          <h3>${t("cart_title")}</h3>
          <div class="sum__row"><span>${t("subtotal")}</span><b>${money(sub)}</b></div>
          ${discount() ? `<div class="sum__row sum__row--off"><span>${t("discount")} · ${state.coupon}</span><b>-${money(discount())}</b></div>` : ""}
          <div class="sum__row"><span>${t("shipping")}</span><b>${shippingCost() === 0 ? t("shipping_free") : money(shippingCost())}</b></div>
          <div class="sum__row sum__row--total"><span>${t("total")}</span><b>${money(orderTotal())}</b></div>
          <form class="coupon" data-act="coupon">
            <input name="code" placeholder="${t("coupon")}" aria-label="${t("coupon")}" value="${state.coupon || ""}">
            <button class="btn btn--ghost btn--sm" type="submit">${t("apply")}</button>
          </form>
          ${couponObj() ? `<p class="muted sm">${isAr() ? couponObj().ar : couponObj().en}</p>` : ""}
          <a class="btn btn--solid btn--lg sum__cta" href="/checkout" data-nav>${t("checkout")}${icon("arrow")}</a>
        </aside>
      </div>
    </div>
  </section>`;
}

function field(name, label, type = "text", val = "", req = true, extra = "") {
  return `<label class="field ${type === "textarea" ? "field--area" : ""}">
    <span>${label}</span>
    ${type === "textarea" ? `<textarea name="${name}" rows="2">${val}</textarea>`
      : `<input name="${name}" type="${type}" value="${val}" ${req ? "required" : ""} ${extra}>`}
  </label>`;
}

export function checkoutPage() {
  if (!state.cart.length) return cartPage();
  const d = ui.co.data;
  const step = ui.co.step;
  const sub = subtotal();
  return `<section class="page">
    <div class="wrap">
      <h1 class="page__h">${t("co_title")}</h1>
      <ol class="steps">
        ${[t("co_contact"), t("co_delivery"), t("co_pay")].map((s, i) => `<li class="${step === i + 1 ? "is-on" : ""} ${step > i + 1 ? "is-done" : ""}"><span>${i + 1}</span>${s}</li>`).join("")}
      </ol>
      <div class="co">
        <form class="co__form" id="coForm" novalidate>
          ${step === 1 ? `<div class="co__blk">
            <h3>${t("co_contact")}</h3>
            <div class="f2">${field("email", t("co_email"), "email", d.email || "")}${field("phone", t("co_phone"), "tel", d.phone || "")}</div>
            <h3>${t("co_ship")}</h3>
            <div class="f2">${field("first", t("co_first"), "text", d.first || "")}${field("last", t("co_last"), "text", d.last || "")}</div>
            ${field("address", t("co_address"), "text", d.address || "")}
            <div class="f2">${field("city", t("co_city"), "text", d.city || "")}${field("postal", t("co_postal"), "text", d.postal || "")}</div>
            ${field("country", t("co_country"), "text", d.country || "")}
            ${field("notes", t("co_notes"), "textarea", d.notes || "", false)}
            <button class="btn btn--solid btn--lg" type="submit" data-step="1">${t("co_next")}${icon("arrow")}</button>
          </div>` : ""}
          ${step === 2 ? `<div class="co__blk">
            <h3>${t("co_delivery")}</h3>
            <div class="radios">
              <label class="radio ${ui.co.method === "std" ? "is-on" : ""}">
                <input type="radio" name="method" value="std" ${ui.co.method === "std" ? "checked" : ""}>
                <span><b>${t("co_std")}</b><i>${sub >= 60 ? t("shipping_free") : money(6)}</i></span>
              </label>
              <label class="radio ${ui.co.method === "exp" ? "is-on" : ""}">
                <input type="radio" name="method" value="exp" ${ui.co.method === "exp" ? "checked" : ""}>
                <span><b>${t("co_exp")}</b><i>${money(14)}</i></span>
              </label>
            </div>
            <div class="co__nav">
              <button class="btn btn--ghost" type="button" data-act="co-back">${t("co_back")}</button>
              <button class="btn btn--solid btn--lg" type="submit" data-step="2">${t("co_next")}${icon("arrow")}</button>
            </div>
          </div>` : ""}
          ${step === 3 ? `<div class="co__blk">
            <h3>${t("co_pay")}</h3>
            <p class="muted sm">${t("co_demo")}</p>
            ${field("card", t("co_card"), "text", d.card || "", true, 'inputmode="numeric" autocomplete="off" maxlength="19"')}
            ${field("cardname", t("co_cardname"), "text", d.cardname || "")}
            <div class="f2">${field("exp", t("co_exp2"), "text", d.exp || "", true, 'placeholder="MM/YY" maxlength="5"')}${field("cvc", t("co_cvc"), "text", d.cvc || "", true, 'placeholder="123" maxlength="4"')}</div>
            <div class="co__nav">
              <button class="btn btn--ghost" type="button" data-act="co-back">${t("co_back")}</button>
              <button class="btn btn--solid btn--lg" type="submit" data-step="3">${t("co_place")}${icon("check")}</button>
            </div>
          </div>` : ""}
        </form>
        <aside class="sum sum--co">
          <h3>${t("cart_title")}</h3>
          ${state.cart.map(l => {
            const p = productById(l.id); if (!p) return "";
            return `<div class="sum__line">
              <span class="sum__art">${smallPhoto(p, "44px")}</span>
              <span class="sum__name">${pName(p)}<i>${l.size} · ×${l.qty}</i></span>
              <b>${money(l.price * l.qty)}</b>
            </div>`;
          }).join("")}
          <div class="sum__row"><span>${t("subtotal")}</span><b>${money(sub)}</b></div>
          ${discount() ? `<div class="sum__row sum__row--off"><span>${t("discount")}</span><b>-${money(discount())}</b></div>` : ""}
          <div class="sum__row"><span>${t("shipping")}</span><b>${shippingCost(ui.co.method) === 0 ? t("shipping_free") : money(shippingCost(ui.co.method))}</b></div>
          <div class="sum__row sum__row--total"><span>${t("total")}</span><b>${money(orderTotal(ui.co.method))}</b></div>
        </aside>
      </div>
    </div>
  </section>`;
}

export function orderPage(id) {
  const o = state.orders.find(o => o.id === id);
  if (!o) return null;
  const st = { pending: t("st_pending"), packed: t("st_packed"), shipped: t("st_shipped"), delivered: t("st_delivered"), cancelled: t("st_cancelled") }[o.status];
  return `<section class="page"><div class="wrap">
    <div class="done">
      <span class="done__mark">${icon("check")}</span>
      <h1 class="page__h">${t("co_done_t")}</h1>
      <p>${t("co_done_b", { id: `<b>${o.id}</b>` })}</p>
      <div class="done__card">
        <div class="done__row"><span>${t("order_status")}</span><b>${st}</b></div>
        <div class="done__row"><span>${t("order_total")}</span><b>${money(o.total)}</b></div>
        <div class="done__row"><span>${t("order_items")}</span><b>${o.items.reduce((n, l) => n + l.qty, 0)}</b></div>
        <div class="done__items">
          ${o.items.map(l => `<span>${l.name} · ${l.size}${l.shade ? " · " + l.shade : ""} ×${l.qty}</span>`).join("")}
        </div>
      </div>
      <div class="done__cta">
        <a class="btn btn--solid btn--lg" href="/shop" data-nav>${t("co_again")}</a>
        <a class="btn btn--ghost btn--lg" href="/account" data-nav>${t("co_view")}</a>
      </div>
    </div>
  </div></section>`;
}
