import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "flex min-h-[80px] w-full rounded-lg border border-[var(--border-default)] bg-[var(--surface)] px-3 py-2 text-sm font-sans text-[var(--text-primary)]",
      "placeholder:text-[var(--text-muted)]",
      "focus-visible:outline-none focus-visible:border-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--ring)]",
      "disabled:cursor-not-allowed disabled:opacity-50",
      "resize-y transition-colors duration-150",
      className
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";
