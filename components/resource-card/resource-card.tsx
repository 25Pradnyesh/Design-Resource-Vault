"use client";

import Link from "next/link";
import { useState } from "react";
import { Heart, ArrowUpRight, Maximize2 } from "lucide-react";
import { Resource, ScoredResource } from "@/types";
import { useResources } from "@/lib/resource-context";
import { useUI } from "@/lib/ui-context";
import { cn, getDomainFromUrl } from "@/lib/utils";
import { ResourcePreview } from "@/components/resource-card/resource-preview";

interface ResourceCardProps {
  resource: Resource;
  index?: number;
  scoredMatch?: ScoredResource;
  activeQuery?: string;
  dense?: boolean;
}

function FaviconBadge({ domain }: { domain: string }) {
  const [hasError, setHasError] = useState(false);
  const cleanDomain = domain.replace(/^www\./, "");
  const fallbackLetter = cleanDomain.charAt(0).toUpperCase() || "•";

  return (
    <div className="w-4 h-4 rounded bg-[var(--surface-muted)] flex items-center justify-center overflow-hidden shrink-0">
      {!hasError ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={`https://www.google.com/s2/favicons?domain=${cleanDomain}&sz=32`}
          alt=""
          width={12}
          height={12}
          className="h-3 w-3 object-contain"
          onError={() => setHasError(true)}
          loading="lazy"
        />
      ) : (
        <span className="font-mono text-[10px] font-medium text-[var(--text-muted)] leading-none">
          {fallbackLetter}
        </span>
      )}
    </div>
  );
}

export function ResourceCard({
  resource,
  index,
  scoredMatch,
  activeQuery,
  dense = false,
}: ResourceCardProps) {
  const { isFavorite, toggleFavorite } = useResources();
  const { setInspectResourceId } = useUI();
  const favorited = isFavorite(resource.id);
  const domain = getDomainFromUrl(resource.url);

  const matchPercentage = scoredMatch?.matchPercentage;
  const matchExplanation = scoredMatch?.matchExplanation;

  const tags = resource.tags || [];
  const displayTags = dense ? tags.slice(0, 1) : tags.slice(0, 2);
  const remainingTagCount = Math.max(0, tags.length - (dense ? 1 : 2));

  return (
    <div
      className={cn(
        "group lab-tile relative flex flex-col justify-between select-none font-sans",
        dense ? "p-2.5" : "p-3"
      )}
    >
      {/* Preview Frame (unobstructed) */}
      <div className="relative block w-full mb-3 overflow-hidden rounded-xl group/preview">
        <button
          type="button"
          onClick={() => setInspectResourceId(resource.id)}
          className="w-full block text-left whitespace-normal cursor-pointer"
          aria-label={`Inspect ${resource.name} specifications`}
        >
          <ResourcePreview resource={resource} dense={dense} />
        </button>

        {/* Quick Inspect Hover Control */}
        <button
          type="button"
          onClick={() => setInspectResourceId(resource.id)}
          className="absolute bottom-2 right-2 z-10 h-8 px-3 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-sans text-xs font-semibold opacity-0 group-hover/preview:opacity-100 focus-visible:opacity-100 transition-opacity duration-150 flex items-center gap-1.5 cursor-pointer"
        >
          <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span>Inspect</span>
        </button>
      </div>

      {/* Contextual Match Rationale & Score (when searching) */}
      {activeQuery && (matchPercentage !== undefined || matchExplanation) && (
        <div className="mb-2.5 flex items-center justify-between gap-2 py-1.5 text-xs text-[var(--text-secondary)] border-b border-[var(--border)]">
          <span className="truncate">{matchExplanation || "Relevant match"}</span>
          {matchPercentage !== undefined && (
            <span className="font-mono text-[11px] tabular-nums text-[var(--accent-text)] font-medium shrink-0">
              {matchPercentage}%
            </span>
          )}
        </div>
      )}

      {/* Identity */}
      <div className="flex flex-col gap-1 mb-3">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setInspectResourceId(resource.id)}
            className="text-left whitespace-normal group/title block min-w-0 cursor-pointer"
            title={`Inspect ${resource.name}`}
          >
            <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-[var(--text-primary)] group-hover/title:text-[var(--accent-text)] line-clamp-1 leading-snug transition-colors">
              {resource.name}
            </h3>
          </button>

          {resource.featured ? (
            <span className="text-xs font-semibold text-[var(--accent-text)] shrink-0">
              Featured
            </span>
          ) : (
            typeof index === "number" && (
              <span className="font-mono text-[11px] tabular-nums text-[var(--text-muted)] shrink-0">
                {String(index + 1).padStart(3, "0")}
              </span>
            )
          )}
        </div>

        <div className="flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)]">
          <FaviconBadge domain={domain} />
          <span className="truncate">{domain}</span>
        </div>

        {!dense && (
          <p className="text-sm text-[var(--text-secondary)] line-clamp-2 leading-relaxed mt-1">
            {resource.description}
          </p>
        )}
      </div>

      {/* Footer: Tags & Actions */}
      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border)] mt-auto">
        <div className="flex items-center gap-1.5 overflow-hidden min-w-0 flex-1">
          {displayTags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-medium text-[var(--text-secondary)] truncate max-w-[110px] after:content-['/'] after:pl-1.5 after:text-[var(--text-muted)] last-of-type:after:content-none"
              title={tag}
            >
              {tag}
            </span>
          ))}
          {remainingTagCount > 0 && (
            <span
              className="font-mono text-[11px] tabular-nums text-[var(--text-muted)] shrink-0"
              title={`${remainingTagCount} more tags`}
            >
              +{remainingTagCount}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleFavorite(resource.id);
            }}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:text-[var(--accent-text)] hover:bg-[var(--surface-muted)] transition-colors duration-150 cursor-pointer"
            aria-label={favorited ? `Remove ${resource.name} from favorites` : `Add ${resource.name} to favorites`}
          >
            <Heart
              className={cn(
                "h-4 w-4 transition-colors",
                favorited ? "fill-[var(--accent)] text-[var(--accent-text)]" : ""
              )}
              strokeWidth={1.5}
            />
          </button>

          <Link
            href={`/resources/${resource.slug}`}
            className="flex h-8 items-center rounded-lg px-2.5 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--surface-muted)] transition-colors"
            title={`Open full specification page for ${resource.name}`}
            aria-label={`View full dossier for ${resource.name}`}
          >
            Details
          </Link>

          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-8 w-8 rounded-lg text-[var(--text-secondary)] hover:text-[var(--accent-text)] hover:bg-[var(--surface-muted)] transition-colors items-center justify-center"
            title={`Visit ${domain}`}
            aria-label={`Visit ${resource.name} website`}
          >
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </div>
  );
}
