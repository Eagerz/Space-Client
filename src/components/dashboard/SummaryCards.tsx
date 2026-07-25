"use client";

import { ArrowDownRight, ArrowUpRight, Percent, Wallet } from "lucide-react";
import type { DashboardSummary } from "@/lib/types";
import { formatCurrency, formatPercent, cn } from "@/lib/utils";

export function SummaryCards({
  summary,
  currency,
}: {
  summary: DashboardSummary;
  currency: string;
}) {
  const cards = [
    {
      label: "Income",
      value: formatCurrency(summary.totalIncome, currency),
      icon: ArrowUpRight,
      tone: "text-[var(--accent)]",
      soft: "bg-[var(--accent-soft)]",
    },
    {
      label: "Expenses",
      value: formatCurrency(summary.totalExpenses, currency),
      icon: ArrowDownRight,
      tone: "text-[var(--danger)]",
      soft: "bg-[var(--danger-soft)]",
    },
    {
      label: "Net Savings",
      value: formatCurrency(summary.netSavings, currency),
      icon: Wallet,
      tone:
        summary.netSavings >= 0
          ? "text-[var(--accent)]"
          : "text-[var(--danger)]",
      soft:
        summary.netSavings >= 0
          ? "bg-[var(--accent-soft)]"
          : "bg-[var(--danger-soft)]",
    },
    {
      label: "Savings Rate",
      value: formatPercent(summary.savingsRate),
      icon: Percent,
      tone:
        summary.savingsRate >= 20
          ? "text-[var(--accent)]"
          : summary.savingsRate >= 0
            ? "text-[var(--warning)]"
            : "text-[var(--danger)]",
      soft:
        summary.savingsRate >= 20
          ? "bg-[var(--accent-soft)]"
          : summary.savingsRate >= 0
            ? "bg-[var(--warning-soft)]"
            : "bg-[var(--danger-soft)]",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {cards.map((card, i) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]/80 p-4 transition-transform duration-300 hover:-translate-y-0.5"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[var(--text-dim)]">
                  {card.label}
                </p>
                <p
                  className={cn(
                    "mt-2 font-[family-name:var(--font-display)] text-2xl tracking-tight sm:text-3xl",
                    card.tone
                  )}
                >
                  {card.value}
                </p>
              </div>
              <div
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-xl",
                  card.soft,
                  card.tone
                )}
              >
                <Icon className="h-4 w-4" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
