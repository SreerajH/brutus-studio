"use client";

import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import ServicesSection from "@/components/sections/ServicesSection";
import NumberedList from "@/components/shared/NumberedList";
import SectionLabel from "@/components/shared/SectionLabel";
import { LiquidButton } from "@/components/ui/liquid-glass-button";
import Link from "next/link";
import { motion } from "motion/react";

const offeringDetails = [
  {
    title: "Residential Architecture",
    description:
      "Private houses, villas, and apartments from concept through completion. We work on projects of any scale, from a single room to a 5,000sqm estate. Every residential commission begins with a conversation about how you actually live.",
  },
  {
    title: "Commercial Interiors",
    description:
      "Office headquarters, hospitality spaces, retail environments, and mixed-use developments. We believe commercial space shapes culture. Our commercial work is designed to outlast trends.",
  },
  {
    title: "Adaptive Reuse",
    description:
      "The conversion and transformation of existing structures. We specialize in unlocking the latent potential of industrial buildings, heritage structures, and overlooked sites.",
  },
  {
    title: "Landscape Integration",
    description:
      "Architecture does not end at the threshold. We work with landscape specialists to ensure that every project relates to its site at every scale: from the city block to the window sill.",
  },
  {
    title: "Project Management",
    description:
      "Full delivery from planning permission through practical completion. We can act as principal designer, contract administrator, and lead consultant — or simply as design architect within your existing team.",
  },
];

const deliverables = [
  "Site analysis and feasibility studies",
  "Concept design and development",
  "Planning and regulatory applications",
  "Technical and construction documentation",
  "Tender and contractor procurement",
  "Contract administration",
  "Interior design and material specification",
  "Post-occupancy evaluation",
];

export default function ServicesPage() {
  return (
    <>
      <Navigation />
      <main className="pt-24">
        {/* Header */}
        <div className="px-8 md:px-16 py-16 border-b border-ash bg-smoke">
          <div className="max-w-screen-xl mx-auto">
            <SectionLabel label="What We Do" className="block mb-6" />
            <h1 className="font-display font-[200] text-[clamp(48px,8vw,100px)] text-paper uppercase leading-none">
              Services.
            </h1>
          </div>
        </div>

        {/* Progress bars overview */}
        <ServicesSection />

        {/* Detailed services */}
        <section className="px-8 md:px-16 py-24 bg-smoke border-t border-ash">
          <div className="max-w-screen-xl mx-auto">
            <SectionLabel label="In Detail" className="block mb-14" />
            <NumberedList items={offeringDetails} />
          </div>
        </section>

        {/* Deliverables */}
        <section className="px-8 md:px-16 py-20 bg-void border-t border-ash">
          <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            <div>
              <SectionLabel label="Deliverables" className="block mb-8" />
              <h2 className="font-display font-[200] text-[clamp(32px,4vw,56px)] text-paper uppercase leading-tight">
                What You<br />Receive.
              </h2>
            </div>
            <ul className="flex flex-col gap-4 pt-4">
              {deliverables.map((item, i) => (
                <motion.li
                  key={i}
                  className="flex items-start gap-4 py-4 border-b border-ash last:border-none"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                >
                  <span className="font-mono text-[11px] tracking-[0.12em] text-sand shrink-0 pt-0.5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-[18px] text-bone">{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section className="px-8 md:px-16 py-20 bg-smoke border-t border-ash text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-display font-[200] text-[clamp(32px,4vw,56px)] text-paper uppercase mb-6">
              Ready to start?
            </h2>
            <p className="font-display text-[17px] text-bone mb-10">
              Every project begins with a conversation. Tell us what you&rsquo;re imagining.
            </p>
            <LiquidButton asChild size="xxl">
              <Link href="/contact">Begin an Enquiry →</Link>
            </LiquidButton>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
