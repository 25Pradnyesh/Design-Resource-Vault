"use client";

import { Resource, ScoredResource, ViewMode } from "@/types";
import { ResourceCard } from "@/components/resource-card/resource-card";
import { ResourceLedgerRow } from "@/components/resource-card/resource-ledger-row";
import { useUI } from "@/lib/ui-context";

export interface ResourceGridProps {
  resources: Resource[];
  scoredMap?: Map<string, ScoredResource>;
  activeQuery?: string;
  customViewMode?: ViewMode;
  emptyTitle?: string;
  emptyDescription?: string;
  onClearFilters?: () => void;
}

export function ResourceGrid({
  resources,
  scoredMap,
  activeQuery,
  customViewMode,
  emptyTitle,
  emptyDescription,
  onClearFilters,
}: ResourceGridProps) {
  const { viewMode: globalViewMode } = useUI();
  const activeViewMode = customViewMode || globalViewMode;

  if (resources.length === 0) {
    return (
      <div className="w-full py-16 text-center border border-dashed border-[var(--border-strong)] rounded-2xl bg-[var(--surface)] px-6">
        <div className="font-mono text-xs text-[var(--text-muted)] mb-2">
          000
        </div>
        <h3 className="text-base font-medium text-[var(--text-primary)] mb-1">
          {emptyTitle || "No resources matched the active criteria"}
        </h3>
        <p className="text-xs text-[var(--text-muted)] max-w-md mx-auto mb-5 leading-relaxed">
          {emptyDescription ||
            "Try clearing filters, searching for alternate design keywords, or exploring adjacent categories."}
        </p>
        {onClearFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="inline-flex h-9 items-center justify-center px-4 text-xs font-medium text-[var(--text-primary)] bg-[var(--background)] border border-[var(--border-default)] rounded-lg hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            Reset filters
          </button>
        )}
      </div>
    );
  }

  // View 1: Archival Ledger Mode (Table View)
  if (activeViewMode === "ledger") {
    return (
      <div className="w-full overflow-x-auto border border-[var(--border-default)] rounded-2xl bg-[var(--surface)] shadow-[var(--card-shadow)]">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[var(--border)] bg-[var(--background)] text-xs font-medium text-[var(--text-muted)]">
              <th className="py-3 px-3 w-12 font-mono">#</th>
              <th className="py-3 px-3">Resource</th>
              <th className="py-3 px-3 hidden md:table-cell">Category</th>
              <th className="py-3 px-3 hidden lg:table-cell">Technologies</th>
              <th className="py-3 px-3 hidden xl:table-cell">Style</th>
              <th className="py-3 px-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {resources.map((resource, index) => (
              <ResourceLedgerRow
                key={resource.id}
                resource={resource}
                index={index}
                scoredMatch={scoredMap?.get(resource.id)}
              />
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  // View 2: Compact Dense Grid (4 to 6 columns)
  if (activeViewMode === "dense") {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-3">
        {resources.map((resource, index) => (
          <ResourceCard
            key={resource.id}
            resource={resource}
            index={index}
            scoredMatch={scoredMap?.get(resource.id)}
            activeQuery={activeQuery}
            dense={true}
          />
        ))}
      </div>
    );
  }

  // View 3: Visual Gallery Mode (Default, 1 to 3 columns on desktop)
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
      {resources.map((resource, index) => (
        <ResourceCard
          key={resource.id}
          resource={resource}
          index={index}
          scoredMatch={scoredMap?.get(resource.id)}
          activeQuery={activeQuery}
          dense={false}
        />
      ))}
    </div>
  );
}
