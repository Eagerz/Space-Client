"use client";

import Link from "next/link";
import { ArrowRight, RefreshCw } from "lucide-react";
import type { Transaction } from "@/lib/types";
import { getCategoryById, PAYMENT_METHODS } from "@/lib/categories";
import { formatCurrency, formatDate, cn } from "@/lib/utils";

export function RecentTransactions({
  transactions,
  currency,
}: {
  transactions: Transaction[];
  currency: string;
}) {
  const recent = [...transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 6);

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/80">
      <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
        <h2 className="font-[family-name:var(--font-display)] text-lg text-[var(--text)]">
          Recent activity
        </h2>
        <Link
          href="/transactions"
          className="inline-flex items-center gap-1 text-sm text-[var(--accent)] hover:underline"
        >
          View all <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
      <ul className="divide-y divide-[var(--border)]">
        {recent.map((tx) => {
          const category = getCategoryById(tx.categoryId);
          const method = PAYMENT_METHODS.find((m) => m.id === tx.paymentMethod);
          return (
            <li
              key={tx.id}
              className="flex items-center justify-between gap-3 px-4 py-3"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold text-[var(--bg)]"
                  style={{ background: category?.color ?? "#94A3B8" }}
                >
                  {(category?.name ?? "?").slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className="truncate font-medium text-[var(--text)]">
                      {tx.note || category?.name || "Transaction"}
                    </p>
                    {tx.recurring && (
                      <RefreshCw className="h-3.5 w-3.5 shrink-0 text-[var(--text-dim)]" />
                    )}
                  </div>
                  <p className="truncate text-xs text-[var(--text-dim)]">
                    {category?.name} · {method?.label} · {formatDate(tx.date)}
                  </p>
                </div>
              </div>
              <p
                className={cn(
                  "shrink-0 font-semibold",
                  tx.type === "income"
                    ? "text-[var(--accent)]"
                    : "text-[var(--text)]"
                )}
              >
                {tx.type === "income" ? "+" : "-"}
                {formatCurrency(tx.amount, currency)}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
