// view-goals.js — one job: the Savings Goals page.
// 4 goals with progress rings, saved/target amounts, funded-by dates computed
// from the monthly pace, and +$25/+$50/+$100 buttons that update live.

import { HOUSEHOLD } from './data.js';
import { goalsLive, state } from './state.js';
import { money, addMonthsLabel, esc } from './format.js';
import { progressRing } from './charts.js';

export function renderGoals() {
  const goals = goalsLive();
  const totalSaved = goals.reduce((n, g) => n + g.saved, 0);
  const totalTarget = goals.reduce((n, g) => n + g.target, 0);

  const cards = goals.map((g) => {
    const monthsLeft = Math.max(0, Math.ceil((g.target - g.saved) / g.monthly));
    const fundedBy = g.saved >= g.target ? 'Funded ✓' : addMonthsLabel('Nov 2026', monthsLeft);
    const ringColor = g.saved >= g.target ? '#2e7d4f' : '#d97b29';
    return `
    <div class="goal-card">
      ${progressRing(g.saved / g.target, 120, ringColor)}
      <h3>${esc(g.name)}</h3>
      <p class="goal-note">${esc(g.note)}</p>
      <p class="goal-amounts"><b>${money(g.saved)}</b> of ${money(g.target)}</p>
      <p class="goal-meta">${money(g.target - g.saved)} to go · ${money(g.monthly)}/mo ·
        ${g.saved >= g.target ? 'fully funded' : 'funded by ' + fundedBy}</p>
      <div class="topup">
        <button class="btn small" data-goal="${esc(g.name)}" data-add="25">+$25</button>
        <button class="btn small" data-goal="${esc(g.name)}" data-add="50">+$50</button>
        <button class="btn small" data-goal="${esc(g.name)}" data-add="100">+$100</button>
      </div>
    </div>`;
  }).join('');

  return `
  <section class="page-head"><h1>Savings Goals</h1>
    <p class="lede">${money(totalSaved)} saved toward ${money(totalTarget)} across four goals.
    Every month ${money(HOUSEHOLD.savingsMoved)} moves from the ledger into these goals —
    tap a button to move a little extra right now and watch the ring fill.</p></section>
  <section class="goals-grid">${cards}</section>
  <section class="card"><h2>How the dates work</h2>
    <p>Each "funded by" date counts forward from November 2026 at that goal's monthly pace.
    Adding money now pulls the date closer — try +$100 on the laptop and see it move.
    The emergency fund is the priority: six months of essentials before the fun goals get extra.</p></section>`;
}

/** Wire the +$25/+$50/+$100 buttons after the page renders. */
export function bindGoals(root, rerender) {
  root.querySelectorAll('button[data-goal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.goal;
      state.goalTopups[name] = (state.goalTopups[name] || 0) + Number(btn.dataset.add);
      rerender();
    });
  });
}
