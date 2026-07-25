"use client";

import { Moon, RotateCcw, Sun, Trash2 } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/Button";
import { useFinance } from "@/context/FinanceContext";

export default function SettingsPage() {
  const {
    settings,
    setTheme,
    resetSampleData,
    clearAllData,
    transactions,
    budgets,
  } = useFinance();

  return (
    <AppShell
      title="Settings"
      subtitle="Theme, data controls, and privacy notes."
    >
      <div className="mx-auto max-w-2xl space-y-4">
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/80 p-5">
          <h2 className="font-[family-name:var(--font-display)] text-lg text-[var(--text)]">
            Appearance
          </h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Dark mode is on by default. Switch anytime.
          </p>
          <div className="mt-4 flex gap-2">
            <Button
              variant={settings.theme === "dark" ? "primary" : "secondary"}
              onClick={() => setTheme("dark")}
            >
              <Moon className="h-4 w-4" />
              Dark
            </Button>
            <Button
              variant={settings.theme === "light" ? "primary" : "secondary"}
              onClick={() => setTheme("light")}
            >
              <Sun className="h-4 w-4" />
              Light
            </Button>
          </div>
        </section>

        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/80 p-5">
          <h2 className="font-[family-name:var(--font-display)] text-lg text-[var(--text)]">
            Local data
          </h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            You currently have {transactions.length} transactions and{" "}
            {budgets.length} budgets stored in IndexedDB with LocalStorage
            fallback.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button
              variant="secondary"
              onClick={() => {
                if (
                  confirm(
                    "Reload demo sample data? This replaces your current transactions and budgets."
                  )
                ) {
                  void resetSampleData();
                }
              }}
            >
              <RotateCcw className="h-4 w-4" />
              Reload sample data
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                if (
                  confirm(
                    "Clear all local finance data? This cannot be undone."
                  )
                ) {
                  void clearAllData();
                }
              }}
            >
              <Trash2 className="h-4 w-4" />
              Clear all data
            </Button>
          </div>
        </section>

        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/80 p-5">
          <h2 className="font-[family-name:var(--font-display)] text-lg text-[var(--text)]">
            Privacy
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[var(--text-muted)]">
            <li>No accounts, servers, or analytics.</li>
            <li>All finance data stays in your browser.</li>
            <li>Clearing site data in the browser will remove your ledger.</li>
          </ul>
        </section>
      </div>
    </AppShell>
  );
}
