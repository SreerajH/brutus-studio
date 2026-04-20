"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/work", label: "WORK" },
  { href: "/studio", label: "STUDIO" },
  { href: "/services", label: "SERVICES" },
  { href: "/contact", label: "CONTACT" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "border-b border-ash bg-void/95 backdrop-blur-sm" : "bg-transparent"
      )}
    >
      <div className="flex items-center justify-between px-8 py-6 max-w-screen-2xl mx-auto">
        <Link
          href="/"
          className="font-mono text-[13px] tracking-[0.2em] text-paper/90 uppercase hover:text-sand transition-colors"
          style={{ textShadow: "0 1px 4px rgba(0,0,0,0.8)" }}
        >
          BRUTUS STUDIO
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "font-mono text-[11px] tracking-[0.12em] transition-colors relative group",
                pathname === href ? "text-paper" : "text-paper/90 hover:text-paper"
              )}
              style={{ textShadow: "0 1px 4px rgba(0,0,0,0.8)" }}
            >
              {label}
              <span
                className={cn(
                  "absolute -bottom-1 left-0 h-px bg-sand transition-all duration-300",
                  pathname === href ? "w-full" : "w-0 group-hover:w-full"
                )}
              />
            </Link>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden font-mono text-[11px] tracking-[0.12em] text-bone"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? "CLOSE" : "MENU"}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-void border-t border-ash px-8 py-6 flex flex-col gap-6">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="font-mono text-[13px] tracking-[0.12em] text-bone hover:text-paper transition-colors"
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
