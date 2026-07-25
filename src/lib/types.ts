export type TransactionType = "income" | "expense";

export type PaymentMethod =
  | "cash"
  | "debit"
  | "credit"
  | "bank_transfer"
  | "digital_wallet"
  | "other";

export type RecurrenceFrequency = "weekly" | "biweekly" | "monthly" | "yearly";

export type ThemeMode = "dark" | "light";

export interface Category {
  id: string;
  name: string;
  type: TransactionType;
  color: string;
  icon: string;
}

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  categoryId: string;
  date: string; // ISO date YYYY-MM-DD
  note: string;
  paymentMethod: PaymentMethod;
  recurring?: {
    frequency: RecurrenceFrequency;
    parentId?: string;
  };
  createdAt: string;
}

export interface Budget {
  id: string;
  categoryId: string;
  monthlyLimit: number;
  createdAt: string;
}

export interface AppSettings {
  theme: ThemeMode;
  currency: string;
  seeded: boolean;
}

export interface FinanceState {
  transactions: Transaction[];
  budgets: Budget[];
  settings: AppSettings;
}

export interface TransactionFilters {
  type: "all" | TransactionType;
  categoryId: string | "all";
  startDate: string;
  endDate: string;
  search: string;
}

export interface DashboardSummary {
  totalIncome: number;
  totalExpenses: number;
  netSavings: number;
  savingsRate: number;
}

export interface CategorySpend {
  categoryId: string;
  name: string;
  color: string;
  amount: number;
  percentage: number;
}

export interface MonthlyTrendPoint {
  month: string;
  income: number;
  expenses: number;
}

export interface BudgetProgress {
  budget: Budget;
  category: Category;
  spent: number;
  remaining: number;
  percentage: number;
  status: "ok" | "warning" | "danger";
}

export interface Guide {
  id: string;
  title: string;
  category: string;
  summary: string;
  readTime: string;
  tags: string[];
  content: string[];
}
