export type RecordType = "Income" | "Expense";

export interface Transaction {
    id: number;
    title: string;
    date: string;
    category: string;
    amount: number;
}

export interface RecordResponse {
    id: number;
    title: string;
    amount: number;
    date: string;
    category: string;
    description: string | null;
    recordType: RecordType;
}

export interface CreateRecordRequest {
    title: string;
    amount: number;
    date: string;
    category: string;
    recordType: RecordType;
    description?: string;
}

