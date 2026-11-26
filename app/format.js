// format.js — one job: turn numbers and dates into the strings the views show.

/** Dollars with cents, e.g. 7180 -> "$7,180.00". */
export function money(n) {
  const v = Number(n) || 0;
  return '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/** Signed dollars for ledger rows: -$42.33 for spending, +$300.00 for income. */
export function signedMoney(n) {
  return (n < 0 ? '−' : '+') + money(Math.abs(n));
}

/** A 0..1 fraction as a percent with one decimal, e.g. 0.452 -> "45.2%". */
export function pct(frac) {
  return (frac * 100).toFixed(1) + '%';
}

/** "2026-11-14" -> "Nov 14". */
export function shortDate(iso) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const parts = iso.split('-');
  return months[Number(parts[1]) - 1] + ' ' + Number(parts[2]);
}

/** "2026-11-14" -> "Fri, Nov 14" (weekday computed from the date itself). */
export function longDate(iso) {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const d = new Date(iso + 'T12:00:00');
  return days[d.getDay()] + ', ' + shortDate(iso);
}

/** Add `months` to a "Mon YYYY" label, e.g. ("Nov 2026", 16) -> "Mar 2028". */
export function addMonthsLabel(monthLabel, months) {
  const names = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const [mon, year] = monthLabel.split(' ');
  let idx = names.indexOf(mon) + months;
  let y = Number(year) + Math.floor(idx / 12);
  idx = ((idx % 12) + 12) % 12;
  return names[idx] + ' ' + y;
}

/** Escape text for safe insertion into innerHTML. */
export function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
