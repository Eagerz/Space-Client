"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { MonthlyTrendPoint } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

export function MonthlyTrendChart({
  data,
  currency,
}: {
  data: MonthlyTrendPoint[];
  currency: string;
}) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barGap={6}>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fill: "var(--text-dim)", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "var(--text-dim)", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) =>
              formatCurrency(v, currency, true).replace(".0", "")
            }
          />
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
          <Legend
            wrapperStyle={{ color: "var(--text-muted)", fontSize: 12 }}
          />
          <Bar
            dataKey="income"
            name="Income"
            fill="var(--accent)"
            radius={[8, 8, 0, 0]}
          />
          <Bar
            dataKey="expenses"
            name="Expenses"
            fill="var(--danger)"
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
