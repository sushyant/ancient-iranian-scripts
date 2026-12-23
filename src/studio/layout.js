// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
// Places every sign of the picture. "name" is the state in src/lib/name-state.js.
import { SCRIPTS, codeOf, signsOf } from "../engine/index.js";
import { sign } from "../lib/signs.js";
import { outline } from "./outline.js";

function runs(script, name) {
  const m = SCRIPTS[script], out = [];
  for (const w of name.words) {
    let cur = [];
    for (const s of signsOf(script, w, name)) if (s.drop) continue;
    else if (s.k === "_") {
      out.push(cur);
      cur = [];
    } else cur.push(m.map[s.k]);
    if (cur.length) out.push(cur);
  }
  return out;
}
function layout(script, name, W, H, space, factor) {
  const m = SCRIPTS[script], words = runs(script, name), gap = m.map[m.gap], adv = (c) => sign(c)[0] + space, width = (a) => a.reduce((s2, c) => s2 + adv(c), 0) - space;
  const lines = (scale) => {
    const L2 = [[]];
    for (const w of words) {
      const cur = L2.at(-1), add = cur.length ? [gap, ...w] : w;
      if (cur.length && width([...cur, ...add]) * scale > W) {
        if (script !== "ph") cur.push(gap);
        L2.push([...w]);
      } else cur.push(...add);
    }
    return L2;
  };
  const height = (L2) => L2.length * m.lead - (m.lead - m.top + m.bottom), ok = (s2) => {
    const L2 = lines(s2);
    return Math.max(...L2.map(width)) * s2 <= W && height(L2) * s2 <= H;
  };
  let lo = 0, hi = H / (m.top - m.bottom);
  if (ok(hi)) lo = hi;
  else for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    ok(mid) ? lo = mid : hi = mid;
  }
  const L = lines(lo), s = lo * factor, tall = height(L) * s, items = [];
  L.forEach((line, i) => {
    const y = (H - tall) / 2 + (m.top + i * m.lead) * s;
    let x = (W - width(line) * s) / 2;
    for (const c of m.rtl ? [...line].reverse() : line) {
      items.push({ c, x, y, s });
      x += adv(c) * s;
    }
  });
  return { items, tall, scale: s };
}

const LINES = ["op", "av", "ph", "fa", "en"];
/* one line of writing: an ancient script, or the name in Persian or Latin letters */
function lineOf(sc, name, w, h, S) {
  const factor = S.size / 100 * (S.sizes[sc] || 100) / 100;
  if (sc !== "fa" && sc !== "en") {
    const L = layout(sc, name, w, h, S.space * 4, factor);
    return { tall: L.tall, unit: L.scale * 1e3, items: L.items.map((g) => ({ d: sign(g.c)[1], x: g.x, y: g.y, s: g.s })) };
  }
  const o = outline(sc === "fa" ? name.nameFa : name.nameEn), top = sc === "fa" ? 780 : 720, bot = sc === "fa" ? -330 : -230, extra = sc === "en" ? S.space * 4 : 0, full = o.w + extra * Math.max(0, o.parts.length - 1);
  if (!o.w) return { tall: 0, unit: 0, items: [] };
  const s = Math.min(w / full, h * 0.86 / (top - bot)) * factor, tall = (top - bot) * s, y = (h - tall) / 2 + top * s, x = (w - full * s) / 2;
  return { tall, unit: s * 1e3, items: o.parts.map(([dx, d], i) => ({ d, x: x + (dx + i * extra) * s, y, s })) };
}
/* every outline of the picture, in pixels */
function arrange(S, name, area, W, H) {
  const m = Math.min(W, H), pad = (S.pad - 50) / 100 * m * 0.22;
  let [x, y, w, h] = area;
  x += pad;
  y += pad + S.shift / 100 * m * 0.4;
  w = Math.max(m * 0.1, w - 2 * pad);
  h = Math.max(m * 0.08, h - 2 * pad);
  const list = S.scripts.filter((s) => LINES.includes(s) && (s !== "fa" || name.nameFa.trim()) && (s !== "en" || name.nameEn.trim())), n = Math.max(1, list.length), side = S.flow === "side", wt = list.map((s) => side ? 1 : s === "fa" || s === "en" ? 0.66 : 1), sum = wt.reduce((a, b) => a + b, 0) || 1, gap = n > 1 ? (side ? w : h) * 0.055 : 0, room = (side ? w : h) - gap * (n - 1), out = [], rows = [];
  let at = 0, unit = 0;
  list.forEach((sc, i) => {
    const span = room * wt[i] / sum, cw = side ? span : w, ch = side ? h : span, ox = x + (side ? at : 0), oy = y + (side ? 0 : at);
    at += span + gap;
    const L = lineOf(sc, name, cw, ch, S), from = out.length, foot = oy + ch / 2 + L.tall / 2, top = foot - L.tall;
    for (const g of L.items) out.push({ ...g, x: g.x + ox, y: g.y + oy });
    unit = Math.max(unit, L.unit);
    rows.push([from, out.length, top, foot]);
  });
  /* lines that would drift apart on a tall picture are gathered around the middle */
  if (!side && n > 1) {
    const sum2 = rows.reduce((a, q) => a + q[3] - q[2], 0), g = Math.min((h - sum2) / (n - 1), sum2 / n * 0.95);
    let yy = y + (h - sum2 - g * (n - 1)) / 2;
    for (const [a, b, t, f] of rows) {
      for (let i = a; i < b; i++) out[i].y += yy - t;
      yy += f - t + g;
    }
  }
  return { items: out, unit };
}

export { LINES, arrange, runs };
