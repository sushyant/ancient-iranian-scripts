// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
// The name sign by sign, in each script, with the reason for the chosen sign
import tool from "../../copy/tool.js";
import { ANCIENT, SCRIPTS, WHY, codeOf, reasonOf, signsOf } from "../../engine/index.js";
import { $, $$, el, lang } from "../../lib/dom.js";
import { name } from "../../lib/name-state.js";
import { signSvg } from "../../lib/signs.js";

const t = tool[lang], dot = (key) => ("_:".includes(key) ? "•" : key);

function row(script) {
  const box = el("div", "sign-row"), signs = el("div", "why-signs"), note = el("p", "why-note");
  let first;
  note.setAttribute("aria-live", "polite");
  signs.dir = SCRIPTS[script].rtl ? "rtl" : "ltr";
  const pick = (button, q) => {
    $$("button", signs).forEach((x) => x.setAttribute("aria-pressed", String(x === button)));
    note.textContent = "";
    note.append(el("bdi", "tr", dot(q.k)), ": ", WHY[reasonOf(script, q)][lang === "fa" ? 0 : 1]);
  };
  name.words.forEach((word, i) => {
    const list = [...signsOf(script, word, name)];
    if (i && script !== "ph") list.unshift({ k: SCRIPTS[script].gap, why: script === "op" ? "sepOp" : "aDot" });
    for (const q of list) {
      const b = el("button", "sign" + (q.drop ? " drop" : ""));
      b.type = "button";
      b.setAttribute("aria-pressed", "false");
      b.innerHTML = signSvg(codeOf(script, q.k));
      b.append(el("bdi", "", dot(q.k)));
      if (q.drop) b.append(el("small", "", t.dropped));
      b.onclick = () => pick(b, q);
      signs.append(b);
      first = first || [b, q];
    }
  });
  if (first) pick(...first);
  box.append(el("h3", "", t.s[script]), signs, note);
  return box;
}
const drawSigns = () => $("signRows").replaceChildren(...ANCIENT.map(row));

export { drawSigns };
