"use client";

import React from "react";
import { X } from "lucide-react";
import { categoryMap } from "@/data/categories";
import { cn } from "@/lib/utils";

interface ActiveFilterChipsProps {
  selectedCategories: string[];
  onRemoveCategory: (categoryId: string) => void;
  activeQuery?: string;
  onClearQuery?: () => void;
  onClearAll?: () => void;
  totalResults?: number;
  className?: string;
}

export function ActiveFilterChips({
  selectedCategories = [],
  onRemoveCategory,
  activeQuery,
  onClearQuery,
  onClearAll,
  totalResults,
  className,
}: ActiveFilterChipsProps) {
  const hasCategories = selectedCategories && selectedCategories.length > 0;
  const hasQuery = Boolean(activeQuery && activeQuery.trim());

  if (!hasCategories && !hasQuery) {
    return null;
  }

  return (
    <div
      className={cn(
        "w-full flex flex-wrap items-center gap-2 py-1 text-xs font-sans",
        className
      )}
      aria-label="Active filters and search query"
    >
      {/* Removable Active Search Query Chip */}
      {hasQuery && (
        <div className="inline-flex h-7 items-center gap-1.5 pl-2.5 pr-1 rounded-md border border-[var(--accent)]/30 bg-[var(--accent-soft)] text-[var(--text-primary)] text-xs font-medium">
          <span className="font-mono text-[11px] text-[var(--accent-text)]">Query:</span>
          <span className="truncate max-w-[200px] sm:max-w-none">&ldquo;{activeQuery}&rdquo;</span>
          {onClearQuery && (
            <button
              type="button"
              onClick={onClearQuery}
              className="flex h-5 w-5 rounded items-center justify-center text-[var(--accent-text)] hover:bg-[var(--accent)]/15 transition-colors cursor-pointer"
              title="Clear search query"
              aria-label="Clear search query"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          )}
        </div>
      )}

      {/* Removable Active Category Chips */}
      {hasCategories && (
        <div className="flex flex-wrap items-center gap-1.5">
          {selectedCategories.map((catId) => {
            const category = categoryMap[catId];
            const displayName = category ? category.name : catId;

            return (
              <div
                key={catId}
                className="inline-flex h-7 items-center gap-1.5 pl-2.5 pr-1 rounded-md border border-[var(--border-default)] bg-[var(--surface)] text-[var(--text-primary)] text-xs font-medium"
              >
                <span className="truncate max-w-[200px] sm:max-w-none">{displayName}</span>
                <button
                  type="button"
                  onClick={() => onRemoveCategory(catId)}
                  className="flex h-5 w-5 rounded items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-muted)] transition-colors cursor-pointer"
                  title={`Remove ${displayName} filter`}
                  aria-label={`Remove ${displayName} filter`}
                >
                  <X className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Clear All Action */}
      {onClearAll && selectedCategories.length + (hasQuery ? 1 : 0) > 1 && (
        <button
          type="button"
          onClick={onClearAll}
          className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] px-2 py-1 rounded transition-colors cursor-pointer hover:underline underline-offset-2"
          title="Clear all active filters"
        >
          Clear all
        </button>
      )}

      {/* Total Matching Results Counter */}
      {typeof totalResults === "number" && (
        <span className="hidden sm:inline font-mono text-xs tabular-nums text-[var(--text-muted)] ml-auto">
          {totalResults} {totalResults === 1 ? "result" : "results"}
        </span>
      )}
    </div>
  );
}
