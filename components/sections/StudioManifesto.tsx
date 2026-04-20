"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

export default function StudioManifesto() {
  return (
    <section className="bg-smoke py-28 px-8 md:px-16 border-t border-ash">
      <div className="max-w-screen-xl mx-auto">
        {/* Large quote */}
        <motion.blockquote
          className="font-display italic text-[clamp(28px,4.5vw,60px)] font-light text-paper leading-snug text-center max-w-4xl mx-auto mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          &ldquo;We build for the weight of things.&rdquo;
        </motion.blockquote>

        {/* Two-column copy */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="font-display text-[17px] text-bone leading-relaxed max-w-[480px]">
              Brutus Studio was founded on a single conviction: that architecture is not the art of making buildings, but the art of making inhabitable silence. We work with material, light, and structural honesty to create spaces that resist the passage of time.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.35 }}
          >
            <p className="font-display text-[17px] text-bone leading-relaxed max-w-[480px]">
              Our commissions span five continents. Each project begins with a question rather than a brief: what does this place already know? We listen before we draw.
            </p>
            <Link
              href="/studio"
              className="group inline-flex items-center gap-3 mt-8 font-mono text-[11px] tracking-[0.12em] text-paper hover:text-sand transition-colors"
            >
              → ABOUT THE STUDIO
              <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
