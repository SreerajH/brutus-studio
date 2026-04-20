"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import ProjectCard from "@/components/shared/ProjectCard";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/projects";

type Category = "all" | "residential" | "commercial" | "public" | "adaptive-reuse";

const FILTERS: { value: Category; label: string }[] = [
  { value: "all", label: "ALL" },
  { value: "residential", label: "RESIDENTIAL" },
  { value: "commercial", label: "COMMERCIAL" },
  { value: "public", label: "PUBLIC" },
  { value: "adaptive-reuse", label: "ADAPTIVE REUSE" },
];

interface ProjectGridProps {
  projects: Project[];
}

export default function ProjectGrid({ projects }: ProjectGridProps) {
  const [active, setActive] = useState<Category>("all");

  const filtered = active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      {/* Filter bar */}
      <div className="sticky top-[73px] z-40 bg-void/95 backdrop-blur-sm border-b border-ash px-8 py-4">
        <div className="max-w-screen-xl mx-auto flex gap-8 overflow-x-auto">
          {FILTERS.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setActive(value)}
              className={cn(
                "font-mono text-[11px] tracking-[0.12em] whitespace-nowrap transition-colors pb-1 relative",
                active === value ? "text-paper" : "text-bone hover:text-paper"
              )}
            >
              {label}
              {active === value && (
                <motion.span
                  layoutId="filter-underline"
                  className="absolute -bottom-1 left-0 right-0 h-px bg-sand"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="px-8 py-16 max-w-screen-xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {filtered.map((project, i) => (
              <motion.div
                key={project.slug}
                className={cn(
                  i % 4 === 0 || i % 4 === 3 ? "md:col-span-1 md:scale-100" : ""
                )}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
              >
                <ProjectCard project={project} number={i + 1} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <p className="font-display italic text-[22px] text-bone text-center py-20">
            No projects in this category yet.
          </p>
        )}
      </div>
    </div>
  );
}
