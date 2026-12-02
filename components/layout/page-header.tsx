"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  className?: string;
}

export function PageHeader({ title, subtitle, action, className }: PageHeaderProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
      className={cn("mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between font-sans", className)}
    >
      <div>
        <h1 className="text-2xl sm:text-3xl font-medium text-[var(--text-primary)]">{title}</h1>
        {subtitle && (
          <p className="mt-1 text-sm text-[var(--text-secondary)]">{subtitle}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </motion.div>
  );
}

interface StatCardProps {
  label: string;
  value: number | string;
}

export function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="rounded-xl border border-[var(--border-default)] bg-[var(--surface)] px-4 py-3 font-sans">
      <div className="text-xs text-[var(--text-muted)]">{label}</div>
      <div className="mt-1 text-2xl font-medium tabular-nums leading-none text-[var(--text-primary)]">
        {value}
      </div>
    </div>
  );
}

interface SectionHeaderProps {
  title: string;
  count?: number;
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeader({ title, count, action, className }: SectionHeaderProps) {
  return (
    <div className={cn("mb-4 flex items-center justify-between font-sans", className)}>
      <div className="flex items-center gap-2">
        <h2 className="text-base font-medium text-[var(--text-primary)]">{title}</h2>
        {count !== undefined && (
          <span className="text-xs font-mono tabular-nums text-[var(--text-muted)]">
            {count}
          </span>
        )}
      </div>
      {action}
    </div>
  );
}
