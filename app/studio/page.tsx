import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import StudioPhilosophy from "@/components/sections/StudioPhilosophy";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Studio — Brutus Studio",
  description: "About Brutus Studio — our philosophy, team, process, and recognition.",
};

export default function StudioPage() {
  return (
    <>
      <Navigation />
      <main className="pt-[73px]">
        <StudioPhilosophy />
      </main>
      <Footer />
    </>
  );
}
