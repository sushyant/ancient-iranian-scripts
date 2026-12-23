// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
// Raised letters and shadows for the SVG file
function fxDef(kind, id, S, u, W, H) {
  const t = (S.angle - 90) * Math.PI / 180, k = u * 0.022 * S.depth, dx = -Math.cos(t) * k, dy = -Math.sin(t) * k, open = `<filter id="${id}f" filterUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}" color-interpolation-filters="sRGB">`;
  const f = (v) => v.toFixed(2), inner = (x, y, bl, c, o, r) => `<feGaussianBlur in="SourceAlpha" stdDeviation="${f(bl)}"/><feOffset dx="${f(x)}" dy="${f(y)}" result="z"/><feComposite in="SourceAlpha" in2="z" operator="out" result="q"/><feFlood flood-color="${c}" flood-opacity="${o}"/><feComposite in2="q" operator="in" result="${r}"/>`;
  const outer = (x, y, bl, c, o, r) => `<feGaussianBlur in="SourceAlpha" stdDeviation="${f(bl)}"/><feOffset dx="${f(x)}" dy="${f(y)}" result="z"/><feFlood flood-color="${c}" flood-opacity="${o}"/><feComposite in2="z" operator="in" result="${r}"/>`;
  const merge = (a) => `<feMerge>${a.map((x) => `<feMergeNode in="${x}"/>`).join("")}</feMerge></filter>`;
  const drop = S.shadow ? [outer(dx * 1.8, dy * 1.8, k * 1.1, "#000000", (S.shadow / 100 * 0.75).toFixed(2), "dr"), ["dr"]] : ["", []];
  if (kind === "raise") return open + drop[0] + inner(dx * 0.6, dy * 0.6, k * 0.3, "#ffffff", 0.65, "hi") + inner(-dx * 0.7, -dy * 0.7, k * 0.4, "#000000", 0.45, "sh") + merge([...drop[1], "SourceGraphic", "hi", "sh"]);
  if (kind === "flat" && S.shadow) return open + drop[0] + merge([...drop[1], "SourceGraphic"]);
  return "";
}

export { fxDef };
