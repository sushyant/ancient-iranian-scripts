// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
// Persian and Latin text as outlines, so that no font is needed to draw or open the picture
import LETTERS from "../data/letters.json";

const JOIN_R = "اآأإدذرزژوؤةء";
function outline(text) {
  const parts = [];
  let x = 0;
  const push = (g) => {
    if (g) {
      parts.push([x, g[1]]);
      x += g[0];
    }
  };
  if (/[\u0600-\u06ff]/.test(text)) {
    const cs = [...text.normalize("NFC").replace(/ي|ى/g, "ی").replace(/ك/g, "ک").replace(/[\u064b-\u0652\u0640]/g, "")], L = [];
    for (let i = 0; i < cs.length; i++) if (cs[i] === "ل" && cs[i + 1] === "ا") {
      L.push("لا");
      i++;
    } else L.push(cs[i]);
    const is = (c) => c && LETTERS.fa[c + "1"] !== void 0 || c === "لا", toNext = (c) => is(c) && !JOIN_R.includes(c) && c !== "لا", toPrev = (c) => is(c) && c !== "ء";
    const g = L.map((c, i) => {
      const p = toNext(L[i - 1]) && toPrev(c), n = toNext(c) && toPrev(L[i + 1]);
      return LETTERS.fa[c === " " || c === "‌" ? " 0" : c + (p && n ? 2 : p ? 3 : n ? 1 : 0)] && (c === "‌" ? [0, ""] : LETTERS.fa[c + (c === " " ? 0 : p && n ? 2 : p ? 3 : n ? 1 : 0)]);
    });
    g.reverse().forEach(push);
  } else for (const c of text.normalize("NFC")) push(LETTERS.la[c]);
  return { w: x, parts };
}

export { outline };
