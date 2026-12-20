import type { Transaction, RecordResponse, CreateRecordRequest } from "./types.js";

const API_URL = "http://localhost:5053";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(API_URL + path, options);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return await response.json();
}

export function mapRecordToTransaction(record: RecordResponse): Transaction {
  return {
    id: record.id,
    title: record.title,
    date: record.date.slice(0, 10),
    category: record.category,
    amount: record.recordType === "Expense" ? -record.amount : record.amount,
  };
}

export async function loadTransactions(): Promise<RecordResponse[]> {
  return request<RecordResponse[]>("/records");
}

export async function createRecord(data: CreateRecordRequest): Promise<RecordResponse> {
  return request<RecordResponse>("/records", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export async function deleteRecord(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/records/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
}