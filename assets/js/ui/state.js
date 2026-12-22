export const ui = {
  filters: { cat: "all", price: "all", tag: "all", q: "", sort: "featured" },
  pdp: { size: null, shade: 0, qty: 1 },
  co: { step: 1, method: "std", data: {} },
  admin: { tab: "orders", editing: null },
  search: { q: "" },
  bundle: [],
  menuOpen: false,
  modal: null
};
export function resetPdp(p) {
  ui.pdp = { size: p ? (p.sizes && p.sizes[0] ? p.sizes[0].label : p.size) : null, shade: 0, qty: 1 };
}
