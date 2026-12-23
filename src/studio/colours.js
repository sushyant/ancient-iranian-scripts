// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const hex = (a) => "#" + a.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
const mix = (a, b, t) => {
  const x = rgb(a), y = rgb(b);
  return hex(x.map((v, i) => v + (y[i] - v) * t));
};
const dark = (c, t) => mix(c, "#000000", t), pale = (c, t) => mix(c, "#ffffff", t);
const linear = (h) => rgb(h).map((v) => (v / 255) ** 2.2);

export { rgb, pale, dark, linear };
