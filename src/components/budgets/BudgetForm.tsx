"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { getCategoriesByType } from "@/lib/categories";
import { parseAmount } from "@/lib/utils";
import { useFinance } from "@/context/FinanceContext";

interface Props {
  onDone: () => void;
  initialCategoryId?: string;
  initialLimit?: number;
}

export function BudgetForm({
  onDone,
  initialCategoryId,
  initialLimit,
}: Props) {
  const { budgets, upsertBudget } = useFinance();
  const expenseCategories = useMemo(() => getCategoriesByType("expense"), []);
  const used = new Set(budgets.map((b) => b.categoryId));

  const available = expenseCategories.filter(
    (c) => !used.has(c.id) || c.id === initialCategoryId
  );

  const [categoryId, setCategoryId] = useState(
    initialCategoryId ?? available[0]?.id ?? ""
  );
  const [limit, setLimit] = useState(
    initialLimit != null ? String(initialLimit) : ""
  );
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseAmount(limit);
    if (parsed === null) {
      setError("Enter a valid positive budget limit.");
      return;
    }
    const result = upsertBudget(categoryId, parsed);
    if (result) {
      setError(result);
      return;
    }
    onDone();
  };

  if (available.length === 0) {
    return (
      <div className="space-y-4 text-sm text-[var(--text-muted)]">
        <p>All expense categories already have budgets.</p>
        <Button className="w-full" onClick={onDone}>
          Close
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Select
        label="Category"
        value={categoryId}
        onChange={(e) => setCategoryId(e.target.value)}
        options={available.map((c) => ({ value: c.id, label: c.name }))}
      />
      <Input
        label="Monthly limit"
        inputMode="decimal"
        placeholder="0.00"
        value={limit}
        onChange={(e) => setLimit(e.target.value)}
        required
      />
      {error && (
        <p className="rounded-xl bg-[var(--danger-soft)] px-3 py-2 text-sm text-[var(--danger)]">
          {error}
        </p>
      )}
      <div className="flex gap-2">
        <Button type="button" variant="secondary" className="flex-1" onClick={onDone}>
          Cancel
        </Button>
        <Button type="submit" className="flex-1">
          Save budget
        </Button>
      </div>
    </form>
  );
}
