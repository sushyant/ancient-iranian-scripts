// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
import { OPC } from "./old-persian.js";

/* ---------- Avestan ---------- */
const AV = {};
"a,ā,å,ā̊,ą,ą̇,ə,ə̄,e,ē,o,ō,i,ī,u,ū,k,x,x́,xᵛ,g,ġ,γ,c,j,t,θ,d,δ,t̰,p,f,b,β,ŋ,ŋ́,ŋᵛ,n,ń,ṇ,m,m̨,ẏ,y,v,r,l,s,z,š,ž,š́,ṣ̌,h".split(",").forEach((k, i) => AV[k.normalize("NFC")] = 68352 + i);
AV["_"] = AV["."] = 11825;
const AVV = { a: ["a"], ā: ["ā"], e: ["e"], i: ["ī"], o: ["o"], u: ["ū"], E: ["a", "ē"], O: ["a", "o"] };
const AVC = { ...OPC, č: "c", ž: "ž", γ: "γ", q: "k" };
function avestan(slots) {
  const { c, v } = slots, out = [], put = (k, why) => out.push({ k, why });
  const vow = (x) => AVV[x].forEach((k) => put(k, AVV[x].length > 1 ? "aDiph" : "aVowel"));
  if (v[0]) vow(v[0]);
  c.forEach((x, i) => {
    const nx = v[i + 1], nc = !nx ? c[i + 1] : "", last = i === c.length - 1;
    if (x === "y" && i + (v[0] ? 1 : 0) > 0) {
      if (out.at(-1).k === "ī") out.pop();
      put("i", "aY");
      put("i", "aY");
    } else if (x === "v" && i + (v[0] ? 1 : 0) > 0) {
      if (out.at(-1).k === "ū") out.pop();
      put("u", "aV");
      put("u", "aV");
    } else if (x === "n" && nc && "tdkgčjqγ".includes(nc)) put("ṇ", "aN");
    else if (x === "t" && last && !nx && v[i]) put("t̰", "aT");
    else put(AVC[x], x === "l" ? "aL" : x === "q" ? "q" : "aCons");
    if (nx) vow(nx);
  });
  return out;
}

export { AV, avestan };
