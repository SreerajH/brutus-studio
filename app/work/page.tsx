import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import ProjectGrid from "@/components/sections/ProjectGrid";
import { projects } from "@/lib/projects";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work — Brutus Studio",
  description: "Full portfolio of architecture and interior design projects.",
};

export default function WorkPage() {
  return (
    <>
      <Navigation />
      <main className="pt-24">
        {/* Page header */}
        <div className="px-8 md:px-16 py-16 border-b border-ash bg-smoke">
          <div className="max-w-screen-xl mx-auto">
            <span className="font-mono text-[11px] tracking-[0.2em] text-sand block mb-6">
              Portfolio
            </span>
            <h1 className="font-display font-[200] text-[clamp(48px,8vw,100px)] text-paper uppercase leading-none">
              All Work.
            </h1>
          </div>
        </div>

        <ProjectGrid projects={projects} />
      </main>
      <Footer />
    </>
  );
}
