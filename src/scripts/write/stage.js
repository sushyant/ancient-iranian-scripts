// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
// The preview
import { $, el, say } from "../../lib/dom.js";
import { name } from "../../lib/name-state.js";
import { render } from "../../studio/draw.js";
import { Renderer } from "../../studio/renderer.js";
import { look } from "./look.js";

let frameId = 0, drawnKey = "", broken = false, busy = false, again = false, fineTimer = 0;
const view = document.createElement("canvas"), SURFACE = ["bg", "b", "three", "shape", "turn", "angle", "elev", "exposure", "warm", "shadow", "format", "mult", "quality", "files"];
async function paintNow(fine) {
  const S = JSON.parse(JSON.stringify(look.style));
  $("stage").style.setProperty("--ar", S.W / S.H);
  $("stage").classList.toggle("clear", S.bg === "none");
  $("stageNote").textContent = `${Math.round(S.W * S.mult)} × ${Math.round(S.H * S.mult)}`;
  if (!name.words.length || broken || $("work").hidden) return;
  if (busy) {
    again = true;
    return;
  }
  busy = true;
  clearTimeout(fineTimer);
  if (!view.isConnected) $("stage").replaceChildren(view);
  /* on the processor a small quick picture comes first and the sharp one follows */
  const slow = S.fx !== "flat" && Renderer.mode() === "processor", box = view.getBoundingClientRect(), long = slow ? fine === true ? 1e3 : 440 : Math.max(700, Math.min(2e3, Math.max(box.width, box.height) * Math.min(2, devicePixelRatio || 1) * 1.3)) * (window.previewScale || 1), k = long / Math.max(S.W, S.H), W = Math.round(S.W * k), H = Math.round(S.H * k), key = JSON.stringify([W, H, name.nameFa, name.nameEn, name.words, name.strict, name.opOld, name.avOld, name.phOld, Object.entries(S).filter(([n]) => !SURFACE.includes(n))]);
  try {
    await render(S, name, W, H, (cv) => {
      if (view.width !== W || view.height !== H) {
        view.width = W;
        view.height = H;
      }
      const x = view.getContext("2d");
      x.clearRect(0, 0, W, H);
      x.drawImage(cv, 0, 0);
    }, { onlyLight: key === drawnKey });
    drawnKey = key;
  } catch {
    broken = true;
    $("stage").replaceChildren(el("p", "no3d", say("ساخت تصویر در این مرورگر ممکن نشد. مرورگر را به‌روز کنید و دوباره بیازمایید.", "This browser could not make the picture. Please update it and try again.")));
  }
  busy = false;
  if (again) {
    again = false;
    paint();
  } else if (S.fx !== "flat" && Renderer.mode() === "processor" && fine !== true && !broken) fineTimer = setTimeout(() => paintNow(true), 260);
}
const paint = () => {
  if (!frameId) frameId = requestAnimationFrame(() => {
    frameId = 0;
    paintNow();
  });
};
addEventListener("resize", paint);

/* the renderer was used for a file, so the next preview starts afresh */
const forget = () => { drawnKey = ""; };

export { forget, paint };
