import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import ContactSection from "@/components/sections/ContactSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Brutus Studio",
  description: "Commission a project or start a conversation with Brutus Studio.",
};

export default function ContactPage() {
  return (
    <>
      <Navigation />
      <main className="pt-[73px]">
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
