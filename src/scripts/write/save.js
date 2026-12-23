// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
// Saves the picture, or one file for each script in a ZIP
import { $$, el, say } from "../../lib/dom.js";
import { name } from "../../lib/name-state.js";
import { makeFile, zip } from "../../studio/files.js";
import { look } from "./look.js";
import { syncPanel } from "./panel.js";
import { forget, paint } from "./stage.js";

const download = (file, blob) => { const a = el("a"); a.href = URL.createObjectURL(blob); a.download = file; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
/* a page that shows this one in a frame may offer its own way to save */
const deliver = (file, blob) => (window.saveFile || download)(file, blob);
const flash = (b, msg) => {
  const old = b.textContent;
  b.textContent = msg;
  setTimeout(() => {
    b.textContent = old;
  }, 2600);
};
const rest = () => new Promise((f) => requestAnimationFrame(() => setTimeout(f, 30)));
async function saveAs(type, b) {
  const S = { ...look.style, mult: type === "svg" ? 1 : look.style.mult }, was = b.textContent, base = (name.nameEn || "name").trim().toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "name", word = { op: "cuneiform", av: "avestan", ph: "pahlavi", fa: "persian", en: "english" };
  $$("[data-save], #save").forEach((x) => {
    x.disabled = true;
  });
  b.textContent = say("در حال ساخت…", "Making…");
  let note = "";
  try {
    await rest();
    const list = S.files === "each" && S.scripts.length > 1 ? S.scripts : null, out = [];
    if (!list) out.push([`${base}-${S.scripts.length === 1 ? word[S.scripts[0]] : "ancient-scripts"}.${type}`, await makeFile(S, name, type)]);
    else for (const sc of list) {
      out.push([`${base}-${word[sc]}.${type}`, await makeFile({ ...S, scripts: [sc] }, name, type)]);
      await rest();
    }
    if (out.length > 1) await deliver(`${base}-${type}.zip`, await zip(out));
    else await deliver(...out[0]);
  } catch (e) {
    if (!e || e.code !== "declined") note = e && (e.message === "size" || e.message === "memory") ? say("برای این دستگاه بزرگ است", "Too large for this device") : say("ذخیره نشد", "Not saved");
  } finally {
    forget();
    b.textContent = was;
    syncPanel();
    paint();
    if (note) flash(b, note);
  }
}

export { flash, saveAs };
