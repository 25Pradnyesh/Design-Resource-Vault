"use client";

import Image from "next/image";
import { useState } from "react";
import { Resource } from "@/types";
import { categoryMap } from "@/data/categories";
import { getDomainFromUrl } from "@/lib/utils";

interface ResourcePreviewProps {
  resource: Resource;
  className?: string;
  dense?: boolean;
}

function SpecimenBlueprint({
  resource,
  catId,
  dense = false,
}: {
  resource: Resource;
  catId: string;
  dense?: boolean;
}) {
  const domain = getDomainFromUrl(resource.url);
  const tech = resource.technologies?.[0] || resource.tags?.[0] || "Reference";
  const categoryName = categoryMap[catId]?.name || "Archive";

  switch (catId) {
    case "3d-interactive-web":
    case "website-animation-inspiration":
    case "frontend-animation":
    case "animation-motion-tools":
      return (
        <div className="relative w-full h-full bg-[var(--ink-deep)] text-[var(--background)] flex flex-col justify-between p-4 border border-[var(--border-default)] overflow-hidden">
          <div className="flex items-center justify-between text-[11px] font-mono text-[var(--ink-soft)]">
            <span className="truncate">{categoryName}</span>
            <span className="shrink-0 text-[var(--accent-on-dark)]">{tech}</span>
          </div>

          {/* Precision Motion & Spatial Curve Diagram */}
          <div className="my-auto flex items-center justify-center py-1">
            <svg
              viewBox="0 0 200 72"
              className={dense ? "w-full max-w-[160px] h-12" : "w-full max-w-[210px] h-16"}
              fill="none"
              aria-hidden="true"
            >
              <line x1="12" y1="60" x2="188" y2="60" stroke="rgba(247,244,238,0.16)" strokeWidth="1" />
              <line x1="12" y1="12" x2="12" y2="60" stroke="rgba(247,244,238,0.16)" strokeWidth="1" />
              <line x1="12" y1="60" x2="76" y2="16" stroke="rgba(247,244,238,0.22)" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="188" y1="14" x2="112" y2="14" stroke="rgba(247,244,238,0.22)" strokeWidth="1" strokeDasharray="3 3" />
              <path
                d="M 12 60 C 76 16, 112 14, 188 14"
                stroke="#F7F4EE"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
              <circle cx="76" cy="16" r="3" fill="#E05A2B" />
              <circle cx="112" cy="14" r="3" fill="#E05A2B" />
              <circle cx="12" cy="60" r="2.5" fill="#F7F4EE" />
              <circle cx="188" cy="14" r="2.5" fill="#F7F4EE" />
            </svg>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-[var(--ink-soft)] border-t border-white/10 pt-2">
            <span className="truncate text-[var(--background)]">{domain}</span>
            <span className="shrink-0">0.22 · 1.00</span>
          </div>
        </div>
      );

    case "color-typography":
      return (
        <div className="relative w-full h-full bg-[var(--surface)] text-[var(--text-primary)] flex flex-col justify-between p-4 border border-[var(--border-default)] overflow-hidden">
          <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
            <span className="truncate">{categoryName}</span>
            <span className="shrink-0">{tech}</span>
          </div>

          <div className="my-auto flex items-center justify-between gap-4 px-1">
            <div className="flex items-baseline gap-2">
              <span className={dense ? "text-3xl font-medium tracking-tight" : "text-4xl font-medium tracking-tight"}>
                Aa
              </span>
              <span className="font-mono text-xs text-[var(--accent-text)]">400 / 500</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-5 w-5 rounded bg-[var(--text-primary)]" />
              <span className="h-5 w-5 rounded bg-[var(--accent)]" />
              <span className="h-5 w-5 rounded bg-[var(--surface-muted)] border border-[var(--border-default)]" />
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)] border-t border-[var(--border)] pt-2">
            <span className="truncate text-[var(--text-secondary)]">{domain}</span>
            <span className="shrink-0">Type scale</span>
          </div>
        </div>
      );

    case "ui-components":
    case "ui-ux-prototyping":
    case "saas-product-design":
      return (
        <div className="relative w-full h-full bg-[var(--background-subtle)] text-[var(--text-primary)] flex flex-col justify-between p-4 border border-[var(--border-default)] overflow-hidden">
          <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
            <span className="truncate">{categoryName}</span>
            <span className="shrink-0">{tech}</span>
          </div>

          {/* Clean Structured Component Wireframe */}
          <div className="my-auto w-full max-w-[210px] mx-auto rounded-lg bg-[var(--surface-elevated)] border border-[var(--border-default)] p-2.5 space-y-2">
            <div className="flex items-center justify-between">
              <div className="h-2 w-16 rounded-sm bg-[var(--text-primary)]/80" />
              <div className="h-2 w-6 rounded-sm bg-[var(--accent)]" />
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              <div className="h-6 rounded-sm bg-[var(--background)] border border-[var(--border)]" />
              <div className="h-6 rounded-sm bg-[var(--background)] border border-[var(--border)]" />
              <div className="h-6 rounded-sm bg-[var(--accent-soft)] border border-[var(--accent)]/25" />
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)] border-t border-[var(--border)] pt-2">
            <span className="truncate text-[var(--text-secondary)]">{domain}</span>
            <span className="shrink-0">UI pattern</span>
          </div>
        </div>
      );

    case "ai-design-vibe-coding":
    case "learning-vibe-coding":
    case "design-workflow":
      return (
        <div className="relative w-full h-full bg-[var(--surface)] text-[var(--text-primary)] flex flex-col justify-between p-4 border border-[var(--border-default)] overflow-hidden">
          <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
            <span className="truncate">{categoryName}</span>
            <span className="shrink-0 text-[var(--accent-text)]">{tech}</span>
          </div>

          <div className="my-auto w-full max-w-[220px] mx-auto space-y-1.5 font-mono text-[11px]">
            <div className="flex items-center gap-2 border-b border-[var(--border)] pb-1">
              <span className="text-[var(--text-muted)]">01</span>
              <span className="truncate text-[var(--text-primary)]">{resource.name}</span>
            </div>
            <div className="flex items-center gap-2 border-b border-[var(--border)] pb-1">
              <span className="text-[var(--text-muted)]">02</span>
              <span className="truncate text-[var(--text-secondary)]">{resource.styles?.[0] || "Systematic"}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[var(--text-muted)]">03</span>
              <span className="truncate text-[var(--accent-text)]">{domain}</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)] border-t border-[var(--border)] pt-2">
            <span className="truncate text-[var(--text-secondary)]">{domain}</span>
            <span className="shrink-0">Workflow</span>
          </div>
        </div>
      );

    default:
      return (
        <div className="relative w-full h-full bg-[var(--background)] text-[var(--text-primary)] flex flex-col justify-between p-4 border border-[var(--border-default)] overflow-hidden">
          <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
            <span className="truncate">{categoryName}</span>
            <span className="shrink-0">{tech}</span>
          </div>

          {/* Architectural Editorial Grid Plate */}
          <div className="my-auto w-full max-w-[210px] mx-auto grid grid-cols-12 gap-1.5">
            <div className="col-span-7 rounded-sm bg-[var(--surface-elevated)] border border-[var(--border-default)] p-2 space-y-1.5">
              <div className="h-1.5 w-10 rounded-sm bg-[var(--accent)]" />
              <div className="h-2 w-full rounded-sm bg-[var(--text-primary)]/15" />
              <div className="h-2 w-3/4 rounded-sm bg-[var(--text-primary)]/10" />
            </div>
            <div className="col-span-5 rounded-sm bg-[var(--surface-elevated)] border border-[var(--border-default)] p-2 flex flex-col justify-between">
              <div className="h-1.5 w-5 rounded-sm bg-[var(--text-primary)]/25" />
              <div className="h-4 w-full rounded-sm bg-[var(--background)] border border-[var(--border)]" />
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)] border-t border-[var(--border)] pt-2">
            <span className="truncate text-[var(--text-secondary)]">{domain}</span>
            <span className="shrink-0">Specimen</span>
          </div>
        </div>
      );
  }
}

