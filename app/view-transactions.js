// view-transactions.js — one job: the ledger page.
// Full table with category + type filters, live search, an add-entry form,
// delete buttons, and running in/out totals.

import { CATEGORIES } from './data.js';
import { allTransactions, state } from './state.js';
import { money, longDate, esc } from './format.js';

let filterCat = 'All';
let filterType = 'all';
let query = '';

export function renderTransactions() {
  const rows = filteredRows();
  const inTotal = rows.filter((r) => r.amount >= 0).reduce((n, r) => n + r.amount, 0);
  const outTotal = rows.filter((r) => r.amount < 0).reduce((n, r) => n + -r.amount, 0);

  const options = ['All', ...CATEGORIES].map((c) =>
    `<option value="${esc(c)}"${c === filterCat ? ' selected' : ''}>${esc(c)}</option>`).join('');

  const body = rows.map((r, i) => `
      <tr>
        <td>${longDate(r.date)}</td>
        <td>${esc(r.desc)}</td>
        <td><span class="tag">${esc(r.cat)}</span></td>
        <td class="num ${r.amount >= 0 ? 'in' : 'out'}">${r.amount >= 0 ? '+' : '−'}${money(Math.abs(r.amount))}</td>
        <td><button class="del" data-del="${i}" aria-label="Delete ${esc(r.desc)}">✕</button></td>
      </tr>`).join('');

  return `
  <section class="page-head"><h1>Transactions</h1>
    <p class="lede">Every dollar in and out, November 1–30. Filter, search, add an entry you
    forgot, or delete a mistake — the totals below follow every change.</p></section>
  <section class="card"><div class="filters">
      <label>Category <select id="f-cat">${options}</select></label>
      <label>Type <select id="f-type">
        <option value="all"${filterType === 'all' ? ' selected' : ''}>All</option>
        <option value="in"${filterType === 'in' ? ' selected' : ''}>Money in</option>
        <option value="out"${filterType === 'out' ? ' selected' : ''}>Money out</option>
      </select></label>
      <label class="search">Search <input id="f-q" type="search" placeholder="e.g. GreenMart, rent, pizza…" value="${esc(query)}"></label>
    </div>
    <div class="totals-line"><span><b>${rows.length}</b> entries shown</span>
      <span>Money in <b class="in">${money(inTotal)}</b></span>
      <span>Money out <b class="out">${money(outTotal)}</b></span>
      <span>Net <b>${money(inTotal - outTotal)}</b></span></div>
    <div class="table-wrap"><table>
      <thead><tr><th>Date</th><th>Description</th><th>Category</th><th>Amount</th><th></th></tr></thead>
      <tbody>${body || '<tr><td colspan="5" class="empty">Nothing matches those filters yet.</td></tr>'}</tbody>
    </table></div></section>
  <section class="card"><h2>Add an entry</h2>
    <form id="add-form" class="add-form">
      <label>Date <input type="date" name="date" value="2026-11-26" required></label>
      <label>Description <input type="text" name="desc" placeholder="What was it?" required></label>
      <label>Category <select name="cat">${CATEGORIES.map((c) => `<option>${c}</option>`).join('')}</select></label>
      <label>Amount ($) <input type="number" name="amount" step="0.01" min="0.01" placeholder="0.00" required></label>
      <label>Type <select name="kind"><option value="out">Money out</option><option value="in">Money in</option></select></label>
      <button type="submit" class="btn">Add entry</button>
    </form>
    <p class="tip">Added entries live in this session only — they appear in the ledger,
    the dashboard totals and the planner the moment you add them.</p></section>`;
}

function filteredRows() {
  const q = query.trim().toLowerCase();
  return allTransactions()
    .filter((r) => (filterCat === 'All' || r.cat === filterCat))
    .filter((r) => (filterType === 'all' || (filterType === 'in' ? r.amount >= 0 : r.amount < 0)))
    .filter((r) => (!q || r.desc.toLowerCase().includes(q) || r.cat.toLowerCase().includes(q)))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

/** Wire filters, search, add form and delete buttons after render. */
export function bindTransactions(root, rerender) {
  root.querySelector('#f-cat').addEventListener('change', (e) => { filterCat = e.target.value; rerender(); });
  root.querySelector('#f-type').addEventListener('change', (e) => { filterType = e.target.value; rerender(); });
  const q = root.querySelector('#f-q');
  q.addEventListener('input', () => { query = q.value; rerender(false); });
  root.querySelectorAll('button[data-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const row = filteredRows()[Number(btn.dataset.del)];
      if (state.added.includes(row)) state.added.splice(state.added.indexOf(row), 1);
      else state.voided.add(row);
      rerender();
    });
  });
  root.querySelector('#add-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const amount = Math.abs(Number(f.get('amount')) || 0);
    if (!amount) return;
    state.added.push({
      date: String(f.get('date')),
      desc: String(f.get('desc')).trim(),
      cat: String(f.get('cat')),
      amount: f.get('kind') === 'in' ? amount : -amount,
    });
    rerender();
  });
}
