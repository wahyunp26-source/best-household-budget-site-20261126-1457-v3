// view-bills.js — one job: the Bills & Subscriptions page.
// 9 recurring bills with due dates, per-year cost, autopay flags and
// mark-paid toggles; totals follow what is paid and what is on autopay.

import { billsWithPaid, state, yearlyCost } from './state.js';
import { money, esc } from './format.js';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function renderBills() {
  const bills = billsWithPaid();
  const cycleTotal = bills.reduce((n, b) => n + b.amount, 0);
  const autopayTotal = bills.filter((b) => b.autopay).reduce((n, b) => n + b.amount, 0);
  const unpaidTotal = bills.filter((b) => !b.paid).reduce((n, b) => n + b.amount, 0);
  const paidCount = bills.filter((b) => b.paid).length;

  const rows = bills.map((b) => `
      <tr class="${b.paid ? 'paid' : ''}">
        <td><label class="paid-check"><input type="checkbox" data-bill="${esc(b.name)}"${b.paid ? ' checked' : ''}>
          <span>${esc(b.name)}</span></label></td>
        <td class="num">${money(b.amount)}</td>
        <td>${MONTHS[10]} ${b.dueDay}</td>
        <td>${b.freq === 'quarterly' ? 'Every 3 months' : 'Monthly'}</td>
        <td class="num">${money(yearlyCost(b))}</td>
        <td>${b.autopay ? '<span class="pill auto">Autopay</span>' : '<span class="pill manual">Manual</span>'}</td>
      </tr>`).join('');

  return `
  <section class="page-head"><h1>Bills &amp; Subscriptions</h1>
    <p class="lede">Nine recurring bills, one place. Tick a bill when it is paid — it strikes
    through and the "still to pay" total drops. Autopay bills pay themselves on their due day.</p></section>
  <section class="stats">
    <div class="stat"><span class="stat-label">Per cycle</span>
      <span class="stat-value">${money(cycleTotal)}</span><span class="stat-sub">all 9 bills together</span></div>
    <div class="stat"><span class="stat-label">On autopay</span>
      <span class="stat-value">${money(autopayTotal)}</span><span class="stat-sub">6 bills pay themselves</span></div>
    <div class="stat"><span class="stat-label">Still to pay</span>
      <span class="stat-value">${money(unpaidTotal)}</span><span class="stat-sub">${paidCount} of 9 marked paid</span></div>
    <div class="stat"><span class="stat-label">Per year</span>
      <span class="stat-value">${money(bills.reduce((n, b) => n + yearlyCost(b), 0))}</span>
      <span class="stat-sub">at current prices</span></div>
  </section>
  <section class="card"><h2>November bills</h2>
    <p class="card-sub">Car insurance is quarterly — its per-year cost is four payments, not twelve.</p>
    <div class="table-wrap"><table>
      <thead><tr><th>Bill</th><th>Amount</th><th>Due</th><th>Frequency</th><th>Per year</th><th>Payment</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    <p class="tip">Tip: the two manual bills — water and car insurance — are the ones that
    slip. Put them on autopay and the household never pays a late fee again.</p></section>`;
}

/** Wire the paid checkboxes after the page renders. */
export function bindBills(root, rerender) {
  root.querySelectorAll('input[data-bill]').forEach((box) => {
    box.addEventListener('change', () => {
      if (box.checked) state.paidBills.add(box.dataset.bill);
      else state.paidBills.delete(box.dataset.bill);
      rerender();
    });
  });
}
