import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-smoke border-t border-ash">
      <div className="max-w-screen-2xl mx-auto px-8 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Address */}
        <div className="flex flex-col gap-2">
          <span className="font-mono text-[11px] tracking-[0.12em] text-sand mb-4">STUDIO</span>
          <address className="not-italic font-mono text-[11px] tracking-[0.06em] text-bone leading-loose">
            14 Brunswick Square<br />
            Clerkenwell, London<br />
            EC1N 1AF, United Kingdom<br />
            <br />
            +44 20 7946 0823
          </address>
        </div>

        {/* Center mark */}
        <div className="flex flex-col items-start md:items-center gap-4">
          <span className="font-display text-[32px] font-light text-paper tracking-wider">
            BRUTUS
          </span>
          <span className="font-mono text-[10px] tracking-[0.2em] text-bone">
            ARCHITECTURE & INTERIOR DESIGN
          </span>
          <p className="font-display italic text-[14px] text-bone text-center max-w-[200px] mt-2">
            &ldquo;We build for the weight of things.&rdquo;
          </p>
        </div>

        {/* Social links */}
        <div className="flex flex-col gap-2 md:items-end">
          <span className="font-mono text-[11px] tracking-[0.12em] text-sand mb-4">CONNECT</span>
          {[
            { label: "INSTAGRAM", href: "#" },
            { label: "LINKEDIN", href: "#" },
            { label: "DEZEEN", href: "#" },
            { label: "ARCHINECT", href: "#" },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="font-mono text-[11px] tracking-[0.12em] text-bone hover:text-paper transition-colors"
            >
              {label}
            </a>
          ))}
        </div>
      </div>

      {/* Bottom strip */}
      <div className="border-t border-ash px-8 py-4 max-w-screen-2xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
        <span className="font-mono text-[10px] tracking-[0.12em] text-dust">
          © 2025 BRUTUS STUDIO LTD. ALL RIGHTS RESERVED.
        </span>
        <div className="flex gap-6">
          <Link href="#" className="font-mono text-[10px] tracking-[0.12em] text-dust hover:text-bone transition-colors">
            PRIVACY
          </Link>
          <Link href="#" className="font-mono text-[10px] tracking-[0.12em] text-dust hover:text-bone transition-colors">
            COOKIES
          </Link>
        </div>
      </div>
    </footer>
  );
}
