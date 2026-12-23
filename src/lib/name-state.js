// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
// The name being written. It is kept in the browser, so every page knows it.
import { readName, spellings } from '../engine/index.js';

const KEY = 'ais-name';
const fresh = () => ({ text: '', words: [], nameFa: '', nameEn: '', typedFa: false, typedEn: false, strict: true, opOld: true, avOld: true, phOld: true });
export const name = fresh();

export function keepName() { try { localStorage.setItem(KEY, JSON.stringify(name)); } catch { /* private mode */ } }

/* the Persian and English spellings follow the name until the visitor types them */
export function spell() {
  const x = spellings(name.words);
  if (!name.typedFa) name.nameFa = x.fa;
  if (!name.typedEn) name.nameEn = x.en;
}
export function setName(text) {
  Object.assign(name, fresh(), { text, strict: name.strict, words: readName(text) });
  spell();
}
/* first the name in the address (?name=), then the one from the last visit, then the example */
export function loadName(example) {
  const asked = new URLSearchParams(location.search).get('name');
  if (asked) { setName(asked.slice(0, 48)); return; }
  try {
    const old = JSON.parse(localStorage.getItem(KEY)), sound = (w) => w && typeof w.src === 'string' && Array.isArray(w.slots?.c) && Array.isArray(w.slots?.v) && w.slots.v.length === w.slots.c.length + 1;
    if (old && typeof old.text === 'string' && old.words?.length && old.words.every(sound)) { for (const k in fresh()) if (typeof old[k] === typeof name[k]) name[k] = old[k]; return; }
  } catch { /* first visit or private mode */ }
  setName(example);
}
