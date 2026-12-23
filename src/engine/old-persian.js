// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
/* ---------- Old Persian ---------- */
const OP = {};
"a i u k ku g gu x c j ji t tu d di du θ p b f n nu m mi mu y v vi r ru l s z š ç h".split(" ").forEach((k, i) => OP[k] = 66464 + i);
OP[":"] = 66512;
const OPC = { b: "b", p: "p", t: "t", j: "j", č: "c", x: "x", d: "d", r: "r", z: "z", ž: "j", s: "s", š: "š", γ: "g", f: "f", k: "k", g: "g", l: "l", m: "m", n: "n", v: "v", h: "h", y: "y", q: "k", θ: "θ" };
/* returns [{k: sign key, why: rule id}] */
function oldPersian(slots, strict) {
  const { c, v } = slots, out = [], put = (k, why) => out.push({ k, why });
  const n = c.length;
  const vowel = (x, prev, last) => {
    const i = "ieE".includes(x), u = "uoO".includes(x);
    if (x === "a" || x === "ā") {
      if (!prev || x === "ā" || last) put("a", x === "a" && prev && last ? "finalA" : "vowel");
      return;
    }
    if (!prev && "EO".includes(x)) put("a", "diph");
    if (i) {
      put("i", "EO".includes(x) ? "diph" : "vowel");
      if (last) put("y", "finalI");
    }
    if (u) {
      put("u", "EO".includes(x) ? "diph" : "vowel");
      if (last) put("v", "finalU");
    }
  };
  if (v[0]) vowel(v[0], null, n === 0);
  for (let i = 0; i < n; i++) {
    const x = c[i], k = OPC[x], nx = v[i + 1], last = i === n - 1, nc = !nx && !last ? c[i + 1] : "";
    if (strict && "nm".includes(x) && nc && !"mnrlyvh".includes(nc)) {
      put(k, "nasal");
      out.at(-1).drop = true;
      continue;
    }
    if (strict && x === "h" && ("uo".includes(nx || "#") || "mr".includes(nc || "#"))) {
      put("h", "hdrop");
      out.at(-1).drop = true;
      if (nx) vowel(nx, i === 0 ? null : "h", last);
      continue;
    }
    const why = x === "l" ? "l" : x === "ž" ? "zh" : x === "q" ? "q" : x === "γ" ? "gh" : "";
    const series = (suf) => OP[k + suf] ? k + suf : k;
    if ("ie".includes(nx || "#")) put(series("i"), why || (OP[k + "i"] ? "ci" : "cons"));
    else if ("uo".includes(nx || "#")) put(series("u"), why || (OP[k + "u"] ? "cu" : "cons"));
    else if (nc === "y" && x !== "h") {
      put(series("i"), why || "cons");
      put("i", "glideY");
    } else if (nc === "v" && x !== "h") {
      put(series("u"), why || "cons");
      put("u", "glideV");
    } else put(k, why || (last && !nx ? "finalC" : nx === "a" && !last ? "inh" : nx ? "cons" : "bare"));
    if (nx) vowel(nx, k, last);
  }
  return out;
}

export { OP, OPC, oldPersian };
