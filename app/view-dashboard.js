// view-dashboard.js — one job: the home page.
// Stat cards, cash-flow chart, spending donut, top categories vs budget,
// next bills, recent transactions, goal rings. All figures from state.js.

import { CASHFLOW, CATEGORIES, CATEGORY_COLORS, HOUSEHOLD } from './data.js';
import { monthTotals, spentByCategory, billsWithPaid, goalsLive, state, allTransactions } from './state.js';
import { money, pct, shortDate } from './format.js';
import { donut, cashflowBars, progressRing, hbar } from './charts.js';

export function renderDashboard() {
  const t = monthTotals();
  const byCat = spentByCategory();
  const bills = billsWithPaid();
  const goals = goalsLive();

  const statCard = (label, value, sub) => `
    <div class="stat"><span class="stat-label">${label}</span>
      <span class="stat-value">${value}</span><span class="stat-sub">${sub}</span></div>`;

  // Donut + legend, biggest categories first.
  const parts = CATEGORIES.map((c) => ({ label: c, value: byCat[c] || 0, color: CATEGORY_COLORS[c] }))
    .filter((p) => p.value > 0)
    .sort((a, b) => b.value - a.value);
  const legend = parts.map((p) => `
      <li><i style="background:${p.color}"></i>${p.label}
        <b>${money(p.value)}</b> <span>${pct(p.value / t.spent)}</span></li>`).join('');

  // Top 5 categories against their budget limits.
  const topCats = [...parts].sort((a, b) => b.value - a.value).slice(0, 5).map((p) => `
      <div class="cat-row"><span class="cat-name">${p.label}</span>
        <span class="cat-nums">${money(p.value)} of ${money(state.limits[p.label])}</span>
        ${hbar(p.value / state.limits[p.label], CATEGORY_COLORS[p.label])}</div>`).join('');

  // Next 5 bills: nearest due day in the coming cycle (today is Nov 26).
  const todayDay = 26;
  const upcoming = [...bills]
    .map((b) => ({ ...b, daysAway: ((b.dueDay - todayDay + 30) % 30) || 30 }))
    .sort((a, b) => a.daysAway - b.daysAway)
    .slice(0, 5);
  const billRows = upcoming.map((b) => `
      <li class="${b.paid ? 'paid' : ''}"><span>${b.name}</span>
        <span class="bill-when">${b.daysAway === 30 ? 'Dec ' + b.dueDay : 'in ' + b.daysAway + 'd'}</span>
        <b>${money(b.amount)}</b></li>`).join('');

  // Six most recent ledger rows.
  const recent = [...allTransactions()].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 6);
  const recentRows = recent.map((r) => `
      <li><span class="tx-date">${shortDate(r.date)}</span><span class="tx-desc">${r.desc}</span>
        <span class="tx-cat">${r.cat}</span>
        <b class="${r.amount >= 0 ? 'in' : 'out'}">${r.amount >= 0 ? '+' : '−'}${money(Math.abs(r.amount))}</b></li>`).join('');

  // Goal rings.
  const rings = goals.map((g) => `
      <div class="goal-mini">${progressRing(g.saved / g.target, 96)}
        <b>${g.name}</b><span>${money(g.saved)} of ${money(g.target)}</span></div>`).join('');

  return `
  <section class="hero">
    <div><p class="eyebrow">${HOUSEHOLD.month} · ${HOUSEHOLD.members}</p>
    <h1>Where did November go?</h1>
    <p class="lede">Every dollar in and out for ${HOUSEHOLD.name}, counted live from one
    ledger — no estimates, no placeholders. The household saved ${pct(t.savedRate)} of what it earned.</p></div>
    <div class="hero-note"><b>${money(t.left)} left</b><span>after ${money(HOUSEHOLD.savingsMoved)} moved to savings goals</span></div>
  </section>
  <section class="stats">
    ${statCard('Money in', money(t.income), '2 paydays · freelance · interest')}
    ${statCard('Money out', money(t.spent), '40 purchases + bills')}
    ${statCard('Left over', money(t.left), 'after savings moved')}
    ${statCard('Savings rate', pct(t.savedRate), 'target is 40%')}
  </section>
  <section class="grid-2">
    <div class="card wide"><h2>Cash flow — last 6 months</h2>
      <p class="card-sub">Green is money in, orange is money out, the dark line is what stayed.</p>
      ${cashflowBars(CASHFLOW)}
      <div class="legend-inline"><span><i style="background:#2e7d4f"></i>Income</span>
      <span><i style="background:#d97b29"></i>Spent</span>
      <span><i style="background:#1d4d33"></i>Saved</span></div></div>
    <div class="card"><h2>Where the money went</h2>
      <p class="card-sub">November spending by category.</p>
      <div class="donut-wrap">${donut(parts)}</div>
      <ul class="legend">${legend}</ul></div>
  </section>
  <section class="grid-2">
    <div class="card"><h2>Top categories vs budget</h2>
      <p class="card-sub">The five biggest November spends against their limits.</p>
      ${topCats}
      <p class="more-link"><a href="#/budget">Open the full Budget Planner →</a></p></div>
    <div class="card"><h2>Next bills</h2>
      <p class="card-sub">The five nearest due dates in the coming cycle.</p>
      <ul class="bill-list">${billRows}</ul>
      <p class="more-link"><a href="#/bills">See all 9 bills →</a></p></div>
  </section>
  <section class="grid-2">
    <div class="card"><h2>Latest transactions</h2>
      <p class="card-sub">The six most recent ledger entries.</p>
      <ul class="tx-list">${recentRows}</ul>
      <p class="more-link"><a href="#/transactions">Full ledger of 45 entries →</a></p></div>
    <div class="card"><h2>Savings goals</h2>
      <p class="card-sub">Four goals, funded a little every month.</p>
      <div class="rings">${rings}</div>
      <p class="more-link"><a href="#/goals">Add to a goal →</a></p></div>
  </section>`;
}
