"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

interface ShowcaseProject {
  title: string;
  description: string;
  year: string;
  location: string;
  category: string;
  link: string;
  image: string;
}

interface ProjectShowcaseProps {
  projects: ShowcaseProject[];
  className?: string;
}

export function ProjectShowcase({ projects, className }: ProjectShowcaseProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={containerRef}
      className={cn("relative", className)}
      onMouseMove={handleMouseMove}
    >
      {/* Floating image */}
      <AnimatePresence>
        {hovered !== null && (
          <motion.div
            className="absolute z-10 pointer-events-none"
            style={{
              left: mousePos.x + 20,
              top: mousePos.y - 95,
              width: 300,
              height: 190,
            }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.2 }}
          >
            <div className="relative w-full h-full overflow-hidden">
              <Image
                src={projects[hovered].image}
                alt={projects[hovered].title}
                fill
                sizes="300px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-void/20" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {projects.map((project, i) => (
        <Link
          key={i}
          href={project.link}
          className="group flex items-center justify-between py-6 border-b border-ash relative"
          onMouseEnter={() => setHovered(i)}
          onMouseLeave={() => setHovered(null)}
        >
          <div className="flex items-start gap-6">
            <span className="font-mono text-[11px] tracking-[0.12em] text-sand pt-1 shrink-0">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="font-display text-[clamp(20px,2.5vw,32px)] font-light text-paper group-hover:text-sand transition-colors duration-300">
                {project.title}
                <span className="inline-block w-0 group-hover:w-6 overflow-hidden transition-all duration-300 ml-2">
                  <ArrowRight className="w-5 h-5" />
                </span>
              </h3>
              <div className="mt-1 flex gap-4">
                <span className="font-mono text-[10px] tracking-[0.1em] text-bone uppercase">{project.category}</span>
                <span className="font-mono text-[10px] tracking-[0.1em] text-dust">{project.location}</span>
              </div>
            </div>
          </div>
          <span className="font-mono text-[11px] tracking-[0.12em] text-dust shrink-0">
            {project.year}
          </span>
          {/* Animated underline */}
          <span className="absolute bottom-0 left-0 h-px bg-sand w-0 group-hover:w-full transition-all duration-500 ease-out" />
        </Link>
      ))}
    </div>
  );
}
