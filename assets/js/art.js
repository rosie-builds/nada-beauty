// NADA — original vector product renders. No photography, no stock.
let uidc = 0;
const hsl = (h, s, l, a = 1) => `hsla(${h} ${s}% ${l}% / ${a})`;

function defs(u, hue, c) {
  return `<defs>
    <linearGradient id="bg${u}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${hsl(hue, 62, 94)}"/>
      <stop offset="0.55" stop-color="${hsl(hue, 48, 88)}"/>
      <stop offset="1" stop-color="${hsl(hue, 38, 82)}"/>
    </linearGradient>
    <linearGradient id="gl${u}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.55"/>
      <stop offset="0.28" stop-color="#ffffff" stop-opacity="0.12"/>
      <stop offset="0.62" stop-color="#000000" stop-opacity="0.05"/>
      <stop offset="1" stop-color="#000000" stop-opacity="0.16"/>
    </linearGradient>
    <linearGradient id="cap${u}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#3a2530"/>
      <stop offset="0.35" stop-color="#6b4a58"/>
      <stop offset="1" stop-color="#241820"/>
    </linearGradient>
    <linearGradient id="liq${u}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${c}"/>
      <stop offset="1" stop-color="${c}" stop-opacity="0.72"/>
    </linearGradient>
    <radialGradient id="glow${u}" cx="0.5" cy="0.42" r="0.55">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.75"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
    <filter id="sh${u}" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="7"/>
    </filter>
  </defs>`;
}

const label = (u, x, y, w, txt, dark = false) => `
  <rect x="${x}" y="${y}" width="${w}" height="34" rx="6" fill="${dark ? "rgba(255,255,255,.14)" : "rgba(255,255,255,.55)"}"/>
  <text x="${x + w / 2}" y="${y + 15}" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-size="11" letter-spacing="2.2" fill="${dark ? "rgba(255,255,255,.92)" : "#3b2530"}">${txt}</text>
  <rect x="${x + w / 2 - 11}" y="${y + 21}" width="22" height="1.6" rx="1" fill="${dark ? "rgba(255,255,255,.5)" : "rgba(59,37,48,.4)"}"/>`;