export function ResourcePreview({
  resource,
  className = "",
  dense = false,
}: ResourcePreviewProps) {
  const [imgError, setImgError] = useState(false);
  const primaryCatId = resource.categories[0] || "ui-web-inspiration";
  const primaryCategory = categoryMap[primaryCatId];

  if (resource.previewImage && !imgError) {
    return (
      <div
        className={`relative w-full ${dense ? "aspect-[16/9]" : "aspect-[16/10]"} overflow-hidden rounded-lg bg-[var(--surface-muted)] border border-[var(--border-default)] select-none ${className}`}
      >
        <Image
          src={resource.previewImage}
          alt={`Preview of ${resource.name}`}
          width={800}
          height={500}
          className="w-full h-full object-cover"
          onError={() => setImgError(true)}
          loading="lazy"
        />

        <div className="absolute top-2 left-2 z-10 pointer-events-none">
          <span className="px-2 py-0.5 rounded bg-[var(--surface)]/95 border border-[var(--border-default)] font-mono text-[11px] text-[var(--text-primary)]">
            {primaryCategory?.name || "Curated"}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full ${dense ? "aspect-[16/9]" : "aspect-[16/10]"} overflow-hidden rounded-lg select-none ${className}`}
    >
      <SpecimenBlueprint resource={resource} catId={primaryCatId} dense={dense} />
    </div>
  );
}