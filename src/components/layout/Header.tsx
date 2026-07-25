"use client";

import type { ReactNode } from "react";
import { Moon, Sun } from "lucide-react";
import { useFinance } from "@/context/FinanceContext";
import { Button } from "@/components/ui/Button";

export function Header({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  const { settings, setTheme } = useFinance();
  const isDark = settings.theme === "dark";

  return (
    <header className="sticky top-0 z-30 flex items-start justify-between gap-4 border-b border-[var(--border)]/70 bg-[var(--bg)]/75 px-4 py-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="min-w-0">
        <div className="mb-1 font-[family-name:var(--font-display)] text-sm tracking-wide text-[var(--accent)] md:hidden">
          Tally
        </div>
        <h1 className="truncate font-[family-name:var(--font-display)] text-2xl tracking-tight text-[var(--text)] sm:text-3xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-1 text-sm text-[var(--text-muted)]">{subtitle}</p>
        )}
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <Button
          variant="secondary"
          size="sm"
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          onClick={() => setTheme(isDark ? "light" : "dark")}
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
        {action}
      </div>
    </header>
  );
}
