"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import {
  GuideArticle,
  GuideHub,
} from "@/components/learn/GuideHub";
import {
  CompoundInterestCalculator,
  EmergencyFundCalculator,
} from "@/components/learn/Calculators";
import { GUIDES } from "@/lib/guides";
import type { Guide } from "@/lib/types";

export default function LearnPage() {
  const [selected, setSelected] = useState<Guide | null>(GUIDES[0] ?? null);

  return (
    <AppShell
      title="Learn"
      subtitle="Guides and calculators to build stronger money habits."
    >
      <div className="space-y-6">
        <div className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
          <GuideHub
            selectedId={selected?.id ?? null}
            onSelect={setSelected}
          />
          {selected ? (
            <GuideArticle guide={selected} />
          ) : (
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/80 p-6 text-sm text-[var(--text-muted)]">
              Select a guide to read.
            </div>
          )}
        </div>

        <section className="space-y-4">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-[var(--text)]">
              Interactive calculators
            </h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              Run scenarios privately — nothing leaves this device.
            </p>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <EmergencyFundCalculator />
            <CompoundInterestCalculator />
          </div>
        </section>
      </div>
    </AppShell>
  );
}
