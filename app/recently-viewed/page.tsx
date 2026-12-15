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
    <div className="w-full flex flex-col min-h-svh bg-[var(--background)] text-[var(--text-primary)] font-sans">
      <div className="w-full border-b border-[var(--border)] bg-[var(--background)] pt-8 pb-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1440px]">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors mb-8"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Back to all resources</span>
          </Link>

          <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1] tracking-[-0.035em] text-[var(--text-primary)] text-balance">
            Recently viewed
          </h1>
          <p className="text-base text-[var(--text-secondary)] mt-4 tabular-nums">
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
