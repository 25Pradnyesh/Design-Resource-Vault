import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex-1 border-b border-[var(--border)] px-4 sm:px-6 lg:px-8 font-sans">
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-x-4 py-16 sm:py-24">
        <p
          aria-hidden="true"
          className="col-span-12 text-[clamp(6rem,22vw,18rem)] font-bold leading-[0.8] tracking-[-0.05em] text-[var(--accent-text)] tabular-nums"
        >
          404
        </p>
        <div className="col-span-12 lg:col-span-6 mt-10 space-y-4">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[var(--text-primary)]">
            Resource not found
          </h1>
          <p className="max-w-[48ch] text-base text-[var(--text-secondary)]">
            This resource or category isn&rsquo;t in the vault. It may have been renamed or removed.
          </p>
          <Link
            href="/"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] px-5 text-sm font-semibold text-white transition-colors duration-150"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={2} />
            Back to all resources
          </Link>
        </div>
      </div>
    </div>
  );
}
