"use client";

import { notFound } from "next/navigation";
import { use, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, Search, ArrowRight } from "lucide-react";

import { getCategoryBySlug, categories } from "@/data/categories";
import { useResources } from "@/lib/resource-context";
import { useFilterState, Filters } from "@/components/filters/filters";
import { ResourceGrid } from "@/components/resource-grid/resource-grid";
import { CategoryIcon } from "@/components/ui/category-icon";
import { Footer } from "@/components/layout/footer";
import { parseSearchIntent } from "@/lib/search-intent";
import { scoreResource } from "@/lib/search";
import { ScoredResource } from "@/types";

export default function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const category = getCategoryBySlug(slug);
  const { getFilteredResources, viewCounts } = useResources();
  const filterState = useFilterState();

  if (!category) {
    notFound();
  }

  const categoryResources = getFilteredResources({
    query: filterState.query,
    categories: [category.id],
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
    for (const r of categoryResources) {
      const scored = scoreResource(r, intent, viewCounts);
      if (scored) {
        map.set(r.id, scored);
      }
    }
    return map;
  }, [categoryResources, intent, viewCounts, filterState.query]);

  const relatedCategories = useMemo(() => {
    return categories.filter((c) => c.id !== category.id).slice(0, 4);
  }, [category.id]);

  return (
    <div className="w-full flex flex-col min-h-svh bg-[var(--background)] text-[var(--text-primary)] font-sans">
      {/* Category Header */}
      <div className="w-full border-b border-[var(--border)] bg-[var(--background)] pt-8 pb-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1440px]">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors mb-8"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Back to all resources</span>
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-2 max-w-4xl">
              <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1] tracking-[-0.035em] text-[var(--text-primary)] text-balance">
                {category.name}
              </h1>
              <p className="text-base text-[var(--text-secondary)] leading-relaxed max-w-[60ch] pt-2">
                {category.description}
              </p>
            </div>

            <div className="shrink-0">
              <p className="flex items-baseline gap-2">
                <span className="text-5xl font-bold tabular-nums tracking-[-0.03em] text-[var(--accent-text)]">
                  {categoryResources.length}
                </span>
                <span className="text-sm text-[var(--text-secondary)]">resources</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="w-full border-b border-[var(--border)] bg-[var(--background)] py-4 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1440px] space-y-3">
          <div className="relative w-full">
            <Search
              className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
              strokeWidth={1.5}
            />
            <input
              value={filterState.query}
              onChange={(e) => filterState.setQuery(e.target.value)}
              placeholder={`Search in ${category.name}`}
              aria-label={`Search within ${category.name}`}
              className="w-full h-10 rounded-xl border border-[var(--border-default)] bg-[var(--surface)] pl-10 pr-4 text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)] font-sans"
            />
          </div>

          <Filters
            selectedCategories={[]}
            selectedTags={filterState.selectedTags}
            selectedPurpose={filterState.selectedPurpose}
            selectedPurposes={filterState.selectedPurposes}
            favoritesOnly={filterState.favoritesOnly}
            sort={filterState.sort}
            onCategoriesChange={() => {}}
            onTagsChange={filterState.setSelectedTags}
            onPurposeChange={filterState.setSelectedPurpose}
            onPurposesChange={filterState.setSelectedPurposes}
            onFavoritesChange={filterState.setFavoritesOnly}
            onSortChange={filterState.setSort}
            onClear={filterState.clearFilters}
          />
        </div>
      </div>

      {/* Resource Grid */}
      <div className="w-full flex-1 py-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1440px] space-y-12">
          <ResourceGrid
            resources={categoryResources}
            emptyTitle={`No resources found in ${category.name}`}
            emptyDescription="Try clearing your search query or active filter tags."
            onClearFilters={filterState.clearFilters}
            scoredMap={scoredMap}
            activeQuery={filterState.query}
          />

          {/* Adjacent Categories */}
          <div className="pt-8 border-t border-[var(--border)]">
            <h3 className="text-base font-medium text-[var(--text-primary)] mb-4">
              Adjacent categories
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {relatedCategories.map((relCat) => (
                <Link
                  key={relCat.id}
                  href={`/categories/${relCat.slug}`}
                  className="h-12 px-3.5 rounded-lg border border-[var(--border-default)] bg-[var(--surface)] hover:bg-[var(--surface-muted)] hover:border-[var(--border-strong)] transition-colors flex items-center justify-between gap-2 group"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <CategoryIcon
                      id={relCat.id}
                      size={16}
                      className="text-[var(--text-muted)] group-hover:text-[var(--accent-text)] transition-colors"
                    />
                    <span className="text-sm font-medium text-[var(--text-primary)] truncate">
                      {relCat.name}
                    </span>
                  </div>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[var(--text-muted)] opacity-50 group-hover:opacity-100 transition-opacity shrink-0"
                    strokeWidth={1.5}
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
