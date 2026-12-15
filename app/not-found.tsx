import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[60svh] flex-col items-center justify-center py-20 text-center px-4 font-sans select-none">
      <div className="text-6xl sm:text-7xl font-medium font-mono tabular-nums text-[var(--text-muted)]">
        404
      </div>
      <h1 className="mt-4 text-xl font-medium text-[var(--text-primary)]">
        Resource not found
      </h1>
      <p className="mt-1.5 text-sm text-[var(--text-secondary)] max-w-sm">
        The requested resource or category does not exist in the vault directory.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex h-9 items-center gap-2 rounded-lg bg-[var(--text-primary)] hover:bg-[var(--accent)] text-[var(--surface)] px-4 text-xs font-medium transition-colors duration-150"
      >
        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
        <span>Return to all resources</span>
      </Link>
    </div>
  );
}
