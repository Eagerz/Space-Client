"use client";

import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  status?: "ok" | "warning" | "danger";
  className?: string;
}

export function ProgressBar({
  value,
  status = "ok",
  className,
}: ProgressBarProps) {
  const width = Math.min(Math.max(value, 0), 100);
  return (
    <div
      className={cn(
        "h-2.5 w-full overflow-hidden rounded-full bg-[var(--surface-3)]",
        className
      )}
    >
      <div
        className={cn(
          "h-full rounded-full transition-all duration-500 ease-out",
          status === "ok" && "bg-[var(--accent)]",
          status === "warning" && "bg-[var(--warning)]",
          status === "danger" && "bg-[var(--danger)]"
        )}
        style={{ width: `${width}%` }}
      />
    </div>
  );
}
