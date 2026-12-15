"use client";

import React, { useState } from "react";
import { Search, ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, Terminal } from "lucide-react";
import { useUI } from "@/lib/ui-context";
import { useResources } from "@/lib/resource-context";
import { getFeaturedResources } from "@/lib/search";
import { ResourcePreview } from "@/components/resource-card/resource-preview";
import { getDomainFromUrl } from "@/lib/utils";
import { categoryMap } from "@/data/categories";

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
  const { setCommandMenuOpen, setInspectResourceId } = useUI();
  const { resources } = useResources();
  const [localQuery, setLocalQuery] = useState(activeQuery);
  const [spotlightIndex, setSpotlightIndex] = useState(0);

  const featuredList = getFeaturedResources(resources, 6);
  const activeSpotlight =
    featuredList.length > 0 ? featuredList[spotlightIndex % featuredList.length] : resources[0];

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
    <section className="w-full bg-[var(--background)] border-b border-[var(--border-default)] py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Editorial Headline, Search & Quick Taxonomy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3 text-xs font-mono text-[var(--text-muted)]">
              <span>{resources.length} curated references</span>
              <span>·</span>
              <span>22 design taxonomies</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-medium tracking-[-0.025em] text-[var(--text-primary)] leading-[1.06]">
                Curated design references, indexed for daily work
              </h1>

              <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-xl leading-relaxed">
                A searchable visual archive of UI systems, motion libraries, typography tools, and interactive web benchmarks.
              </p>
            </div>

            {/* Search Input */}
            <div className="max-w-2xl">
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-1.5 focus-within:border-[var(--accent)] focus-within:ring-2 focus-within:ring-[var(--ring)] transition-colors duration-150 shadow-[var(--card-shadow)]"
              >
                <div className="flex items-center pl-3 text-[var(--text-muted)]">
                  <Search className="h-4 w-4" strokeWidth={1.5} />
                </div>

                <input
                  type="text"
                  value={localQuery}
                  onChange={(e) => {
                    setLocalQuery(e.target.value);
                    if (onSearchChange) onSearchChange(e.target.value);
                  }}
                  placeholder="Search resources, tools, or stacks"
                  className="w-full px-3 py-2 text-sm font-sans text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none bg-transparent"
                />

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setCommandMenuOpen(true)}
                    className="hidden sm:inline-flex h-8 items-center gap-1.5 px-2.5 rounded-lg bg-[var(--surface-muted)] border border-[var(--border)] font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                    title="Open command search"
                  >
                    <Terminal className="h-3.5 w-3.5 text-[var(--text-muted)]" strokeWidth={1.5} />
                    <span>⌘K</span>
                  </button>

                  <button
                    type="submit"
                    className="h-9 px-4 rounded-lg bg-[var(--text-primary)] hover:bg-[var(--accent)] text-[var(--surface)] font-sans text-sm font-medium transition-colors duration-150 active:scale-[0.98] cursor-pointer"
                  >
                    Search
                  </button>
                </div>
              </form>
            </div>

            {/* Quick Taxonomy Filter Strip */}
            <div className="space-y-2.5 pt-1">
              <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                <span>Quick filter</span>
                <a
                  href="#categories"
                  className="text-[var(--accent)] hover:underline font-medium"
                >
                  All 22 categories ↓
                </a>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                <button
                  type="button"
                  onClick={() => onCategorySelect && onCategorySelect("")}
                  className={`h-8 px-3 rounded-lg text-xs font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer border ${
                    !selectedCategory
                      ? "bg-[var(--text-primary)] text-[var(--surface)] border-[var(--text-primary)]"
                      : "bg-[var(--surface)] text-[var(--text-secondary)] border-[var(--border-default)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  All ({resources.length})
                </button>

                {curatedFeaturedCats.map((cat) => {
                  const isSelected = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => onCategorySelect && onCategorySelect(isSelected ? "" : cat.id)}
                      className={`h-8 px-3 rounded-lg text-xs font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer border ${
                        isSelected
                          ? "bg-[var(--accent)] text-white border-[var(--accent)]"
                          : "bg-[var(--surface)] text-[var(--text-secondary)] border-[var(--border-default)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Live Featured Specimen Stage */}
          {activeSpotlight && (
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[var(--border-default)] bg-[var(--surface)] p-4 sm:p-5 shadow-[var(--card-shadow)] space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
                  <div className="flex items-center gap-2">
                    <span className="text-[var(--accent)] font-medium tabular-nums">
                      {String((spotlightIndex % featuredList.length) + 1).padStart(2, "0")}
                    </span>
                    <span>/</span>
                    <span className="tabular-nums">
                      {String(featuredList.length || 1).padStart(2, "0")}
                    </span>
                    <span className="text-[var(--text-secondary)] font-sans font-medium ml-1">
                      Featured specimen
                    </span>
                  </div>

                  {featuredList.length > 1 && (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          setSpotlightIndex((i) => (i - 1 + featuredList.length) % featuredList.length)
                        }
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-default)] bg-[var(--background)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                        aria-label="Previous featured specimen"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setSpotlightIndex((i) => (i + 1) % featuredList.length)}
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-default)] bg-[var(--background)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                        aria-label="Next featured specimen"
                      >
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </button>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setInspectResourceId(activeSpotlight.id)}
                  className="w-full block text-left whitespace-normal cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-lg"
                >
                  <ResourcePreview resource={activeSpotlight} />
                </button>

                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="text-base font-medium text-[var(--text-primary)] truncate">
                        {activeSpotlight.name}
                      </h2>
                      <p className="font-mono text-xs text-[var(--text-muted)] truncate">
                        {getDomainFromUrl(activeSpotlight.url)} ·{" "}
                        {categoryMap[activeSpotlight.categories[0]]?.name || "Archive"}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                    {activeSpotlight.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[var(--border)]">
                  <button
                    type="button"
                    onClick={() => setInspectResourceId(activeSpotlight.id)}
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--background)] px-3 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5 text-[var(--text-muted)]" strokeWidth={1.5} />
                    <span>Inspect dossier</span>
                  </button>

                  <a
                    href={activeSpotlight.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 items-center gap-1 text-xs font-medium text-[var(--accent)] hover:underline"
                  >
                    <span>Visit site</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
