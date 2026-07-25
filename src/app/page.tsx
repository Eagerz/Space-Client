"use client";

import { useMemo } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { SummaryCards } from "@/components/dashboard/SummaryCards";
import { CategoryPieChart } from "@/components/dashboard/CategoryPieChart";
import { MonthlyTrendChart } from "@/components/dashboard/MonthlyTrendChart";
import { RecentTransactions } from "@/components/dashboard/RecentTransactions";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { useFinance } from "@/context/FinanceContext";
import {
  budgetProgressList,
  categoryBreakdown,
  computeSummary,
  currentMonthRange,
  filterTransactions,
  formatCurrency,
  monthlyTrend,
} from "@/lib/utils";

export default function DashboardPage() {
  const { transactions, budgets, settings } = useFinance();
  const range = currentMonthRange();

  const monthTx = useMemo(
    () =>
      filterTransactions(transactions, {
        type: "all",
        categoryId: "all",
        startDate: range.start,
        endDate: range.end,
        search: "",
      }),
    [transactions, range.start, range.end]
  );

  const summary = useMemo(() => computeSummary(monthTx), [monthTx]);
  const breakdown = useMemo(() => categoryBreakdown(monthTx), [monthTx]);
  const trend = useMemo(() => monthlyTrend(transactions, 6), [transactions]);
  const budgetsProgress = useMemo(
    () => budgetProgressList(budgets, transactions, range.start, range.end),
    [budgets, transactions, range.start, range.end]
  );

  return (
    <AppShell
      title="Dashboard"
      subtitle="This month at a glance — stored only on your device."
      action={
        <Link href="/transactions?new=1">
          <Button size="sm">
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Add</span>
          </Button>
        </Link>
      }
    >
      <div className="space-y-6">
        <SummaryCards summary={summary} currency={settings.currency} />

        <div className="grid gap-4 xl:grid-cols-2">
          <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/80 p-4 sm:p-5">
            <h2 className="mb-4 font-[family-name:var(--font-display)] text-lg text-[var(--text)]">
              Spending by category
            </h2>
            <CategoryPieChart data={breakdown} currency={settings.currency} />
          </section>

          <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/80 p-4 sm:p-5">
            <h2 className="mb-4 font-[family-name:var(--font-display)] text-lg text-[var(--text)]">
              Monthly trend
            </h2>
            <MonthlyTrendChart data={trend} currency={settings.currency} />
          </section>
        </div>

        <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
          <RecentTransactions
            transactions={transactions}
            currency={settings.currency}
          />

          <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/80 p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-[family-name:var(--font-display)] text-lg text-[var(--text)]">
                Budget pulse
              </h2>
              <Link
                href="/budgets"
                className="text-sm text-[var(--accent)] hover:underline"
              >
                Manage
              </Link>
            </div>
            <div className="space-y-4">
              {budgetsProgress.slice(0, 5).map((item) => (
                <div key={item.budget.id}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="text-[var(--text-muted)]">
                      {item.category.name}
                    </span>
                    <span className="text-[var(--text)]">
                      {formatCurrency(item.spent, settings.currency)} /{" "}
                      {formatCurrency(item.budget.monthlyLimit, settings.currency)}
                    </span>
                  </div>
                  <ProgressBar value={item.percentage} status={item.status} />
                </div>
              ))}
              {budgetsProgress.length === 0 && (
                <p className="text-sm text-[var(--text-muted)]">
                  No budgets yet. Create category limits to track spending.
                </p>
              )}
            </div>
          </section>
        </div>
      </div>
    </AppShell>
  );
}
