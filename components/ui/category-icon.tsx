"use client";

import React from "react";
import {
  Layout,
  Monitor,
  Briefcase,
  GitBranch,
  Play,
  Sliders,
  Box,
  Type,
  Layers,
  BoxSelect,
  Image,
  Smartphone,
  Cpu,
  Code2,
  Search,
  Award,
  FolderKanban,
  Megaphone,
  Workflow,
  BookOpen,
  PenTool,
  Shapes,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const CATEGORY_ICON_MAP: Record<string, LucideIcon> = {
  "ui-web-inspiration": Layout,
  "landing-page-inspiration": Monitor,
  "saas-product-design": Briefcase,
  "ux-user-flows": GitBranch,
  "website-animation-inspiration": Play,
  "animation-motion-tools": Sliders,
  "ui-components": Box,
  "color-typography": Type,
  "backgrounds-visual-effects": Layers,
  "3d-interactive-web": BoxSelect,
  "visual-assets": Image,
  "mockups-presentation": Smartphone,
  "ai-design-vibe-coding": Cpu,
  "frontend-animation": Code2,
  "visual-search-moodboarding": Search,
  "award-winning-experimental": Award,
  "portfolio-inspiration": FolderKanban,
  "creative-advertising": Megaphone,
  "design-workflow": Workflow,
  "learning-vibe-coding": BookOpen,
  "ui-ux-prototyping": PenTool,
  iconography: Shapes,
};

interface CategoryIconProps {
  id: string;
  className?: string;
  size?: number;
}

export function CategoryIcon({ id, className, size = 16 }: CategoryIconProps) {
  const IconComponent = CATEGORY_ICON_MAP[id] || Layout;

  return (
    <IconComponent
      size={size}
      strokeWidth={1.5}
      className={cn("shrink-0 text-[var(--text-muted)]", className)}
      aria-hidden="true"
    />
  );
}
