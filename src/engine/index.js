// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
// Everything the pages need: signs of a word in each script, and the recorded names.
import { NAMES, PHOLD } from "./names.js";
import { DICT, norm, readName, spellings, VOW } from "./read-name.js";
import { OP, oldPersian } from "./old-persian.js";
import { AV, avestan } from "./avestan.js";
import { PH, pahlavi } from "./pahlavi.js";
import { WHY } from "./reasons.js";

// The recorded spelling when the name has one and it is wanted, the rules otherwise
function phSigns(word, ancient) {
  if (ancient && word.ph) return word.ph.split(" ").map((k) => ({ k, why: k === "r" ? "pRold" : "" }));
  return pahlavi(word.slots);
}
function opSigns(word, strict, ancient) {
  if (ancient && word.op) return word.op.split("-").map((k) => ({ k, why: "" }));
  return oldPersian(word.slots, strict);
}
function avSigns(word, ancient) {
  if (ancient && word.av) return word.av.split(" ").map((k) => ({ k: k.normalize("NFC"), why: k === "_" || k === "." ? "aDot" : "" }));
  return avestan(word.slots);
}

// gap: the sign between words; top, bottom, lead: height of the letters and of a line, in font units
const SCRIPTS = {
  op: { map: OP, gap: ":", top: 790, bottom: -150, lead: 1200 },
  av: { map: AV, gap: "_", top: 770, bottom: -250, lead: 1230, rtl: true },
  ph: { map: PH, gap: "_", top: 640, bottom: -240, lead: 1100, rtl: true },
};
const ANCIENT = ["op", "av", "ph"];

// form: { strict, opOld, avOld, phOld }
const signsOf = (script, word, form) => script === "op" ? opSigns(word, form.strict, form.opOld) : script === "av" ? avSigns(word, form.avOld) : phSigns(word, form.phOld);
// Why a sign is there. Fixed spellings carry no reason of their own, so the sign itself is explained
function reasonOf(script, { k, why }) {
  if (why) return why;
  if (script === "op") return "aiu".includes(k) ? "vowel" : k.length > 1 ? (k.endsWith("i") ? "ci" : "cu") : "opAny";
  if (script === "av") return "_.".includes(k) ? "aDot" : /^[aąeəoiuå]/.test(k.normalize("NFD")) || k === "ą" ? "aVowel" : "aCons";
  return k === "_" ? "pGap" : "ʾyw".includes(k) ? "pVowel" : "pOne";
}
const codeOf = (script, key) => SCRIPTS[script].map[key.normalize("NFC")] ?? SCRIPTS[script].map[key];

// Names found in the inscriptions, the Avesta or Sasanian texts
const RECORDED = [];
for (const line of NAMES.trim().split("\n")) {
  const [fa, la, p, op, av] = line.split(";"), name = fa.split(",")[0];
  if (!name || !(op || av || PHOLD.get(p.replace(/ʼ/g, ""))) || RECORDED.some((r) => r.fa === name)) continue;
  const main = DICT.get(norm(name)), latin = la.split(",")[0];
  RECORDED.push({ fa: name, la: latin.replace(/^./, (c) => c.toUpperCase()), op: main.op, av: main.av, ph: PHOLD.get(main.p) || "" });
}

export { ANCIENT, RECORDED, SCRIPTS, VOW, WHY, codeOf, norm, readName, reasonOf, signsOf, spellings };
