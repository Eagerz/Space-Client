"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/Input";
import { formatCurrency, parseAmount } from "@/lib/utils";
import { useFinance } from "@/context/FinanceContext";

function useSafeAmount(raw: string, fallback = 0) {
  const parsed = parseAmount(raw);
  return parsed ?? fallback;
}

export function EmergencyFundCalculator() {
  const { settings } = useFinance();
  const [monthlyEssentials, setMonthlyEssentials] = useState("2800");
  const [months, setMonths] = useState("6");
  const [currentSavings, setCurrentSavings] = useState("1200");

  const essentials = useSafeAmount(monthlyEssentials);
  const monthCount = Math.max(1, Math.min(24, Number(months) || 1));
  const current = useSafeAmount(currentSavings);
  const target = essentials * monthCount;
  const remaining = Math.max(target - current, 0);
  const progress = target > 0 ? Math.min((current / target) * 100, 100) : 0;

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/80 p-5">
      <h3 className="font-[family-name:var(--font-display)] text-xl text-[var(--text)]">
        Emergency Fund Estimator
      </h3>
      <p className="mt-1 text-sm text-[var(--text-muted)]">
        Estimate a cash cushion based on essential monthly costs.
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <Input
          label="Monthly essentials"
          inputMode="decimal"
          value={monthlyEssentials}
          onChange={(e) => setMonthlyEssentials(e.target.value)}
        />
        <Input
          label="Months of cover"
          inputMode="numeric"
          value={months}
          onChange={(e) => setMonths(e.target.value)}
          hint="1–24 months"
        />
        <Input
          label="Current savings"
          inputMode="decimal"
          value={currentSavings}
          onChange={(e) => setCurrentSavings(e.target.value)}
        />
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <Stat
          label="Target fund"
          value={formatCurrency(target, settings.currency)}
        />
        <Stat
          label="Still needed"
          value={formatCurrency(remaining, settings.currency)}
        />
        <Stat label="Progress" value={`${progress.toFixed(0)}%`} />
      </div>
      <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-[var(--surface-3)]">
        <div
          className="h-full rounded-full bg-[var(--accent)] transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

export function CompoundInterestCalculator() {
  const { settings } = useFinance();
  const [principal, setPrincipal] = useState("5000");
  const [monthly, setMonthly] = useState("300");
  const [rate, setRate] = useState("7");
  const [years, setYears] = useState("10");

  const result = useMemo(() => {
    const p = parseAmount(principal) ?? 0;
    const m = parseAmount(monthly) ?? 0;
    const r = Number(rate);
    const y = Number(years);
    if (!Number.isFinite(r) || r < 0 || !Number.isFinite(y) || y <= 0) {
      return { future: 0, contributed: 0, growth: 0 };
    }
    const months = Math.min(Math.floor(y * 12), 600);
    const monthlyRate = r / 100 / 12;
    let balance = p;
    for (let i = 0; i < months; i++) {
      balance = balance * (1 + monthlyRate) + m;
    }
    const contributed = p + m * months;
    return {
      future: balance,
      contributed,
      growth: Math.max(balance - contributed, 0),
    };
  }, [principal, monthly, rate, years]);

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/80 p-5">
      <h3 className="font-[family-name:var(--font-display)] text-xl text-[var(--text)]">
        Compound Interest Growth
      </h3>
      <p className="mt-1 text-sm text-[var(--text-muted)]">
        Project long-term growth with monthly contributions.
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Input
          label="Starting amount"
          inputMode="decimal"
          value={principal}
          onChange={(e) => setPrincipal(e.target.value)}
        />
        <Input
          label="Monthly contribution"
          inputMode="decimal"
          value={monthly}
          onChange={(e) => setMonthly(e.target.value)}
        />
        <Input
          label="Annual return %"
          inputMode="decimal"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
        />
        <Input
          label="Years"
          inputMode="numeric"
          value={years}
          onChange={(e) => setYears(e.target.value)}
          hint="Up to 50 years"
        />
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <Stat
          label="Future value"
          value={formatCurrency(result.future, settings.currency)}
          accent
        />
        <Stat
          label="Total contributed"
          value={formatCurrency(result.contributed, settings.currency)}
        />
        <Stat
          label="Growth"
          value={formatCurrency(result.growth, settings.currency)}
        />
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="rounded-xl bg-[var(--surface-2)] p-3">
      <p className="text-xs text-[var(--text-dim)]">{label}</p>
      <p
        className={
          accent
            ? "mt-1 font-[family-name:var(--font-display)] text-xl text-[var(--accent)]"
            : "mt-1 font-[family-name:var(--font-display)] text-xl text-[var(--text)]"
        }
      >
        {value}
      </p>
    </div>
  );
}
