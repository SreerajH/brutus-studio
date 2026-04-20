"use client";

import Image from "next/image";
import { motion } from "motion/react";
import SectionLabel from "@/components/shared/SectionLabel";
import NumberedList from "@/components/shared/NumberedList";

const team = [
  {
    name: "Maren Voss",
    role: "Principal Architect",
    bio: "Former partner at Zaha Hadid Architects. RIBA Gold Medallist.",
    image: "/images/team/Maren_Voss.jpg",
  },
  {
    name: "Kenji Nakamura",
    role: "Design Director",
    bio: "Graduated from Tokyo University of the Arts. 20 years practice.",
    image: "/images/team/Kenji_Nakamura.jpg",
  },
  {
    name: "Amara Osei",
    role: "Interior Lead",
    bio: "Material obsessive. Previously at Ilse Crawford Studio.",
    image: "/images/team/Amara_Osei.jpg",
  },
  {
    name: "Lars Bergström",
    role: "Technical Director",
    bio: "Structural engineer turned architect. Bjarke Ingels alumni.",
    image: "/images/team/Lars_Bergstrom.jpg",
  },
];

const processSteps = [
  {
    title: "Listen",
    description: "We begin every commission with silence. Before the brief, before the budget, we ask: what does this place already know? What has it been waiting to become?",
  },
  {
    title: "Research",
    description: "Deep material and site analysis. We study local geology, historical typologies, solar paths, and wind patterns before lifting a pencil.",
  },
  {
    title: "Propose",
    description: "A single, clear concept. Not multiple options — one direction, argued with conviction. Clients hire us for judgment, not for menus.",
  },
  {
    title: "Build",
    description: "We stay on site. Architecture is made in construction, not in drawings. Our principals attend key pours, frame installations, and finish reviews.",
  },
];

const accolades = [
  "RIBA International Prize — Shortlisted 2024",
  "Dezeen Awards — Residential Building of the Year 2023",
  "Japan Institute of Architects Prize — Cultural 2022",
  "ARC Award — Commercial Excellence 2023",
  "Wallpaper* Architects' Directory 2022, 2023, 2024",
  "Architectural Digest AD100 — Europe 2024",
  "Frame Award — Interior of the Year 2023",
];

export default function StudioPhilosophy() {
  return (
    <div>
      {/* Portrait */}
      <div className="relative w-full" style={{ height: "60vh" }}>
        <Image
          src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=80"
          alt="Brutus Studio — principal and team"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-void/40" />
        <motion.div
          className="absolute bottom-12 left-8 md:left-16"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <SectionLabel label="The Studio" className="block mb-4" />
          <h1 className="font-display font-[200] text-[clamp(40px,6vw,80px)] text-paper uppercase leading-none">
            Built on<br /><em>Conviction.</em>
          </h1>
        </motion.div>
      </div>

      {/* Philosophy */}
      <section className="px-8 md:px-16 py-24 bg-void max-w-screen-xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[1fr,2fr] gap-16">
          <div>
            <SectionLabel label="Philosophy" className="block mb-8" />
          </div>
          <div>
            <blockquote className="font-display italic text-[clamp(24px,3vw,40px)] font-light text-paper leading-snug mb-10">
              &ldquo;Architecture is not the art of making buildings — it is the art of making inhabitable silence.&rdquo;
            </blockquote>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <p className="font-display text-[17px] text-bone leading-relaxed">
                We believe in the radical act of restraint. In a world of accumulation and noise, architecture that removes — that creates space, breath, and pause — is an act of resistance.
              </p>
              <p className="font-display text-[17px] text-bone leading-relaxed">
                Every material we use has been chosen for its honesty: concrete that reads its formwork, timber that shows its grain, steel that admits its weld. Nothing is hidden. Nothing pretends to be something else.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="px-8 md:px-16 py-20 bg-smoke border-t border-ash">
        <div className="max-w-screen-xl mx-auto">
          <SectionLabel label="People" className="block mb-12" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                className="flex flex-col gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover"
                    style={{ filter: "grayscale(100%)" }}
                  />
                </div>
                <div>
                  <h3 className="font-display text-[18px] text-paper">{member.name}</h3>
                  <span className="font-mono text-[10px] tracking-[0.1em] text-sand block mt-0.5">
                    {member.role.toUpperCase()}
                  </span>
                  <p className="font-display text-[14px] text-bone mt-2 leading-snug">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="px-8 md:px-16 py-24 bg-void border-t border-ash">
        <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-[1fr,2fr] gap-16">
          <div>
            <SectionLabel label="Process" className="block mb-8" />
            <h2 className="font-display font-[200] text-[40px] text-paper leading-tight uppercase">
              How We Work.
            </h2>
          </div>
          <NumberedList items={processSteps} />
        </div>
      </section>

      {/* Accolades */}
      <section className="px-8 md:px-16 py-20 bg-smoke border-t border-ash">
        <div className="max-w-screen-xl mx-auto">
          <SectionLabel label="Recognition" className="block mb-10" />
          <div className="flex flex-col gap-4">
            {accolades.map((award, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-6 py-4 border-b border-ash last:border-none"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
              >
                <span className="font-mono text-[11px] tracking-[0.12em] text-sand shrink-0 w-6">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-[18px] text-bone">{award}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
