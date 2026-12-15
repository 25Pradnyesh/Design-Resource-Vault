"use client";

import Link from "next/link";
import { useState } from "react";
import { Heart, ArrowUpRight, Maximize2 } from "lucide-react";
import { Resource, ScoredResource } from "@/types";
import { categoryMap } from "@/data/categories";
import { useResources } from "@/lib/resource-context";
import { useUI } from "@/lib/ui-context";
import { cn, getDomainFromUrl } from "@/lib/utils";

interface ResourceLedgerRowProps {
  resource: Resource;
  index: number;
  scoredMatch?: ScoredResource;
}

export function ResourceLedgerRow({
  resource,
  index,
  scoredMatch,
}: ResourceLedgerRowProps) {
  const { isFavorite, toggleFavorite } = useResources();
  const { setInspectResourceId } = useUI();
  const favorited = isFavorite(resource.id);
  const domain = getDomainFromUrl(resource.url);
  const primaryCat = categoryMap[resource.categories[0]];

  const [hasFaviconError, setHasFaviconError] = useState(false);
  const cleanDomain = domain.replace(/^www\./, "");

  return (
    <tr className="group border-b border-[var(--border)] hover:bg-[var(--background)] transition-colors duration-150 font-sans text-xs">
      {/* Index */}
      <td className="py-3 px-3 font-mono text-xs tabular-nums text-[var(--text-muted)]">
        {String(index + 1).padStart(3, "0")}
      </td>

      {/* Name & Domain */}
      <td className="py-3 px-3 min-w-[200px]">
        <div className="flex items-center gap-2.5">
          <div className="w-5 h-5 rounded bg-[var(--surface-muted)] border border-[var(--border)] flex items-center justify-center overflow-hidden shrink-0">
            {!hasFaviconError ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={`https://www.google.com/s2/favicons?domain=${cleanDomain}&sz=32`}
                alt=""
                width={14}
                height={14}
                className="h-3.5 w-3.5 object-contain"
                onError={() => setHasFaviconError(true)}
                loading="lazy"
              />
            ) : (
              <span className="font-mono text-[10px] font-medium text-[var(--text-muted)]">
                {resource.name.charAt(0)}
              </span>
            )}
          </div>
          <div className="min-w-0">
            <button
              type="button"
              onClick={() => setInspectResourceId(resource.id)}
              className="text-left text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-text)] truncate block focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-sm hover:underline cursor-pointer"
            >
              {resource.name}
            </button>
            <div className="font-mono text-xs text-[var(--text-muted)] truncate">
              {domain}
            </div>
          </div>
        </div>
      </td>

      {/* Primary Category */}
      <td className="py-3 px-3 hidden md:table-cell">
        <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[var(--surface-muted)] text-xs text-[var(--text-secondary)] truncate max-w-[160px]">
          {primaryCat?.name || "Uncategorized"}
        </span>
      </td>

      {/* Technologies & Tags */}
      <td className="py-3 px-3 hidden lg:table-cell">
        <div className="flex items-center gap-1.5 flex-wrap">
          {(resource.technologies || resource.tags || []).slice(0, 3).map((item) => (
            <span
              key={item}
              className="font-mono text-[11px] px-2 py-0.5 rounded-md bg-[var(--background)] text-[var(--text-secondary)] border border-[var(--border)]"
            >
              {item}
            </span>
          ))}
        </div>
      </td>

      {/* Style */}
      <td className="py-3 px-3 hidden xl:table-cell text-xs text-[var(--text-secondary)]">
        {resource.styles?.[0] || resource.purpose || "—"}
      </td>

      {/* Actions */}
      <td className="py-3 px-3 text-right">
        <div className="flex items-center justify-end gap-1.5">
          {/* Favorite */}
          <button
            type="button"
            onClick={() => toggleFavorite(resource.id)}
            className="flex h-7 w-7 items-center justify-center rounded-md hover:bg-[var(--surface-muted)] text-[var(--text-muted)] hover:text-[var(--accent-text)] transition-colors cursor-pointer"
            aria-label={favorited ? "Remove favorite" : "Add favorite"}
          >
            <Heart
              className={cn(
                "h-3.5 w-3.5",
                favorited ? "fill-[var(--accent)] text-[var(--accent-text)]" : "text-[var(--text-muted)]"
              )}
              strokeWidth={1.5}
            />
          </button>

          {/* Quick Inspect Drawer */}
          <button
            type="button"
            onClick={() => setInspectResourceId(resource.id)}
            className="h-7 px-2.5 rounded-md bg-[var(--background)] hover:bg-[var(--text-primary)] hover:text-[var(--surface)] border border-[var(--border-default)] text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 inline-flex items-center gap-1 cursor-pointer"
            title="Inspect specifications"
          >
            <Maximize2 className="h-3 w-3" strokeWidth={1.5} />
            <span>Inspect</span>
          </button>

          {/* Full Page Link */}
          <Link
            href={`/resources/${resource.slug}`}
            className="px-2 py-1 rounded-md hover:bg-[var(--surface-muted)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors text-xs font-medium"
            title="Open dossier page"
          >
            Dossier
          </Link>

          {/* Direct Link */}
          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-7 w-7 items-center justify-center rounded-md hover:bg-[var(--accent-soft)] text-[var(--text-muted)] hover:text-[var(--accent-text)] transition-colors"
            title={`Visit ${domain}`}
          >
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </a>
        </div>
      </td>
    </tr>
  );
}
