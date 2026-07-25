"use client";

import { AlertTriangle, Pencil, Trash2 } from "lucide-react";
import type { BudgetProgress } from "@/lib/types";
import { formatCurrency, formatPercent, cn } from "@/lib/utils";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { PiggyBank } from "lucide-react";

interface Props {
  items: BudgetProgress[];
  currency: string;
  onEdit: (item: BudgetProgress) => void;
  onDelete: (id: string) => void;
  onAdd: () => void;
}

export function BudgetProgressList({
  items,
  currency,
  onEdit,
  onDelete,
  onAdd,
}: Props) {
  if (items.length === 0) {
    return (
      <EmptyState
        icon={<PiggyBank className="h-6 w-6" />}
        title="No budgets yet"
        description="Set monthly spending limits by category to track progress in real time."
        actionLabel="Create budget"
        onAction={onAdd}
      />
    );
  }

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div
          key={item.budget.id}
          className={cn(
            "rounded-2xl border bg-[var(--surface)]/80 p-4 transition-colors",
            item.status === "ok" && "border-[var(--border)]",
            item.status === "warning" && "border-[var(--warning)]/40",
            item.status === "danger" && "border-[var(--danger)]/50"
          )}
        >
          <div className="mb-3 flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: item.category.color }}
                />
                <h3 className="font-medium text-[var(--text)]">
                  {item.category.name}
                </h3>
                {item.status !== "ok" && (
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium",
                      item.status === "warning" &&
                        "bg-[var(--warning-soft)] text-[var(--warning)]",
                      item.status === "danger" &&
                        "bg-[var(--danger-soft)] text-[var(--danger)]"
                    )}
                  >
                    <AlertTriangle className="h-3 w-3" />
                    {item.status === "warning" ? "Near limit" : "Over budget"}
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-[var(--text-dim)]">
                {formatCurrency(item.spent, currency)} of{" "}
                {formatCurrency(item.budget.monthlyLimit, currency)} ·{" "}
                {item.remaining >= 0
                  ? `${formatCurrency(item.remaining, currency)} left`
                  : `${formatCurrency(Math.abs(item.remaining), currency)} over`}
              </p>
            </div>
            <div className="flex items-center gap-1">
              <span
                className={cn(
                  "mr-1 text-sm font-semibold",
                  item.status === "ok" && "text-[var(--accent)]",
                  item.status === "warning" && "text-[var(--warning)]",
                  item.status === "danger" && "text-[var(--danger)]"
                )}
              >
                {formatPercent(item.percentage)}
              </span>
              <Button
                variant="ghost"
                size="sm"
                aria-label="Edit budget"
                onClick={() => onEdit(item)}
              >
                <Pencil className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                aria-label="Delete budget"
                onClick={() => onDelete(item.budget.id)}
              >
                <Trash2 className="h-4 w-4 text-[var(--danger)]" />
              </Button>
            </div>
          </div>
          <ProgressBar value={item.percentage} status={item.status} />
        </div>
      ))}
    </div>
  );
}
