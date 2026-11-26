// charts.js — one job: build the SVG charts (donut, bars, rings) as strings.
// Pure functions of numbers in, SVG markup out. No DOM, no state.

/** Spending donut: slices of `parts` [{label, value, color}], with a hole. */
export function donut(parts, size = 190) {
  const total = parts.reduce((n, p) => n + p.value, 0) || 1;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 8;
  const inner = r * 0.62;
  let angle = -Math.PI / 2;
  let paths = '';
  for (const p of parts) {
    const frac = p.value / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1);
    const yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0);
    const yi0 = cy + inner * Math.sin(a0);
    paths += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${p.color}"><title>${p.label}</title></path>`;
    angle = a1;
  }
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Spending by category">${paths}</svg>`;
}

/**
 * Cash-flow chart: paired income/spent bars for six months plus a savings line.
 * `rows` are {month, income, spent}; width 560, height 220.
 */
export function cashflowBars(rows, width = 560, height = 220) {
  const padL = 8;
  const padB = 24;
  const padT = 12;
  const max = Math.max(...rows.map((r) => Math.max(r.income, r.spent))) * 1.08;
  const plotH = height - padT - padB;
  const slot = (width - padL) / rows.length;
  const bw = Math.min(26, slot * 0.3);
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Income versus spending, last six months">`;
  out += `<line x1="${padL}" y1="${padT + plotH}" x2="${width}" y2="${padT + plotH}" stroke="#d8cfba" stroke-width="1"/>`;
  rows.forEach((r, i) => {
    const x = padL + i * slot + slot / 2;
    const hI = (r.income / max) * plotH;
    const hS = (r.spent / max) * plotH;
    out += `<rect x="${(x - bw - 3).toFixed(1)}" y="${(padT + plotH - hI).toFixed(1)}" width="${bw}" height="${hI.toFixed(1)}" rx="3" fill="#2e7d4f"><title>${r.month} income $${r.income.toLocaleString()}</title></rect>`;
    out += `<rect x="${(x + 3).toFixed(1)}" y="${(padT + plotH - hS).toFixed(1)}" width="${bw}" height="${hS.toFixed(1)}" rx="3" fill="#d97b29"><title>${r.month} spent $${r.spent.toLocaleString()}</title></rect>`;
    out += `<text x="${x.toFixed(1)}" y="${height - 6}" text-anchor="middle" font-size="12" fill="#6b6252">${r.month}</text>`;
  });
  // Savings line: income minus spent, as dots joined across the months.
  let pts = '';
  rows.forEach((r, i) => {
    const x = padL + i * slot + slot / 2;
    const y = padT + plotH - ((r.income - r.spent) / max) * plotH;
    pts += `${x.toFixed(1)},${y.toFixed(1)} `;
  });
  out += `<polyline points="${pts.trim()}" fill="none" stroke="#1d4d33" stroke-width="2" stroke-linejoin="round"/>`;
  rows.forEach((r, i) => {
    const x = padL + i * slot + slot / 2;
    const y = padT + plotH - ((r.income - r.spent) / max) * plotH;
    out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.5" fill="#1d4d33"><title>${r.month} saved $${(r.income - r.spent).toLocaleString()}</title></circle>`;
  });
  out += '</svg>';
  return out;
}

/** A progress ring: `frac` 0..1 filled, `size` px, with a % label in the middle. */
export function progressRing(frac, size = 110, color = '#2e7d4f') {
  const clamped = Math.max(0, Math.min(1, frac));
  const stroke = 10;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const off = c * (1 - clamped);
  const pctText = Math.round(clamped * 100) + '%';
  return `<svg viewBox="0 0 ${size} ${size}" class="ring" role="img" aria-label="${pctText} funded">
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="#e8e0cd" stroke-width="${stroke}"/>
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round"
      stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 ${size / 2} ${size / 2})"/>
    <text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle" font-size="19" font-weight="700" fill="#22301f">${pctText}</text>
  </svg>`;
}

/** A slim horizontal bar: `frac` 0..1 (over 1 allowed, shown capped with an over flag). */
export function hbar(frac, color = '#2e7d4f') {
  const shown = Math.min(1, Math.max(0, frac)) * 100;
  const over = frac > 1 ? ' over' : '';
  return `<div class="hbar${over}"><span style="width:${shown.toFixed(1)}%;background:${color}"></span></div>`;
}
