"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categories } from "@/data/categories";
import { useResources } from "@/lib/resource-context";
import { CategoryIcon } from "@/components/ui/category-icon";

export function CategoryTileGrid() {
  const { categoryCounts } = useResources();

  return (
    <section
      id="categories"
      className="w-full bg-[var(--surface)] py-10 sm:py-12 px-4 sm:px-6 lg:px-8 font-sans select-none scroll-mt-20 border-b border-[var(--border-default)]"
    >
      <div className="mx-auto max-w-[1440px] space-y-6">
        {/* Section Header */}
        <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-[var(--border)]">
          <div className="flex items-baseline gap-3">
            <h2 className="text-lg font-medium text-[var(--text-primary)]">
              Browse taxonomies
            </h2>
            <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
              {categories.length} domains
            </span>
          </div>
          <span className="text-xs text-[var(--text-muted)] hidden sm:block">
            Organized by craft, tooling, and system pattern
          </span>
        </div>

        {/* Compact Archival Index Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
          {categories.map((cat, idx) => {
            const count = categoryCounts[cat.id] ?? 0;
            const num = String(idx + 1).padStart(2, "0");

            return (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className="group flex h-12 items-center gap-3 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 hover:bg-[var(--surface-muted)] hover:border-[var(--border-strong)] transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <span className="w-6 shrink-0 font-mono text-xs tabular-nums text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors">
                  {num}
                </span>

                <span className="flex w-4 shrink-0 items-center justify-center">
                  <CategoryIcon
                    id={cat.id}
                    size={16}
                    className="text-[var(--text-muted)] group-hover:text-[var(--text-primary)] transition-colors"
                  />
                </span>

                <span className="flex-1 truncate text-sm font-medium text-[var(--text-primary)]">
                  {cat.name}
                </span>

                <span className="font-mono text-xs tabular-nums text-[var(--text-muted)] shrink-0">
                  {count}
                </span>

                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                  strokeWidth={1.5}
                />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
