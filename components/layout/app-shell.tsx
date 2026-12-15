"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, Search, Plus, Heart } from "lucide-react";
import { useUI } from "@/lib/ui-context";
import { useResources } from "@/lib/resource-context";
import { Sidebar } from "@/components/sidebar/sidebar";
import { CommandMenu } from "@/components/command-menu/command-menu";
import { AddResourceModal } from "@/components/add-resource/add-resource-form";
import { AddByUrlModal } from "@/components/add-resource/add-by-url";
import { QuickInspectDrawer } from "@/components/resource-detail/quick-inspect-drawer";

export function AppShell({ children }: { children: React.ReactNode }) {
  const {
    sidebarOpen,
    setSidebarOpen,
    setCommandMenuOpen,
    setAddResourceOpen,
  } = useUI();

  const { favorites } = useResources();
  const shouldReduceMotion = useReducedMotion();
  const pathname = usePathname();
  const [isMac, setIsMac] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsMac(/(Mac|iPhone|iPod|iPad)/i.test(navigator.platform || navigator.userAgent));
    }
  }, []);

  return (
    <div className="min-h-svh bg-[var(--background)] text-[var(--text-primary)] flex flex-col font-sans">
      {/* Persistent Header */}
      <header className="fixed inset-x-0 top-0 z-40 h-16 select-none border-b border-[var(--border)] bg-[var(--background)]">
        <div className="mx-auto grid h-full w-full max-w-[1440px] grid-cols-12 items-center gap-x-4 px-4 sm:px-6 lg:px-8">
          {/* Wordmark: columns 1-3 */}
          <Link
            href="/"
            className="col-span-6 sm:col-span-4 lg:col-span-3 flex items-baseline gap-2 min-w-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ring)]"
            aria-label="Design Resource Vault home"
          >
            <span className="text-[17px] font-bold tracking-[-0.02em] text-[var(--text-primary)] truncate">
              Design Resource Vault
            </span>
          </Link>

          {/* Navigation: columns 4-8 */}
          <nav aria-label="Primary" className="hidden lg:flex col-span-5 items-center gap-6 text-sm font-medium">
            {[
              { href: "/", label: "All" },
              { href: "/recently-added", label: "Recent" },
              { href: "/recently-viewed", label: "Viewed" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className="py-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] aria-[current=page]:text-[var(--text-primary)] aria-[current=page]:underline underline-offset-[6px] decoration-2 transition-colors duration-150"
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 py-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150"
              aria-expanded={sidebarOpen}
              aria-controls="navigation-drawer"
            >
              <Menu className="h-4 w-4" strokeWidth={1.75} />
              Taxonomies
            </button>
          </nav>

          {/* Actions: columns 9-12 */}
          <div className="col-span-6 sm:col-span-8 lg:col-span-4 flex items-center justify-end gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-[var(--text-primary)] hover:bg-[var(--surface-muted)] transition-colors duration-150"
              aria-label="Open navigation"
              aria-expanded={sidebarOpen}
              aria-controls="navigation-drawer"
            >
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={() => setCommandMenuOpen(true)}
              className="hidden sm:inline-flex h-10 cursor-pointer items-center gap-3 rounded-lg border border-[var(--border-default)] px-3 text-sm text-[var(--text-secondary)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)] transition-colors duration-150"
              aria-label="Search resources"
            >
              <Search className="h-4 w-4" strokeWidth={1.75} />
              <span>Search</span>
              <kbd className="font-mono text-[11px] text-[var(--text-muted)]">{isMac ? "⌘K" : "Ctrl K"}</kbd>
            </button>

            <button
              type="button"
              onClick={() => setCommandMenuOpen(true)}
              className="sm:hidden inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-[var(--text-primary)] hover:bg-[var(--surface-muted)] transition-colors duration-150"
              aria-label="Search"
            >
              <Search className="h-5 w-5" strokeWidth={1.75} />
            </button>

            <Link
              href="/favorites"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg px-2 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--surface-muted)] transition-colors duration-150"
              aria-label={`Favorites, ${favorites.length} saved`}
            >
              <Heart
                className={`h-4 w-4 ${favorites.length > 0 ? "fill-[var(--accent)] text-[var(--accent-text)]" : ""}`}
                strokeWidth={1.75}
              />
              <span className="tabular-nums">{favorites.length}</span>
            </Link>

            <button
              type="button"
              onClick={() => setAddResourceOpen(true)}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-[var(--accent)] px-3 sm:px-4 text-sm font-semibold text-white hover:bg-[var(--accent-hover)] transition-colors duration-150"
              aria-label="Add new resource"
            >
              <Plus className="h-4 w-4" strokeWidth={2} />
              <span className="hidden md:inline">Add resource</span>
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 z-50 bg-[var(--overlay)] cursor-pointer"
              onClick={() => setSidebarOpen(false)}
              role="presentation"
              aria-label="Close navigation drawer"
            />
            <Sidebar mobile />
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="w-full flex-1 pt-16">{children}</main>

      {/* Global Overlays */}
      <CommandMenu />
      <QuickInspectDrawer />
      <AddResourceModal />
      <AddByUrlModal />
    </div>
  );
}