// starter data, all amounts are INR for one month
export const expenses = [
  { id: 1, category: "food", amount: 450 },
  { id: 2, category: "travel", amount: 1200 },
  { id: 3, category: "shopping", amount: 2500 },
  { id: 4, category: "food", amount: 800 },
  { id: 5, category: "entertainment", amount: 1500 },
  { id: 6, category: "travel", amount: 600 },
  { id: 7, category: "food", amount: 950 },
  { id: 8, category: "shopping", amount: 3000 },
  { id: 9, category: "utilities", amount: 1800 },
  { id: 10, category: "entertainment", amount: 700 }
];

export const monthlyBudget = 20000;

// all calculations are done here in JS, not by the LLM

export function getTotalExpenses() {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  return { currency: "INR", total: total };
}

export function getCategoryExpenses(category) {
  const name = category.trim().toLowerCase();
  const items = expenses.filter((e) => e.category === name);

  if (items.length === 0) {
    const known = [...new Set(expenses.map((e) => e.category))];
    return {
      found: false,
      category: name,
      message: "No expenses recorded for this category.",
      availableCategories: known,
    };
  }

  const total = items.reduce((sum, e) => sum + e.amount, 0);
  return { found: true, currency: "INR", category: name, total: total, entries: items.length };
}

export function getExpenseBreakdown() {
  const breakdown = {};
  for (const e of expenses) {
    breakdown[e.category] = (breakdown[e.category] || 0) + e.amount;
  }

  // sort from highest to lowest
  const sorted = Object.entries(breakdown)
    .map(([category, total]) => ({ category, total }))
    .sort((a, b) => b.total - a.total);

  return { currency: "INR", breakdown: sorted, highestCategory: sorted[0]?.category ?? null };
}

export function getBudgetStatus(proposedAmount) {
  const { total } = getTotalExpenses();
  const remaining = monthlyBudget - total;

  const status = {
    currency: "INR",
    monthlyBudget: monthlyBudget,
    totalSpent: total,
    remaining: remaining,
  };

  // optional: check if a new expense fits in the budget
  if (proposedAmount !== undefined) {
    // gemini does not accept min/positive rules in the tool schema, so checking here
    if (!Number.isFinite(proposedAmount) || proposedAmount <= 0) {
      status.error = "proposedAmount must be a positive number";
      return status;
    }
    const after = remaining - proposedAmount;
    status.proposedAmount = proposedAmount;
    status.remainingAfterProposed = after;
    status.fitsInBudget = after >= 0;
    if (after < 0) {
      status.exceedsBy = Math.abs(after);
    }
  }
  return status;
}
