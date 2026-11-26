// main.js — one job: routing. Read the hash, render the matching view into
// #view, mark the nav link active, and re-render when the hash changes.
// Views bind their own controls after each render.

import { renderDashboard } from './view-dashboard.js';
import { renderBudget, bindBudget } from './view-budget.js';
import { renderTransactions, bindTransactions } from './view-transactions.js';
import { renderBills, bindBills } from './view-bills.js';
import { renderGoals, bindGoals } from './view-goals.js';
import { renderTools, bindTools } from './view-tools.js';

const ROUTES = {
  '/': { render: renderDashboard, bind: null, label: 'Dashboard' },
  '/budget': { render: renderBudget, bind: bindBudget, label: 'Budget Planner' },
  '/transactions': { render: renderTransactions, bind: bindTransactions, label: 'Transactions' },
  '/bills': { render: renderBills, bind: bindBills, label: 'Bills & Subscriptions' },
  '/goals': { render: renderGoals, bind: bindGoals, label: 'Savings Goals' },
  '/tools': { render: renderTools, bind: bindTools, label: 'Money Tools' },
};

const root = document.getElementById('view');
const nav = document.getElementById('nav');

/** Render the route named by location.hash (or '/' when it names nothing). */
function renderRoute() {
  const path = location.hash.replace(/^#/, '') || '/';
  const route = ROUTES[path] || ROUTES['/'];
  root.innerHTML = route.render();
  if (route.bind) route.bind(root, renderRoute);
  nav.querySelectorAll('a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + (ROUTES[path] ? path : '/'));
  });
  document.title = 'HomeLedger — ' + route.label;
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', renderRoute);
renderRoute();
