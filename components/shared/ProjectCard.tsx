"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/projects";

interface ProjectCardProps {
  project: Project;
  number?: number;
  className?: string;
  priority?: boolean;
}

export default function ProjectCard({
  project,
  number,
  className,
  priority = false,
}: ProjectCardProps) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className={cn("group block relative overflow-hidden", className)}
    >
      <div className="relative overflow-hidden aspect-[4/3]">
        <Image
          src={project.heroImage}
          alt={`${project.title} — ${project.location}`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          quality={100}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          priority={priority}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-void/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        {/* Hover metadata */}
        <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          <div className="flex gap-6">
            <span className="font-mono text-[10px] tracking-[0.12em] text-sand">{project.year}</span>
            <span className="font-mono text-[10px] tracking-[0.12em] text-bone">{project.location}</span>
            <span className="font-mono text-[10px] tracking-[0.12em] text-bone uppercase">{project.category}</span>
          </div>
        </div>
        {/* Number */}
        {number !== undefined && (
          <span className="absolute top-4 left-4 font-mono text-[11px] tracking-[0.12em] text-paper/60">
            {String(number).padStart(2, "0")}
          </span>
        )}
      </div>
      <div className="pt-4 pb-2">
        <h3 className="font-display text-[22px] font-light text-paper group-hover:text-sand transition-colors duration-300">
          {project.title}
        </h3>
        <p className="font-mono text-[10px] tracking-[0.1em] text-bone mt-1 uppercase">
          {project.category.replace("-", " ")} — {project.year}
        </p>
      </div>
    </Link>
  );
}
