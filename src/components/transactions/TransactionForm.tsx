"use client";

import { useMemo, useState } from "react";
import { format } from "date-fns";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import {
  getCategoriesByType,
  PAYMENT_METHODS,
  RECURRENCE_OPTIONS,
} from "@/lib/categories";
import { parseAmount } from "@/lib/utils";
import type {
  PaymentMethod,
  RecurrenceFrequency,
  Transaction,
  TransactionType,
} from "@/lib/types";
import { useFinance } from "@/context/FinanceContext";

interface TransactionFormProps {
  initial?: Transaction | null;
  onDone: () => void;
}

export function TransactionForm({ initial, onDone }: TransactionFormProps) {
  const { addTransaction, updateTransaction } = useFinance();
  const [type, setType] = useState<TransactionType>(initial?.type ?? "expense");
  const [amount, setAmount] = useState(
    initial ? String(initial.amount) : ""
  );
  const [categoryId, setCategoryId] = useState(initial?.categoryId ?? "");
  const [date, setDate] = useState(
    initial?.date ?? format(new Date(), "yyyy-MM-dd")
  );
  const [note, setNote] = useState(initial?.note ?? "");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(
    initial?.paymentMethod ?? "debit"
  );
  const [isRecurring, setIsRecurring] = useState(Boolean(initial?.recurring));
  const [frequency, setFrequency] = useState<RecurrenceFrequency>(
    initial?.recurring?.frequency ?? "monthly"
  );
  const [error, setError] = useState<string | null>(null);

  const categories = useMemo(() => getCategoriesByType(type), [type]);

  const selectedCategoryValid = categories.some((c) => c.id === categoryId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseAmount(amount);
    if (parsed === null) {
      setError("Enter a valid non-negative amount greater than zero.");
      return;
    }
    const payload = {
      type,
      amount: parsed,
      categoryId: selectedCategoryValid ? categoryId : categories[0]?.id ?? "",
      date,
      note,
      paymentMethod,
      recurring: isRecurring ? { frequency } : undefined,
    };
    const result = initial
      ? updateTransaction(initial.id, payload)
      : addTransaction(payload);
    if (result) {
      setError(result);
      return;
    }
    onDone();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-2 rounded-xl bg-[var(--surface-2)] p-1">
        {(["expense", "income"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => {
              setType(t);
              setCategoryId("");
            }}
            className={
              type === t
                ? "rounded-lg bg-[var(--surface)] py-2 text-sm font-medium text-[var(--text)] shadow-sm"
                : "rounded-lg py-2 text-sm font-medium text-[var(--text-muted)]"
            }
          >
            {t === "expense" ? "Expense" : "Income"}
          </button>
        ))}
      </div>

      <Input
        label="Amount"
        inputMode="decimal"
        placeholder="0.00"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        required
      />

      <Select
        label="Category"
        value={selectedCategoryValid ? categoryId : ""}
        onChange={(e) => setCategoryId(e.target.value)}
        options={[
          { value: "", label: "Select category" },
          ...categories.map((c) => ({ value: c.id, label: c.name })),
        ]}
        required
      />

      <Input
        label="Date"
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />

      <Input
        label="Note"
        placeholder="Optional description"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        maxLength={120}
      />

      <Select
        label="Payment method"
        value={paymentMethod}
        onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
        options={PAYMENT_METHODS.map((m) => ({
          value: m.id,
          label: m.label,
        }))}
      />

      <label className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3 py-3 text-sm">
        <input
          type="checkbox"
          checked={isRecurring}
          onChange={(e) => setIsRecurring(e.target.checked)}
          className="h-4 w-4 accent-[var(--accent)]"
        />
        <span className="text-[var(--text)]">Recurring transaction</span>
      </label>

      {isRecurring && (
        <Select
          label="Frequency"
          value={frequency}
          onChange={(e) => setFrequency(e.target.value as RecurrenceFrequency)}
          options={RECURRENCE_OPTIONS.map((o) => ({
            value: o.id,
            label: o.label,
          }))}
        />
      )}

      {error && (
        <p className="rounded-xl bg-[var(--danger-soft)] px-3 py-2 text-sm text-[var(--danger)]">
          {error}
        </p>
      )}

      <div className="flex gap-2 pt-2">
        <Button type="button" variant="secondary" className="flex-1" onClick={onDone}>
          Cancel
        </Button>
        <Button type="submit" className="flex-1">
          {initial ? "Save changes" : "Add transaction"}
        </Button>
      </div>
    </form>
  );
}
