// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
// Draws one picture on a canvas: background, shadow, letters
import { linear } from "./colours.js";
import { ground } from "./background.js";
import { arrange } from "./layout.js";
import { Renderer } from "./renderer.js";

// How the letters are made: [number for the renderer, Persian, English]
const FX = { flat: [0, "ساده", "Plain"], metal: [2, "فلز برجسته", "Raised metal"], enamel: [4, "میناکاری", "Enamel"] };

const pathOf = new Map(), P2 = (d) => {
  let p = pathOf.get(d);
  if (!p) {
    p = new Path2D(d);
    if (pathOf.size > 600) pathOf.clear();
    pathOf.set(d, p);
  }
  return p;
};
const areaOf = (W, H) => {
  const m = Math.min(W, H) * 0.1;
  return [m, m, W - 2 * m, H - 2 * m];
};
const letters = (x, items, colour) => {
  x.fillStyle = colour;
  for (const g of items) if (g.d) {
    x.setTransform(g.s, 0, 0, -g.s, g.x, g.y);
    x.fill(P2(g.d));
  }
  x.setTransform(1, 0, 0, 1, 0, 0);
};
/* one picture at a time: use(canvas) runs before the next one starts */
let turn = Promise.resolve(), mask, board, layer;
const render = (S, name, W, H, use, options) => turn = turn.catch(() => {
}).then(async () => use(await drawAll(S, name, W, H, options)));
const sheet = (c, W, H) => {
  c = c || document.createElement("canvas");
  c.width = W;
  c.height = H;
  return c;
};
async function drawAll(S, name, W, H, { onlyLight = false } = {}) {
  let src;
  const m = Math.min(W, H);
  if (S.fx === "flat") {
    layer = sheet(layer, W, H);
    letters(layer.getContext("2d"), arrange(S, name, areaOf(W, H), W, H).items, S.ink);
    src = layer;
  } else {
    if (!onlyLight) {
      const L = arrange(S, name, areaOf(W, H), W, H);
      mask = sheet(mask, W, H);
      const x2 = mask.getContext("2d", { willReadFrequently: Renderer.mode() === "processor" });
      x2.fillStyle = "#000";
      x2.fillRect(0, 0, W, H);
      letters(x2, L.items, "#ff0000");
      drawAll.unit = L.unit / m;
      drawAll.probe = null;
      const at = L.items.find((g) => g.d);
      if (at) {
        const w = Math.min(W, Math.ceil(700 * at.s) + 2), h = Math.min(H, Math.ceil(700 * at.s) + 2), ox = Math.max(0, Math.min(W - w, Math.floor(at.x))), oy = Math.max(0, Math.min(H - h, Math.floor(at.y) - h + 1)), px = x2.getImageData(ox, oy, w, h).data;
        for (let i = 0; i < px.length; i += 4) if (px[i] === 255) {
          drawAll.probe = [ox + i / 4 % w, oy + Math.floor(i / 4 / w)];
          break;
        }
      }
    }
    src = await Renderer.draw(W, H, mask, { fx: FX[S.fx][0], c: linear(S.ink), depth: S.depth, unit: Math.max(drawAll.unit, 5e-3), probe: drawAll.probe, angle: (S.angle - 90) * Math.PI / 180, elev: S.elev * Math.PI / 180, exposure: S.exposure / 100, warm: S.warm / 100 }, onlyLight);
  }
  board = sheet(board, W, H);
  const x = board.getContext("2d");
  ground(x, S, W, H);
  if (S.shadow) {
    const t = (S.angle - 90) * Math.PI / 180, r = m * 0.012;
    x.shadowColor = `rgba(0,0,0,${S.shadow / 100 * 0.75})`;
    x.shadowBlur = r * 1.6;
    x.shadowOffsetX = -Math.cos(t) * r * 0.7;
    x.shadowOffsetY = -Math.sin(t) * r * 0.7;
  }
  x.drawImage(src, 0, 0);
  x.shadowColor = "transparent";
  return board;
}

export { FX, areaOf, render };
