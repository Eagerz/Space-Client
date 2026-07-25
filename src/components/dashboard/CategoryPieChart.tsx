"use client";

import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import type { CategorySpend } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { EmptyState } from "@/components/ui/EmptyState";
import { PieChart as PieIcon } from "lucide-react";

export function CategoryPieChart({
  data,
  currency,
}: {
  data: CategorySpend[];
  currency: string;
}) {
  if (data.length === 0) {
    return (
      <EmptyState
        icon={<PieIcon className="h-6 w-6" />}
        title="No expense data"
        description="Log some expenses to see your category breakdown."
      />
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-[1.1fr_0.9fr] md:items-center">
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="amount"
              nameKey="name"
              innerRadius={58}
              outerRadius={90}
              paddingAngle={3}
              strokeWidth={0}
            >
              {data.map((entry) => (
                <Cell key={entry.categoryId} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) =>
                formatCurrency(typeof value === "number" ? value : Number(value), currency)
              }
              contentStyle={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: 12,
                color: "var(--text)",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <ul className="space-y-2">
        {data.slice(0, 6).map((item) => (
          <li
            key={item.categoryId}
            className="flex items-center justify-between gap-3 text-sm"
          >
            <div className="flex min-w-0 items-center gap-2">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ background: item.color }}
              />
              <span className="truncate text-[var(--text-muted)]">
                {item.name}
              </span>
            </div>
            <span className="shrink-0 font-medium text-[var(--text)]">
              {item.percentage.toFixed(0)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
