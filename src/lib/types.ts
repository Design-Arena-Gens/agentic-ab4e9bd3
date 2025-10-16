export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  date: string;
  category: string;
  description: string;
}

export interface Budget {
  id: string;
  category: string;
  amount: number;
  month: string; // e.g., '2025-10'
}
