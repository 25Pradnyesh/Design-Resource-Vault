"use client";

import { useEffect } from "react";
import Link from "next/link";
import { X, ExternalLink, Heart, ArrowUpRight, Layers, Code2 } from "lucide-react";
import { useResources } from "@/lib/resource-context";
import { useUI } from "@/lib/ui-context";
import { categoryMap } from "@/data/categories";
import { getDomainFromUrl, cn } from "@/lib/utils";
import { ResourcePreview } from "@/components/resource-card/resource-preview";

export function QuickInspectDrawer() {
  const { resources, isFavorite, toggleFavorite, trackView } = useResources();
  const { inspectResourceId, setInspectResourceId } = useUI();

  const resource = resources.find((r) => r.id === inspectResourceId);

  useEffect(() => {
    if (resource) {
      trackView(resource.id);
    }
  }, [resource, trackView]);

  // Keyboard ESC listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && inspectResourceId) {
        setInspectResourceId(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [inspectResourceId, setInspectResourceId]);

  if (!resource) return null;

  const favorited = isFavorite(resource.id);
  const domain = getDomainFromUrl(resource.url);

  const quadrants = [
    { num: "01", label: "What it does", value: resource.whatItDoes },
    { num: "02", label: "Why use it", value: resource.whyUseIt },
    { num: "03", label: "When to use it", value: resource.whenToUseIt },
    { num: "04", label: "How to use it", value: resource.howToUseIt },
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setInspectResourceId(null)}
        className="fixed inset-0 bg-[var(--overlay)] cursor-pointer"
        aria-hidden="true"
      />

      {/* Slide-over Drawer Panel */}
      <div className="relative z-50 w-full max-w-xl bg-[var(--surface)] shadow-[var(--popover-shadow)] border-l border-[var(--border-default)] flex flex-col h-full overflow-hidden animate-drawer-in font-sans">
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border)] bg-[var(--background)]">
          <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
            <span className="text-[var(--accent-text)]">Dossier</span>
            <span>/</span>
            <span className="truncate max-w-[220px]">{resource.id}</span>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Favorite button */}
            <button
              type="button"
              onClick={() => toggleFavorite(resource.id)}
              className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-[var(--surface-muted)] text-[var(--text-muted)] hover:text-[var(--accent-text)] transition-colors cursor-pointer"
              aria-label={favorited ? "Remove favorite" : "Add favorite"}
            >
              <Heart
                className={cn(
                  "h-4 w-4",
                  favorited ? "fill-[var(--accent)] text-[var(--accent-text)]" : "text-[var(--text-muted)]"
                )}
                strokeWidth={1.5}
              />
            </button>

            {/* Close button */}
            <button
              type="button"
              onClick={() => setInspectResourceId(null)}
              className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-[var(--surface-muted)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              aria-label="Close inspector"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="w-full rounded-xl overflow-hidden border border-[var(--border-default)]">
            <ResourcePreview resource={resource} />
          </div>

          {/* Title & Domain Header */}
          <div className="space-y-2">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h2 className="text-xl sm:text-2xl font-medium text-[var(--text-primary)] leading-tight">
                  {resource.name}
                </h2>
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-[var(--accent-text)] hover:underline inline-flex items-center gap-1 mt-1"
                >
                  <span>{domain}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              </div>

              <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 px-3.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors duration-150 shrink-0"
              >
                <span>Visit</span>
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
            </div>

            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {resource.description}
            </p>
          </div>

          {/* Taxonomy & Metadata Matrix */}
          {/* Taxonomy & Tech Matrix */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs">
            <div className="space-y-2">
              <div className="text-xs font-medium text-[var(--text-muted)] flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Categories</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {resource.categories.map((c) => (
                  <span
                    key={c}
                    className="px-2 py-0.5 rounded-md bg-[var(--surface)] border border-[var(--border-default)] text-xs text-[var(--text-primary)]"
                  >
                    {categoryMap[c]?.name || c}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-medium text-[var(--text-muted)] flex items-center gap-1.5">
                <Code2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Tech stack</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(resource.technologies || ["Web standards"]).map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded-md bg-[var(--surface)] border border-[var(--border-default)] text-xs font-mono text-[var(--text-secondary)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 4-Quadrant Specifications */}
          <div className="space-y-3">
            <div className="text-sm font-medium text-[var(--text-primary)] border-b border-[var(--border)] pb-2">
              Specifications
            </div>

            <div className="grid grid-cols-1 gap-3">
              {quadrants.map(({ num, label, value }) => (
                <div
                  key={label}
                  className="p-4 rounded-xl border border-[var(--border)] bg-[var(--background)] space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className="text-[var(--accent-text)]">{label}</span>
                    <span className="font-mono tabular-nums text-[var(--text-muted)]">{num}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {value || "No detailed specification provided."}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Drawer Footer */}
        <div className="px-6 py-4 border-t border-[var(--border)] bg-[var(--background)] flex items-center justify-between gap-3">
          <Link
            href={`/resources/${resource.slug}`}
            onClick={() => setInspectResourceId(null)}
            className="text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-text)] hover:underline underline-offset-2"
          >
            Open full dossier →
          </Link>

          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="h-9 px-4 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors duration-150"
          >
            <span>Open site</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </div>
  );
}
