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
      className="w-full bg-[var(--background)] py-12 sm:py-16 px-4 sm:px-6 lg:px-8 font-sans select-none scroll-mt-20 border-t border-[var(--border)]"
    >
      <div className="mx-auto max-w-[1440px] space-y-6">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
          Taxonomies <span className="tabular-nums text-[var(--text-muted)]">{categories.length}</span>
        </h2>

        {/* Compact Archival Index Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 border-t border-[var(--border-strong)]">
          {categories.map((cat, idx) => {
            const count = categoryCounts[cat.id] ?? 0;
            const num = String(idx + 1).padStart(2, "0");

            return (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className="group flex h-14 items-center gap-3 border-b border-[var(--border)] px-1 hover:bg-[var(--accent)] hover:text-white transition-colors duration-150"
              >
                <span className="w-6 shrink-0 text-xs font-semibold tabular-nums text-[var(--text-muted)] group-hover:text-white">
                  {num}
                </span>

                <span className="flex w-4 shrink-0 items-center justify-center">
                  <CategoryIcon
                    id={cat.id}
                    size={16}
                    className="text-[var(--text-secondary)] group-hover:text-white"
                  />
                </span>

                <span className="flex-1 truncate text-[15px] font-semibold">
                  {cat.name}
                </span>

                <span className="text-sm tabular-nums text-[var(--text-secondary)] group-hover:text-white shrink-0">
                  {count}
                </span>

                <ArrowRight
                  className="h-4 w-4 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-150"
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
