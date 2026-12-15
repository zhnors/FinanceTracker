const API_URL = "http://localhost:5053";

export async function loadTransactions() {
  const response = await fetch(API_URL + "/records");

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const data = await response.json();

  return data;
}

export function mapRecordToTransaction(record) {
  return {
    id: record.id,
    title: record.title,
    date: record.date.slice(0, 10),
    category: record.category,
    amount: record.recordType === "Expense" ? -record.amount : record.amount,
  };
}

export async function createRecord(request) {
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

export async function deleteRecord(id) {
  const response = await fetch(`${API_URL}/records/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
}