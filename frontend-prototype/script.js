const firstTransaction = {
  title: "Test1",
  date: "2026-10-01",
  category: "Salary",
  amount: 20000,
};
const secondTransaction = {
  title: "Test2",
  date: "2026-10-08",
  category: "Transport",
  amount: -350,
};
const thirdTransaction = {
  title: "Test3",
  date: "2026-10-05",
  category: "Gift",
  amount: 1000,
};

const transactions = [firstTransaction, secondTransaction, thirdTransaction];

const incomes = transactions
  .filter((t) => t.amount > 0)
  .reduce((sum, t) => sum + t.amount, 0);

const expenses = transactions
  .filter((t) => t.amount < 0)
  .reduce((sum, t) => sum + t.amount, 0);

const formatAmount = (amount, currency = "₴") => {
  const sign = amount > 0 ? "+" : "";

  return `${sign}${amount} ${currency}`;
};

const calculateBalance = (transactions) =>
  transactions.reduce((sum, t) => sum + t.amount, 0);

const balanceElement = document.querySelector('[data-summary="balance"]');
balanceElement.textContent = formatAmount(calculateBalance(transactions));

const incomesElement = document.querySelector('[data-summary="incomes"]');
incomesElement.textContent = formatAmount(incomes);

const expensesElement = document.querySelector('[data-summary="expenses"]');
expensesElement.textContent = formatAmount(expenses);
