import { CATEGORY_COLORS } from "./constants";

export const getMonthlyData = (transactions) => {
  const months = {};
  transactions.forEach((t) => {
    const month = t.date.substring(0, 7);
    if (!months[month]) months[month] = { income: 0, expense: 0 };
    if (t.type === "income") months[month].income += t.amount;
    else months[month].expense += t.amount;
  });
  return Object.entries(months)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, data]) => ({
      month,
      label: new Date(month + "-01").toLocaleString("default", { month: "short", year: "2-digit" }),
      ...data,
      balance: data.income - data.expense,
    }));
};

export const getCategorySpending = (transactions) => {
  const cats = {};
  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      cats[t.category] = (cats[t.category] || 0) + t.amount;
    });
  return Object.entries(cats)
    .map(([name, amount]) => ({ name, amount, color: CATEGORY_COLORS[name] || "#888" }))
    .sort((a, b) => b.amount - a.amount);
};
