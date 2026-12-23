// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
// How the name sounds: one box for every vowel. Doubtful vowels are marked.
import tool from "../../copy/tool.js";
import { VOW } from "../../engine/index.js";
import { $, el, lang } from "../../lib/dom.js";
import { name } from "../../lib/name-state.js";

const t = tool[lang];
const letter = (c) => t.c[c] || c;
function drawSound(changed) {
  const box = $("sound");
  box.textContent = "";
  name.words.forEach((w, wi) => {
    const row = el("div", "word");
    row.setAttribute("role", "group");
    row.setAttribute("aria-label", w.src);
    const add = (i) => {
      const s = el("select");
      s.id = `v-${wi}-${i}`;
      s.setAttribute("aria-label", i ? `${t.after} ${letter(w.slots.c[i - 1])}` : `${t.vowel} ${letter(w.slots.c[0] || "")}`);
      for (const v of ["", ...VOW]) {
        const o = el("option", "", v ? t.v[v] : "·");
        o.value = v;
        if (!v) o.setAttribute("aria-label", t.none);
        s.append(o);
      }
      s.value = w.slots.v[i];
      s.classList.toggle("no", !w.slots.v[i]);
      s.classList.toggle("doubt", !!w.guess && ((w.guess === "la" ? "aā" : "aeo").includes(w.slots.v[i] || "#") || w.guess === "la" && !w.slots.v[i] && i === w.slots.c.length && /e$/i.test(w.src)));
      s.onchange = () => {
        w.slots.v[i] = s.value;
        s.classList.toggle("no", !s.value);
        s.classList.remove("doubt");
        name.opOld = name.avOld = name.phOld = false;
        changed();
      };
      row.append(s);
    };
    if (w.slots.v[0] || !w.slots.c.length) add(0);
    w.slots.c.forEach((c, i) => {
      row.append(el("span", "cons", letter(c)));
      add(i + 1);
    });
    box.append(row);
  });
  $("soundNote").textContent = t[name.words.some((w) => w.guess === "la") ? "guessLa" : name.words.some((w) => w.guess) ? "guess" : "known"];
}

export { drawSound };
