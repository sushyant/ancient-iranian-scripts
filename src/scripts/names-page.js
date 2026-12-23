// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
// Filters the cards on the page of ancient names
import { $, $$ } from '../lib/dom.js';
import { norm } from '../engine/index.js';

let script = 'all';
function filter() {
  const q = norm($('nameFind').value); let count = 0;
  for (const card of $$('.nm')) { const on = (script === 'all' || card.dataset.in.split(' ').includes(script)) && card.dataset.find.includes(q); card.hidden = !on; if (on) count++; }
  $('nameNone').hidden = count > 0;
}
$('nameFind').oninput = filter;
for (const b of $$('#nameBy button')) b.onclick = () => { script = b.dataset.v; $$('#nameBy button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); filter(); };
