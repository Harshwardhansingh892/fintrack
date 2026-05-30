export const formatCurrency = (n) =>
  "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 0 });
