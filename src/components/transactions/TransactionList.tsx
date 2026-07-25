"use client";

import { Pencil, RefreshCw, Trash2 } from "lucide-react";
import type { Transaction } from "@/lib/types";
import { getCategoryById, PAYMENT_METHODS, RECURRENCE_OPTIONS } from "@/lib/categories";
import { formatCurrency, formatDate, cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Receipt } from "lucide-react";

interface Props {
  transactions: Transaction[];
  currency: string;
  onEdit: (tx: Transaction) => void;
  onDelete: (id: string) => void;
  onAdd: () => void;
}

export function TransactionList({
  transactions,
  currency,
  onEdit,
  onDelete,
  onAdd,
}: Props) {
  if (transactions.length === 0) {
    return (
      <EmptyState
        icon={<Receipt className="h-6 w-6" />}
        title="No transactions found"
        description="Try adjusting filters or add your first income or expense."
        actionLabel="Add transaction"
        onAction={onAdd}
      />
    );
  }

  return (
    <ul className="divide-y divide-[var(--border)] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]/80">
      {transactions.map((tx) => {
        const category = getCategoryById(tx.categoryId);
        const method = PAYMENT_METHODS.find((m) => m.id === tx.paymentMethod);
        const freq = RECURRENCE_OPTIONS.find(
          (f) => f.id === tx.recurring?.frequency
        );
        return (
          <li
            key={tx.id}
            className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex min-w-0 items-start gap-3">
              <div
                className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xs font-bold text-[var(--bg)]"
                style={{ background: category?.color ?? "#94A3B8" }}
              >
                {(category?.name ?? "?").slice(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-medium text-[var(--text)]">
                    {tx.note || category?.name || "Transaction"}
                  </p>
                  {tx.recurring && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-[var(--surface-2)] px-1.5 py-0.5 text-[11px] text-[var(--text-muted)]">
                      <RefreshCw className="h-3 w-3" />
                      {freq?.label}
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-[var(--text-dim)]">
                  {category?.name} · {method?.label} · {formatDate(tx.date)}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between gap-3 sm:justify-end">
              <p
                className={cn(
                  "font-semibold",
                  tx.type === "income"
                    ? "text-[var(--accent)]"
                    : "text-[var(--text)]"
                )}
              >
                {tx.type === "income" ? "+" : "-"}
                {formatCurrency(tx.amount, currency)}
              </p>
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  aria-label="Edit transaction"
                  onClick={() => onEdit(tx)}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  aria-label="Delete transaction"
                  onClick={() => onDelete(tx.id)}
                >
                  <Trash2 className="h-4 w-4 text-[var(--danger)]" />
                </Button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
