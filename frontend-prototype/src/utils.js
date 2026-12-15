export const formatAmount = (amount, currency = "₴") => {
  const sign = amount > 0 ? "+" : "";

  return `${sign}${amount} ${currency}`;
};

export const getBiggestExpense = (transactions) => {
  const transactionsAsc = transactions
    .filter((t) => t.amount < 0)
    .sort((a, b) => a.amount - b.amount);
  return transactionsAsc[0];
};
