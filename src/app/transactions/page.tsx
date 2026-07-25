"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Plus } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { TransactionForm } from "@/components/transactions/TransactionForm";
import { TransactionFiltersBar } from "@/components/transactions/TransactionFilters";
import { TransactionList } from "@/components/transactions/TransactionList";
import { useFinance } from "@/context/FinanceContext";
import { currentMonthRange, filterTransactions } from "@/lib/utils";
import type { Transaction, TransactionFilters } from "@/lib/types";

function TransactionsContent() {
  const { transactions, settings, deleteTransaction } = useFinance();
  const searchParams = useSearchParams();
  const range = currentMonthRange();
  const [filters, setFilters] = useState<TransactionFilters>({
    type: "all",
    categoryId: "all",
    startDate: range.start,
    endDate: range.end,
    search: "",
  });
  const [open, setOpen] = useState(() => searchParams.get("new") === "1");
  const [editing, setEditing] = useState<Transaction | null>(null);

  const filtered = useMemo(
    () => filterTransactions(transactions, filters),
    [transactions, filters]
  );

  return (
    <AppShell
      title="Transactions"
      subtitle="Log income and expenses. Filter by date, category, or type."
      action={
        <Button
          size="sm"
          onClick={() => {
            setEditing(null);
            setOpen(true);
          }}
        >
          <Plus className="h-4 w-4" />
          Add
        </Button>
      }
    >
      <div className="space-y-4">
        <TransactionFiltersBar filters={filters} onChange={setFilters} />
        <div className="flex items-center justify-between text-sm text-[var(--text-muted)]">
          <span>
            {filtered.length} transaction{filtered.length === 1 ? "" : "s"}
          </span>
          <button
            type="button"
            className="text-[var(--accent)] hover:underline"
            onClick={() =>
              setFilters({
                type: "all",
                categoryId: "all",
                startDate: "",
                endDate: "",
                search: "",
              })
            }
          >
            Clear filters
          </button>
        </div>
        <TransactionList
          transactions={filtered}
          currency={settings.currency}
          onEdit={(tx) => {
            setEditing(tx);
            setOpen(true);
          }}
          onDelete={deleteTransaction}
          onAdd={() => {
            setEditing(null);
            setOpen(true);
          }}
        />
      </div>

      <Modal
        open={open}
        title={editing ? "Edit transaction" : "Add transaction"}
        onClose={() => setOpen(false)}
      >
        <TransactionForm
          initial={editing}
          onDone={() => {
            setOpen(false);
            setEditing(null);
          }}
        />
      </Modal>
    </AppShell>
  );
}

export default function TransactionsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center text-sm text-[var(--text-muted)]">
          Loading transactions…
        </div>
      }
    >
      <TransactionsContent />
    </Suspense>
  );
}
