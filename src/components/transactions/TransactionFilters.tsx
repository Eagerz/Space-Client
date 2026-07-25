"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { CATEGORIES } from "@/lib/categories";
import type { TransactionFilters as Filters } from "@/lib/types";

interface Props {
  filters: Filters;
  onChange: (next: Filters) => void;
}

export function TransactionFiltersBar({ filters, onChange }: Props) {
  return (
    <div className="grid gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/80 p-4 sm:grid-cols-2 lg:grid-cols-5">
      <Input
        label="Search"
        placeholder="Note or category"
        value={filters.search}
        onChange={(e) => onChange({ ...filters, search: e.target.value })}
        leftSlot={<Search className="h-4 w-4" />}
      />
      <Select
        label="Type"
        value={filters.type}
        onChange={(e) =>
          onChange({
            ...filters,
            type: e.target.value as Filters["type"],
          })
        }
        options={[
          { value: "all", label: "All types" },
          { value: "income", label: "Income" },
          { value: "expense", label: "Expense" },
        ]}
      />
      <Select
        label="Category"
        value={filters.categoryId}
        onChange={(e) =>
          onChange({ ...filters, categoryId: e.target.value })
        }
        options={[
          { value: "all", label: "All categories" },
          ...CATEGORIES.map((c) => ({ value: c.id, label: c.name })),
        ]}
      />
      <Input
        label="From"
        type="date"
        value={filters.startDate}
        onChange={(e) => onChange({ ...filters, startDate: e.target.value })}
      />
      <Input
        label="To"
        type="date"
        value={filters.endDate}
        onChange={(e) => onChange({ ...filters, endDate: e.target.value })}
      />
    </div>
  );
}
