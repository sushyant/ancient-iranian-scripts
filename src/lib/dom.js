// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
// Small helpers for the scripts in the page
export const $ = (id) => document.getElementById(id);
export const $$ = (query, root = document) => [...root.querySelectorAll(query)];
export const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
export const lang = document.documentElement.lang === 'fa' ? 'fa' : 'en';
/* the text in the language of the page */
export const say = (fa, en) => (lang === 'fa' ? fa : en);

/* small gaps in browsers from a few years ago */
for (const C of [Array, String]) if (!C.prototype.at) Object.defineProperty(C.prototype, 'at', { value(i) { return this[i < 0 ? this.length + i : i]; } });
if (!Element.prototype.replaceChildren) Element.prototype.replaceChildren = function (...a) { this.textContent = ''; this.append(...a); };
if (!Blob.prototype.arrayBuffer) Blob.prototype.arrayBuffer = function () { return new Response(this).arrayBuffer(); };
