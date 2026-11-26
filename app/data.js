// HomeLedger data: the Rivera household ledger for November 2026.
// Every figure on the site is computed live from these lists, never hard-coded
// into the views. Amounts are dollars; expenses are negative, income positive.

export const HOUSEHOLD = {
  name: 'The Rivera Household',
  month: 'November 2026',
  members: 'Maya + Jon + two kids',
  // "Today" inside the demo month, used for upcoming bills and the pace tool.
  today: '2026-11-26',
  // Cash moved to savings goals during November; "left" is income - spent - this.
  savingsMoved: 900,
};

export const CATEGORIES = [
  'Groceries',
  'Dining',
  'Transport',
  'Utilities',
  'Housing',
  'Entertainment',
  'Health',
  'Shopping',
  'Subscriptions',
  'Education',
  'Misc',
];

// 45 transactions: 5 income, 40 expenses. Income $7,180.00, spent $3,935.51.
export const TRANSACTIONS = [
  { date: '2026-11-01', desc: 'Payday — Maya, Greenleaf Studio', cat: 'Income', amount: 2700.0 },
  { date: '2026-11-01', desc: 'Rent — Maple Court Apt 4B', cat: 'Housing', amount: -1500.0 },
  { date: '2026-11-02', desc: 'Weekly shop — GreenMart', cat: 'Groceries', amount: -142.35 },
  { date: '2026-11-03', desc: 'Taco Tuesday — El Camino', cat: 'Dining', amount: -48.6 },
  { date: '2026-11-04', desc: 'Fuel — Shell', cat: 'Transport', amount: -52.0 },
  { date: '2026-11-05', desc: 'Electric — City Power', cat: 'Utilities', amount: -96.4 },
  { date: '2026-11-05', desc: 'Stream bundle — movies', cat: 'Subscriptions', amount: -15.99 },
  { date: '2026-11-06', desc: "Renter's insurance", cat: 'Housing', amount: -100.0 },
  { date: '2026-11-07', desc: 'Weekly shop — GreenMart', cat: 'Groceries', amount: -118.2 },
  { date: '2026-11-07', desc: 'Movie night — Cineplex', cat: 'Entertainment', amount: -24.99 },
  { date: '2026-11-08', desc: 'Freelance — brand illustrations', cat: 'Income', amount: 860.0 },
  { date: '2026-11-08', desc: 'Pharmacy — GreenCross', cat: 'Health', amount: -45.0 },
  { date: '2026-11-09', desc: 'Pizza night — Forno', cat: 'Dining', amount: -72.4 },
  { date: '2026-11-10', desc: 'Water — City Water', cat: 'Utilities', amount: -58.25 },
  { date: '2026-11-10', desc: "Kids' winter jackets", cat: 'Shopping', amount: -54.25 },
  { date: '2026-11-11', desc: 'Fuel — Shell', cat: 'Transport', amount: -68.5 },
  { date: '2026-11-11', desc: 'Online course — Python for Maya', cat: 'Education', amount: -79.0 },
  { date: '2026-11-12', desc: 'Internet — FiberLink', cat: 'Utilities', amount: -74.99 },
  { date: '2026-11-12', desc: 'Music — WaveTunes', cat: 'Subscriptions', amount: -12.99 },
  { date: '2026-11-13', desc: 'Weekly shop — GreenMart', cat: 'Groceries', amount: -96.75 },
  { date: '2026-11-14', desc: 'Coffee + pastries — Bean House', cat: 'Dining', amount: -35.15 },
  { date: '2026-11-14', desc: 'Birthday gift — Aunt Rosa', cat: 'Misc', amount: -42.33 },
  { date: '2026-11-15', desc: 'Payday — Maya, Greenleaf Studio', cat: 'Income', amount: 2700.0 },
  { date: '2026-11-15', desc: 'Board game — The Dice Box', cat: 'Entertainment', amount: -18.5 },
  { date: '2026-11-16', desc: 'Metro card top-up', cat: 'Transport', amount: -41.3 },
  { date: '2026-11-16', desc: 'Kitchen towels + storage', cat: 'Shopping', amount: -41.66 },
  { date: '2026-11-17', desc: 'Dentist check-up — Dr. Alvarez', cat: 'Health', amount: -62.75 },
  { date: '2026-11-19', desc: 'Concert tickets — The Ferns', cat: 'Entertainment', amount: -62.0 },
  { date: '2026-11-19', desc: 'Cloud storage family plan', cat: 'Subscriptions', amount: -9.99 },
  { date: '2026-11-20', desc: 'Weekly shop — GreenMart', cat: 'Groceries', amount: -134.6 },
  { date: '2026-11-21', desc: 'Dinner out — Saffron Kitchen', cat: 'Dining', amount: -89.9 },
  { date: '2026-11-21', desc: 'New running shoes', cat: 'Shopping', amount: -38.42 },
  { date: '2026-11-22', desc: 'Freelance — wedding invitations', cat: 'Income', amount: 620.0 },
  { date: '2026-11-23', desc: 'Car service — oil + filter', cat: 'Transport', amount: -84.0 },
  { date: '2026-11-23', desc: "Kids' workbooks", cat: 'Education', amount: -50.0 },
  { date: '2026-11-24', desc: 'Heating gas — NorthGas', cat: 'Utilities', amount: -88.95 },
  { date: '2026-11-25', desc: 'Vitamins + first aid', cat: 'Health', amount: -35.0 },
  { date: '2026-11-26', desc: 'Streaming movie rental', cat: 'Entertainment', amount: -58.71 },
  { date: '2026-11-26', desc: 'Photo book app — annual plan', cat: 'Subscriptions', amount: -47.97 },
  { date: '2026-11-27', desc: 'Thanksgiving shop — GreenMart', cat: 'Groceries', amount: -148.5 },
  { date: '2026-11-27', desc: 'Pet food + treats', cat: 'Misc', amount: -43.25 },
  { date: '2026-11-28', desc: 'Lunch — Noodle Bar', cat: 'Dining', amount: -66.8 },
  { date: '2026-11-28', desc: 'Gift wrap + cards', cat: 'Shopping', amount: -34.57 },
  { date: '2026-11-29', desc: 'Parking — downtown', cat: 'Transport', amount: -40.5 },
  { date: '2026-11-30', desc: 'Bank interest + card cashback', cat: 'Income', amount: 300.0 },
];

