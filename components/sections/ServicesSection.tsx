"use client";

import { motion } from "motion/react";
import { Progress } from "@/components/ui/interfaces-progress";
import SectionLabel from "@/components/shared/SectionLabel";

const services = [
  { label: "RESIDENTIAL ARCHITECTURE", value: 95 },
  { label: "COMMERCIAL INTERIORS", value: 88 },
  { label: "ADAPTIVE REUSE", value: 82 },
  { label: "LANDSCAPE INTEGRATION", value: 70 },
  { label: "PROJECT MANAGEMENT", value: 90 },
];

export default function ServicesSection() {
  return (
    <section className="bg-void py-24 px-8 md:px-16">
      <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <SectionLabel label="Disciplines" className="mb-8 block" />
          <h2 className="font-display font-[200] text-[clamp(40px,5vw,64px)] text-paper leading-none uppercase">
            What We<br />
            <em className="not-italic text-sand">Build.</em>
          </h2>
          <p className="font-display text-[17px] text-bone leading-relaxed mt-8 max-w-md">
            Our practice spans the full spectrum of the built environment — from intimate residential commissions to large-scale civic interventions.
          </p>
        </motion.div>

        <motion.div
          className="flex flex-col gap-8 pt-4"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {services.map((service, i) => (
            <motion.div
              key={service.label}
              className="flex flex-col gap-2"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div className="flex justify-between items-center mb-1">
                <span className="font-mono text-[11px] tracking-[0.12em] text-bone">
                  {service.label}
                </span>
                <span className="font-mono text-[11px] tracking-[0.06em] text-sand">
                  {service.value}%
                </span>
              </div>
              <Progress value={service.value} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
