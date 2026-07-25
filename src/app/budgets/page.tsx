"use client";

import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { BudgetForm } from "@/components/budgets/BudgetForm";
import { BudgetProgressList } from "@/components/budgets/BudgetProgressList";
import { useFinance } from "@/context/FinanceContext";
import { budgetProgressList, currentMonthRange, formatCurrency } from "@/lib/utils";
import type { BudgetProgress } from "@/lib/types";

export default function BudgetsPage() {
  const { budgets, transactions, settings, deleteBudget } = useFinance();
  const range = currentMonthRange();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<BudgetProgress | null>(null);

  const items = useMemo(
    () => budgetProgressList(budgets, transactions, range.start, range.end),
    [budgets, transactions, range.start, range.end]
  );

  const totals = useMemo(() => {
    const limit = items.reduce((s, i) => s + i.budget.monthlyLimit, 0);
    const spent = items.reduce((s, i) => s + i.spent, 0);
    return { limit, spent, remaining: limit - spent };
  }, [items]);

  return (
    <AppShell
      title="Budgets"
      subtitle="Monthly category limits with live progress and smart alerts."
      action={
        <Button
          size="sm"
          onClick={() => {
            setEditing(null);
            setOpen(true);
          }}
        >
          <Plus className="h-4 w-4" />
          New
        </Button>
      }
    >
      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-3">
          <Metric
            label="Total limit"
            value={formatCurrency(totals.limit, settings.currency)}
          />
          <Metric
            label="Spent"
            value={formatCurrency(totals.spent, settings.currency)}
          />
          <Metric
            label="Remaining"
            value={formatCurrency(totals.remaining, settings.currency)}
            accent={totals.remaining >= 0}
          />
        </div>

        <BudgetProgressList
          items={items}
          currency={settings.currency}
          onEdit={(item) => {
            setEditing(item);
            setOpen(true);
          }}
          onDelete={deleteBudget}
          onAdd={() => {
            setEditing(null);
            setOpen(true);
          }}
        />
      </div>

      <Modal
        open={open}
        title={editing ? "Edit budget" : "Create budget"}
        onClose={() => {
          setOpen(false);
          setEditing(null);
        }}
      >
        <BudgetForm
          initialCategoryId={editing?.budget.categoryId}
          initialLimit={editing?.budget.monthlyLimit}
          onDone={() => {
            setOpen(false);
            setEditing(null);
          }}
        />
      </Modal>
    </AppShell>
  );
}

function Metric({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/80 p-3 sm:p-4">
      <p className="text-xs uppercase tracking-wider text-[var(--text-dim)]">
        {label}
      </p>
      <p
        className={
          accent
            ? "mt-1 font-[family-name:var(--font-display)] text-lg text-[var(--accent)] sm:text-2xl"
            : "mt-1 font-[family-name:var(--font-display)] text-lg text-[var(--text)] sm:text-2xl"
        }
      >
        {value}
      </p>
    </div>
  );
}