function body(shape, u, c, hue) {
  const glass = `url(#gl${u})`, cap = `url(#cap${u})`, liq = `url(#liq${u})`;
  const hl = `<rect x="118" y="150" width="9" height="96" rx="5" fill="#fff" opacity=".5"/>
              <rect x="134" y="176" width="4" height="58" rx="2" fill="#fff" opacity=".35"/>`;
  switch (shape) {
    case "dropper": return `
      <rect x="176" y="96" width="48" height="42" rx="8" fill="${cap}"/>
      <rect x="188" y="132" width="24" height="18" rx="4" fill="${cap}" opacity=".85"/>
      <rect x="150" y="146" width="100" height="164" rx="18" fill="${glass}"/>
      <rect x="150" y="176" width="100" height="134" rx="18" fill="${liq}" opacity=".55"/>
      ${label(u, 164, 214, 72, "NĀDA")}
      <rect x="162" y="158" width="8" height="120" rx="4" fill="#fff" opacity=".45"/>`;
    case "jar": return `
      <rect x="132" y="128" width="136" height="34" rx="12" fill="${cap}"/>
      <rect x="126" y="158" width="148" height="120" rx="24" fill="${glass}"/>
      <rect x="126" y="196" width="148" height="82" rx="24" fill="${liq}" opacity=".5"/>
      ${label(u, 152, 214, 96, "NĀDA")}
      <ellipse cx="200" cy="164" rx="66" ry="9" fill="#fff" opacity=".3"/>`;
    case "tube": return `
      <path d="M164 118h72l6 168a10 10 0 0 1-10 10h-64a10 10 0 0 1-10-10z" fill="${glass}"/>
      <path d="M166 160h68l4 126a8 8 0 0 1-8 8h-60a8 8 0 0 1-8-8z" fill="${liq}" opacity=".45"/>
      <rect x="158" y="288" width="84" height="30" rx="8" fill="${cap}"/>
      <rect x="162" y="118" width="76" height="7" rx="3" fill="rgba(0,0,0,.18)"/>
      ${label(u, 168, 200, 64, "NĀDA")}`;
    case "pump": return `
      <rect x="186" y="88" width="28" height="34" rx="6" fill="${cap}"/>
      <path d="M200 88h44a8 8 0 0 1 8 8v6h-52z" fill="${cap}"/>
      <rect x="152" y="118" width="96" height="192" rx="20" fill="${glass}"/>
      <rect x="152" y="168" width="96" height="142" rx="20" fill="${liq}" opacity=".5"/>
      ${label(u, 166, 214, 68, "NĀDA")}
      <rect x="164" y="130" width="8" height="140" rx="4" fill="#fff" opacity=".4"/>`;
    case "bottle": return `
      <rect x="176" y="92" width="48" height="30" rx="7" fill="${cap}"/>
      <path d="M160 122h80l10 24v148a18 18 0 0 1-18 18h-64a18 18 0 0 1-18-18V146z" fill="${glass}"/>
      <path d="M156 180h88v114a16 16 0 0 1-16 16h-56a16 16 0 0 1-16-16z" fill="${liq}" opacity=".45"/>
      ${label(u, 168, 218, 64, "NĀDA")}
      <rect x="170" y="140" width="8" height="130" rx="4" fill="#fff" opacity=".4"/>`;
    case "flacon": return `
      <rect x="170" y="86" width="60" height="34" rx="6" fill="${cap}"/>
      <rect x="182" y="116" width="36" height="16" fill="${cap}" opacity=".8"/>
      <path d="M146 132h108v150a16 16 0 0 1-16 16h-76a16 16 0 0 1-16-16z" fill="${glass}"/>
      <path d="M150 178h100v104a12 12 0 0 1-12 12h-76a12 12 0 0 1-12-12z" fill="${liq}" opacity=".62"/>
      ${label(u, 162, 206, 76, "NĀDA")}
      <rect x="158" y="146" width="7" height="132" rx="3.5" fill="#fff" opacity=".45"/>
      <rect x="232" y="150" width="4" height="120" rx="2" fill="#000" opacity=".08"/>`;
    case "lipstick": return `
      <path d="M182 104c18-6 34 4 36 22v34h-36z" fill="${liq}"/>
      <rect x="178" y="160" width="44" height="120" rx="10" fill="${cap}"/>
      <rect x="178" y="160" width="44" height="16" rx="6" fill="#000" opacity=".18"/>
      <rect x="184" y="176" width="32" height="52" rx="6" fill="rgba(255,255,255,.12)"/>
      ${label(u, 184, 238, 32, "N")}
      <ellipse cx="200" cy="292" rx="34" ry="8" fill="#000" opacity=".12"/>`;
    case "compact": return `
      <circle cx="200" cy="200" r="84" fill="${cap}"/>
      <circle cx="200" cy="196" r="72" fill="${liq}"/>
      <circle cx="200" cy="196" r="72" fill="url(#glow${u})" opacity=".35"/>
      <circle cx="200" cy="196" r="72" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="1.5"/>
      <text x="200" y="204" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-size="15" letter-spacing="3" fill="rgba(255,255,255,.85)">NĀDA</text>
      <path d="M200 116a80 80 0 0 1 56 24" stroke="rgba(255,255,255,.55)" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    case "pencil": return `
      <g transform="rotate(-18 200 200)">
        <rect x="176" y="112" width="48" height="150" rx="8" fill="${cap}"/>
        <path d="M176 262h48l-24 40z" fill="${liq}"/>
        <rect x="176" y="120" width="10" height="132" rx="5" fill="#fff" opacity=".2"/>
        <text x="200" y="200" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-size="12" letter-spacing="2" fill="rgba(255,255,255,.7)">NĀDA</text>
      </g>`;
    case "gloss": return `
      <rect x="180" y="96" width="40" height="60" rx="8" fill="${cap}"/>
      <rect x="176" y="150" width="48" height="140" rx="14" fill="${glass}"/>
      <rect x="176" y="186" width="48" height="104" rx="14" fill="${liq}" opacity=".72"/>
      <rect x="184" y="162" width="6" height="112" rx="3" fill="#fff" opacity=".5"/>
      ${label(u, 182, 232, 36, "N")}`;
    case "spray": return `
      <rect x="186" y="82" width="30" height="26" rx="5" fill="${cap}"/>
      <path d="M216 88h26a6 6 0 0 1 6 6v8h-32z" fill="${cap}"/>
      <rect x="150" y="108" width="100" height="204" rx="22" fill="${glass}"/>
      <rect x="150" y="164" width="100" height="148" rx="22" fill="${liq}" opacity=".42"/>
      ${label(u, 166, 214, 68, "NĀDA")}`;
    case "pouch": return `
      <path d="M138 150h124l10 128a14 14 0 0 1-14 16H142a14 14 0 0 1-14-16z" fill="${glass}"/>
      <path d="M138 150h124l4 44H134z" fill="${liq}" opacity=".5"/>
      <path d="M138 150h124" stroke="rgba(0,0,0,.15)" stroke-width="3"/>
      ${label(u, 152, 206, 96, "NĀDA")}
      <circle cx="166" cy="240" r="3" fill="rgba(0,0,0,.18)"/><circle cx="180" cy="240" r="3" fill="rgba(0,0,0,.18)"/>
      <circle cx="194" cy="240" r="3" fill="rgba(0,0,0,.18)"/><circle cx="208" cy="240" r="3" fill="rgba(0,0,0,.18)"/>`;
    case "set": return `
      <rect x="112" y="168" width="176" height="140" rx="18" fill="${cap}"/>
      <rect x="112" y="168" width="176" height="34" rx="14" fill="#fff" opacity=".08"/>
      <rect x="132" y="104" width="34" height="76" rx="10" fill="${liq}"/>
      <rect x="174" y="120" width="26" height="60" rx="8" fill="${liq}" opacity=".8"/>
      <rect x="208" y="112" width="30" height="68" rx="9" fill="${liq}" opacity=".65"/>
      <rect x="246" y="132" width="22" height="48" rx="7" fill="${liq}" opacity=".5"/>
      <rect x="112" y="230" width="176" height="1.5" fill="#fff" opacity=".18"/>
      <text x="200" y="266" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-size="13" letter-spacing="3" fill="rgba(255,255,255,.8)">NĀDA SET</text>`;
    default: return `<rect x="150" y="140" width="100" height="170" rx="20" fill="${glass}"/>`;
  }
}

export function art(p, opts = {}) {
  const u = "a" + (++uidc);
  const hue = opts.hue ?? p.hue ?? 320;
  const c = opts.color || hsl(hue, 58, 62);
  const shape = opts.shape || p.shape || "bottle";
  return `<svg viewBox="0 0 400 400" role="img" aria-label="${(opts.label || p.name_en || "product").replace(/"/g, "")}" class="art-svg" preserveAspectRatio="xMidYMid slice">
    ${defs(u, hue, c)}
    <rect width="400" height="400" fill="url(#bg${u})"/>
    <circle cx="300" cy="96" r="120" fill="url(#glow${u})" opacity=".5"/>
    <circle cx="86" cy="318" r="150" fill="${hsl(hue, 70, 78)}" opacity=".28"/>
    <ellipse cx="200" cy="330" rx="104" ry="18" fill="${hsl(hue, 40, 40)}" opacity=".18" filter="url(#sh${u})"/>
    ${body(shape, u, c, hue)}
    <circle cx="332" cy="330" r="4" fill="#fff" opacity=".5"/>
    <circle cx="70" cy="120" r="3" fill="#fff" opacity=".45"/>
  </svg>`;
}

export function miniArt(p, color) {
  return art(p, { color, hue: p.hue });
}

export function swatchStrip(p) {
  return (p.shades || []).map(s => `<span class="sw" style="--c:${s.hex}" title="${s.en}"></span>`).join("");
}

export function editorialArt(seed, hue) {
  const u = "e" + (++uidc);
  return `<svg viewBox="0 0 300 300" class="art-svg" aria-hidden="true">
    ${defs(u, hue, hsl(hue, 62, 58))}
    <rect width="300" height="300" fill="url(#bg${u})"/>
    <circle cx="150" cy="150" r="96" fill="none" stroke="${hsl(hue, 50, 44)}" stroke-opacity=".35" stroke-width="1.5"/>
    <circle cx="150" cy="150" r="64" fill="${hsl(hue, 70, 70)}" opacity=".55"/>
    <circle cx="150" cy="150" r="30" fill="#fff" opacity=".5"/>
    <path d="M40 210q60-70 120-30t110-40" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.4"/>
  </svg>`;
}
