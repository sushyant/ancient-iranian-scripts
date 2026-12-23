// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
// The controls beside the picture
import tool from "../../copy/tool.js";
import { ANCIENT } from "../../engine/index.js";
import { $, $$, el, lang, say } from "../../lib/dom.js";
import { name } from "../../lib/name-state.js";
import { GRADIENTS, GROUNDS, SOLIDS, stops } from "../../studio/background.js";
import { FX } from "../../studio/draw.js";
import { LINES } from "../../studio/layout.js";
import { change, look } from "./look.js";

const t = tool[lang];
let refresh = () => {}, saveAs = () => {};
const INKS = ["#f0b552", "#e6a548", "#d6dae0", "#c98a5a", "#ffffff", "#f7f4ed", "#14263f", "#0b1020", "#1b3f98", "#0f7c82", "#174a31", "#7a2318"];
const SIZES = [["3840x2400", "لوح 4K", "Tablet 4K"], ["3840x2160", "صفحهٔ 4K", "Screen 4K"], ["2160x2160", "مربع", "Square"], ["2160x2700", "پست عمودی", "Portrait post"], ["2160x3840", "استوری 4K", "Story 4K"], ["1440x3120", "زمینهٔ گوشی", "Phone wallpaper"], ["3000x1000", "سربرگ", "Wide header"], ["2480x3508", "برگهٔ A4", "A4 page"], ["2100x1200", "کارت", "Card"]];
const RANGES = { turn: [0, 360, "°"], angle: [0, 360, "°"], elev: [12, 75, "°"], exposure: [50, 160, "%"], warm: [0, 100, "%"], shadow: [0, 100, "%"], depth: [0.3, 2, "×", 0.1], size: [30, 130, "%"], op: [30, 130, "%"], av: [30, 130, "%"], ph: [30, 130, "%"], fa: [30, 130, "%"], en: [30, 130, "%"], space: [-10, 100, ""], pad: [0, 100, ""], shift: [-50, 50, ""], quality: [50, 100, "%"] };
const getR = (k) => k in look.style.sizes ? look.style.sizes[k] : look.style[k];
function range(k, fa, en) {
  const [a, b, u, st] = RANGES[k], l = el("label", "rng");
  l.dataset.r = k;
  const h = el("span", "rng-h"), n = el("span");
  n.textContent = say(fa, en);
  const o = el("output");
  h.append(n, o);
  const i = el("input");
  i.type = "range";
  i.min = a;
  i.max = b;
  i.step = st || 1;
  i.dir = "ltr";
  i.id = "r-" + k;
  i.oninput = () => change((S) => {
    const v = +i.value;
    if (k in S.sizes) S.sizes[k] = v;
    else S[k] = v;
  });
  l.append(h, i);
  return l;
}
const chips = (id, list, get, set) => {
  const b = el("div", "chips");
  b.id = id;
  b.setAttribute("role", "group");
  for (const [v, fa, en] of list) {
    const x = el("button", "chip");
    x.type = "button";
    x.dataset.v = v;
    x.textContent = say(fa, en);
    x.onclick = () => change((S) => set(S, v));
    b.append(x);
  }
  b.sync = () => {
    for (const x of b.children) x.setAttribute("aria-pressed", String([].concat(get(look.style)).includes(x.dataset.v)));
  };
  return b;
};
const head = (fa, en) => {
  const h = el("h3");
  h.textContent = say(fa, en);
  return h;
};
const check = (id, fa, en, get, set) => {
  const l = el("label", "chk"), i = el("input");
  i.type = "checkbox";
  i.id = id;
  i.onchange = () => set(i.checked);
  i.sync = () => {
    i.checked = get();
  };
  const s = el("span");
  s.textContent = say(fa, en);
  l.append(i, s);
  return l;
};
/* on: { refresh, saveAs } from index.js */
function buildPanel(on) {
  ({ refresh, saveAs } = on);
  const P = { bg: $("p-bg"), txt: $("p-txt"), dim: $("p-dim"), out: $("p-out") };
  const colour = (id, fa, en, get, set) => {
    const l = el("label", "color"), t2 = el("span"), c = el("input"), h = el("input", "hex");
    l.id = "l-" + id;
    t2.textContent = say(fa, en);
    c.type = "color";
    c.id = "c-" + id;
    c.oninput = () => change((S) => set(S, c.value));
    h.type = "text";
    h.maxLength = 7;
    h.dir = "ltr";
    h.spellcheck = false;
    h.setAttribute("aria-label", en + " hex");
    h.onchange = () => {
      const v = h.value.trim().replace(/^#?/, "#").toLowerCase();
      if (/^#[0-9a-f]{6}$/.test(v)) change((S) => set(S, v));
      else syncPanel();
    };
    l.sync = () => {
      c.value = h.value = get(look.style);
    };
    l.append(t2, c, h);
    return l;
  };
  const swatches = (id, list, css, get, set) => {
    const b = el("div", "swatches");
    b.id = id;
    list.forEach((v, i) => {
      const x = el("button");
      x.type = "button";
      x.style.background = css(v);
      x.setAttribute("aria-label", typeof v === "string" ? v : v.join(" "));
      x.onclick = () => change((S) => set(S, v));
      b.append(x);
    });
    b.sync = () => {
      const now = get(look.style);
      [...b.children].forEach((x, i) => x.setAttribute("aria-pressed", String(String(list[i]) === now)));
    };
    return b;
  };
  const box = (id, ...a) => {
    const d = el("div", "group");
    d.id = id;
    d.append(...a);
    return d;
  }, colours = (...a) => {
    const d = el("div", "colors");
    d.append(...a);
    return d;
  };
  P.bg.append(
    chips("ground", Object.entries(GROUNDS).map(([k, v]) => [k, ...v]), (S) => S.bg, (S, v) => {
      S.bg = v;
    }),
    box("g-solid", colours(colour("one", "رنگ زمینه", "Background colour", (S) => S.b[0], (S, v) => {
      S.b[0] = v;
    })), head("رنگ‌های آماده", "Ready colours"), swatches("solids", SOLIDS, (v) => v, (S) => S.b[0], (S, v) => {
      S.b[0] = v;
    })),
    box("g-gradient", chips("shape", [["linear", "خطی", "Straight"], ["radial", "دایره‌ای", "Round"]], (S) => S.shape, (S, v) => {
      S.shape = v;
    }), colours(colour("g1", "رنگ نخست", "First colour", (S) => S.b[0], (S, v) => {
      S.b[0] = v;
    }), colour("g2", "رنگ دوم", "Second colour", (S) => S.b[1], (S, v) => {
      S.b[1] = v;
    }), colour("g3", "رنگ سوم", "Third colour", (S) => S.b[2], (S, v) => {
      S.b[2] = v;
    })), check("three", "رنگ سوم هم باشد", "Add a third colour", () => look.style.three, (v) => change((S) => {
      S.three = v;
    })), range("turn", "زاویهٔ گرادیان", "Gradient angle"), head("گرادیان‌های آماده", "Ready gradients"), swatches("gradients", GRADIENTS, (v) => `linear-gradient(135deg, ${v.join(", ")})`, (S) => String(stops(S)), (S, v) => {
      v.forEach((c, i) => {
        S.b[i] = c;
      });
      S.three = v.length > 2;
    })),
    box("g-none", (() => {
      const p = el("p", "fine");
      p.textContent = say("زمینهٔ PNG و SVG شفاف می‌ماند. JPG شفافیت ندارد و زمینه‌اش سفید می‌شود.", "PNG and SVG keep a transparent background. JPG has no transparency, so its background turns white.");
      return p;
    })())
  );
  const three = (o) => Object.entries(o).map(([k, v]) => [k, v[1], v[2]]);
  const forms = el("div", "forms");
  forms.id = "forms";
  P.txt.append(colours(colour("ink", "رنگ نوشته", "Colour of the writing", (S) => S.ink, (S, v) => {
    S.ink = v;
  })), swatches("inks", INKS, (v) => v, (S) => S.ink, (S, v) => {
    S.ink = v;
  }), chips("flow", [["stack", "زیر هم", "Stacked"], ["side", "کنار هم", "Side by side"]], (S) => S.flow, (S, v) => {
    S.flow = v;
  }), head("ساخت نوشته", "How the writing is made"), chips("fx", three(FX), (S) => S.fx, (S, v) => {
    S.fx = v;
  }), range("depth", "برجستگی", "Height of the letters"), range("shadow", "سایه", "Shadow"), range("angle", "جهت نور و سایه", "Direction of light and shadow"), range("elev", "بلندی نور", "Height of the light"), range("exposure", "روشنایی", "Brightness"), range("warm", "گرمی نور", "Warmth"), head("املا", "Spelling"), forms, check("strict", "حذف n، m و h در میخی، مانند کتیبه‌ها", "Leave out n, m and h in cuneiform, as the inscriptions do", () => name.strict, (v) => {
    name.strict = v;
    refresh();
  }));
  const wh = el("div", "wh");
  for (const [k, fa, en] of [["W", "پهنا", "Width"], ["H", "بلندا", "Height"]]) {
    const l = el("label"), s = el("span"), i = el("input");
    s.textContent = say(fa, en);
    i.type = "number";
    i.id = "n-" + k;
    i.min = 300;
    i.max = 8e3;
    i.step = 10;
    i.dir = "ltr";
    i.onchange = () => change((S) => {
      S[k] = Math.min(8e3, Math.max(300, Math.round(+i.value) || 2160));
    });
    l.append(s, i);
    wh.append(l);
  }
  P.dim.append(head("اندازهٔ تصویر (پیکسل)", "Picture size (pixels)"), chips("sizes", SIZES, (S) => `${S.W}x${S.H}`, (S, v) => {
    [S.W, S.H] = v.split("x").map(Number);
  }), wh, head("اندازهٔ نوشته", "Letter size"), range("size", "همهٔ خط‌ها", "All scripts"), range("op", "میخی", "Cuneiform"), range("av", "اوستایی", "Avestan"), range("ph", "پهلوی", "Pahlavi"), range("fa", "پارسی", "Persian"), range("en", "انگلیسی", "English"), range("space", "فاصلهٔ نشانه‌ها", "Letter spacing"), range("pad", "حاشیه", "Margin"), range("shift", "بالا و پایین", "Move up or down"));
  const save = el("button", "btn save");
  save.type = "button";
  save.id = "save";
  save.textContent = say("ذخیرهٔ فایل", "Save the file");
  save.onclick = () => saveAs(look.style.format, save);
  P.out.append(head("نوع فایل", "File type"), chips("format", [["png", "PNG", "PNG"], ["jpg", "JPG", "JPG"], ["svg", "SVG", "SVG"]], (S) => S.format, (S, v) => {
    S.format = v;
  }), head("وضوح", "Resolution"), chips("mult", [["0.5", "نصف", "Half"], ["1", "کامل", "Full"], ["2", "دو برابر", "Double"]], (S) => String(S.mult), (S, v) => {
    S.mult = +v;
  }), range("quality", "کیفیت JPG", "JPG quality"), head("چند خط یا زبان", "Several scripts or languages"), chips("files", [["one", "همه در یک تصویر", "All in one picture"], ["each", "هر کدام یک فایل", "One file for each"]], (S) => S.files, (S, v) => {
    S.files = v;
  }), save, el("p", "fine"));
  $$("#tabs button").forEach((b) => {
    b.onclick = () => {
      $$("#tabs button").forEach((x) => x.setAttribute("aria-selected", String(x === b)));
      $$(".pane").forEach((p) => {
        p.hidden = p.id !== "p-" + b.dataset.p;
      });
    };
  });
}
function syncPanel() {
  const S = look.style;
  $$(".color, .swatches").forEach((x) => x.sync());
  $$(".rng").forEach((l) => {
    const k = l.dataset.r, v = getR(k);
    l.querySelector("input").value = v;
    l.querySelector("output").textContent = Math.round(v * 10) / 10 + RANGES[k][2];
  });
  for (const k of LINES) $("r-" + k).closest(".rng").hidden = !S.scripts.includes(k) || S.scripts.length === 1;
  $("r-quality").closest(".rng").hidden = S.format !== "jpg";
  const hide = (id, on) => {
    $(id).hidden = on;
    $(id).previousElementSibling.hidden = on;
  };
  hide("mult", S.format === "svg");
  hide("files", S.scripts.length < 2);
  for (const k of ["solid", "gradient", "none"]) $("g-" + k).hidden = S.bg !== k;
  $("l-g3").hidden = !S.three;
  $("r-turn").closest(".rng").hidden = S.shape === "radial";
  for (const k of ["depth", "elev", "exposure", "warm"]) $("r-" + k).closest(".rng").hidden = S.fx === "flat";
  $("r-angle").closest(".rng").hidden = S.fx === "flat" && !S.shadow;
  $("flow").hidden = S.scripts.length < 2;
  for (const k of ["fa", "en"]) $("w-" + k).hidden = !S.scripts.includes(k);
  $("spellRow").hidden = !S.scripts.includes("fa") && !S.scripts.includes("en");
  $$(".chips").forEach((c) => c.sync?.());
  $$(".chk input").forEach((c) => c.sync?.());
  $("n-W").value = S.W;
  $("n-H").value = S.H;
  const side = Math.max(S.W, S.H) * S.mult, over = S.format !== "svg" && (side > 8192 || S.W * S.H * S.mult ** 2 > 4e7);
  $("save").disabled = over;
  $$("[data-save]").forEach((b) => {
    b.disabled = over && b.dataset.save !== "svg";
  });
  $("p-out").querySelector(".fine").textContent = over ? say("این اندازه از توان مرورگرها بیش‌تر است. وضوح یا اندازه را کم کنید.", "This is too large for browsers. Lower the resolution or the size.") : S.format === "svg" ? say("SVG در هر اندازه‌ای تیز می‌ماند.", "SVG stays sharp at any size.") : S.bg === "none" && S.format === "png" ? say("زمینهٔ این فایل شفاف است.", "This file has a clear background.") : S.bg === "none" && S.format === "jpg" ? say("JPG شفافیت ندارد. زمینه سفید می‌شود.", "JPG has no transparency. The background will be white.") : "";
}
function drawForms() {
  const box = $("forms");
  box.textContent = "";
  for (const s of ANCIENT) {
    const hits = name.words.filter((w) => w[s]).length, r = el("div", "form-row");
    r.append(el("b", "", t.s[s]));
    if (!hits) r.append(el("span", "", t.mod));
    else for (const v of [true, false]) {
      const b = el("button", "chip", v ? t.old[s] : t.now);
      b.type = "button";
      b.setAttribute("aria-pressed", String(name[s + "Old"] === v));
      b.onclick = () => {
        name[s + "Old"] = v;
        refresh();
      };
      r.append(b);
    }
    box.append(r);
  }
}

export { buildPanel, chips, drawForms, syncPanel };
