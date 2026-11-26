# HomeLedger — Household Budget Site

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/wahyunp26-source/best-household-budget-site-20261126-1457-v3/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/wahyunp26-source/best-household-budget-site-20261126-1457-v3/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

A working household budget site for the Rivera household, November 2026 — built for the
[make.fun bounty](https://make.fun/bounty/best-household-budget-site-20261126-1457).
It runs offline in a browser from its own static files, on desktop and on a phone.

## What it does

- **Dashboard** — income $7,180.00, spent $3,935.51, left $2,344.49, savings rate 45.2%,
  a 6-month cash-flow chart, a spending donut, top categories vs budget, next bills,
  recent transactions and savings-goal rings.
- **Budget Planner** — 11 categories with editable monthly limits, an over-budget alert
  (Utilities $318.59 vs a $300 limit) and 50/30/20 split bars that recalculate live.
- **Transactions** — the full 45-entry ledger with category + type filters, live search,
  an add-entry form and delete buttons, with running in/out totals.
- **Bills & Subscriptions** — 9 recurring bills ($2,264.08 per cycle, $1,878.48 on autopay),
  per-year costs, and mark-paid toggles that strike bills through.
- **Savings Goals** — 4 goals with progress rings, funded-by dates and +$25/+$50/+$100 buttons.
- **Money Tools** — emergency-fund planner, "can we afford this?" checker and a
  spending-pace projection, all live on input.

Every figure is computed in the browser from one ledger in `app/data.js` — nothing is
hard-coded into the views and nothing is fetched over the network.

## Run it

```sh
node serve.ts          # preview at http://localhost:8080
```

## Hand it in

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts   # copies app/ + screenshots/, writes out/dossier.json
```
