"use client";

import { useMemo } from "react";
import { useResources } from "@/lib/resource-context";
import { ArchiveHero } from "@/components/archive/archive-hero";
import { CategoryTileGrid } from "@/components/archive/category-tile-grid";
import { Filters, ActiveFilterChips, useFilterState } from "@/components/filters";
import { ResourceGrid } from "@/components/resource-grid/resource-grid";
import { Footer } from "@/components/layout/footer";
import { parseSearchIntent } from "@/lib/search-intent";
import { scoreResource } from "@/lib/search";
import { ScoredResource } from "@/types";
import { Compass, ArrowRight } from "lucide-react";

export default function HomePage() {
  const { resources, getFilteredResources, viewCounts } = useResources();
  const filterState = useFilterState();

  const filtered = getFilteredResources({
    query: filterState.query,
    categories: filterState.selectedCategories,
    tags: filterState.selectedTags,
    purposes: filterState.selectedPurposes,
    purpose: filterState.selectedPurpose,
    favoritesOnly: filterState.favoritesOnly,
    sort: filterState.sort,
  });

  const intent = useMemo(
    () => parseSearchIntent(filterState.query || ""),
    [filterState.query]
  );

  const scoredMap = useMemo(() => {
    if (!filterState.query?.trim()) return undefined;
    const map = new Map<string, ScoredResource>();
    for (const r of resources) {
      const scored = scoreResource(r, intent, viewCounts);
      if (scored) {
        map.set(r.id, scored);
      }
    }
    return map;
  }, [resources, intent, viewCounts, filterState.query]);

  const hasActiveFilters =
    Boolean(filterState.query) ||
    filterState.selectedCategories.length > 0 ||
    filterState.selectedTags.length > 0 ||
    filterState.selectedPurposes.length > 0 ||
    Boolean(filterState.selectedPurpose) ||
    filterState.favoritesOnly ||
    (filterState.sort !== "recent" && filterState.sort !== "relevance");

  return (
    <div className="w-full flex flex-col min-h-screen bg-[var(--background)] text-[var(--text-primary)] font-sans">
      {/* 01: Asymmetric Hero & Featured Specimen Stage */}
      <ArchiveHero
        activeQuery={filterState.query}
        onSearchChange={filterState.setQuery}
        selectedCategory={filterState.selectedCategories[0]}
        onCategorySelect={(catId) =>
          filterState.setSelectedCategories(catId ? [catId] : [])
        }
      />

      {/* 02: Compact Archival Taxonomy Directory */}
      {!hasActiveFilters && <CategoryTileGrid />}

      {/* 03: Primary Resource Library & Filter System */}
      <section
        id="resources-library"
        className="w-full flex-1 py-10 sm:py-12 px-4 sm:px-6 lg:px-8 scroll-mt-20"
      >
        <div className="mx-auto max-w-[1440px] space-y-6">
          {/* Active Search Intent & Adjacent Concepts */}
          {filterState.query?.trim() && intent.adjacentConcepts.length > 0 && (
            <div className="p-4 rounded-xl border border-[var(--border-default)] bg-[var(--surface)] space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div className="text-xs font-medium text-[var(--text-primary)]">
                  Matching intent for &ldquo;{filterState.query}&rdquo;
                </div>
                <span className="font-mono text-xs tabular-nums text-[var(--accent)] font-medium">
                  {filtered.length} {filtered.length === 1 ? "specimen" : "specimens"}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--border)] text-xs">
                <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                  <Compass className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>Related paths:</span>
                </span>
                {intent.adjacentConcepts.map((concept) => (
                  <button
                    key={concept}
                    type="button"
                    onClick={() => filterState.setQuery(concept)}
                    className="inline-flex h-7 items-center gap-1 px-2.5 rounded-md border border-[var(--border-default)] bg-[var(--background)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors cursor-pointer"
                  >
                    <span>{concept}</span>
                    <ArrowRight className="h-3 w-3 opacity-60" strokeWidth={1.5} />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Filter Toolbar */}
          <div className="space-y-4">
            <div className="flex items-baseline justify-between pb-3 border-b border-[var(--border)]">
              <div className="flex items-baseline gap-3">
                <h2 className="text-lg font-medium text-[var(--text-primary)]">
                  {hasActiveFilters ? "Filtered specimens" : "All specimens"}
                </h2>
                <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                  {filtered.length}
                </span>
              </div>
              <span className="font-mono text-xs tabular-nums text-[var(--text-muted)] hidden sm:block">
                {resources.length} total in archive
              </span>
            </div>

            <Filters
              selectedCategories={filterState.selectedCategories}
              selectedTags={filterState.selectedTags}
              selectedPurpose={filterState.selectedPurpose}
              selectedPurposes={filterState.selectedPurposes}
              favoritesOnly={filterState.favoritesOnly}
              sort={filterState.sort}
              onCategoriesChange={filterState.setSelectedCategories}
              onTagsChange={filterState.setSelectedTags}
              onPurposeChange={filterState.setSelectedPurpose}
              onPurposesChange={filterState.setSelectedPurposes}
              onFavoritesChange={filterState.setFavoritesOnly}
              onSortChange={filterState.setSort}
              onClear={filterState.clearFilters}
            />

            {(filterState.selectedCategories.length > 0 ||
              Boolean(filterState.query?.trim()) ||
              filterState.selectedTags.length > 0) && (
              <ActiveFilterChips
                selectedCategories={filterState.selectedCategories}
                onRemoveCategory={(catId) =>
                  filterState.setSelectedCategories(
                    filterState.selectedCategories.filter((c) => c !== catId)
                  )
                }
                activeQuery={filterState.query}
                onClearQuery={() => filterState.setQuery("")}
                onClearAll={filterState.clearAll}
                totalResults={filtered.length}
              />
            )}
          </div>

          {/* Resource Grid */}
          <ResourceGrid
            resources={filtered}
            scoredMap={scoredMap}
            activeQuery={filterState.query}
            onClearFilters={hasActiveFilters ? filterState.clearAll : undefined}
          />
        </div>
      </section>

      <Footer />
    </div>
  );
}
