import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import DaVincoHero from "@/components/ui/davincho-hero-1";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import StudioManifesto from "@/components/sections/StudioManifesto";
import ServicesSection from "@/components/sections/ServicesSection";
import { ProjectShowcase } from "@/components/ui/project-showcase";
import { getFeaturedProjects, projects } from "@/lib/projects";

const showcaseProjects = projects.slice(0, 4).map((p) => ({
  title: p.title,
  description: `${p.category} — ${p.area}`,
  year: String(p.year),
  location: p.location,
  category: p.category.replace("-", " "),
  link: `/work/${p.slug}`,
  image: p.heroImage,
}));

export default function HomePage() {
  const featured = getFeaturedProjects();

  return (
    <>
      <Navigation />
      <main>
        {/* Hero */}
        <DaVincoHero
          imageSrc="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1600&q=80"
          headline={"BRUTUS\nSTUDIO"}
          tagline="Architecture conceived at the edge of silence and material truth."
        />

        {/* Featured Projects */}
        <FeaturedProjects projects={featured} />

        {/* Studio Manifesto */}
        <StudioManifesto />

        {/* Services with progress bars */}
        <ServicesSection />

        {/* Recent Work — hover list */}
        <section className="bg-void border-t border-ash px-8 md:px-16 py-20">
          <div className="max-w-screen-xl mx-auto">
            <div className="flex items-center justify-between mb-12">
              <span className="font-mono text-[11px] tracking-[0.2em] text-sand uppercase">
                Recent Work
              </span>
              <a
                href="/work"
                className="font-mono text-[11px] tracking-[0.12em] text-bone hover:text-paper transition-colors"
              >
                ALL PROJECTS →
              </a>
            </div>
            <ProjectShowcase projects={showcaseProjects} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
