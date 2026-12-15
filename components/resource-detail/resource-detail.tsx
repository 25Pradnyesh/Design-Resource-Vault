"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ExternalLink,
  Star,
  Pencil,
  Trash2,
  ArrowLeft,
  ArrowUpRight,
  Sparkles,
  Layers,
  Code,
  Code2,
  Palette,
  Eye,
  Layout,
  Share2,
  Check,
} from "lucide-react";
import { Resource } from "@/types";
import { categoryMap } from "@/data/categories";
import { useResources } from "@/lib/resource-context";
import { useUI } from "@/lib/ui-context";
import { getRelatedResourcesWithRationale } from "@/lib/related";
import { cn, getDomainFromUrl } from "@/lib/utils";
import { ResourceCard } from "@/components/resource-card/resource-card";
import { ResourcePreview } from "@/components/resource-card/resource-preview";
import { Footer } from "@/components/layout/footer";

interface ResourceDetailProps {
  resource: Resource;
}

export function ResourceDetail({ resource }: ResourceDetailProps) {
  const router = useRouter();
  const {
    resources,
    isFavorite,
    toggleFavorite,
    trackView,
    deleteResource,
  } = useResources();
  const { setEditingResourceId } = useUI();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    trackView(resource.id);
  }, [resource.id, trackView]);

  const relatedWithRationale = useMemo(
    () => getRelatedResourcesWithRationale(resource, resources, 4),
    [resource, resources]
  );

  const favorited = isFavorite(resource.id);
  const domain = getDomainFromUrl(resource.url);

  const handleDelete = () => {
    if (window.confirm(`Delete "${resource.name}"? This cannot be undone.`)) {
      deleteResource(resource.id);
      router.push("/");
    }
  };

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const quadrants = [
    { num: "01", label: "What it does", content: resource.whatItDoes },
    { num: "02", label: "Why use it", content: resource.whyUseIt },
    { num: "03", label: "When to use it", content: resource.whenToUseIt },
    { num: "04", label: "How to use it", content: resource.howToUseIt },
  ];

  return (
    <div className="w-full flex-1 bg-[var(--background)] text-[var(--text-primary)] font-sans">
      <div className="mx-auto max-w-[1440px] py-8 sm:py-12 px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between gap-4 text-sm text-[var(--text-muted)] border-b border-[var(--border)] pb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent-text)] transition-colors font-medium"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Back to all resources</span>
          </Link>

          <div className="flex items-center gap-4">
            {resource.featured && (
              <span className="font-semibold text-[var(--accent-text)]">Featured</span>
            )}
            <span className="tabular-nums hidden sm:inline">
              {/* fixed locale and zone so server and browser render the same text */}
              Indexed{" "}
              {new Date(resource.createdAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
                timeZone: "UTC",
              })}
            </span>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer font-medium"
              title="Copy specification URL"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-[var(--success)]" strokeWidth={1.5} />
              ) : (
                <Share2 className="h-3.5 w-3.5" strokeWidth={1.5} />
              )}
              <span>{copied ? "Copied" : "Share"}</span>
            </button>
          </div>
        </div>

        {/* Header */}
        <div className="space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <h1 className="text-[clamp(2.25rem,5vw,4rem)] font-semibold text-[var(--text-primary)] tracking-[-0.04em] leading-[0.95] text-balance">
                {resource.name}
              </h1>

              <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
                {resource.description}
              </p>

              <div className="pt-1">
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-[var(--accent-text)] hover:underline inline-flex items-center gap-1"
                >
                  <span>{domain}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => toggleFavorite(resource.id)}
                className={cn(
                  "h-11 px-4 border-2 text-sm font-semibold inline-flex items-center gap-2 transition-colors duration-150 cursor-pointer",
                  favorited
                    ? "bg-[var(--accent)] text-white border-[var(--accent)]"
                    : "bg-[var(--surface)] text-[var(--text-primary)] border-[var(--border-strong)] hover:bg-[var(--surface-muted)]"
                )}
              >
                <Star
                  className={cn(
                    "h-4 w-4",
                    favorited ? "fill-white text-white" : ""
                  )}
                  strokeWidth={1.5}
                />
                <span>{favorited ? "Starred" : "Star resource"}</span>
              </button>

              <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors duration-150"
              >
                <span>Visit website</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </a>

              {resource.isUserAdded && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setEditingResourceId(resource.id)}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-default)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--surface-muted)] transition-colors cursor-pointer"
                    title="Edit custom resource"
                    aria-label="Edit custom resource"
                  >
                    <Pencil className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={handleDelete}
                    className="flex h-11 items-center gap-2 px-3 border-2 border-[var(--error)] bg-[var(--surface)] text-sm font-semibold text-[var(--error)] hover:bg-[var(--error)] hover:text-white transition-colors cursor-pointer"
                    title="Delete permanently"
                    aria-label="Delete custom resource"
                  >
                    <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                    <span>Delete</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left: Preview + 4-Quadrant Spec Sheet */}
          <div className="lg:col-span-8 space-y-8">
            <div className="w-full overflow-hidden border-t border-[var(--border)] bg-[var(--surface)] pt-3">
              <ResourcePreview resource={resource} />
            </div>

            {/* 4-Quadrant Specifications Matrix */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold tracking-[-0.02em] text-[var(--text-primary)] border-b border-[var(--border)] pb-3">
                Architectural specifications
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {quadrants.map(({ num, label, content }) => (
                  <div
                    key={label}
                    className="py-4 border-b border-[var(--border)] space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs font-medium">
                      <span className="text-base font-bold text-[var(--text-primary)]">{label}</span>
                      <span className="font-mono tabular-nums text-[var(--text-muted)]">{num}</span>
                    </div>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {content || "Specification not documented."}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Taxonomy Metadata Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="border-t border-[var(--border)] pt-4 space-y-6">
              <div className="text-lg font-bold text-[var(--text-primary)]">
                Taxonomy & engineering specs
              </div>

              {/* Categories */}
              <div className="space-y-2">
                <div className="text-sm font-semibold text-[var(--text-primary)] flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>Categories</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {resource.categories.map((c) => (
                    <Link
                      key={c}
                      href={`/categories/${categoryMap[c]?.slug || c}`}
                      className="px-2.5 py-1 border border-[var(--border-strong)] text-sm text-[var(--text-primary)] hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-white font-medium transition-colors"
                    >
                      {categoryMap[c]?.name || c}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div className="space-y-2">
                <div className="text-sm font-semibold text-[var(--text-primary)] flex items-center gap-1.5">
                  <Code2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>Technologies</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(resource.technologies || ["Standard web"]).map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 bg-[var(--surface-muted)] font-mono text-xs text-[var(--text-primary)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Visual Styles */}
              <div className="space-y-2">
                <div className="text-sm font-semibold text-[var(--text-primary)] flex items-center gap-1.5">
                  <Palette className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>Visual & interaction styles</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(resource.styles || ["Contemporary"]).map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 border border-[var(--border)] text-sm text-[var(--text-secondary)]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div className="space-y-2">
                <div className="text-xs font-medium text-[var(--text-muted)]">Tags</div>
                <div className="flex flex-wrap gap-1.5">
                  {(resource.tags || []).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md bg-[var(--background)] border border-[var(--border)] font-mono text-xs text-[var(--text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Related Benchmarks */}
        {relatedWithRationale.length > 0 && (
          <div className="space-y-6 pt-10 border-t border-[var(--border)]">
            <div className="flex items-baseline justify-between">
              <h2 className="text-lg font-medium text-[var(--text-primary)]">
                Related benchmarks
              </h2>
              <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                {relatedWithRationale.length} suggestions
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedWithRationale.map(({ resource: rel, relationshipRationale }, idx) => (
                <div key={rel.id} className="space-y-2">
                  <ResourceCard resource={rel} index={idx} dense={true} />
                  <p className="text-xs text-[var(--text-muted)] px-1 truncate">
                    {relationshipRationale}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      <Footer />
    </div>
  );
}
