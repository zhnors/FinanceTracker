const firstTransaction = { title: "Test1", date: "2026-10-01", category: "Salary", amount: 20000 };
const secondTransaction = { title: "Test2", date: "2026-10-08", category: "Transport", amount: -350 };
const thirdTransaction = { title: "Test3", date: "2026-10-05", category: "Gift", amount: 1000 };

const transactions = [firstTransaction, secondTransaction, thirdTransaction];

const incomes = transactions.filter(t => t.amount > 0).reduce((sum, t) => sum + t.amount, 0);

const expenses = transactions.filter(t => t.amount < 0).reduce((sum, t) => sum + t.amount, 0);

const formatAmount = (amount, currency = "₴") => {
  const sign = amount > 0 ? "+" : "";

  return `${sign}${amount} ${currency}`;
};

const calculateBalance = (transactions) => transactions.reduce((sum, t) => sum + t.amount, 0);

console.log(
  `Income: ${incomes}, Expenses: ${expenses}, Balance: ${calculateBalance(transactions)}`
);


const transaction = transactions.find(t => t.category === "Transport");

console.log(transaction.title);

const newTransactions = [...transactions].sort((a, b) => b.date.localeCompare(a.date));

for(const t of newTransactions){
    console.log(t.title)
}

console.log(transactions[0].title);

function createIdGenerator() {
  let id = 0;

  return () => {
    id++;
    return id;
  };
}

const nextId = createIdGenerator();

console.log(nextId());
console.log(nextId());
console.log(nextId());