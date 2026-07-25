import { format, subDays, subMonths } from "date-fns";
import { nanoid } from "nanoid";
import type { Budget, Transaction } from "./types";

function d(daysAgo: number): string {
  return format(subDays(new Date(), daysAgo), "yyyy-MM-dd");
}

function isoMonthsAgo(m: number, day: number): string {
  const date = subMonths(new Date(), m);
  date.setDate(Math.min(day, 28));
  return format(date, "yyyy-MM-dd");
}

export function createSampleTransactions(): Transaction[] {
  const now = new Date().toISOString();

  const samples: Array<Omit<Transaction, "id" | "createdAt">> = [
    {
      type: "income",
      amount: 5200,
      categoryId: "cat-salary",
      date: isoMonthsAgo(0, 1),
      note: "Monthly paycheck",
      paymentMethod: "bank_transfer",
      recurring: { frequency: "monthly" },
    },
    {
      type: "income",
      amount: 5200,
      categoryId: "cat-salary",
      date: isoMonthsAgo(1, 1),
      note: "Monthly paycheck",
      paymentMethod: "bank_transfer",
      recurring: { frequency: "monthly" },
    },
    {
      type: "income",
      amount: 850,
      categoryId: "cat-freelance",
      date: d(4),
      note: "Design contract milestone",
      paymentMethod: "digital_wallet",
    },
    {
      type: "income",
      amount: 120,
      categoryId: "cat-investments",
      date: d(10),
      note: "Dividend payout",
      paymentMethod: "bank_transfer",
    },
    {
      type: "expense",
      amount: 1650,
      categoryId: "cat-housing",
      date: isoMonthsAgo(0, 1),
      note: "Rent",
      paymentMethod: "bank_transfer",
      recurring: { frequency: "monthly" },
    },
    {
      type: "expense",
      amount: 1650,
      categoryId: "cat-housing",
      date: isoMonthsAgo(1, 1),
      note: "Rent",
      paymentMethod: "bank_transfer",
      recurring: { frequency: "monthly" },
    },
    {
      type: "expense",
      amount: 142.5,
      categoryId: "cat-groceries",
      date: d(1),
      note: "Weekly groceries",
      paymentMethod: "debit",
    },
    {
      type: "expense",
      amount: 88.2,
      categoryId: "cat-groceries",
      date: d(8),
      note: "Market run",
      paymentMethod: "debit",
    },
    {
      type: "expense",
      amount: 64.9,
      categoryId: "cat-groceries",
      date: d(15),
      note: "Produce & staples",
      paymentMethod: "debit",
    },
    {
      type: "expense",
      amount: 48,
      categoryId: "cat-transport",
      date: d(2),
      note: "Transit pass top-up",
      paymentMethod: "digital_wallet",
    },
    {
      type: "expense",
      amount: 62.4,
      categoryId: "cat-transport",
      date: d(12),
      note: "Fuel",
      paymentMethod: "credit",
    },
    {
      type: "expense",
      amount: 36.5,
      categoryId: "cat-dining",
      date: d(3),
      note: "Dinner with friends",
      paymentMethod: "credit",
    },
    {
      type: "expense",
      amount: 18.75,
      categoryId: "cat-dining",
      date: d(6),
      note: "Lunch cafe",
      paymentMethod: "debit",
    },
    {
      type: "expense",
      amount: 15.99,
      categoryId: "cat-subscriptions",
      date: isoMonthsAgo(0, 5),
      note: "Music streaming",
      paymentMethod: "credit",
      recurring: { frequency: "monthly" },
    },
    {
      type: "expense",
      amount: 22.99,
      categoryId: "cat-subscriptions",
      date: isoMonthsAgo(0, 7),
      note: "Video streaming",
      paymentMethod: "credit",
      recurring: { frequency: "monthly" },
    },
    {
      type: "expense",
      amount: 89,
      categoryId: "cat-entertainment",
      date: d(9),
      note: "Concert tickets",
      paymentMethod: "credit",
    },
    {
      type: "expense",
      amount: 54.3,
      categoryId: "cat-utilities",
      date: isoMonthsAgo(0, 8),
      note: "Electric bill",
      paymentMethod: "bank_transfer",
      recurring: { frequency: "monthly" },
    },
    {
      type: "expense",
      amount: 42,
      categoryId: "cat-utilities",
      date: isoMonthsAgo(0, 9),
      note: "Internet",
      paymentMethod: "bank_transfer",
      recurring: { frequency: "monthly" },
    },
    {
      type: "expense",
      amount: 75,
      categoryId: "cat-health",
      date: d(14),
      note: "Pharmacy & vitamins",
      paymentMethod: "debit",
    },
    {
      type: "expense",
      amount: 129.99,
      categoryId: "cat-shopping",
      date: d(11),
      note: "Winter jacket sale",
      paymentMethod: "credit",
    },
    {
      type: "expense",
      amount: 210,
      categoryId: "cat-groceries",
      date: isoMonthsAgo(1, 12),
      note: "Monthly stock-up",
      paymentMethod: "debit",
    },
    {
      type: "expense",
      amount: 95,
      categoryId: "cat-entertainment",
      date: isoMonthsAgo(1, 18),
      note: "Movie night + snacks",
      paymentMethod: "credit",
    },
    {
      type: "expense",
      amount: 55,
      categoryId: "cat-transport",
      date: isoMonthsAgo(1, 20),
      note: "Rideshare week",
      paymentMethod: "digital_wallet",
    },
    {
      type: "expense",
      amount: 40,
      categoryId: "cat-other-expense",
      date: d(5),
      note: "Gift wrap & card",
      paymentMethod: "cash",
    },
  ];

  return samples.map((s) => ({
    ...s,
    id: nanoid(),
    createdAt: now,
  }));
}

export function createSampleBudgets(): Budget[] {
  const now = new Date().toISOString();
  const limits: Array<{ categoryId: string; monthlyLimit: number }> = [
    { categoryId: "cat-groceries", monthlyLimit: 450 },
    { categoryId: "cat-transport", monthlyLimit: 180 },
    { categoryId: "cat-entertainment", monthlyLimit: 120 },
    { categoryId: "cat-dining", monthlyLimit: 200 },
    { categoryId: "cat-shopping", monthlyLimit: 150 },
    { categoryId: "cat-subscriptions", monthlyLimit: 60 },
    { categoryId: "cat-utilities", monthlyLimit: 160 },
    { categoryId: "cat-health", monthlyLimit: 100 },
  ];

  return limits.map((b) => ({
    id: nanoid(),
    categoryId: b.categoryId,
    monthlyLimit: b.monthlyLimit,
    createdAt: now,
  }));
}
