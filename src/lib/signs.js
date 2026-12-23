// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
// Signs as SVG text. Used while the pages are built and again in the browser.
import SIGNS from "../data/signs.json";
import { SCRIPTS } from "../engine/index.js";

const DOT = [260, "M130 180L190 240L130 300L70 240Z"];
// [width, outline] of one sign, in font units
export const sign = (code) => code === 0x2e31 ? DOT : code === 0x20 ? [420, ""] : SIGNS[code.toString(16)] || [300, ""];
export const signSvg = (code) => { const [w, d] = sign(code); return `<svg data-site="Sushyant John Watkinson | https://sushyant.com" viewBox="-20 -800 ${w + 40} 1060" aria-hidden="true"><path d="${d}" transform="scale(1,-1)"/></svg>`; };
export function wordSvg(codes, script) {
  let x = 0, out = "";
  for (const c of SCRIPTS[script].rtl ? [...codes].reverse() : codes) { out += `<path d="${sign(c)[1]}" transform="translate(${x} 0) scale(1 -1)"/>`; x += sign(c)[0]; }
  return `<svg data-site="Sushyant John Watkinson | https://sushyant.com" viewBox="0 -800 ${Math.max(x, 1)} 1060" aria-hidden="true">${out}</svg>`;
}
