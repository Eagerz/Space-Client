"use client";

import { cn } from "@/lib/utils";
import type { InputHTMLAttributes, ReactNode } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftSlot?: ReactNode;
}

export function Input({
  label,
  error,
  hint,
  leftSlot,
  className,
  id,
  ...props
}: InputProps) {
  const inputId = id ?? props.name;
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      {label && (
        <span className="font-medium text-[var(--text-muted)]">{label}</span>
      )}
      <div className="relative">
        {leftSlot && (
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-[var(--text-dim)]">
            {leftSlot}
          </span>
        )}
        <input
          id={inputId}
          className={cn(
            "w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-[var(--text)] outline-none transition-colors placeholder:text-[var(--text-dim)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20",
            leftSlot ? "pl-9" : "",
            error
              ? "border-[var(--danger)] focus:border-[var(--danger)] focus:ring-[var(--danger)]/20"
              : "",
            className
          )}
          {...props}
        />
      </div>
      {error ? (
        <span className="text-xs text-[var(--danger)]">{error}</span>
      ) : hint ? (
        <span className="text-xs text-[var(--text-dim)]">{hint}</span>
      ) : null}
    </label>
  );
}
