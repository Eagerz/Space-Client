"use client";

import { useMemo, useState } from "react";
import { BookOpen, Search } from "lucide-react";
import { GUIDE_CATEGORIES, GUIDES } from "@/lib/guides";
import { Input } from "@/components/ui/Input";
import { cn } from "@/lib/utils";
import type { Guide } from "@/lib/types";
import { EmptyState } from "@/components/ui/EmptyState";

export function GuideHub({
  selectedId,
  onSelect,
}: {
  selectedId: string | null;
  onSelect: (guide: Guide) => void;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof GUIDE_CATEGORIES)[number]>(
    "All"
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GUIDES.filter((g) => {
      if (category !== "All" && g.category !== category) return false;
      if (!q) return true;
      const hay = `${g.title} ${g.summary} ${g.tags.join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query, category]);

  return (
    <div className="space-y-4">
      <Input
        placeholder="Search guides…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        leftSlot={<Search className="h-4 w-4" />}
      />
      <div className="flex flex-wrap gap-2">
        {GUIDE_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={cn(
              "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
              category === cat
                ? "bg-[var(--accent)] text-[var(--accent-fg)]"
                : "bg-[var(--surface-2)] text-[var(--text-muted)] hover:text-[var(--text)]"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<BookOpen className="h-6 w-6" />}
          title="No guides match"
          description="Try a different search term or category filter."
        />
      ) : (
        <div className="grid gap-3">
          {filtered.map((guide) => (
            <button
              key={guide.id}
              type="button"
              onClick={() => onSelect(guide)}
              className={cn(
                "rounded-2xl border p-4 text-left transition-all hover:-translate-y-0.5",
                selectedId === guide.id
                  ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                  : "border-[var(--border)] bg-[var(--surface)]/80 hover:border-[var(--accent)]/40"
              )}
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
                  {guide.category}
                </span>
                <span className="text-xs text-[var(--text-dim)]">
                  {guide.readTime}
                </span>
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-lg text-[var(--text)]">
                {guide.title}
              </h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                {guide.summary}
              </p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function GuideArticle({ guide }: { guide: Guide }) {
  return (
    <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/80 p-5 animate-fade-in">
      <p className="text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
        {guide.category} · {guide.readTime}
      </p>
      <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl tracking-tight text-[var(--text)]">
        {guide.title}
      </h2>
      <div className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--text-muted)]">
        {guide.content.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {guide.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-[var(--surface-2)] px-2 py-1 text-xs text-[var(--text-dim)]"
          >
            #{tag}
          </span>
        ))}
      </div>
    </article>
  );
}
