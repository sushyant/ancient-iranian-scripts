// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
// Reads a name in Persian or Latin letters and works out how it sounds.
import { NAMES, PHOLD } from "./names.js";

const VOW = "aāeiouEO";
const isV = (c) => VOW.includes(c);
const norm = (s) => s.normalize("NFC").toLowerCase().replace(/ي|ى/g, "ی").replace(/ك/g, "ک").replace(/ۀ|ة/g, "ه").replace(/أ|إ/g, "ا").replace(/[\u200c\u200d\u0640'’`.\-]/g, "").trim();
const DICT = new Map();
for (const line of NAMES.trim().split("\n")) {
  const [fa, la, p, op, av] = line.split(";");
  const entry = { p: p.replace(/ʼ/g, ""), op: op || "", av: av || "" };
  for (const k of (fa + "," + la).split(",")) if (k && !DICT.has(norm(k))) DICT.set(norm(k), entry);
}
/* The same name is spelled many ways in Latin letters (Kourosh, Koroosh, Kouroush).
   Spellings and pronunciations are both reduced to one key, so all of them meet. */
const latinKey = (w) => w.replace(/tch/g, "C").replace(/kh/g, "X").replace(/gh|q/g, "Q").replace(/sh/g, "S").replace(/ch/g, "C").replace(/zh|j/g, "J").replace(/ph/g, "f").replace(/th/g, "t").replace(/ck/g, "k").replace(/w/g, "v").replace(/([a-z])\1+/gi, (m, c) => c === "o" ? "u" : c === "e" ? "i" : c).replace(/ah$/, "a").replace(/eh$/, "e").replace(/[ae][yi](?![aeiou])/g, "E").replace(/ou|au|av(?=$|[^aeiou])|ov(?=$|[^aeiou])|o/g, "u").replace(/y/g, "i").replace(/i+/g, "i");
const soundKey = (p) => p.replace(/x/g, "X").replace(/[γq]/g, "Q").replace(/š/g, "S").replace(/č/g, "C").replace(/[žj]/g, "J").replace(/θ/g, "t").replace(/ā/g, "a").replace(/[eaā]y(?![aāeiou])/g, "E").replace(/[oO]/g, "u").replace(/y/g, "i").replace(/([a-zA-Z])\1+/g, "$1").replace(/ah$/, "a");
const BYSOUND = new Map();
for (const e of new Set(DICT.values())) {
  const k = soundKey(e.p);
  BYSOUND.set(k, [...BYSOUND.get(k) || [], e]);
}

/* ---------- Unknown names: a first guess the visitor can correct ---------- */
const FA = { ب: "b", پ: "p", ت: "t", ط: "t", ث: "s", س: "s", ص: "s", ج: "j", چ: "č", ح: "h", خ: "x", د: "d", ذ: "z", ز: "z", ض: "z", ظ: "z", ر: "r", ژ: "ž", ش: "š", غ: "γ", ق: "q", ف: "f", ک: "k", گ: "g", ل: "l", م: "m", ن: "n", ه: "h" };
function guessFa(w) {
  const marks = { "َ": "a", "ِ": "e", "ُ": "o" };
  w = w.replace(/خوا/g, "خا").replace(/[ءعئؤ]/g, "ʔ");
  const L = [...w];
  let out = "";
  for (let i = 0; i < L.length; i++) {
    const c = L[i], prev = out.slice(-1), next = L[i + 1], end = i === L.length - 1;
    if (marks[c]) out += marks[c];
    else if (c === "ّ") out += "";
    else if (c === "آ") out += "ā";
    else if (c === "ا") out += out ? "ā" : next === "ی" ? L[i + 2] === "و" ? "a" : "" : next === "و" ? "" : next === "س" ? "e" : "a";
    else if (c === "ʔ") out += !out && next !== "ا" && next !== "ی" ? "a" : "";
    else if (c === "و") out += !prev && L[i - 1] !== "ا" || isV(prev) || "اآی".includes(next || "#") ? "v" : "u";
    else if (c === "ی" && L[i - 1] === "ʔ") out += "i";
    else if (c === "ی") out += !prev && L[i - 1] !== "ا" ? "y" : isV(prev) ? "y" : "اآو".includes(next || "#") ? "iy" : "i";
    else if (c === "ه" && end && prev && !isV(prev)) out += "e";
    else if (FA[c]) out += FA[c];
  }
  /* Short vowels that Persian leaves unwritten: syllables are kept to one opening
     consonant, and a consonant-heavy run is broken after its second consonant. */
  const fill = (run, end) => {
    if (end && run.length === 2) return /[^rlnm][rlnm]/.test(run) ? run[0] + "a" + run[1] : run;
    if (run.length < 3 || !end && run.length === 3 && "rlnmsšxf".includes(run[0])) return run;
    return run.slice(0, 2) + "a" + fill(run.slice(2), end);
  };
  return out.replace(/^([^aāeiouEO])(?=[^aāeiouEO])/, "$1a").replace(/([aāeiouEO])([^aāeiouEO]{2,})/g, (m, v, run, at, all) => v + fill(run, at + m.length === all.length));
}
function guessLa(w) {
  w = w.replace(/[éèêë]/g, "e").replace(/[áàâä]/g, "a").replace(/[íìîï]/g, "i").replace(/[óòôö]/g, "o").replace(/[úùûü]/g, "u").replace(/ñ/g, "n").replace(/ç/g, "s");
  w = w.replace(/([aeiou])ce$/, "$1s").replace(/([aeiou])ge$/, "$1j");
  if (/[aeiou].*[^aeiouy]e$/.test(w)) w = w.slice(0, -1);
  const R = [["sch", "š"], ["tch", "č"], ["sh", "š"], ["ch", "č"], ["kh", "x"], ["gh", "γ"], ["zh", "ž"], ["th", "θ"], ["ph", "f"], ["ck", "k"], ["qu", "kv"], ["eh$", "e"], ["ah$", "ā"], ["a$", "ā"], ["aa", "ā"], ["ee", "i"], ["oo", "u"], ["ou", "u"], ["ow", "O"], ["aw", "O"], ["au", "O"], ["(?:ai|ay|ey|ei)(?=[^aeiouāy]|$)", "E"], ["c(?=[eiy])", "s"], ["c", "k"], ["ı", "i"], ["ī", "i"], ["ū", "u"], ["w", "v"], ["x", "ks"], ["y(?=[aeiouā])", "Y"], ["y", "i"]];
  let out = "";
  outer: for (let i = 0; i < w.length; ) {
    for (const [a, b] of R) {
      const m = new RegExp("^(?:" + a + ")").exec(w.slice(i));
      if (m) {
        out += b;
        i += m[0].length;
        continue outer;
      }
    }
    out += /[a-zāšžčγθ]/.test(w[i]) ? w[i] : "";
    i++;
  }
  return out.replace(/Y/g, "y");
}
/* one vowel at most between two consonants; doubled consonants are written once */
function tidy(p) {
  p = p.replace(/([aā])([iEe])/g, "$1y$2").replace(/([iEe])([aāouO])/g, "$1y$2").replace(/([uoO])([aāieEouO])/g, "$1v$2").replace(/([aāeE])([aāeE])/g, "$1y$2").replace(/([aāi])([ouO])/g, "$1v$2").replace(/ii/g, "i");
  return p.replace(/([^aāeiouEO])\1+/g, "$1");
}
const isLatin = (w) => /[a-zāčšžγθ]/i.test(w);
function readName(text) {
  const joined = norm(text).replace(/\s+/g, "");
  if (DICT.has(joined) && /\s/.test(text.trim())) return [wordOf(text.trim(), DICT.get(joined))];
  return text.trim().split(/\s+/).filter(Boolean).slice(0, 5).map((w) => {
    const n = norm(w), hit = DICT.get(n);
    if (hit) return wordOf(w, hit);
    const latin = isLatin(n), near = latin ? BYSOUND.get(latinKey(n)) : null;
    if (near) {
      const word = wordOf(w, near.find((e) => e.op || e.av) || near[0]);
      if (new Set(near.map((e) => tidy(e.p))).size > 1) word.guess = "la";
      return word;
    }
    const p = tidy(latin ? guessLa(n) : guessFa(n));
    return p ? { src: w, key: n, slots: toSlots(p), guess: latin ? "la" : "fa", op: "", av: "" } : null;
  }).filter(Boolean);
}
const wordOf = (src, e) => ({ src, slots: toSlots(tidy(e.p)), guess: false, op: e.op, av: e.av, ph: PHOLD.get(e.p) || "" });
/* slots: vowels[0] cons[0] vowels[1] cons[1] ... vowels[n] */
function toSlots(p) {
  const s = { v: [""], c: [] };
  for (const x of p) if (isV(x)) s.v[s.v.length - 1] = x;
  else {
    s.c.push(x);
    s.v.push("");
  }
  return s;
}

/* ---------- The same name in Persian and in Latin letters ---------- */
const SPELL = new Map();
for (const line of NAMES.trim().split("\n")) {
  const [fa, la, p] = line.split(";"), key = tidy(p.replace(/ʼ/g, "")), old = SPELL.get(key);
  SPELL.set(key, { fa: (old == null ? void 0 : old.fa) || fa.split(",")[0], la: (old == null ? void 0 : old.la) || la.split(",")[0] });
}
const LA_C = { x: "kh", γ: "gh", š: "sh", č: "ch", ž: "zh", θ: "th", q: "gh" }, LA_V = { a: "a", ā: "a", e: "e", o: "o", i: "i", u: "ou", E: "ey", O: "ow" };
const FA_C = { b: "ب", p: "پ", t: "ت", j: "ج", č: "چ", x: "خ", d: "د", r: "ر", z: "ز", ž: "ژ", s: "س", š: "ش", γ: "غ", q: "ق", f: "ف", k: "ک", g: "گ", l: "ل", m: "م", n: "ن", v: "و", h: "ه", y: "ی", θ: "ت" }, FA_V = { ā: "ا", i: "ی", u: "و", E: "ی", O: "و" };
function spellings(words) {
  const one = (w) => {
    const p = w.slots.v.map((x, i) => x + (w.slots.c[i] || "")).join(""), hit = SPELL.get(p) || {}, latin = isLatin(w.src), cap = (x) => x.replace(/(^|\s)\S/g, (c) => c.toUpperCase());
    const la = latin ? w.src : hit.la || [...p].map((x) => LA_C[x] || LA_V[x] || x).join("");
    const fa = !latin ? w.src : hit.fa || [...p].map((x, i) => FA_C[x] || (i ? i === p.length - 1 && "ae".includes(x) ? "ه" : FA_V[x] || "" : x === "ā" ? "آ" : "ا" + (FA_V[x] || ""))).join("");
    return [fa, cap(la)];
  };
  const all = words.map(one);
  return { fa: all.map((x) => x[0]).join(" "), en: all.map((x) => x[1]).join(" ") };
}

export { VOW, isV, norm, DICT, readName, spellings };
