import {
  endOfMonth,
  format,
  parseISO,
  startOfMonth,
  subMonths,
  isWithinInterval,
  addWeeks,
  addMonths,
  addYears,
} from "date-fns";
import type {
  Budget,
  BudgetProgress,
  CategorySpend,
  DashboardSummary,
  MonthlyTrendPoint,
  RecurrenceFrequency,
  Transaction,
  TransactionFilters,
} from "./types";
import { CATEGORIES, getCategoryById } from "./categories";

export function formatCurrency(
  amount: number,
  currency = "USD",
  compact = false
): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    notation: compact ? "compact" : "standard",
    maximumFractionDigits: compact ? 1 : 2,
  }).format(safe);
}

export function formatPercent(value: number): string {
  if (!Number.isFinite(value)) return "0%";
  return `${value.toFixed(1)}%`;
}

export function formatDate(date: string): string {
  try {
    return format(parseISO(date), "MMM d, yyyy");
  } catch {
    return date;
  }
}

export function parseAmount(value: string): number | null {
  const cleaned = value.replace(/[$,\s]/g, "").trim();
  if (!cleaned) return null;
  const num = Number(cleaned);
  if (!Number.isFinite(num) || num < 0) return null;
  return Math.round(num * 100) / 100;
}

export function clampNonNegative(value: number): number {
  if (!Number.isFinite(value) || value < 0) return 0;
  return value;
}

export function currentMonthRange(reference = new Date()): {
  start: string;
  end: string;
} {
  return {
    start: format(startOfMonth(reference), "yyyy-MM-dd"),
    end: format(endOfMonth(reference), "yyyy-MM-dd"),
  };
}

export function filterTransactions(
  transactions: Transaction[],
  filters: TransactionFilters
): Transaction[] {
  return transactions
    .filter((tx) => {
      if (filters.type !== "all" && tx.type !== filters.type) return false;
      if (filters.categoryId !== "all" && tx.categoryId !== filters.categoryId)
        return false;
      if (filters.startDate && tx.date < filters.startDate) return false;
      if (filters.endDate && tx.date > filters.endDate) return false;
      if (filters.search) {
        const q = filters.search.toLowerCase();
        const category = getCategoryById(tx.categoryId)?.name.toLowerCase() ?? "";
        const haystack = `${tx.note} ${category}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    })
    .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt));
}

export function computeSummary(transactions: Transaction[]): DashboardSummary {
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
  const netSavings = totalIncome - totalExpenses;
  const savingsRate = totalIncome > 0 ? (netSavings / totalIncome) * 100 : 0;
  return { totalIncome, totalExpenses, netSavings, savingsRate };
}

export function categoryBreakdown(transactions: Transaction[]): CategorySpend[] {
  const expenses = transactions.filter((t) => t.type === "expense");
  const total = expenses.reduce((sum, t) => sum + t.amount, 0);
  const map = new Map<string, number>();

  for (const tx of expenses) {
    map.set(tx.categoryId, (map.get(tx.categoryId) ?? 0) + tx.amount);
  }

  return Array.from(map.entries())
    .map(([categoryId, amount]) => {
      const category = getCategoryById(categoryId);
      return {
        categoryId,
        name: category?.name ?? "Unknown",
        color: category?.color ?? "#94A3B8",
        amount,
        percentage: total > 0 ? (amount / total) * 100 : 0,
      };
    })
    .sort((a, b) => b.amount - a.amount);
}

export function monthlyTrend(
  transactions: Transaction[],
  months = 6
): MonthlyTrendPoint[] {
  const points: MonthlyTrendPoint[] = [];
  const now = new Date();

  for (let i = months - 1; i >= 0; i--) {
    const monthDate = subMonths(now, i);
    const start = startOfMonth(monthDate);
    const end = endOfMonth(monthDate);
    const monthKey = format(monthDate, "MMM");

    let income = 0;
    let expenses = 0;

    for (const tx of transactions) {
      const d = parseISO(tx.date);
      if (!isWithinInterval(d, { start, end })) continue;
      if (tx.type === "income") income += tx.amount;
      else expenses += tx.amount;
    }

    points.push({ month: monthKey, income, expenses });
  }

  return points;
}

export function budgetProgressList(
  budgets: Budget[],
  transactions: Transaction[],
  monthStart: string,
  monthEnd: string
): BudgetProgress[] {
  return budgets
    .map((budget) => {
      const category = getCategoryById(budget.categoryId) ?? CATEGORIES[0];
      const spent = transactions
        .filter(
          (t) =>
            t.type === "expense" &&
            t.categoryId === budget.categoryId &&
            t.date >= monthStart &&
            t.date <= monthEnd
        )
        .reduce((sum, t) => sum + t.amount, 0);

      const remaining = budget.monthlyLimit - spent;
      const percentage =
        budget.monthlyLimit > 0 ? (spent / budget.monthlyLimit) * 100 : 0;

      let status: BudgetProgress["status"] = "ok";
      if (percentage >= 100) status = "danger";
      else if (percentage >= 80) status = "warning";

      return {
        budget,
        category,
        spent,
        remaining,
        percentage,
        status,
      };
    })
    .sort((a, b) => b.percentage - a.percentage);
}

export function nextRecurrenceDate(
  date: string,
  frequency: RecurrenceFrequency
): string {
  const base = parseISO(date);
  switch (frequency) {
    case "weekly":
      return format(addWeeks(base, 1), "yyyy-MM-dd");
    case "biweekly":
      return format(addWeeks(base, 2), "yyyy-MM-dd");
    case "monthly":
      return format(addMonths(base, 1), "yyyy-MM-dd");
    case "yearly":
      return format(addYears(base, 1), "yyyy-MM-dd");
  }
}

export function cn(
  ...parts: Array<string | number | boolean | null | undefined>
): string {
  return parts.filter((p): p is string => typeof p === "string" && p.length > 0).join(" ");
}
