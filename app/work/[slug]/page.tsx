import { notFound } from "next/navigation";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import ProjectDetail from "@/components/sections/ProjectDetail";
import { getProjectBySlug, getNextProject, projects } from "@/lib/projects";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: `${project.title} — Brutus Studio`,
    description: project.brief,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const nextProject = getNextProject(slug);

  return (
    <>
      <Navigation />
      <main className="pt-0">
        <ProjectDetail project={project} nextProject={nextProject} />
      </main>
      <Footer />
    </>
  );
}
