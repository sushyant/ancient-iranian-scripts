// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
// The graphics chip first. If it is missing, refuses or fails, the processor takes over.
import { Glass } from "./renderer-webgl.js";
import { Plain } from "./renderer-processor.js";

const Renderer = (() => {
  let plain = /[?&]processor/.test(location.search) || typeof WebGL2RenderingContext === "undefined";
  const draw = (W, H, mask, q, onlyLight) => {
    if (!plain) {
      try {
        return Glass.draw(W, H, mask, q, onlyLight);
      } catch (e) {
        plain = true;
        onlyLight = false;
      }
    }
    return Plain.draw(W, H, mask, q, onlyLight);
  };
  return { draw, mode: () => plain ? "processor" : "graphics", max: () => {
    let n = 0;
    try {
      n = plain ? 0 : Glass.max();
    } catch (e) {
    }
    return n || Plain.max();
  } };
})();

export { Renderer };
