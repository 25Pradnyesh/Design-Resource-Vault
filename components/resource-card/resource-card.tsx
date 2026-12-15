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
    <div className="w-4 h-4 rounded bg-[var(--surface-muted)] border border-[var(--border)] flex items-center justify-center overflow-hidden shrink-0">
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
        "group resource-card relative flex flex-col justify-between rounded-2xl border border-[var(--border-default)] bg-[var(--surface)] overflow-hidden select-none font-sans hover:border-[var(--border-strong)]",
        dense ? "p-3" : "p-4"
      )}
    >
      {/* Preview Frame (unobstructed) */}
      <div className="relative block w-full mb-3 overflow-hidden rounded-lg group/preview">
        <button
          type="button"
          onClick={() => setInspectResourceId(resource.id)}
          className="w-full block text-left whitespace-normal focus-visible:ring-2 focus-visible:ring-[var(--accent)] cursor-pointer rounded-lg"
          aria-label={`Inspect ${resource.name} specifications`}
        >
          <ResourcePreview resource={resource} dense={dense} />
        </button>

        {/* Quick Inspect Hover Control */}
        <button
          type="button"
          onClick={() => setInspectResourceId(resource.id)}
          className="absolute bottom-2 right-2 z-10 h-7 px-2.5 rounded-md bg-[var(--text-primary)] text-[var(--surface)] font-sans text-xs font-medium opacity-0 group-hover/preview:opacity-100 transition-opacity duration-150 flex items-center gap-1.5 hover:bg-[var(--accent)] cursor-pointer"
        >
          <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span>Inspect</span>
        </button>
      </div>

      {/* Contextual Match Rationale & Score (when searching) */}
      {activeQuery && (matchPercentage !== undefined || matchExplanation) && (
        <div className="mb-2.5 flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md bg-[var(--background)] text-xs text-[var(--text-secondary)] border border-[var(--border)]">
          <span className="truncate">{matchExplanation || "Relevant match"}</span>
          {matchPercentage !== undefined && (
            <span className="font-mono text-[11px] tabular-nums text-[var(--accent)] font-medium shrink-0">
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
            className="text-left whitespace-normal focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-sm group/title block min-w-0"
            title={`Inspect ${resource.name}`}
          >
            <h3 className="text-sm sm:text-[15px] font-medium text-[var(--text-primary)] group-hover/title:text-[var(--accent)] line-clamp-1 transition-colors leading-snug">
              {resource.name}
            </h3>
          </button>

          {resource.featured ? (
            <span className="font-mono text-[11px] font-medium text-[var(--accent)] shrink-0">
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
          <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed mt-1">
            {resource.description}
          </p>
        )}
      </div>

      {/* Footer: Tags & Actions */}
      <div className="flex items-center justify-between gap-2 pt-3 border-t border-[var(--border)] mt-auto">
        <div className="flex items-center gap-1.5 overflow-hidden min-w-0 flex-1">
          {displayTags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[11px] text-[var(--text-secondary)] bg-[var(--surface-muted)] px-2 py-0.5 rounded-md truncate max-w-[100px]"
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
            className="flex h-7 w-7 items-center justify-center rounded-md text-[var(--text-muted)] hover:text-[var(--accent)] hover:bg-[var(--accent-soft)] transition-colors duration-150 active:scale-[0.97] cursor-pointer focus-visible:ring-2 focus-visible:ring-[var(--accent)] outline-none"
            aria-label={favorited ? `Remove ${resource.name} from favorites` : `Add ${resource.name} to favorites`}
          >
            <Heart
              className={cn(
                "h-3.5 w-3.5 transition-colors",
                favorited ? "fill-[var(--accent)] text-[var(--accent)]" : "text-[var(--text-muted)]"
              )}
              strokeWidth={1.5}
            />
          </button>

          <Link
            href={`/resources/${resource.slug}`}
            className="px-2 py-1 rounded-md text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-muted)] transition-colors focus-visible:ring-2 focus-visible:ring-[var(--accent)] outline-none"
            title={`Open full specification page for ${resource.name}`}
            aria-label={`View full dossier for ${resource.name}`}
          >
            Dossier
          </Link>

          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-7 w-7 rounded-md text-[var(--text-muted)] hover:text-[var(--accent)] hover:bg-[var(--accent-soft)] transition-colors items-center justify-center focus-visible:ring-2 focus-visible:ring-[var(--accent)] outline-none"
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
