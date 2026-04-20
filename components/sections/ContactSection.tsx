"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { motion } from "motion/react";
import { LiquidButton } from "@/components/ui/liquid-glass-button";
import SectionLabel from "@/components/shared/SectionLabel";
import { BeamsBackground } from "@/components/ui/beams-background";

const GlobePulse = dynamic(
  () => import("@/components/ui/cobe-globe-pulse").then((m) => m.GlobePulse),
  { ssr: false }
);

const studioMarkers = [
  { id: "london", location: [51.51, -0.13] as [number, number], delay: 0 },
  { id: "dubai", location: [25.20, 55.27] as [number, number], delay: 0.5 },
  { id: "tokyo", location: [35.68, 139.65] as [number, number], delay: 1 },
  { id: "nyc", location: [40.71, -74.01] as [number, number], delay: 1.5 },
  { id: "oslo", location: [59.91, 10.75] as [number, number], delay: 2 },
  { id: "kyoto", location: [35.01, 135.76] as [number, number], delay: 2.5 },
];

const projectTypes = [
  "Residential",
  "Commercial",
  "Public / Civic",
  "Adaptive Reuse",
  "Landscape",
  "Interior Design",
  "Masterplan",
  "Other",
];

const budgetRanges = [
  "Under £500K",
  "£500K – £1M",
  "£1M – £5M",
  "£5M – £20M",
  "Over £20M",
  "TBD",
];

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    projectType: "",
    budget: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Valid email required.";
    if (!form.message.trim()) e.message = "Message is required.";
    return e;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <section className="relative min-h-screen bg-void overflow-hidden">
      <BeamsBackground className="opacity-30" />

      <div className="relative z-10 max-w-screen-xl mx-auto px-8 md:px-16 py-28">
        <div className="grid grid-cols-1 md:grid-cols-[3fr,2fr] gap-16 md:gap-24 items-start">
          {/* Left — form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            <SectionLabel label="Commission" className="block mb-8" />
            <h1 className="font-display font-[200] text-[clamp(48px,7vw,96px)] text-paper uppercase leading-none mb-10">
              Let&rsquo;s Build<br />
              <em className="not-italic text-sand">Something.</em>
            </h1>
            <p className="font-display text-[17px] text-bone leading-relaxed max-w-md mb-12">
              Whether you have a fully formed brief or a half-formed dream, we&rsquo;d like to hear it. Fill in what you can — we&rsquo;ll ask the rest.
            </p>

            {submitted ? (
              <motion.div
                className="border border-sand/30 p-8"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h3 className="font-display text-[28px] text-paper mb-2">Thank you.</h3>
                <p className="font-display text-[17px] text-bone">
                  We&rsquo;ll be in touch within 48 hours.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-6"
                aria-label="Project enquiry form"
              >
                {/* Name */}
                <FormField
                  id="name"
                  label="YOUR NAME"
                  type="text"
                  value={form.name}
                  onChange={(v) => setForm((f) => ({ ...f, name: v }))}
                  error={errors.name}
                  placeholder="Full name"
                />

                {/* Email */}
                <FormField
                  id="email"
                  label="EMAIL ADDRESS"
                  type="email"
                  value={form.email}
                  onChange={(v) => setForm((f) => ({ ...f, email: v }))}
                  error={errors.email}
                  placeholder="you@domain.com"
                />

                {/* Project type */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="projectType" className="font-mono text-[11px] tracking-[0.12em] text-sand">
                    PROJECT TYPE
                  </label>
                  <select
                    id="projectType"
                    value={form.projectType}
                    onChange={(e) => setForm((f) => ({ ...f, projectType: e.target.value }))}
                    className="bg-smoke border border-ash text-bone font-mono text-[12px] tracking-[0.06em] px-4 py-3 focus:outline-none focus:border-sand transition-colors"
                  >
                    <option value="">Select type...</option>
                    {projectTypes.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                {/* Budget */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="budget" className="font-mono text-[11px] tracking-[0.12em] text-sand">
                    BUDGET RANGE
                  </label>
                  <select
                    id="budget"
                    value={form.budget}
                    onChange={(e) => setForm((f) => ({ ...f, budget: e.target.value }))}
                    className="bg-smoke border border-ash text-bone font-mono text-[12px] tracking-[0.06em] px-4 py-3 focus:outline-none focus:border-sand transition-colors"
                  >
                    <option value="">Select range...</option>
                    {budgetRanges.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="font-mono text-[11px] tracking-[0.12em] text-sand">
                    YOUR MESSAGE
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    placeholder="Tell us about your project..."
                    aria-describedby={errors.message ? "message-error" : undefined}
                    className="bg-smoke border border-ash text-paper font-display text-[16px] px-4 py-3 resize-none focus:outline-none focus:border-sand transition-colors placeholder:text-dust"
                  />
                  {errors.message && (
                    <span id="message-error" role="alert" className="font-mono text-[10px] text-red-400 tracking-[0.06em]">
                      {errors.message}
                    </span>
                  )}
                </div>

                <LiquidButton type="submit" size="xxl" className="self-start mt-2">
                  Send Enquiry →
                </LiquidButton>
              </form>
            )}
          </motion.div>

          {/* Right — globe */}
          <motion.div
            className="flex flex-col gap-8 pt-8 md:pt-32"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <GlobePulse markers={studioMarkers} className="max-w-[400px] mx-auto" />
            <div className="flex flex-col gap-4 text-center">
              <span className="font-mono text-[11px] tracking-[0.12em] text-sand">STUDIO</span>
              <address className="not-italic font-mono text-[11px] tracking-[0.06em] text-bone leading-loose">
                14 Brunswick Square<br />
                Clerkenwell, London EC1N 1AF<br />
                United Kingdom<br />
                <br />
                +44 20 7946 0823<br />
                studio@brutus.studio
              </address>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FormField({
  id,
  label,
  type,
  value,
  onChange,
  error,
  placeholder,
}: {
  id: string;
  label: string;
  type: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-mono text-[11px] tracking-[0.12em] text-sand">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-describedby={error ? `${id}-error` : undefined}
        className="bg-smoke border border-ash text-paper font-display text-[16px] px-4 py-3 focus:outline-none focus:border-sand transition-colors placeholder:text-dust"
      />
      {error && (
        <span id={`${id}-error`} role="alert" className="font-mono text-[10px] text-red-400 tracking-[0.06em]">
          {error}
        </span>
      )}
    </div>
  );
}
