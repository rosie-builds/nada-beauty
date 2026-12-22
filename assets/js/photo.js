// Real product photography layer. Every product renders a photograph from
// assets/img/products/ (downloaded into the repo, webp, 450 and 900 wide).
// If a product has no photo yet the original vector art is used instead.
import { PRODUCT_PHOTOS, EDITORIAL_PHOTOS, CATEGORY_PHOTO } from "./data/photos.js";
import { art, editorialArt } from "./art.js";

const BASE = "/assets/img/";
const clean = (s) => String(s || "").replace(/"/g, "").replace(/</g, "");

export function img(key, { cls = "art-img", sizes = "(max-width: 700px) 92vw, 420px", alt = "", eager = false } = {}) {
  if (!key) return "";
  return `<img class="${cls}" src="${BASE}${key}@450.webp" srcset="${BASE}${key}@450.webp 450w, ${BASE}${key}.webp 900w" sizes="${sizes}" width="900" height="900" loading="${eager ? "eager" : "lazy"}" decoding="async" alt="${clean(alt)}">`;
}

export function photo(p, opts = {}) {
  const set = p && PRODUCT_PHOTOS[p.id];
  if (!set) return art(p, opts);
  const { i = 0, shadeIndex = null, alt, sizes, eager } = opts;
  let key = set.photos[Math.min(i, set.photos.length - 1)];
  if (shadeIndex != null && set.shades && set.shades[shadeIndex]) key = set.shades[shadeIndex];
  return img(key, { alt: alt == null ? p.name_en : alt, sizes, eager });
}

// Gallery image for the product page: slot 0 follows the selected shade,
// the remaining slots are the product's other shots.
export function pdpImage(p, i, shadeIndex) {
  const set = PRODUCT_PHOTOS[p.id];
  if (!set) return i === 0 ? art(p) : editorialArt(i, p.hue);
  const first = set.shades && set.shades[shadeIndex] ? set.shades[shadeIndex] : set.photos[0];
  const gallery = [first, ...set.photos.slice(1)];
  const key = gallery[Math.min(i, gallery.length - 1)];
  return img(key, { alt: p.name_en || "", sizes: "(max-width: 900px) 92vw, 560px", eager: i === 0 });
}

export function gallerySize(p) {
  const set = PRODUCT_PHOTOS[p.id];
  return set ? set.photos.length : 3;
}

export function editorialPhoto(i, alt = "") {
  const key = EDITORIAL_PHOTOS[i % EDITORIAL_PHOTOS.length];
  return img(key, { alt, sizes: "(max-width: 760px) 92vw, 300px" });
}

export function catPhoto(id, alt = "") {
  return img(CATEGORY_PHOTO[id], { alt, sizes: "88px" });
}

export function smallPhoto(p, sizes = "88px") {
  const set = p && PRODUCT_PHOTOS[p.id];
  if (!set) return art(p);
  return img(set.photos[0], { alt: p.name_en || "", sizes });
}
