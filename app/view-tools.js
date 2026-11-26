// view-tools.js — one job: the Money Tools page.
// Three live calculators: an emergency-fund planner, a "can we afford this?"
// checker, and a spending-pace projection. All update on input.

import { monthTotals } from './state.js';
import { money, pct } from './format.js';

export function renderTools() {
  const t = monthTotals();
  const dailyPace = t.spent / 26; // November 1-26, the days the ledger covers
  const projected = dailyPace * 30;

  return `
  <section class="page-head"><h1>Money Tools</h1>
    <p class="lede">Three quick calculators that use this household's real November numbers.
    Change any input and the answer updates as you type.</p></section>
  <section class="grid-2">
    <div class="card"><h2>Emergency-fund planner</h2>
      <p class="card-sub">How big should the safety net be?</p>
      <label class="tool-field">Monthly essentials ($)
        <input id="tool-essentials" type="number" min="0" step="50" value="2900"></label>
      <label class="tool-field">Months of cover
        <input id="tool-months" type="number" min="1" max="12" step="1" value="6"></label>
      <p class="tool-answer" id="tool-ef-answer"></p>
      <p class="tip">The Rivera emergency fund holds ${money(4200)} of its ${money(9000)} target —
      about ${pct(4200 / 9000)} of the way there at ${money(300)} a month.</p></div>
    <div class="card"><h2>Can we afford this?</h2>
      <p class="card-sub">A purchase against this month's surplus.</p>
      <label class="tool-field">Price of the thing ($)
        <input id="tool-price" type="number" min="0" step="10" value="450"></label>
      <label class="tool-field">Pay it off over (months)
        <input id="tool-paymonths" type="number" min="1" max="24" step="1" value="1"></label>
      <p class="tool-answer" id="tool-afford-answer"></p>
      <p class="tip">November's surplus after spending is ${money(t.income - t.spent)} —
      ${money(t.left)} of it is still free after the ${money(900)} already moved to savings goals.</p></div>
  </section>
  <section class="card"><h2>Spending-pace projection</h2>
    <p class="card-sub">Where November lands if the household keeps spending at today's pace.</p>
    <label class="tool-field">Spent so far ($) — edit it to test a scenario
      <input id="tool-spent" type="number" min="0" step="10" value="${t.spent.toFixed(2)}"></label>
    <label class="tool-field">Day of the month
      <input id="tool-day" type="number" min="1" max="30" step="1" value="26"></label>
    <p class="tool-answer" id="tool-pace-answer"></p>
    <p class="tip">At the current pace of ${money(dailyPace)} a day, November projects to
    ${money(projected)} spent — ${projected > t.income ? 'over income' : 'inside income'}.</p></section>`;
}

/** Wire the three calculators after the page renders. */
export function bindTools(root) {
  const $ = (id) => root.querySelector('#' + id);
  const num = (el) => Math.max(0, Number(el.value) || 0);

  const emergency = () => {
    const essentials = num($('tool-essentials'));
    const months = Math.max(1, Math.min(12, Number($('tool-months').value) || 6));
    const target = essentials * months;
    $('tool-ef-answer').textContent =
      `Target: ${money(target)} — ${money(essentials)} a month × ${months} months of cover. ` +
      `At ${money(300)} a month, that takes ${Math.ceil(target / 300)} months to build from zero.`;
  };
  const afford = () => {
    const t = monthTotals();
    const price = num($('tool-price'));
    const months = Math.max(1, Math.min(24, Number($('tool-paymonths').value) || 1));
    const perMonth = price / months;
    const free = t.left;
    const ok = perMonth <= free;
    $('tool-afford-answer').textContent = ok
      ? `Yes — ${money(perMonth)} a month for ${months} month${months > 1 ? 's' : ''} fits inside the ${money(free)} left over.`
      : `Not yet — ${money(perMonth)} a month is ${money(perMonth - free)} over the ${money(free)} left over. ` +
        `Stretch it to ${Math.ceil(price / free)} months, or wait for next payday.`;
  };
  const pace = () => {
    const spent = num($('tool-spent'));
    const day = Math.max(1, Math.min(30, Number($('tool-day').value) || 26));
    const projected = (spent / day) * 30;
    const t = monthTotals();
    $('tool-pace-answer').textContent =
      `Projected month-end spending: ${money(projected)} — ` +
      `${projected <= t.income ? 'inside' : 'over'} the ${money(t.income)} income, ` +
      `leaving about ${money(Math.max(0, t.income - projected))} unspent.`;
  };
  for (const [fn, ids] of [[emergency, ['tool-essentials', 'tool-months']],
    [afford, ['tool-price', 'tool-paymonths']], [pace, ['tool-spent', 'tool-day']]]) {
    ids.forEach((id) => $(id).addEventListener('input', fn));
    fn();
  }
}
