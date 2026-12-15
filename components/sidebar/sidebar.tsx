"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, Star, Clock, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { categories, CATEGORY_GROUPS } from "@/data/categories";
import { useResources } from "@/lib/resource-context";
import { useUI } from "@/lib/ui-context";

const navItems = [
  { href: "/", label: "All resources", icon: LayoutGrid },
  { href: "/favorites", label: "Favorites", icon: Star },
  { href: "/recently-added", label: "Recently added", icon: Sparkles },
  { href: "/recently-viewed", label: "Recently viewed", icon: Clock },
];

interface SidebarProps {
  mobile?: boolean;
}

export function Sidebar({ mobile = false }: SidebarProps) {
  const pathname = usePathname();
  const { categoryCounts, favorites, resources } = useResources();
  const { setSidebarOpen } = useUI();

  useEffect(() => {
    if (!mobile) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSidebarOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobile, setSidebarOpen]);

  const content = (
    <div className="flex h-full w-[280px] flex-col bg-[var(--surface)] text-[var(--text-primary)] border-r border-[var(--border-default)] font-sans select-none shadow-[var(--popover-shadow)]">
      <div className="flex items-center justify-between px-4 py-4 border-b border-[var(--border)] bg-[var(--background)]">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-md focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          onClick={() => setSidebarOpen(false)}
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[var(--text-primary)] text-[var(--surface)] font-mono text-xs font-medium">
            V
          </span>
          <span className="text-sm font-medium text-[var(--text-primary)]">Design Resource Vault</span>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-muted)] transition-colors cursor-pointer"
          aria-label="Close navigation drawer"
        >
          <X className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </div>

      <nav className="px-3 py-3 space-y-1 border-b border-[var(--border)]">
        <div className="px-2.5 pb-1 text-xs font-medium text-[var(--text-muted)]">Library</div>
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          const count =
            href === "/" ? resources.length : href === "/favorites" ? favorites.length : undefined;

          return (
            <Link
              key={href}
              href={href}
              onClick={() => setSidebarOpen(false)}
              className={cn(
                "flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-sm transition-colors duration-150",
                active
                  ? "bg-[var(--surface-muted)] text-[var(--text-primary)] font-medium"
                  : "text-[var(--text-secondary)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]"
              )}
            >
              <Icon
                className={cn("h-4 w-4 shrink-0", active ? "text-[var(--accent)]" : "text-[var(--text-muted)]")}
                strokeWidth={1.5}
              />
              <span className="flex-1 truncate">{label}</span>
              {count !== undefined && (
                <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">{count}</span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="flex-1 overflow-y-auto px-3 py-4">
        <div className="px-2.5 pb-1 text-xs font-medium text-[var(--text-muted)]">Taxonomies</div>

        {CATEGORY_GROUPS.map((group, gIdx) => (
          <div key={group.id} className={gIdx > 0 ? "mt-6" : "mt-2"}>
            <div className="px-2.5 pb-2 mb-2 text-xs font-medium text-[var(--text-primary)] border-b border-[var(--border)]">
              {group.name}
            </div>
            <div className="space-y-1">
              {group.categoryIds.map((catId) => {
                const cat = categories.find((c) => c.id === catId);
                if (!cat) return null;
                const active = pathname === `/categories/${cat.slug}`;
                const count = categoryCounts[cat.id] ?? 0;

                return (
                  <Link
                    key={cat.id}
                    href={`/categories/${cat.slug}`}
                    onClick={() => setSidebarOpen(false)}
                    className={cn(
                      "flex h-8 items-center justify-between gap-2 px-2.5 rounded-lg text-xs transition-colors duration-150",
                      active
                        ? "bg-[var(--accent-soft)] text-[var(--accent)] font-medium"
                        : "text-[var(--text-secondary)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    <span className="truncate">{cat.name}</span>
                    <span
                      className={cn(
                        "font-mono text-xs tabular-nums shrink-0",
                        active ? "text-[var(--accent)]" : "text-[var(--text-muted)]"
                      )}
                    >
                      {count}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="px-4 py-3 border-t border-[var(--border)] bg-[var(--background)] flex items-center justify-between text-xs text-[var(--text-muted)]">
        <span>{categories.length} categories</span>
        <span className="font-mono tabular-nums">{resources.length} entries</span>
      </div>
    </div>
  );

  if (mobile) {
    return (
      <aside
        id="navigation-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation drawer"
        className="fixed inset-y-0 left-0 z-50 flex"
      >
        {content}
      </aside>
    );
  }

  return <aside className="hidden lg:block shrink-0">{content}</aside>;
}
