// src/lib/format.js
// Small formatting helpers shared by many screens.

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

// "2008-05-02" -> "May 2, 2008"
// The website formats dates in UTC so the day never shifts with the viewer's
// time zone. This does the same, written by hand so it behaves identically on
// every device (no dependence on the phone's language settings).
export function formatDate(value) {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
}

// percent(3, 12) -> 25 (a whole number, never divides by zero)
export function percent(done, total) {
  return total ? Math.round((done / total) * 100) : 0;
}

// "Tony Stark" -> "TS" (used on character avatars with no photo)
export function initials(name) {
  return String(name ?? '')
    .replace(/[^A-Za-z ]/g, '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}