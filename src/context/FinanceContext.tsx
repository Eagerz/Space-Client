"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { nanoid } from "nanoid";
import type {
  AppSettings,
  Budget,
  FinanceState,
  PaymentMethod,
  RecurrenceFrequency,
  ThemeMode,
  Transaction,
  TransactionType,
} from "@/lib/types";
import {
  clearState,
  createEmptyState,
  createSeededState,
  loadState,
  saveState,
} from "@/lib/storage";
import { clampNonNegative } from "@/lib/utils";

interface AddTransactionInput {
  type: TransactionType;
  amount: number;
  categoryId: string;
  date: string;
  note: string;
  paymentMethod: PaymentMethod;
  recurring?: { frequency: RecurrenceFrequency };
}

interface FinanceContextValue {
  ready: boolean;
  transactions: Transaction[];
  budgets: Budget[];
  settings: AppSettings;
  addTransaction: (input: AddTransactionInput) => string | null;
  updateTransaction: (id: string, input: AddTransactionInput) => string | null;
  deleteTransaction: (id: string) => void;
  upsertBudget: (categoryId: string, monthlyLimit: number) => string | null;
  deleteBudget: (id: string) => void;
  setTheme: (theme: ThemeMode) => void;
  resetSampleData: () => Promise<void>;
  clearAllData: () => Promise<void>;
}

const FinanceContext = createContext<FinanceContextValue | null>(null);

function validateTransaction(input: AddTransactionInput): string | null {
  if (!Number.isFinite(input.amount) || input.amount <= 0) {
    return "Amount must be a positive number.";
  }
  if (!input.categoryId) return "Choose a category.";
  if (!input.date) return "Choose a date.";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.date)) return "Invalid date format.";
  return null;
}

export function FinanceProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [state, setState] = useState<FinanceState>(createEmptyState());

  useEffect(() => {
    let mounted = true;
    loadState().then((loaded) => {
      if (!mounted) return;
      setState(loaded);
      setReady(true);
      document.documentElement.classList.toggle(
        "dark",
        loaded.settings.theme === "dark"
      );
      document.documentElement.classList.toggle(
        "light",
        loaded.settings.theme === "light"
      );
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    void saveState(state);
  }, [state, ready]);

  const persist = useCallback((updater: (prev: FinanceState) => FinanceState) => {
    setState(updater);
  }, []);

  const addTransaction = useCallback(
    (input: AddTransactionInput) => {
      const error = validateTransaction(input);
      if (error) return error;
      const tx: Transaction = {
        id: nanoid(),
        type: input.type,
        amount: clampNonNegative(input.amount),
        categoryId: input.categoryId,
        date: input.date,
        note: input.note.trim(),
        paymentMethod: input.paymentMethod,
        recurring: input.recurring,
        createdAt: new Date().toISOString(),
      };
      persist((prev) => ({
        ...prev,
        transactions: [tx, ...prev.transactions],
      }));
      return null;
    },
    [persist]
  );

  const updateTransaction = useCallback(
    (id: string, input: AddTransactionInput) => {
      const error = validateTransaction(input);
      if (error) return error;
      persist((prev) => ({
        ...prev,
        transactions: prev.transactions.map((t) =>
          t.id === id
            ? {
                ...t,
                type: input.type,
                amount: clampNonNegative(input.amount),
                categoryId: input.categoryId,
                date: input.date,
                note: input.note.trim(),
                paymentMethod: input.paymentMethod,
                recurring: input.recurring,
              }
            : t
        ),
      }));
      return null;
    },
    [persist]
  );

  const deleteTransaction = useCallback(
    (id: string) => {
      persist((prev) => ({
        ...prev,
        transactions: prev.transactions.filter((t) => t.id !== id),
      }));
    },
    [persist]
  );

  const upsertBudget = useCallback(
    (categoryId: string, monthlyLimit: number) => {
      if (!categoryId) return "Choose a category.";
      if (!Number.isFinite(monthlyLimit) || monthlyLimit <= 0) {
        return "Budget limit must be a positive number.";
      }
      persist((prev) => {
        const existing = prev.budgets.find((b) => b.categoryId === categoryId);
        if (existing) {
          return {
            ...prev,
            budgets: prev.budgets.map((b) =>
              b.id === existing.id
                ? { ...b, monthlyLimit: clampNonNegative(monthlyLimit) }
                : b
            ),
          };
        }
        return {
          ...prev,
          budgets: [
            ...prev.budgets,
            {
              id: nanoid(),
              categoryId,
              monthlyLimit: clampNonNegative(monthlyLimit),
              createdAt: new Date().toISOString(),
            },
          ],
        };
      });
      return null;
    },
    [persist]
  );

  const deleteBudget = useCallback(
    (id: string) => {
      persist((prev) => ({
        ...prev,
        budgets: prev.budgets.filter((b) => b.id !== id),
      }));
    },
    [persist]
  );

  const setTheme = useCallback(
    (theme: ThemeMode) => {
      document.documentElement.classList.toggle("dark", theme === "dark");
      document.documentElement.classList.toggle("light", theme === "light");
      persist((prev) => ({
        ...prev,
        settings: { ...prev.settings, theme },
      }));
    },
    [persist]
  );

  const resetSampleData = useCallback(async () => {
    const seeded = createSeededState();
    seeded.settings.theme = state.settings.theme;
    setState(seeded);
    await saveState(seeded);
  }, [state.settings.theme]);

  const clearAllData = useCallback(async () => {
    const empty = createEmptyState();
    empty.settings.theme = state.settings.theme;
    setState(empty);
    await clearState();
    await saveState(empty);
  }, [state.settings.theme]);

  const value = useMemo<FinanceContextValue>(
    () => ({
      ready,
      transactions: state.transactions,
      budgets: state.budgets,
      settings: state.settings,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      upsertBudget,
      deleteBudget,
      setTheme,
      resetSampleData,
      clearAllData,
    }),
    [
      ready,
      state,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      upsertBudget,
      deleteBudget,
      setTheme,
      resetSampleData,
      clearAllData,
    ]
  );

  return (
    <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
  );
}

export function useFinance() {
  const ctx = useContext(FinanceContext);
  if (!ctx) throw new Error("useFinance must be used within FinanceProvider");
  return ctx;
}
