// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
// Pages about the scripts: shows the chosen sign large
import { $$, el } from '../lib/dom.js';
import { signSvg } from '../lib/signs.js';

const big = document.querySelector('.big');
for (const cell of $$('.cell[data-code]')) cell.onclick = () => {
  $$('.cell[aria-pressed=true]').forEach((x) => x.setAttribute('aria-pressed', 'false')); cell.setAttribute('aria-pressed', 'true');
  const code = Number(cell.dataset.code), text = el('div'); text.append(el('b', '', cell.dataset.label), el('bdi', '', 'U+' + code.toString(16).toUpperCase()));
  big.innerHTML = signSvg(code); big.append(text);
};
