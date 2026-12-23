// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
/* ---------- Inscriptional Pahlavi (Middle Persian of the Sasanian inscriptions) ----------
   r shares its shape with w, as the letters had merged. */
const PH = {};
"ʾ b g d h w z ḥ ṭ y k l m n s p c š t".split(" ").forEach((k, i) => PH[k] = 68448 + i);
PH.r = PH.w;
PH["_"] = 32;
const PHC = { b: "b", p: "p", t: "t", j: "c", č: "c", x: "ḥ", d: "d", r: "l", z: "z", ž: "c", s: "s", š: "š", γ: "g", q: "k", f: "p", k: "k", g: "g", l: "l", m: "m", n: "n", v: "w", h: "ḥ", y: "y", θ: "t" };
function pahlavi(slots) {
  const { c, v } = slots, out = [], put = (k, why, drop) => out.push({ k, why, drop });
  const vowel = (x, first, last) => {
    if (first) {
      put("ʾ", "pInit");
      if ("ieE".includes(x)) put("y", "pLong");
      if ("uoO".includes(x)) put("w", "pLong");
      return;
    }
    if (x === "a" && !last) return;
    if (x === "a" || x === "ā") put("ʾ", x === "a" ? "pLast" : "pLong");
    else if (x === "e") put("y", last ? "pLast" : "pE", !last);
    else if (x === "i" || x === "E") put("y", "pLong");
    else put("w", x === "o" ? "pO" : "pLong");
  };
  if (v[0]) vowel(v[0], true, !c.length);
  c.forEach((x, i) => {
    const after = !!v[i], nx = v[i + 1];
    if (x === "y" && "iE".includes(v[i] || "#") || x === "v" && "uoO".includes(v[i] || "#")) {
      if (nx) vowel(nx, false, i === c.length - 1);
      return;
    }
    if (after && "bdg".includes(x)) put({ b: "p", d: "t", g: "k" }[x], "pHist");
    else if (x === "j" && i === 0) put("y", "pJ");
    else put(PHC[x], { r: "pR", f: "pF", x: "pX", č: "", ž: "pC", j: "pC", v: "pW", q: "q", γ: "gh" }[x] || "pCons");
    if (nx) vowel(nx, false, i === c.length - 1);
  });
  return out;
}

export { PH, pahlavi };
