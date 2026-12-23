// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
// Background: one colour, a gradient, or nothing. Names are [Persian, English].
const GROUNDS = { solid: ["تک‌رنگ", "One colour"], gradient: ["گرادیان", "Gradient"], none: ["شفاف", "Transparent"] };
const SOLIDS = ["#14263f", "#0b1020", "#1b3f98", "#0f5a60", "#174a31", "#5e1a28", "#3a2360", "#8a4b2a", "#f7f4ed", "#efe1c6", "#e4ded3", "#c9d6df", "#ffffff", "#000000"];
const GRADIENTS = [["#0b1533", "#2f5c9e"], ["#14263f", "#0f7c82"], ["#2a0f2e", "#8c2f45", "#e8a75d"], ["#3d0f1d", "#b0443c"], ["#0c2b22", "#3f8f66"], ["#1b1140", "#5b3a9c", "#c77fb0"], ["#101114", "#3b3f49"], ["#7a4a1c", "#e6b86a"], ["#f8efdc", "#e2c79a"], ["#eef3f7", "#a9c3d6"], ["#0a4a5a", "#1f9aa0", "#d9ecdf"], ["#fbe9e2", "#dba4a0"]];
const stops = (S) => S.three ? [S.b[0], S.b[1], S.b[2]] : [S.b[0], S.b[1]];
/* the ends of a straight gradient that reaches the corners at any angle (0 = upwards, clockwise) */
function ends(S, W, H) {
  const a = (S.turn - 90) * Math.PI / 180, x = Math.cos(a), y = Math.sin(a), r = (Math.abs(x) * W + Math.abs(y) * H) / 2;
  return [W / 2 - x * r, H / 2 - y * r, W / 2 + x * r, H / 2 + y * r];
}
function ground(x, S, W, H) {
  if (S.bg === "none") return;
  if (S.bg === "solid") {
    x.fillStyle = S.b[0];
    x.fillRect(0, 0, W, H);
    return;
  }
  const g = S.shape === "radial" ? x.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.hypot(W, H) / 2) : x.createLinearGradient(...ends(S, W, H)), l = stops(S);
  l.forEach((c, i) => g.addColorStop(i / (l.length - 1), c));
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);
}

export { GROUNDS, SOLIDS, GRADIENTS, stops, ends, ground };
