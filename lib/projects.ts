export interface Project {
  slug: string;
  title: string;
  location: string;
  year: number;
  category: "residential" | "commercial" | "public" | "adaptive-reuse";
  area: string;
  status: "completed" | "ongoing" | "concept";
  heroImage: string;
  gallery: string[];
  brief: string;
  response: string;
  awards?: string[];
  credits?: Record<string, string>;
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: "house-in-the-cliff",
    title: "House in the Cliff",
    location: "Amalfi Coast, Italy",
    year: 2024,
    category: "residential",
    area: "420 sqm",
    status: "completed",
    heroImage: "/images/projects/house_in_the_cliff.jpg",
    gallery: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1600&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1600&q=80",
    ],
    brief:
      "A private residence carved into the limestone face of the Amalfi Coast. The client sought a home that disappeared into the rock — present but invisible, inhabited but untouched.",
    response:
      "We worked with the natural fracture lines of the cliff, inserting concrete volumes that echo the stratigraphy below. The house breathes through narrow light shafts and dissolves at its edges into raw stone.",
    awards: ["RIBA International Prize 2024", "Dezeen Architecture Award — Residential"],
    credits: {
      "Structural Engineer": "Studio Rossi & Partners",
      Contractor: "Costruzioni Meridionali",
      Photography: "Iwan Baan",
    },
    featured: true,
  },
  {
    slug: "the-pavilion-amsterdam",
    title: "The Pavilion",
    location: "Amsterdam, Netherlands",
    year: 2023,
    category: "commercial",
    area: "1,840 sqm",
    status: "completed",
    heroImage: "/images/projects/pavilion.jpg",
    gallery: [
      "https://images.unsplash.com/photo-1431576901776-e539bd916ba2?w=1600&q=80",
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1600&q=80",
    ],
    brief:
      "A cultural pavilion at the edge of the IJ river. The brief asked for a structure that could host contemporary art, performance, and silence in equal measure.",
    response:
      "A single cast-concrete shell, folded like a sheet of paper. Interior volumes are carved by light, not walls. The building refuses program — it simply holds space.",
    awards: ["ARC Award 2023 — Cultural"],
    credits: {
      "Structural Engineer": "ABT Delft",
      Contractor: "Heijmans NV",
      Photography: "Ossip van Duivenbode",
    },
    featured: true,
  },
  {
    slug: "concrete-house-oslo",
    title: "Concrete House",
    location: "Oslo, Norway",
    year: 2023,
    category: "residential",
    area: "780 sqm",
    status: "completed",
    heroImage: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600585153490-76fb20a32601?w=1600&q=80",
      "https://images.unsplash.com/photo-1615529328331-f8917597711f?w=1600&q=80",
    ],
    brief:
      "A family home on a forested hillside north of Oslo. The family wanted rawness — no softening, no decoration. A house as honest as the landscape.",
    response:
      "Board-formed concrete exterior with a warm cork interior. The thermal mass of the walls regulates temperature without mechanical systems. Three volumes connected by a single corridor of glass.",
    credits: {
      "Structural Engineer": "Norconsult AS",
      Photography: "Åke E:son Lindman",
    },
    featured: false,
  },
  {
    slug: "library-of-silences",
    title: "Library of Silences",
    location: "Kyoto, Japan",
    year: 2022,
    category: "public",
    area: "3,200 sqm",
    status: "completed",
    heroImage: "/images/projects/library_of_silences.png",
    gallery: [
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1600&q=80",
      "https://images.unsplash.com/photo-1568667256549-094345857637?w=1600&q=80",
    ],
    brief:
      "A public library designed to counteract the noise of the city. The municipal client requested a building that embodied the Japanese concept of ma — the pregnant pause.",
    response:
      "A series of staggered concrete boxes arranged around a courtyard of raked gravel. Sound is controlled not by acoustic panels but by geometry. Every corridor ends in a view of sky.",
    awards: ["Japan Institute of Architects Prize 2022"],
    credits: {
      "Structural Engineer": "Arup Tokyo",
      Photography: "Hiroshi Sugimoto",
    },
    featured: false,
  },
  {
    slug: "mill-conversion-glasgow",
    title: "Mill Conversion",
    location: "Glasgow, Scotland",
    year: 2022,
    category: "adaptive-reuse",
    area: "2,100 sqm",
    status: "completed",
    heroImage: "/images/projects/Mill_Conversion.jpg",
    gallery: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80",
    ],
    brief:
      "The adaptive reuse of a Victorian textile mill into mixed-use housing and studio space. The existing structure was to be preserved, not decorated.",
    response:
      "We stripped the mill to its cast-iron columns and brick shell, then inserted new steel and glass volumes that read as clearly contemporary insertions. The conversation between old and new is the architecture.",
    credits: {
      "Structural Engineer": "Buro Happold",
      Photography: "Edmund Sumner",
    },
    featured: false,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getProjectsByCategory(
  category: Project["category"] | "all"
): Project[] {
  if (category === "all") return projects;
  return projects.filter((p) => p.category === category);
}

export function getNextProject(currentSlug: string): Project | undefined {
  const idx = projects.findIndex((p) => p.slug === currentSlug);
  return projects[(idx + 1) % projects.length];
}
