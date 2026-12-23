// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
// PNG, JPG, SVG and ZIP. The author is named in the details of every file.
import { dark, pale } from "./colours.js";
import { ends, stops } from "./background.js";
import { areaOf, render } from "./draw.js";
import { arrange } from "./layout.js";
import { fxDef } from "./vector-effects.js";

const SIGN_NAME = "Sushyant John Watkinson", SIGN_SITE = "sushyant.com";
const XMP = `<?xpacket begin="\uFEFF" id="W5M0MpCehiHzreSzNTczkc9d"?><x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"><rdf:Description rdf:about="" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:photoshop="http://ns.adobe.com/photoshop/1.0/" xmlns:xmpRights="http://ns.adobe.com/xap/1.0/rights/" photoshop:Credit="${SIGN_NAME}" photoshop:Source="https://${SIGN_SITE}" xmpRights:WebStatement="https://${SIGN_SITE}"><dc:creator><rdf:Seq><rdf:li>${SIGN_NAME}</rdf:li></rdf:Seq></dc:creator><dc:rights><rdf:Alt><rdf:li xml:lang="x-default">${SIGN_NAME}, https://${SIGN_SITE}</rdf:li></rdf:Alt></dc:rights></rdf:Description></rdf:RDF></x:xmpmeta><?xpacket end="w"?>`;
const bytes = (s) => new TextEncoder().encode(s);
const join = (a) => {
  const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0));
  let i = 0;
  for (const x of a) {
    o.set(x, i);
    i += x.length;
  }
  return o;
};
let crcTable;
const crc = (b) => {
  crcTable || (crcTable = Array.from({ length: 256 }, (_, n) => {
    for (let k = 0; k < 8; k++) n = n & 1 ? 3988292384 ^ n >>> 1 : n >>> 1;
    return n >>> 0;
  }));
  let c = 4294967295;
  for (const x of b) c = crcTable[(c ^ x) & 255] ^ c >>> 8;
  return (c ^ 4294967295) >>> 0;
};
const u32 = (n) => new Uint8Array([n >>> 24, n >>> 16 & 255, n >>> 8 & 255, n & 255]);
function signPng(b) {
  const chunk = (type, data) => {
    const body = join([bytes(type), data]);
    return join([u32(data.length), body, u32(crc(body))]);
  }, z = new Uint8Array(1), txt = (k, v) => chunk("tEXt", join([bytes(k), z, bytes(v)]));
  return join([b.slice(0, 33), txt("Author", SIGN_NAME), txt("Copyright", `${SIGN_NAME}, https://${SIGN_SITE}`), txt("Source", `https://${SIGN_SITE}`), chunk("iTXt", join([bytes("XML:com.adobe.xmp"), new Uint8Array(5), bytes(XMP)])), b.slice(33)]);
}
function signJpg(b) {
  const seg = (m, d) => join([new Uint8Array([255, m, d.length + 2 >> 8, d.length + 2 & 255]), d]);
  return join([b.slice(0, 2), seg(225, join([bytes("http://ns.adobe.com/xap/1.0/\0"), bytes(XMP)])), seg(254, bytes(`${SIGN_NAME} | https://${SIGN_SITE}`)), b.slice(2)]);
}
async function signedBlob(cv, type, quality) {
  const raw = await new Promise((r) => cv.toBlob(r, type === "jpg" ? "image/jpeg" : "image/png", quality));
  if (!raw) throw new Error("memory");
  const b = new Uint8Array(await raw.arrayBuffer());
  return new Blob([type === "jpg" ? signJpg(b) : signPng(b)], { type: type === "jpg" ? "image/jpeg" : "image/png" });
}
const copyOf = (cv) => {
  const c = document.createElement("canvas");
  c.width = cv.width;
  c.height = cv.height;
  return [c, c.getContext("2d")];
};
/* phones limit the size of one picture; find out before starting */
function fits(W, H) {
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const x = c.getContext("2d");
  let ok = false;
  if (x) {
    x.fillRect(W - 1, H - 1, 1, 1);
    try {
      ok = x.getImageData(W - 1, H - 1, 1, 1).data[3] > 0;
    } catch (e) {
    }
  }
  c.width = c.height = 1;
  if (!ok) throw new Error("size");
}
async function makeFile(S, name, type) {
  const W = Math.round(S.W * S.mult), H = Math.round(S.H * S.mult);
  if (type !== "svg") {
    fits(W, H);
    const c = await render(S, name, W, H, (cv) => {
      const [c2, x] = copyOf(cv);
      if (type === "jpg") {
        x.fillStyle = "#fff";
        x.fillRect(0, 0, W, H);
      }
      x.drawImage(cv, 0, 0);
      return c2;
    });
    return signedBlob(c, type, S.quality / 100);
  }
  /* SVG: pure vector, background included */
  const L = arrange(S, name, areaOf(W, H), W, H), metal = S.fx === "metal", c3 = S.ink, fd = fxDef(S.fx === "flat" ? "flat" : "raise", "w", S, Math.max(L.unit, 1), W, H);
  let pic = "", shade = "";
  if (S.bg === "gradient") {
    const l = stops(S).map((c, i, a) => `<stop offset="${i / (a.length - 1)}" stop-color="${c}"/>`).join(""), e = ends(S, W, H).map((v) => v.toFixed(1));
    shade = S.shape === "radial" ? `<radialGradient id="b" gradientUnits="userSpaceOnUse" cx="${W / 2}" cy="${H / 2}" r="${(Math.hypot(W, H) / 2).toFixed(1)}">${l}</radialGradient>` : `<linearGradient id="b" gradientUnits="userSpaceOnUse" x1="${e[0]}" y1="${e[1]}" x2="${e[2]}" y2="${e[3]}">${l}</linearGradient>`;
  }
  if (S.bg !== "none") pic = `<rect width="${W}" height="${H}" fill="${S.bg === "solid" ? S.b[0] : "url(#b)"}"/>`;
  const gold = metal ? `<linearGradient id="g" x1="0" y1="0" x2=".2" y2="1"><stop offset="0" stop-color="${pale(c3, 0.45)}"/><stop offset=".45" stop-color="${c3}"/><stop offset=".6" stop-color="${dark(c3, 0.35)}"/><stop offset="1" stop-color="${pale(c3, 0.15)}"/></linearGradient>` : "";
  const n = (v) => Math.round(v * 100) / 100, svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<!-- ${SIGN_NAME} | https://${SIGN_SITE} -->
<metadata><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns:dc="http://purl.org/dc/elements/1.1/"><rdf:Description rdf:about=""><dc:creator>${SIGN_NAME}</dc:creator><dc:rights>${SIGN_NAME}, https://${SIGN_SITE}</dc:rights><dc:source>https://${SIGN_SITE}</dc:source></rdf:Description></rdf:RDF></metadata>
<defs>${shade}${gold}${fd}</defs>${pic}
<g fill="${metal ? "url(#g)" : c3}"${fd ? ' filter="url(#wf)"' : ""}>${L.items.filter((g) => g.d).map((g) => `<path transform="translate(${n(g.x)} ${n(g.y)}) scale(${g.s.toFixed(5)} ${(-g.s).toFixed(5)})" d="${g.d}"/>`).join("")}</g>
</svg>`;
  return new Blob([svg], { type: "image/svg+xml" });
}
/* several files in one ZIP, stored without compression */
async function zip(files) {
  const le = (n, k) => Uint8Array.from({ length: k }, (_, i) => n / 2 ** (8 * i) & 255), parts = [], dir = [];
  let at = 0;
  for (const [name, blob] of files) {
    const d = new Uint8Array(await blob.arrayBuffer()), nm = bytes(name), h = join([le(20, 2), le(2048, 2), le(0, 2), le(0, 2), le(23585, 2), le(crc(d), 4), le(d.length, 4), le(d.length, 4), le(nm.length, 2), le(0, 2)]), local = join([le(67324752, 4), h, nm]);
    parts.push(local, d);
    dir.push(join([le(33639248, 4), le(20, 2), h, le(0, 2), le(0, 2), le(0, 2), le(0, 4), le(at, 4), nm]));
    at += local.length + d.length;
  }
  const note = bytes(`${SIGN_NAME} | https://${SIGN_SITE}`), cd = join(dir);
  return new Blob([...parts, cd, le(101010256, 4), le(0, 4), le(dir.length, 2), le(dir.length, 2), le(cd.length, 4), le(at, 4), le(note.length, 2), note], { type: "application/zip" });
}

export { makeFile, zip };
