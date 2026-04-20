"use client";

import { useRef } from "react";
import Image from "next/image";
import { useScroll, useTransform, motion } from "motion/react";

interface HeroProps {
  imageSrc: string;
  headline: string;
  tagline: string;
}

export default function DaVincoHero({ imageSrc, headline, tagline }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  const lines = headline.split("\n");

  return (
    <>
      <div
        ref={containerRef}
        className="relative h-screen overflow-hidden"
        style={{ clipPath: "inset(0)" }}
      >
        {/* Parallax image */}
        <motion.div
          style={{ y }}
          className="absolute inset-0 will-change-transform"
        >
          <Image
            src={imageSrc}
            alt="Brutus Studio — architectural interior"
            fill
            sizes="100vw"
            quality={100}
            className="object-cover"
            priority
          />
          {/* Dark overlay — brightness 0.3 */}
          <div className="absolute inset-0 bg-void/70" />
          {/* Vignette */}
          <div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.6) 100%)",
            }}
          />
        </motion.div>

        {/* Tagline — top right */}
        <motion.div
          className="absolute top-32 right-8 md:right-16 max-w-[38vw] hidden md:block"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <p
            className="font-display italic leading-snug"
            style={{
              color: "#EDE8DC",
              fontSize: "clamp(14px, 1.1vw, 18px)",
              textShadow: "0 1px 4px rgba(0,0,0,0.8)",
            }}
          >
            {tagline}
          </p>
        </motion.div>

        {/* Main headline — bottom left */}
        <div className="absolute bottom-20 left-8 md:left-16">
          {lines.map((line, i) => (
            <motion.h1
              key={i}
              className="font-display font-[200] text-hero text-paper uppercase leading-none tracking-[-0.02em]"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.2 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              {line}
            </motion.h1>
          ))}
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
        >
          <span
            className="font-mono text-[10px] tracking-[0.25em]"
            style={{ color: "#C8B89A" }}
          >
            SCROLL
          </span>
          <div className="relative w-px h-10 overflow-hidden" style={{ background: "rgba(200,184,154,0.25)" }}>
            <motion.div
              className="absolute top-0 left-0 w-full"
              style={{ background: "#C8B89A", height: "40%" }}
              animate={{ y: ["0%", "250%"] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </div>

      {/* Section separator */}
      <div className="w-full h-px" style={{ background: "#C8B89A" }} />
    </>
  );
}