// Monthly limits the planner starts with. Utilities is the one over budget:
// spent $318.59 against a $300 limit.
export const BUDGET_LIMITS = {
  Groceries: 700,
  Dining: 350,
  Transport: 320,
  Utilities: 300,
  Housing: 1600,
  Entertainment: 200,
  Health: 180,
  Shopping: 220,
  Subscriptions: 100,
  Education: 150,
  Misc: 120,
};

// 50/30/20 grouping used by the planner's split bars.
export const SPLIT_GROUPS = {
  Needs: ['Housing', 'Groceries', 'Utilities', 'Transport', 'Health', 'Education'],
  Wants: ['Dining', 'Entertainment', 'Shopping', 'Subscriptions', 'Misc'],
};

// 9 recurring bills. Cycle total $2,264.08; autopay total $1,878.48.
export const BILLS = [
  { name: 'Rent — Maple Court Apt 4B', amount: 1500.0, dueDay: 1, freq: 'monthly', autopay: true },
  { name: 'Gym — Riverside Fitness', amount: 42.0, dueDay: 3, freq: 'monthly', autopay: false },
  { name: 'Streaming bundle', amount: 57.09, dueDay: 5, freq: 'monthly', autopay: true },
  { name: 'Internet — FiberLink', amount: 74.99, dueDay: 8, freq: 'monthly', autopay: true },
  { name: 'Electric — City Power', amount: 96.4, dueDay: 12, freq: 'monthly', autopay: true },
  { name: 'Mobile — two lines', amount: 112.0, dueDay: 15, freq: 'monthly', autopay: true },
  { name: 'Water — City Water', amount: 58.25, dueDay: 18, freq: 'monthly', autopay: false },
  { name: 'Car insurance', amount: 285.35, dueDay: 20, freq: 'quarterly', autopay: false },
  { name: 'Cloud + software', amount: 38.0, dueDay: 25, freq: 'monthly', autopay: true },
];

// 4 savings goals. fundedBy is computed from the monthly pace in the view.
export const GOALS = [
  { name: 'Emergency fund', saved: 4200, target: 9000, monthly: 300, note: 'Six months of essentials' },
  { name: 'Family vacation — Bali', saved: 1250, target: 2500, monthly: 150, note: 'Flights + a week by the sea' },
  { name: 'New laptop for Maya', saved: 640, target: 1200, monthly: 80, note: 'For freelance illustration work' },
  { name: 'Home deposit', saved: 3800, target: 15000, monthly: 400, note: 'A place of our own one day' },
];

// Six months of income vs spending for the dashboard cash-flow chart.
export const CASHFLOW = [
  { month: 'Jun', income: 6900, spent: 4100 },
  { month: 'Jul', income: 7050, spent: 3850 },
  { month: 'Aug', income: 7180, spent: 4020 },
  { month: 'Sep', income: 6950, spent: 3780 },
  { month: 'Oct', income: 7100, spent: 3900 },
  { month: 'Nov', income: 7180, spent: 3935.51 },
];

// One colour per category, used by the donut and the planner bars.
export const CATEGORY_COLORS = {
  Groceries: '#2e7d4f',
  Dining: '#d97b29',
  Transport: '#3a7ca5',
  Utilities: '#7a5fb0',
  Housing: '#1d4d33',
  Entertainment: '#c94f6d',
  Health: '#4fa8a0',
  Shopping: '#b0893c',
  Subscriptions: '#6b7fa3',
  Education: '#8a6d3b',
  Misc: '#8a8f98',
};
