import type { Category } from "./types";

export const CATEGORIES: Category[] = [
  { id: "cat-salary", name: "Salary", type: "income", color: "#2DD4A8", icon: "Wallet" },
  { id: "cat-freelance", name: "Freelance", type: "income", color: "#38BDF8", icon: "Laptop" },
  { id: "cat-investments", name: "Investments", type: "income", color: "#A3E635", icon: "TrendingUp" },
  { id: "cat-other-income", name: "Other Income", type: "income", color: "#FBBF24", icon: "Gift" },
  { id: "cat-groceries", name: "Groceries", type: "expense", color: "#34D399", icon: "ShoppingCart" },
  { id: "cat-transport", name: "Transport", type: "expense", color: "#60A5FA", icon: "Car" },
  { id: "cat-entertainment", name: "Entertainment", type: "expense", color: "#F472B6", icon: "Clapperboard" },
  { id: "cat-housing", name: "Housing", type: "expense", color: "#FB923C", icon: "Home" },
  { id: "cat-utilities", name: "Utilities", type: "expense", color: "#A78BFA", icon: "Zap" },
  { id: "cat-dining", name: "Dining Out", type: "expense", color: "#F87171", icon: "Utensils" },
  { id: "cat-health", name: "Health", type: "expense", color: "#22D3EE", icon: "HeartPulse" },
  { id: "cat-shopping", name: "Shopping", type: "expense", color: "#E879F9", icon: "ShoppingBag" },
  { id: "cat-subscriptions", name: "Subscriptions", type: "expense", color: "#FACC15", icon: "RefreshCw" },
  { id: "cat-other-expense", name: "Other", type: "expense", color: "#94A3B8", icon: "MoreHorizontal" },
];

export const PAYMENT_METHODS = [
  { id: "cash", label: "Cash" },
  { id: "debit", label: "Debit Card" },
  { id: "credit", label: "Credit Card" },
  { id: "bank_transfer", label: "Bank Transfer" },
  { id: "digital_wallet", label: "Digital Wallet" },
  { id: "other", label: "Other" },
] as const;

export const RECURRENCE_OPTIONS = [
  { id: "weekly", label: "Weekly" },
  { id: "biweekly", label: "Biweekly" },
  { id: "monthly", label: "Monthly" },
  { id: "yearly", label: "Yearly" },
] as const;

export function getCategoryById(id: string): Category | undefined {
  return CATEGORIES.find((c) => c.id === id);
}

export function getCategoriesByType(type: "income" | "expense"): Category[] {
  return CATEGORIES.filter((c) => c.type === type);
}
