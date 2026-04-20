import Link from "next/link";
import Navigation from "@/components/layout/Navigation";

export default function NotFound() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-void flex items-center justify-center px-8">
        <div className="text-center">
          <span className="font-mono text-[11px] tracking-[0.2em] text-sand block mb-6">ERROR</span>
          <h1 className="font-display font-[200] text-[clamp(80px,15vw,200px)] text-paper leading-none mb-6">
            404
          </h1>
          <p className="font-display italic text-[22px] text-bone mb-10">
            This space does not exist — yet.
          </p>
          <Link
            href="/"
            className="font-mono text-[11px] tracking-[0.12em] text-paper hover:text-sand transition-colors"
          >
            ← RETURN HOME
          </Link>
        </div>
      </main>
    </>
  );
}
