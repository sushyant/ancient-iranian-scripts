// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
// The pages, their names in the menu, and their addresses
export const PAGES = [
  { id: '', en: 'Write a name', fa: 'نوشتن نام' },
  { id: 'old-persian', en: 'Old Persian', fa: 'میخی' },
  { id: 'avestan', en: 'Avestan', fa: 'اوستایی' },
  { id: 'pahlavi', en: 'Pahlavi', fa: 'پهلوی' },
  { id: 'names', en: 'Ancient names', fa: 'نام‌های کهن' },
  { id: 'sources', en: 'Sources', fa: 'منابع' },
];
const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
/* English is at the root, Persian under /pe/ */
export const address = (lang, id = '') => base + (lang === 'fa' ? 'pe/' : '') + (id ? id + '/' : '');
export const file = (path) => base + path;
