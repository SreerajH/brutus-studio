"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import type { Project } from "@/lib/projects";

interface ProjectDetailProps {
  project: Project;
  nextProject?: Project;
}

export default function ProjectDetail({ project, nextProject }: ProjectDetailProps) {
  return (
    <article>
      {/* Hero */}
      <div className="relative h-[90vh] overflow-hidden">
        <Image
          src={project.heroImage}
          alt={`${project.title} — ${project.location}`}
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-void/30" />
        <motion.h1
          className="absolute bottom-12 left-8 md:left-16 font-display font-[200] text-[clamp(48px,7vw,120px)] text-paper uppercase leading-none tracking-[-0.02em]"
          style={{ mixBlendMode: "difference" }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {project.title}
        </motion.h1>
      </div>

      {/* Info bar */}
      <div className="border-b border-ash px-8 md:px-16 py-6 bg-smoke">
        <div className="max-w-screen-xl mx-auto flex flex-wrap gap-10">
          {[
            { label: "YEAR", value: String(project.year) },
            { label: "LOCATION", value: project.location },
            { label: "TYPE", value: project.category.replace("-", " ").toUpperCase() },
            { label: "AREA", value: project.area },
            { label: "STATUS", value: project.status.toUpperCase() },
          ].map(({ label, value }) => (
            <div key={label} className="flex flex-col gap-1">
              <span className="font-mono text-[10px] tracking-[0.15em] text-sand">{label}</span>
              <span className="font-mono text-[12px] tracking-[0.06em] text-paper">{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Brief + Response */}
      <div className="px-8 md:px-16 py-20 bg-void">
        <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-mono text-[11px] tracking-[0.15em] text-sand block mb-6">CLIENT BRIEF</span>
            <p className="font-display text-[18px] leading-relaxed text-bone">{project.brief}</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="font-mono text-[11px] tracking-[0.15em] text-sand block mb-6">STUDIO RESPONSE</span>
            <p className="font-display text-[18px] leading-relaxed text-bone">{project.response}</p>
          </motion.div>
        </div>
      </div>

      {/* Gallery */}
      <div className="flex flex-col gap-2">
        {project.gallery.map((img, i) => {
          const isWide = i % 3 === 0;
          return isWide ? (
            <div key={i} className="relative w-full" style={{ height: "70vh" }}>
              <Image
                src={img}
                alt={`${project.title} gallery image ${i + 1}`}
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
          ) : (
            i % 3 === 1 ? (
              <div key={i} className="flex gap-2">
                <div className="relative flex-1" style={{ height: "55vh" }}>
                  <Image
                    src={img}
                    alt={`${project.title} gallery image ${i + 1}`}
                    fill
                    sizes="50vw"
                    className="object-cover"
                  />
                </div>
                {project.gallery[i + 1] && (
                  <div className="relative flex-1" style={{ height: "55vh" }}>
                    <Image
                      src={project.gallery[i + 1]}
                      alt={`${project.title} gallery image ${i + 2}`}
                      fill
                      sizes="50vw"
                      className="object-cover"
                    />
                  </div>
                )}
              </div>
            ) : null
          );
        })}
      </div>

      {/* Credits */}
      {project.credits && (
        <div className="px-8 md:px-16 py-16 bg-smoke border-t border-ash">
          <div className="max-w-screen-xl mx-auto">
            <span className="font-mono text-[11px] tracking-[0.15em] text-sand block mb-8">CREDITS</span>
            <div className="flex flex-col gap-3">
              {Object.entries(project.credits).map(([role, name]) => (
                <div key={role} className="flex gap-8">
                  <span className="font-mono text-[11px] tracking-[0.08em] text-bone w-48 shrink-0">{role.toUpperCase()}</span>
                  <span className="font-mono text-[11px] tracking-[0.08em] text-paper">{name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Awards */}
      {project.awards && project.awards.length > 0 && (
        <div className="px-8 md:px-16 py-12 bg-void border-t border-ash">
          <div className="max-w-screen-xl mx-auto">
            <span className="font-mono text-[11px] tracking-[0.15em] text-sand block mb-6">RECOGNITION</span>
            <div className="flex flex-col gap-2">
              {project.awards.map((award) => (
                <span key={award} className="font-display text-[17px] text-bone">— {award}</span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Next project */}
      {nextProject && (
        <Link
          href={`/work/${nextProject.slug}`}
          className="group relative block overflow-hidden"
          style={{ height: "50vh" }}
        >
          <Image
            src={nextProject.heroImage}
            alt={nextProject.title}
            fill
            sizes="100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-void/60 group-hover:bg-void/40 transition-colors duration-500" />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-mono text-[11px] tracking-[0.2em] text-sand mb-4">NEXT PROJECT</span>
            <h3 className="font-display font-[200] text-[clamp(32px,5vw,72px)] text-paper uppercase group-hover:text-sand transition-colors duration-300">
              {nextProject.title}
            </h3>
          </div>
        </Link>
      )}
    </article>
  );
}
