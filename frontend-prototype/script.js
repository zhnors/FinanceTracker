let transactions = [];

const formatAmount = (amount, currency = "₴") => {
  const sign = amount > 0 ? "+" : "";

  return `${sign}${amount} ${currency}`;
};

const getBiggestExpense = (transactions) => {
  const transactionsAsc = transactions
    .filter((t) => t.amount < 0)
    .sort((a, b) => a.amount - b.amount);
  return transactionsAsc[0];
};

const balanceElement = document.querySelector('[data-summary="balance"]');
const incomesElement = document.querySelector('[data-summary="incomes"]');
const expensesElement = document.querySelector('[data-summary="expenses"]');

const transactionDescElement = document.querySelector(
  '[data-transactions="description"]',
);

const tableBody = document.querySelector('[data-transactions="list"]');

function renderSummary(transactions) {
  const incomes = transactions
    .filter((t) => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = transactions
    .filter((t) => t.amount < 0)
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = incomes + expenses;

  balanceElement.textContent = formatAmount(balance);

  incomesElement.textContent = formatAmount(incomes);

  expensesElement.textContent = formatAmount(expenses);
}

function renderDescription(transactions) {
  if (transactions.length === 0) {
    transactionDescElement.textContent = "No transactions yet";
  } else {
    const word = transactions.length === 1 ? "transaction" : "transactions";

    const biggestExpense = getBiggestExpense(transactions);

    if (!biggestExpense) {
      transactionDescElement.textContent = `${transactions.length} ${word} · no expenses`;
    } else {
      const { title, amount } = biggestExpense;

      transactionDescElement.textContent = `${transactions.length} ${word} · biggest expense: ${title} (${formatAmount(amount)})`;
    }
  }
}

function createTransactionRow(transaction) {
  const row = document.createElement("tr");
  row.classList.add("transactions-table__row");
  row.dataset.id = transaction.id;

  const titleCell = document.createElement("td");
  titleCell.classList.add("transactions-table__title");
  titleCell.textContent = transaction.title;

  const dateCell = document.createElement("td");
  dateCell.textContent = transaction.date;

  const categoryCell = document.createElement("td");
  categoryCell.textContent = transaction.category;

  const amountCell = document.createElement("td");
  amountCell.classList.add("transactions-table__amount");
  amountCell.classList.toggle(
    "transactions-table__amount--positive",
    transaction.amount > 0,
  );
  amountCell.textContent = formatAmount(transaction.amount);

  const buttonCell = document.createElement("td");
  buttonCell.innerHTML = `
  <button type="button" aria-label="More actions" class="transactions-table__menu-button">
    <img src="images/icon-more.svg" alt="" class="transactions-table__menu-icon" />
  </button>`;

  row.append(titleCell, dateCell, categoryCell, amountCell, buttonCell);

  return row;
}

const renderTransactions = (transactions) => {
  tableBody.replaceChildren();

  for (const transaction of transactions) {
    tableBody.append(createTransactionRow(transaction));
  }
};

function renderDashboard(transactions) {
  renderSummary(transactions);

  renderDescription(transactions);

  renderTransactions(
    [...transactions].sort((a, b) => b.date.localeCompare(a.date)),
  );
}

async function handleTableClick(event) {
  const deleteButton = event.target.closest(".transactions-table__menu-button");

  if (!deleteButton) return;

  const row = deleteButton.closest("tr");

  const transId = Number(row.dataset.id);

  const transaction = transactions.find((t) => t.id === transId);

  if (confirm(`Delete ${transaction.title}?`)) {
    try {
      await deleteRecord(transId);

      transactions = transactions.filter((t) => t.id !== transId);

      renderDashboard(transactions);
    } catch (error) {
      console.error(error);

      alert("Failed to delete transaction");
    }
  }
}

tableBody.addEventListener("click", handleTableClick);

const periodButtons = document.querySelectorAll(".period-tabs__button");

function handleTabClick(event) {
  periodButtons.forEach((button) => {
    button.classList.remove("period-tabs__button--active");
    button.setAttribute("aria-pressed", "false");
  });

  const clickedButton = event.currentTarget;

  clickedButton.classList.add("period-tabs__button--active");
  clickedButton.setAttribute("aria-pressed", "true");

  console.log(clickedButton.dataset.period);
}

periodButtons.forEach((button) => {
  button.addEventListener("click", handleTabClick);
});

const incomeButton = document.querySelector('[data-action="add-income"]');

const expenseButton = document.querySelector('[data-action="add-expense"]');

const cancelButton = document.querySelector('[data-action="cancel"]');

const hiddenType = document.querySelector('[name="type"]');

const formHeader = document.querySelector('[data-dialog-title="transaction"]');

const transDialog = document.querySelector('[data-dialog="transaction"]');

function openTransactionDialog(type) {
  hiddenType.value = type;
  formHeader.textContent = `Add ${type}`;
  transDialog.showModal();
}

incomeButton.addEventListener("click", () => openTransactionDialog("Income"));

expenseButton.addEventListener("click", () => openTransactionDialog("Expense"));

cancelButton.addEventListener("click", () => transDialog.close());

const transForm = document.querySelector('[data-form="transaction"]');

async function handleFormSubmit(event) {
  event.preventDefault();
  const formData = new FormData(transForm);

  const title = formData.get("title");
  const date = formData.get("date");
  const category = formData.get("category");
  const amount = Number(formData.get("amount"));
  const type = formData.get("type");

  if (!title.trim()) return;

  const request = {
    title: title.trim(),
    amount: amount,
    date: date,
    category: category.trim(),
    recordType: type,
  };

  try {
    const created = await createRecord(request);

    transactions = [...transactions, mapRecordToTransaction(created)];

    renderDashboard(transactions);
    transForm.reset();
    transDialog.close();
  } catch (error) {
    console.error(error);

    alert("Failed to save transaction");
  }
}

transForm.addEventListener("submit", handleFormSubmit);

const API_URL = "http://localhost:5053";

async function loadTransactions() {
  const response = await fetch(API_URL + "/records");

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const data = await response.json();

  return data;
}

function mapRecordToTransaction(record) {
  return {
    id: record.id,
    title: record.title,
    date: record.date.slice(0, 10),
    category: record.category,
    amount: record.recordType === "Expense" ? -record.amount : record.amount,
  };
}

async function init() {
  try {
    transactionDescElement.textContent = "Loading...";

    const records = await loadTransactions();

    transactions = records.map(mapRecordToTransaction);

    renderDashboard(transactions);
  } catch (error) {
    transactionDescElement.textContent = "Failed to load transactions";
    console.error(error);
  }
}

init();

async function createRecord(request) {
  const response = await fetch(API_URL + "/records", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return await response.json();
}

async function deleteRecord(id) {
  const response = await fetch(`${API_URL}/records/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
}
