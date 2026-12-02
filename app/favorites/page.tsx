"use client";

import Link from "next/link";
import { ArrowLeft, Star } from "lucide-react";
import { useResources } from "@/lib/resource-context";
import { useFilterState, Filters, ActiveFilterChips } from "@/components/filters";
import { ResourceGrid } from "@/components/resource-grid/resource-grid";
import { Footer } from "@/components/layout/footer";

export default function FavoritesPage() {
  const { getFilteredResources } = useResources();
  const filterState = useFilterState();

  const resources = getFilteredResources({
    query: filterState.query,
    categories: filterState.selectedCategories,
    tags: filterState.selectedTags,
    purposes: filterState.selectedPurposes,
    purpose: filterState.selectedPurpose,
    favoritesOnly: true,
    sort: filterState.sort,
  });

  return (
    <div className="w-full flex flex-col min-h-screen bg-[var(--background)] text-[var(--text-primary)] font-sans">
      <div className="w-full border-b border-[var(--border-default)] bg-[var(--surface)] py-8 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1440px]">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors mb-4"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Back to all resources</span>
          </Link>

          <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-muted)] mb-2">
            <Star className="h-3.5 w-3.5 fill-[var(--accent)] text-[var(--accent)]" strokeWidth={1.5} />
            <span>Saved collection</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
            Favorites
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            {resources.length} {resources.length === 1 ? "resource" : "resources"} saved to your reference library.
          </p>
        </div>
      </div>

      {resources.length > 0 && (
        <div className="w-full border-b border-[var(--border)] bg-[var(--background)] py-4 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1440px] space-y-2">
            <Filters
              selectedCategories={filterState.selectedCategories}
              selectedTags={filterState.selectedTags}
              selectedPurpose={filterState.selectedPurpose}
              selectedPurposes={filterState.selectedPurposes}
              favoritesOnly={true}
              sort={filterState.sort}
              onCategoriesChange={filterState.setSelectedCategories}
              onTagsChange={filterState.setSelectedTags}
              onPurposeChange={filterState.setSelectedPurpose}
              onPurposesChange={filterState.setSelectedPurposes}
              onFavoritesChange={() => {}}
              onSortChange={filterState.setSort}
              onClear={filterState.clearFilters}
            />

            {filterState.selectedCategories.length > 0 && (
              <ActiveFilterChips
                selectedCategories={filterState.selectedCategories}
                onRemoveCategory={(catId) =>
                  filterState.setSelectedCategories(
                    filterState.selectedCategories.filter((c) => c !== catId)
                  )
                }
                onClearAll={filterState.clearFilters}
                totalResults={resources.length}
              />
            )}
          </div>
        </div>
      )}

      <div className="w-full flex-1 py-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1440px]">
          <ResourceGrid
            resources={resources}
            emptyTitle="No favorite resources yet"
            emptyDescription="Star any card in the reference library to save it here for daily access."
          />
        </div>
      </div>

      <Footer />
    </div>
  );
}
