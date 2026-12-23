// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
// Every page: header and side menu
import { $$ } from '../lib/dom.js';

const one = (q) => document.querySelector(q);

/* ---------- Side menu ---------- */
const drawer = one('[data-menu]'), backdrop = one('[data-menu-backdrop]'), opener = one('[data-menu-open]');
function menu(on) {
  drawer.classList.toggle('open', on); drawer.inert = !on; drawer.setAttribute('aria-hidden', String(!on)); backdrop.hidden = !on;
  document.body.classList.toggle('menu-open', on); opener.setAttribute('aria-expanded', String(on));
  if (on) drawer.querySelector('[data-menu-close]').focus();
}
opener.onclick = () => menu(true);
one('[data-menu-close]').onclick = () => { menu(false); opener.focus(); };
backdrop.onclick = () => menu(false);

/* ---------- Header ---------- */
const header = one('[data-header]');
const onScroll = () => { if (scrollY > 80) header.classList.add('scrolled'); else if (scrollY < 30) header.classList.remove('scrolled'); };
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* ---------- Copyright year: moves on every January without a new build ---------- */
const year = one('[data-year]');
year.textContent = String(Math.max(Number(year.textContent), new Date().getFullYear()));

addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; menu(false); $$('details.lang[open]').forEach((d) => { d.open = false; }); });
document.addEventListener('click', (e) => { $$('details.lang[open]').forEach((d) => { if (!d.contains(e.target)) d.open = false; }); });
