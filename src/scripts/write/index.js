// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
// The page where a name is written
import { SCRIPTS } from "../../engine/index.js";
import tool from "../../copy/tool.js";
import { $, $$, el, lang, say } from "../../lib/dom.js";
import { keepName, loadName, name, setName, spell } from "../../lib/name-state.js";
import { GRADIENTS, stops } from "../../studio/background.js";
import { rgb } from "../../studio/colours.js";
import { LINES, runs } from "../../studio/layout.js";
import { change, future, listen, loadLook, past, look, redo, reset, undo } from "./look.js";
import { buildPanel, chips, drawForms, syncPanel } from "./panel.js";
import { flash, saveAs } from "./save.js";
import { drawSigns } from "./signs.js";
import { drawSound } from "./sound.js";
import { paint } from "./stage.js";

/* draws everything that depends on the name */
function refresh(sound = true) {
  const has = name.words.length > 0;
  $("empty").hidden = has;
  $("work").hidden = !has;
  keepName();
  if (!has) return;
  if (sound) drawSound(() => refresh(false));
  drawForms();
  drawSigns();
  spell();
  $("t-fa").value = name.nameFa;
  $("t-en").value = name.nameEn;
  paint();
}
const write = (text) => {
  setName(text);
  refresh();
};
loadLook();
loadName($("name").dataset.example);
$("name").value = name.text;
buildPanel({ refresh, saveAs });
$("langs").replaceWith(chips("langs", LINES.map((s) => [s, tool.fa.s[s], tool.en.s[s]]), (S) => S.scripts, (S, v) => {
  const on = S.scripts.includes(v);
  if (on && S.scripts.length === 1) return;
  S.scripts = LINES.filter((x) => x === v ? !on : S.scripts.includes(x));
}));
listen(() => {
  syncPanel();
  paint();
  $("undo").disabled = !past.length;
  $("redo").disabled = !future.length;
});
$("name").oninput = (e) => write(e.target.value);
$("tries").onclick = (e) => {
  const b = e.target.closest("button");
  if (b) {
    $("name").value = b.textContent;
    write(b.textContent);
  }
};
$("t-fa").oninput = (e) => {
  name.typedFa = true;
  name.nameFa = e.target.value;
  keepName();
  paint();
};
$("t-en").oninput = (e) => {
  name.typedEn = true;
  name.nameEn = e.target.value;
  keepName();
  paint();
};
$("undo").onclick = undo;
$("redo").onclick = redo;
$("reset").onclick = reset;
$$("[data-save]").forEach((b) => {
  b.onclick = () => saveAs(b.dataset.save, b);
});
/* other colours: a gradient by chance, with writing that stands out on it */
$("mixer").onclick = () => change((S) => {
  const pick = (a) => a[Math.random() * a.length | 0], g = pick(GRADIENTS.filter((x) => String(x) !== String(stops(S))));
  S.bg = "gradient";
  g.forEach((c, i) => {
    S.b[i] = c;
  });
  S.three = g.length > 2;
  S.shape = pick(["linear", "linear", "radial"]);
  S.turn = pick([45, 90, 135, 180, 225]);
  const light = rgb(g[g.length >> 1]).reduce((a, v, i) => a + v * [0.3, 0.59, 0.11][i], 0) > 150;
  S.ink = pick(light ? ["#14263f", "#7a2318", "#174a31"] : ["#f0b552", "#ffffff", "#d6dae0"]);
});
$("copy").onclick = async (e) => {
  const b = $("copy");
  try {
    await navigator.clipboard.writeText(look.style.scripts.map((s) => s === "fa" ? name.nameFa : s === "en" ? name.nameEn : runs(s, name).map((w) => String.fromCodePoint(...w)).join(String.fromCodePoint(SCRIPTS[s].map[SCRIPTS[s].gap]))).join("\n"));
    flash(b, say("کپی شد", "Copied"));
  } catch {
    flash(b, say("کپی نشد", "Not copied"));
  }
};
$("undo").disabled = $("redo").disabled = true;
syncPanel();
refresh();
