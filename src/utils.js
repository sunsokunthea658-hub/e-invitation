const KM_DIGITS = ['០', '១', '២', '៣', '៤', '៥', '៦', '៧', '៨', '៩'];

// Convert digits to Khmer numerals when the language is Khmer.
export const num = (value, lang) =>
  lang === 'km' ? String(value).replace(/\d/g, (d) => KM_DIGITS[d]) : String(value);

const MONTHS = {
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  km: ['មករា', 'កុម្ភៈ', 'មីនា', 'មេសា', 'ឧសភា', 'មិថុនា', 'កក្កដា', 'សីហា', 'កញ្ញា', 'តុលា', 'វិច្ឆិកា', 'ធ្នូ'],
};

const WEEKDAYS = {
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  km: ['អាទិត្យ', 'ច័ន្ទ', 'អង្គារ', 'ពុធ', 'ព្រហស្បតិ៍', 'សុក្រ', 'សៅរ៍'],
};

// Always read the date in Cambodia time (UTC+7), whatever the visitor's time zone is.
const cambodiaParts = (iso) => {
  const d = new Date(new Date(iso).getTime() + 7 * 3600 * 1000);
  return { y: d.getUTCFullYear(), m: d.getUTCMonth(), d: d.getUTCDate(), w: d.getUTCDay() };
};

export const formatDate = (iso, lang) => {
  const p = cambodiaParts(iso);
  if (lang === 'km') {
    return `ថ្ងៃ${WEEKDAYS.km[p.w]} ទី${num(p.d, 'km')} ខែ${MONTHS.km[p.m]} ឆ្នាំ${num(p.y, 'km')}`;
  }
  return `${WEEKDAYS.en[p.w]}, ${MONTHS.en[p.m]} ${p.d}, ${p.y}`;
};

// The address of the invitation. `base` is your real website address (siteUrl in config.js);
// if it is empty, the address of the page that is open right now is used.
// If a guest name is given it is added as ?guest=Name, so the cover shows that name.
export const inviteLink = (guest = '', base = '') => {
  const u = new URL(base || window.location.href);
  u.hash = '';
  u.search = '';
  if (guest.trim()) u.searchParams.set('guest', guest.trim());
  return u.toString();
};

// Temporary placeholder picture (SVG) so the page looks complete before you add real photos.
export const placeholder = (label, w, h, hue) => {
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'>` +
    `<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>` +
    `<stop offset='0' stop-color='hsl(${hue},55%,82%)'/>` +
    `<stop offset='1' stop-color='hsl(${(hue + 30) % 360},45%,66%)'/></linearGradient></defs>` +
    `<rect width='100%' height='100%' fill='url(#g)'/>` +
    `<text x='50%' y='50%' text-anchor='middle' dominant-baseline='middle' ` +
    `font-family='Georgia,serif' font-size='${Math.round(w / 12)}' fill='rgba(255,255,255,.92)'>${label}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};
