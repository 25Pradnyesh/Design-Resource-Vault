"use client";

import { useState, useEffect } from "react";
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
  const [scrolled, setScrolled] = useState(false);
  const [isMac, setIsMac] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsMac(/(Mac|iPhone|iPod|iPad)/i.test(navigator.platform || navigator.userAgent));
    }
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-svh bg-[var(--background)] text-[var(--text-primary)] flex flex-col font-sans">
      {/* Persistent Header */}
      <header
        className={`fixed inset-x-0 top-0 z-40 h-16 select-none border-b transition-colors duration-150 ${
          scrolled
            ? "border-[var(--border-default)] bg-[var(--surface)]"
            : "border-[var(--border)] bg-[var(--background)]"
        }`}
      >
        <div className="mx-auto flex h-full w-full max-w-[1440px] items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
          {/* Left: Navigation Drawer Trigger */}
          <div className="flex flex-1 items-center justify-start min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--surface)] px-3 text-xs sm:text-sm font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
              aria-label="Open Navigation Index Drawer"
              aria-expanded={sidebarOpen}
              aria-controls="navigation-drawer"
            >
              <Menu className="h-4 w-4 text-[var(--text-muted)]" strokeWidth={1.5} />
              <span>Index</span>
            </button>
          </div>

          {/* Center: Brand */}
          <div className="shrink-0">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 rounded-lg px-1 py-1 outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] group"
              aria-label="Design Resource Vault home"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[var(--text-primary)] text-[var(--surface)] font-mono text-xs font-medium group-hover:bg-[var(--accent)] transition-colors duration-150">
                V
              </span>
              <span className="hidden sm:inline text-base font-medium text-[var(--text-primary)] tracking-tight">
                Design Resource Vault
              </span>
              <span className="sm:hidden text-sm font-medium text-[var(--text-primary)]">
                Vault
              </span>
            </Link>
          </div>

          {/* Right: Favorites, Search, Add */}
          <div className="flex flex-1 items-center justify-end gap-2 min-w-0">
            <Link
              href="/favorites"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--surface)] px-2.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
              title="View starred favorites"
              aria-label="Favorites"
            >
              <Heart
                className={`h-4 w-4 ${
                  favorites.length > 0
                    ? "fill-[var(--accent)] text-[var(--accent)]"
                    : "text-[var(--text-muted)]"
                }`}
                strokeWidth={1.5}
              />
              <span className="font-mono text-xs tabular-nums">{favorites.length}</span>
            </Link>

            <button
              type="button"
              onClick={() => setCommandMenuOpen(true)}
              className="hidden sm:inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--surface)] px-3 text-xs text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
              aria-label="Search resources"
            >
              <Search className="h-4 w-4 text-[var(--text-muted)]" strokeWidth={1.5} />
              <span>Search</span>
              <kbd className="inline-flex h-5 items-center rounded border border-[var(--border-default)] bg-[var(--surface-muted)] px-1.5 font-mono text-[11px] text-[var(--text-secondary)]">
                {isMac ? "⌘K" : "Ctrl+K"}
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setCommandMenuOpen(true)}
              className="inline-flex h-9 w-9 sm:hidden cursor-pointer items-center justify-center rounded-lg border border-[var(--border-default)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
              aria-label="Search"
            >
              <Search className="h-4 w-4" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={() => setAddResourceOpen(true)}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--text-primary)] hover:bg-[var(--accent)] text-[var(--surface)] px-3 text-xs sm:text-sm font-medium transition-colors duration-150 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
              aria-label="Add new resource"
            >
              <Plus className="h-4 w-4" strokeWidth={1.5} />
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