import {
  loadTransactions,
  mapRecordToTransaction,
  createRecord,
  deleteRecord,
} from "./api.js";

import { formatAmount, getBiggestExpense } from "./utils.js";

import type { Transaction, RecordType, CreateRecordRequest } from "./types.js";

function getElement<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) {
    throw new Error(`Element: ${element} not found`);
  }
  return element;
}

let transactions: Transaction[] = [];

const balanceElement = getElement<HTMLElement>('[data-summary="balance"]');
const incomesElement = getElement<HTMLElement>('[data-summary="incomes"]');
const expensesElement = getElement<HTMLElement>('[data-summary="expenses"]');

const transactionDescElement = getElement<HTMLElement>(
  '[data-transactions="description"]',
);

const tableBody = getElement<HTMLTableSectionElement>('[data-transactions="list"]');

function renderSummary(transactions: Transaction[]) {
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

function renderDescription(transactions: Transaction[]) {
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

function createTransactionRow(transaction: Transaction) {
  const row = document.createElement("tr");
  row.classList.add("transactions-table__row");
  row.dataset.id = String(transaction.id);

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

const renderTransactions = (transactions: Transaction[]) => {
  tableBody.replaceChildren();

  for (const transaction of transactions) {
    tableBody.append(createTransactionRow(transaction));
  }
};

function renderDashboard(transactions: Transaction[]) {
  renderSummary(transactions);

  renderDescription(transactions);

  renderTransactions(
    [...transactions].sort((a, b) => b.date.localeCompare(a.date)),
  );
}

async function handleTableClick(event: MouseEvent) {
  if (!(event.target instanceof Element)) return;

  const deleteButton = event.target.closest(".transactions-table__menu-button");

  if (!deleteButton) return;

  const row = deleteButton.closest("tr");

   if (!row) return;

  const transId = Number(row.dataset.id);

  const transaction = transactions.find((t) => t.id === transId);

  if (!transaction) return;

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

const periodButtons = document.querySelectorAll<HTMLButtonElement>(".period-tabs__button");

function handleTabClick(event: MouseEvent) {
  periodButtons.forEach((button) => {
    button.classList.remove("period-tabs__button--active");
    button.setAttribute("aria-pressed", "false");
  });

  const clickedButton = event.currentTarget as HTMLButtonElement;

  clickedButton.classList.add("period-tabs__button--active");
  clickedButton.setAttribute("aria-pressed", "true");

  console.log(clickedButton.dataset.period);
}

periodButtons.forEach((button) => {
  button.addEventListener("click", handleTabClick);
});

const incomeButton = getElement<HTMLButtonElement>('[data-action="add-income"]');

const expenseButton = getElement<HTMLButtonElement>('[data-action="add-expense"]');

const cancelButton = getElement<HTMLButtonElement>('[data-action="cancel"]');

const hiddenType = getElement<HTMLInputElement>('[name="type"]');

const formHeader = getElement<HTMLElement>('[data-dialog-title="transaction"]');

const transDialog = getElement<HTMLDialogElement>('[data-dialog="transaction"]');

function openTransactionDialog(type: RecordType) {
  hiddenType.value = type;
  formHeader.textContent = `Add ${type}`;
  transDialog.showModal();
}

incomeButton.addEventListener("click", () => openTransactionDialog("Income"));

expenseButton.addEventListener("click", () => openTransactionDialog("Expense"));

cancelButton.addEventListener("click", () => transDialog.close());

const transForm = getElement<HTMLFormElement>('[data-form="transaction"]');

async function handleFormSubmit(event: SubmitEvent) {
  event.preventDefault();
  const formData = new FormData(transForm);

  const title = formData.get("title") as string;
  const date = formData.get("date") as string;
  const category = formData.get("category") as string;
  const amount = Number(formData.get("amount"));
  const type = formData.get("type") as RecordType;

  if (!title.trim()) return;

  const request: CreateRecordRequest = {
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
