// view-budget.js — one job: the Budget Planner page.
// 11 categories with editable monthly limits, spent vs limit bars, one
// over-budget alert, and 50/30/20 split bars that recalculate live.

import { CATEGORIES, CATEGORY_COLORS, SPLIT_GROUPS } from './data.js';
import { monthTotals, spentByCategory, state } from './state.js';
import { money, pct, esc } from './format.js';
import { hbar } from './charts.js';

export function renderBudget() {
  const byCat = spentByCategory();
  const t = monthTotals();

  // Over-budget alert: any category whose spent beats its limit.
  const over = CATEGORIES.filter((c) => (byCat[c] || 0) > state.limits[c]);
  const alert = over.length
    ? `<div class="alert" role="alert"><b>⚠ Over budget:</b> ${over
        .map((c) => `${c} is ${money((byCat[c] || 0) - state.limits[c])} over its ${money(state.limits[c])} limit`)
        .join('; ')}. Move money from a category with room to spare, or raise the limit.</div>`
    : '';

  const rows = CATEGORIES.map((c) => {
    const spent = byCat[c] || 0;
    const limit = state.limits[c];
    const left = limit - spent;
    const isOver = spent > limit;
    return `
    <div class="budget-row${isOver ? ' over' : ''}" data-cat="${esc(c)}">
      <span class="dot" style="background:${CATEGORY_COLORS[c]}"></span>
      <span class="budget-name">${c}</span>
      <label class="limit-edit">$<input type="number" min="0" step="5" value="${limit}"
        data-limit-for="${esc(c)}" aria-label="${esc(c)} monthly limit"></label>
      <span class="budget-spent">${money(spent)} spent</span>
      <span class="budget-left ${isOver ? 'neg' : ''}">${isOver ? money(-left) + ' over' : money(left) + ' left'}</span>
      ${hbar(spent / limit, isOver ? '#c0392b' : CATEGORY_COLORS[c])}
    </div>`;
  }).join('');

  const totalLimit = CATEGORIES.reduce((n, c) => n + state.limits[c], 0);

  // 50/30/20 split: rule vs plan (limits) vs actual (spent + unspent income).
  const groupSum = (names, source) => names.reduce((n, c) => n + (source[c] || 0), 0);
  const planNeeds = groupSum(SPLIT_GROUPS.Needs, state.limits);
  const planWants = groupSum(SPLIT_GROUPS.Wants, state.limits);
  const planSave = t.income - totalLimit;
  const actNeeds = groupSum(SPLIT_GROUPS.Needs, byCat);
  const actWants = groupSum(SPLIT_GROUPS.Wants, byCat);
  const actSave = t.income - t.spent;
  const splitRow = (label, rule, plan, actual) => `
    <div class="split-row"><span>${label}</span>
      <div class="split-bars">
        <div class="split-bar"><i style="width:${rule}%;background:#8a8f98"></i></div>
        <div class="split-bar"><i style="width:${(plan / t.income) * 100}%;background:#2e7d4f"></i></div>
        <div class="split-bar"><i style="width:${(actual / t.income) * 100}%;background:#d97b29"></i></div>
      </div>
      <span class="split-nums">rule ${rule}% · plan ${pct(plan / t.income)} · actual ${pct(actual / t.income)}</span>
    </div>`;

  return `
  <section class="page-head"><h1>Budget Planner</h1>
    <p class="lede">Set a monthly limit per category. The bars and the 50/30/20 split update
    the moment a limit changes — try raising Utilities to $330 and watch the alert clear.</p></section>
  ${alert}
  <section class="card"><h2>November limits</h2>
    <p class="card-sub">Total planned: <b>${money(totalLimit)}</b> of ${money(t.income)} income.
    Spent so far: <b>${money(t.spent)}</b>.</p>
    <div class="budget-list">${rows}</div></section>
  <section class="card"><h2>The 50 / 30 / 20 rule</h2>
    <p class="card-sub">Needs 50% · Wants 30% · Savings 20% — grey is the rule, green is the
    plan, orange is what actually happened this month.</p>
    <div class="split">
      ${splitRow('Needs', 50, planNeeds, actNeeds)}
      ${splitRow('Wants', 30, planWants, actWants)}
      ${splitRow('Savings', 20, planSave, actSave)}
    </div>
    <p class="tip">This household beats the rule on savings (${pct(actSave / t.income)} saved) and
    underspends on wants (${pct(actWants / t.income)}). The squeeze is Utilities — one bill over its limit.</p>
  </section>`;
}

/** Wire the limit inputs after the page renders: edit -> re-render in place. */
export function bindBudget(root, rerender) {
  root.querySelectorAll('input[data-limit-for]').forEach((input) => {
    input.addEventListener('change', () => {
      const v = Math.max(0, Number(input.value) || 0);
      state.limits[input.dataset.limitFor] = v;
      rerender();
    });
  });
}
