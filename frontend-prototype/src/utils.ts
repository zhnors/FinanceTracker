import type { Transaction } from "./types.js";

export const formatAmount = (amount: number, currency = "₴"): string => {
  const sign = amount > 0 ? "+" : "";

  return `${sign}${amount} ${currency}`;
};

export const getBiggestExpense = (transactions: Transaction[]): Transaction | undefined => {
  const transactionsAsc = transactions
    .filter((t) => t.amount < 0)
    .sort((a, b) => a.amount - b.amount);
  return transactionsAsc[0];
};
