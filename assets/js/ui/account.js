import { t, state, money, allProducts, productById, pName, isAr, toggleWishlist, signOut, addToCart, toast } from "../store.js";
import { productCard, icon } from "./components.js";
import { ui } from "./state.js";

export function accountPage() {
  if (!state.account) {
    return `<section class="page"><div class="wrap auth">
      <div class="auth__card">
        <span class="eyebrow">${t("acct_title")}</span>
        <h1 class="page__h">${t("acct_signin")}</h1>
        <p class="muted">${t("acct_demo")}</p>
        <form data-act="auth" class="auth__form">
          <label class="field"><span>${t("acct_name")}</span><input name="name" required autocomplete="name"></label>
          <label class="field"><span>${t("acct_email")}</span><input name="email" type="email" required autocomplete="email"></label>
          <label class="field"><span>${t("acct_pass")}</span><input name="pass" type="password" required minlength="4" autocomplete="new-password"></label>
          <button class="btn btn--solid btn--lg" type="submit">${t("acct_signup")}</button>
        </form>
      </div>
    </div></section>`;
  }
  const orders = state.orders;
  const st = s => ({ pending: t("st_pending"), packed: t("st_packed"), shipped: t("st_shipped"), delivered: t("st_delivered"), cancelled: t("st_cancelled") }[s] || s);
  return `<section class="page"><div class="wrap">
    <div class="acct">
      <aside class="acct__side">
        <span class="acct__ava">${(state.account.name || "N").slice(0, 1).toUpperCase()}</span>
        <h2>${t("acct_welcome", { name: state.account.name })}</h2>
        <p class="muted sm">${state.account.email}</p>
        <nav class="acct__nav">
          <a href="/account" data-nav class="is-on">${icon("user")} ${t("acct_orders")}</a>
          <a href="/wishlist" data-nav>${icon("heart")} ${t("wishlist")}</a>
          <a href="/cart" data-nav>${icon("bag")} ${t("cart")}</a>
        </nav>
        <button class="btn btn--ghost btn--sm" data-act="signout">${t("acct_out")}</button>
      </aside>
      <div class="acct__main">
        <h3 class="acct__h">${t("acct_orders")}</h3>
        ${orders.length ? orders.map(o => `<article class="order">
          <div class="order__top">
            <b>${o.id}</b>
            <span class="status status--${o.status}">${st(o.status)}</span>
          </div>
          <div class="order__meta">
            <span>${new Date(o.at).toLocaleDateString(isAr() ? "ar-EG" : "en-GB")}</span>
            <span>${o.items.reduce((n, l) => n + l.qty, 0)} ${t("order_items")}</span>
            <b>${money(o.total)}</b>
          </div>
          <div class="order__items">${o.items.map(l => `<span>${l.name} · ${l.size} ×${l.qty}</span>`).join("")}</div>
        </article>`).join("") : `<p class="muted">${t("acct_no_orders")}</p>`}
      </div>
    </div>
  </div></section>`;
}

export function wishlistPage() {
  const list = state.wishlist.map(id => productById(id)).filter(Boolean);
  return `<section class="page"><div class="wrap">
    <h1 class="page__h">${t("wish_title")}</h1>
    ${list.length ? `<div class="grid grid--4">${list.map((p, i) => productCard(p, i)).join("")}</div>`
      : `<div class="empty">${icon("heart", "ico ico--xl")}<p>${t("wish_empty")}</p><a class="btn btn--solid" href="/shop" data-nav>${t("nav_shop")}</a></div>`}
  </div></section>`;
}
