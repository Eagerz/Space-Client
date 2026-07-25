"use client";

import type { ReactNode } from "react";
import { BottomNav } from "./BottomNav";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { useFinance } from "@/context/FinanceContext";

export function AppShell({
  children,
  title,
  subtitle,
  action,
}: {
  children: ReactNode;
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  const { ready } = useFinance();

  return (
    <div className="relative min-h-dvh bg-[var(--bg)] text-[var(--text)]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-[var(--accent)]/10 blur-3xl" />
        <div className="absolute right-0 top-40 h-80 w-80 rounded-full bg-[var(--accent-2)]/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-[var(--warning)]/5 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, var(--text) 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      <div className="relative mx-auto flex min-h-dvh w-full max-w-7xl">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col pb-24 md:pb-0">
          <Header title={title} subtitle={subtitle} action={action} />
          <main className="flex-1 px-4 pb-8 pt-2 sm:px-6 lg:px-8">
            {!ready ? (
              <div className="flex h-64 items-center justify-center text-sm text-[var(--text-muted)]">
                Loading your local ledger…
              </div>
            ) : (
              <div className="animate-fade-in">{children}</div>
            )}
          </main>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
