"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import type { Project } from "@/lib/projects";

interface FeaturedProjectsProps {
  projects: Project[];
}

export default function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  return (
    <section className="flex flex-col">
      {projects.map((project, i) => (
        <Link
          key={project.slug}
          href={`/work/${project.slug}`}
          className="group relative block overflow-hidden"
          style={{ height: "60vh" }}
        >
          <Image
            src={project.heroImage}
            alt={`${project.title} — ${project.location}`}
            fill
            sizes="100vw"
            quality={100}
            className="object-cover transition-all duration-700 ease-out group-hover:scale-[1.02] group-hover:saturate-0"
            priority
          />
          {/* Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-void/70 via-void/10 to-transparent" />

          {/* Number */}
          <span className="absolute top-6 left-8 font-mono text-[11px] tracking-[0.12em] text-paper/50">
            {String(i + 1).padStart(2, "0")}
          </span>

          {/* Title — bottom left */}
          <div className="absolute bottom-0 left-0 p-8 md:p-12">
            <motion.h2
              className="font-display font-[200] text-[clamp(36px,5vw,80px)] text-paper leading-none uppercase tracking-[-0.01em]"
              initial={{ y: 10, opacity: 0.8 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {project.title}
            </motion.h2>
            {/* Hover metadata */}
            <div className="flex gap-6 mt-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
              <span className="font-mono text-[10px] tracking-[0.12em] text-sand">{project.year}</span>
              <span className="font-mono text-[10px] tracking-[0.12em] text-paper/60">{project.location}</span>
              <span className="font-mono text-[10px] tracking-[0.12em] text-paper/60 uppercase">{project.category.replace("-", " ")}</span>
            </div>
          </div>
        </Link>
      ))}
    </section>
  );
}
