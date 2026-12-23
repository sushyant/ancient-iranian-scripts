// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
// The same letters without a usable graphics chip. Loads public/processor.js when it is needed.
const FILE = (document.documentElement.dataset.base || "/") + "processor.js";

const Plain = (() => {
  let cv, team = null, serial = 0;
  const cores = Math.max(1, Math.min(6, (navigator.hardwareConcurrency || 2) - 1));
  const script = () => new Promise((ok, no) => {
    if (window.SOFT) return ok();
    const s = document.createElement("script");
    s.src = FILE;
    s.onload = ok;
    s.onerror = () => no(new Error("load"));
    document.head.append(s);
  });
  const page = () => ({ send: (m) => script().then(() => new Promise((f) => setTimeout(f, 0))).then(() => SOFT.strip(m)) });
  const worker = () => new Promise((done) => {
    let w;
    const late = setTimeout(() => fail(), 8e3), fail = () => {
      if (w) w.terminate();
      done(null);
    };
    try {
      w = new Worker(FILE);
    } catch (e) {
      return done(null);
    }
    const wait = new Map();
    w.onerror = (e) => {
      var _a;
      (_a = e.preventDefault) == null ? void 0 : _a.call(e);
      wait.forEach(([, no]) => no(new Error("worker")));
      fail();
    };
    w.onmessage = (e) => {
      const p = wait.get(e.data.id);
      if (!p) return;
      wait.delete(e.data.id);
      if (e.data.bad) p[1](new Error(e.data.bad));
      else p[0](e.data.out);
    };
    const send = (m) => new Promise((ok, no) => {
      const id = ++serial;
      wait.set(id, [ok, no]);
      w.postMessage({ ...m, id }, m.A ? [m.A] : []);
    });
    send({ W: 0, H: 0, rows: 0, a: 0, b: 0, u: new Float32Array(1), key: "?" }).then(() => {
      clearTimeout(late);
      done({ send });
    }, fail);
  });
  const gather = () => team || (team = Promise.all(Array.from({ length: cores }, worker)).then((l) => {
    l = l.filter(Boolean);
    return l.length ? l : [page()];
  }));
  let last = "", queue = Promise.resolve();
  const draw = (W, H, mask, q, onlyLight) => queue = queue.catch(() => {
  }).then(() => work(W, H, mask, q, onlyLight));
  async function work(W, H, mask, q, onlyLight) {
    const all = await gather(), m = Math.min(W, H), n = Math.max(all.length, Math.ceil(W * H / 16e5)), edge = Math.ceil(m * 0.09), key = [W, H, n, edge, onlyLight ? last.split("|")[1] : ++serial].join("|"), keep = onlyLight && key === last && n === all.length;
    last = key;
    const u = Float32Array.from([W, H, 0, q.depth, q.unit, q.fx, ...q.c, q.angle, q.elev, q.exposure, q.warm]);
    if (!cv) cv = document.createElement("canvas");
    if (cv.width !== W || cv.height !== H) {
      cv.width = W;
      cv.height = H;
    }
    const x = cv.getContext("2d"), src = mask.getContext("2d"), at = (i) => Math.round(H * i / n);
    let next = 0;
    const one = async (hand, i) => {
      const a = at(i), b = at(i + 1), top = Math.max(0, a - edge), rows = Math.min(H, b + edge) - top, un = u.slice(), msg = { W, H, a, b, top, rows, u: un, key: key + "|" + i };
      un[2] = top;
      const cut = () => src.getImageData(0, top, W, rows).data.buffer;
      if (!keep) msg.A = cut();
      let out = await hand.send(msg);
      if (!out) {
        msg.A = cut();
        out = await hand.send(msg);
      }
      x.putImageData(new ImageData(new Uint8ClampedArray(out), W, b - a), 0, a);
    };
    await Promise.all(all.map(async (hand, k) => {
      if (n === all.length) return one(hand, k);
      while (next < n) await one(hand, next++);
    }));
    return cv;
  }
  return { draw, max: () => 8192 };
})();

export { Plain };
