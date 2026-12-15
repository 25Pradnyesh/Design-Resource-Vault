"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";
import { useUI } from "@/lib/ui-context";
import { useResources } from "@/lib/resource-context";

interface ArchiveHeroProps {
  onSearchChange?: (q: string) => void;
  activeQuery?: string;
  onCategorySelect?: (catId: string) => void;
  selectedCategory?: string;
}

export function ArchiveHero({
  onSearchChange,
  activeQuery = "",
  onCategorySelect,
  selectedCategory,
}: ArchiveHeroProps) {
  const { setCommandMenuOpen } = useUI();
  const { resources } = useResources();
  const [localQuery, setLocalQuery] = useState(activeQuery);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchChange) {
      onSearchChange(localQuery);
    }
  };

  const curatedFeaturedCats = [
    { id: "ui-web-inspiration", label: "UI & Web" },
    { id: "3d-interactive-web", label: "3D & WebGL" },
    { id: "animation-motion-tools", label: "Motion" },
    { id: "ui-components", label: "Components" },
    { id: "color-typography", label: "Typography" },
    { id: "ai-design-vibe-coding", label: "AI & Code" },
    { id: "award-winning-experimental", label: "Experimental" },
  ];

  return (
    <section className="w-full px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-6 font-sans">
      <div className="mx-auto max-w-[1440px] space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div className="space-y-2">
            <h1 className="flex flex-wrap items-baseline gap-x-3 text-[clamp(2rem,4.4vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-[var(--text-primary)]">
              Design Resource Vault
              <span className="text-base font-normal tracking-normal text-[var(--text-muted)] tabular-nums">
                {resources.length} live references
              </span>
            </h1>
            <p className="max-w-[60ch] text-[15px] leading-relaxed text-[var(--text-secondary)]">
              A searchable visual archive of UI systems, motion libraries, typography tools, and interactive web benchmarks.
            </p>
          </div>
          <a
            href="#categories"
            className="inline-flex h-8 items-center rounded-full bg-[var(--accent)] px-3.5 text-xs font-semibold text-white hover:bg-[var(--accent-hover)] transition-colors"
          >
            22 taxonomies
          </a>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center gap-3">
          <form
            onSubmit={handleSearchSubmit}
            role="search"
            className="flex h-11 w-full lg:max-w-md items-center rounded-xl border border-[var(--border-default)] bg-[var(--surface)] focus-within:border-transparent focus-within:shadow-[var(--accent-glow)] transition-shadow"
          >
            <label htmlFor="hero-search" className="pl-3.5 text-[var(--text-muted)]">
              <Search className="h-4 w-4" strokeWidth={1.75} />
              <span className="sr-only">Search resources</span>
            </label>
            <input
              id="hero-search"
              type="text"
              value={localQuery}
              onChange={(e) => {
                setLocalQuery(e.target.value);
                if (onSearchChange) onSearchChange(e.target.value);
              }}
              placeholder="Search resources, tools, or stacks"
              className="min-w-0 flex-1 bg-transparent px-3 text-sm text-[var(--text-primary)] outline-none"
            />
            <button
              type="button"
              onClick={() => setCommandMenuOpen(true)}
              className="mr-1.5 hidden sm:inline-flex h-7 items-center rounded-md border border-[var(--border-default)] px-2 font-mono text-[11px] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              title="Open command search"
            >
              ⌘K
            </button>
          </form>

          <div className="-mx-4 px-4 sm:mx-0 sm:px-0 flex gap-2 overflow-x-auto no-scrollbar">
            {[{ id: "", label: `All ${resources.length}` }, ...curatedFeaturedCats].map((cat) => {
              const isSelected = cat.id ? selectedCategory === cat.id : !selectedCategory;
              return (
                <button
                  key={cat.id || "all"}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onCategorySelect && onCategorySelect(isSelected && cat.id ? "" : cat.id)}
                  className={`h-9 shrink-0 rounded-full px-4 text-sm font-medium transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? "bg-[var(--accent)] text-white"
                      : "border border-[var(--border-default)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-muted)]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
