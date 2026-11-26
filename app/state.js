// state.js — one job: the household's live, in-memory state.
// Everything the site shows is derived from data.js plus these small edits
// the household makes while using it (added entries, paid bills, goal top-ups,
// changed budget limits). Nothing is persisted: the demo resets on reload.

import { TRANSACTIONS, BILLS, GOALS, BUDGET_LIMITS } from './data.js';

export const state = {
  // Extra ledger rows the household adds on the Transactions page.
  added: [],
  // Original ledger rows the household deleted, by object identity.
  voided: new Set(),
  // Bill names marked paid on the Bills page.
  paidBills: new Set(),
  // Extra dollars added to each goal on the Goals page, by goal name.
  goalTopups: {},
  // Budget limits as edited on the Planner page (starts as the data file's).
  limits: { ...BUDGET_LIMITS },
};

/** All ledger rows: the month's 45 minus any voided, plus anything added. */
export function allTransactions() {
  return [...TRANSACTIONS.filter((t) => !state.voided.has(t)), ...state.added];
}

/** Total income, total spent (positive), and what is left after savings. */
export function monthTotals() {
  let income = 0;
  let spent = 0;
  for (const t of allTransactions()) {
    if (t.amount >= 0) income += t.amount;
    else spent += -t.amount;
  }
  return { income, spent, left: income - spent - 900, savedRate: income > 0 ? (income - spent) / income : 0 };
}

/** Dollars spent per category, in CATEGORIES order (zero where nothing). */
export function spentByCategory() {
  const out = {};
  for (const t of allTransactions()) {
    if (t.amount < 0) out[t.cat] = (out[t.cat] || 0) + -t.amount;
  }
  return out;
}

/** Bills with their live paid flag attached. */
export function billsWithPaid() {
  return BILLS.map((b) => ({ ...b, paid: state.paidBills.has(b.name) }));
}

/** Goals with live saved amounts (base saved + top-ups). */
export function goalsLive() {
  return GOALS.map((g) => ({ ...g, saved: g.saved + (state.goalTopups[g.name] || 0) }));
}

/** Per-year cost of a bill from its frequency. */
export function yearlyCost(bill) {
  if (bill.freq === 'quarterly') return bill.amount * 4;
  if (bill.freq === 'annual') return bill.amount;
  return bill.amount * 12;
}
