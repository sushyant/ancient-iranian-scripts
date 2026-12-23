// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
// How the picture looks: the settings, undo and redo, and what is kept for the next visit
import { GROUNDS } from "../../studio/background.js";
import { FX } from "../../studio/draw.js";
import { LINES } from "../../studio/layout.js";

const STYLE0 = { bg: "solid", b: ["#14263f", "#0f7c82", "#e8a75d"], three: false, shape: "linear", turn: 135, ink: "#f0b552", fx: "metal", angle: 315, elev: 42, exposure: 100, warm: 62, shadow: 45, depth: 1, scripts: ["op", "av", "ph"], flow: "stack", files: "one", W: 3840, H: 2400, size: 100, sizes: { op: 100, av: 100, ph: 100, fa: 100, en: 100 }, space: 0, pad: 50, shift: 0, format: "png", mult: 1, quality: 94 };

/* settings from an earlier visit: anything missing or damaged goes back to its default */
function clean(s) {
  const D = JSON.parse(JSON.stringify(STYLE0));
  if (!s || typeof s !== "object" || !GROUNDS[s.bg] || !FX[s.fx]) return D;
  for (const k in D) {
    const v = s[k], d = D[k];
    if (k === "sizes") {
      for (const n in d) if (v && Number.isFinite(v[n])) d[n] = v[n];
    } else if (k === "scripts") {
      const l = Array.isArray(v) ? LINES.filter((x) => v.includes(x)) : [];
      if (l.length) D[k] = l;
    } else if (k === "b") {
      if (Array.isArray(v) && v.length === 3 && v.every((c) => /^#[0-9a-f]{6}$/i.test(c))) D[k] = [...v];
    } else if (typeof v === typeof d && (typeof v !== "number" || Number.isFinite(v))) D[k] = v;
  }
  if (D.shape !== "radial") D.shape = "linear";
  if (!/^#[0-9a-f]{6}$/i.test(D.ink)) D.ink = STYLE0.ink;
  return D;
}

const KEY = "ais-look", look = { style: clean(null) }, past = [], future = [];
let last = "", timer = 0, onChange = () => {};
const listen = (f) => { onChange = f; };
function commit() {
  const now = JSON.stringify(look.style);
  if (now !== last) { if (last) { past.push(last); if (past.length > 80) past.shift(); future.length = 0; } last = now; }
  try { localStorage.setItem(KEY, now); } catch { /* private mode */ }
  onChange();
}
/* change(style => { ... }) is the only way the settings are changed */
function change(f) { f(look.style); onChange(); clearTimeout(timer); timer = setTimeout(commit, 350); }
function travel(from, to) { clearTimeout(timer); commit(); if (!from.length) return; to.push(last); last = from.pop(); look.style = JSON.parse(last); onChange(); }
const undo = () => travel(past, future), redo = () => travel(future, past), reset = () => change((S) => { Object.assign(S, clean(null)); });
function loadLook() { try { look.style = clean(JSON.parse(localStorage.getItem(KEY))); } catch { /* first visit */ } last = JSON.stringify(look.style); }

export { change, future, listen, loadLook, look, past, redo, reset, undo };
