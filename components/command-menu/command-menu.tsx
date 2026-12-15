"use client";

import { useEffect, useState, useCallback, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, X, ArrowRight } from "lucide-react";
import { useResources } from "@/lib/resource-context";
import { useUI } from "@/lib/ui-context";
import { searchWithIntelligence } from "@/lib/search";
import { categoryMap } from "@/data/categories";
import { cn, getDomainFromUrl } from "@/lib/utils";

export function SearchTrigger({ className }: { className?: string }) {
  const { setCommandMenuOpen } = useUI();
  return (
    <button
      type="button"
      onClick={() => setCommandMenuOpen(true)}
      className={cn(
        "h-9 px-3 rounded-lg border border-[var(--border-default)] bg-[var(--surface)] text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors cursor-pointer",
        className
      )}
    >
      Search ⌘K
    </button>
  );
}

export function CommandMenu() {
  const router = useRouter();
  const { resources, viewCounts } = useResources();
  const { commandMenuOpen, setCommandMenuOpen } = useUI();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const searchResult = useMemo(
    () => searchWithIntelligence(resources, query, viewCounts, 10),
    [resources, query, viewCounts]
  );

  const { scored, adjacentConcepts } = searchResult;

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandMenuOpen(true);
      }
      if (e.key === "Escape" && commandMenuOpen) {
        e.preventDefault();
        setCommandMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [commandMenuOpen, setCommandMenuOpen]);

  useEffect(() => {
    if (!commandMenuOpen) {
      setQuery("");
      setSelectedIndex(0);
    } else {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 40);
    }
  }, [commandMenuOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const navigateToResource = useCallback(
    (slug: string) => {
      setCommandMenuOpen(false);
      router.push(`/resources/${slug}`);
    },
    [router, setCommandMenuOpen]
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" && scored.length > 0) {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < scored.length - 1 ? prev + 1 : 0));
    } else if (e.key === "ArrowUp" && scored.length > 0) {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : scored.length - 1));
    } else if (e.key === "Enter" && scored[selectedIndex]) {
      e.preventDefault();
      navigateToResource(scored[selectedIndex].resource.slug);
    }
  };

  if (!commandMenuOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command Menu Search"
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4 font-sans select-none"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[var(--overlay)] cursor-pointer"
        onClick={() => setCommandMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Modal Window */}
      <div
        className="relative z-10 w-full max-w-2xl rounded-2xl bg-[var(--surface-elevated)] border border-[var(--border-default)] shadow-[var(--popover-shadow)] overflow-hidden animate-popover-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Input Bar */}
        <div className="flex items-center px-5 py-3.5 border-b border-[var(--border)] focus-within:ring-2 focus-within:ring-inset focus-within:ring-[var(--ring)]">
          <Search className="h-4 w-4 text-[var(--text-muted)] mr-3 shrink-0" strokeWidth={1.5} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search resources, tools, or stacks"
            className="w-full text-base font-normal text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none bg-transparent"
          />
          <button
            type="button"
            onClick={() => setCommandMenuOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-muted)] transition-colors cursor-pointer"
            aria-label="Close search"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Adjacent Concepts */}
        {adjacentConcepts.length > 0 && (
          <div className="px-5 py-2.5 bg-[var(--background)] border-b border-[var(--border)] flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
            <span>Related:</span>
            {adjacentConcepts.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setQuery(c)}
                className="px-2 py-0.5 rounded-md border border-[var(--border-default)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent-text)] transition-colors cursor-pointer"
              >
                {c}
              </button>
            ))}
          </div>
        )}

        {/* Results List */}
        <div
          id="command-results-list"
          role="listbox"
          className="max-h-[60svh] overflow-y-auto divide-y divide-[var(--border)]"
        >
          {scored.length > 0 ? (
            scored.map((item, index) => {
              const res = item.resource;
              const isSelected = index === selectedIndex;
              const catName = categoryMap[res.categories[0]]?.name || res.categories[0] || "Archive";
              const domain = getDomainFromUrl(res.url);

              return (
                <div
                  key={res.id}
                  role="option"
                  aria-selected={isSelected}
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  onClick={() => navigateToResource(res.slug)}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={cn(
                    "px-5 py-3 flex items-center justify-between gap-4 cursor-pointer transition-colors duration-150",
                    isSelected ? "bg-[var(--surface-muted)]" : "bg-[var(--surface-elevated)] hover:bg-[var(--background)]"
                  )}
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="text-sm font-medium text-[var(--text-primary)] truncate">
                      {res.name}
                    </div>
                    <div className="font-mono text-xs text-[var(--text-muted)] truncate">
                      {catName} · {domain}
                    </div>
                  </div>

                  <ArrowRight
                    className={cn(
                      "h-4 w-4 shrink-0 transition-colors",
                      isSelected ? "text-[var(--accent-text)]" : "text-[var(--text-muted)]"
                    )}
                    strokeWidth={1.5}
                  />
                </div>
              );
            })
          ) : (
            <div className="p-8 text-center space-y-3">
              <p className="text-sm text-[var(--text-secondary)]">
                No resources found for &ldquo;{query}&rdquo;
              </p>
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="inline-flex h-8 items-center px-3 rounded-lg border border-[var(--border-default)] bg-[var(--background)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                >
                  Clear search
                </button>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-2.5 border-t border-[var(--border)] bg-[var(--background)] flex items-center justify-between font-mono text-xs text-[var(--text-muted)]">
          <span>↑↓ Navigate · ↵ Open</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
