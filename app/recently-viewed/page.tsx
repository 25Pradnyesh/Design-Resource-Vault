"use client";

import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { useResources } from "@/lib/resource-context";
import { ResourceGrid } from "@/components/resource-grid/resource-grid";
import { Footer } from "@/components/layout/footer";

export default function RecentlyViewedPage() {
  const { recentlyViewed, getResourceById } = useResources();

  const resources = recentlyViewed
    .map((id) => getResourceById(id))
    .filter(Boolean) as NonNullable<ReturnType<typeof getResourceById>>[];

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
            <Clock className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={1.5} />
            <span>Local history</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
            Recently viewed
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            {resources.length} resources inspected during your browsing sessions.
          </p>
        </div>
      </div>

      <div className="w-full flex-1 py-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1440px]">
          <ResourceGrid
            resources={resources}
            emptyTitle="No viewed resources yet"
            emptyDescription="Inspect cards or open specification dossiers to build your recent history."
          />
        </div>
      </div>

      <Footer />
    </div>
  );
}
