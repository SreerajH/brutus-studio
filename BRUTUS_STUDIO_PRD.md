# BRUTUS STUDIO — Product Requirements Document
## Architect / Interior Design Portfolio Website
**Version:** 1.0 | **Theme:** Dark Monochrome Premium | **Style:** Brutalist Editorial

---

## 1. Project Overview

### 1.1 Product Vision
A premium dark-theme portfolio website for an architecture and interior design studio. The aesthetic is brutalist-editorial: raw type hierarchy, full-bleed imagery, deliberate negative space, and warm paper/ivory accents against near-black surfaces. The site communicates authority, restraint, and craft.

### 1.2 Target Audience
- High-end residential and commercial clients
- Property developers and real estate firms
- Architecture award bodies and press
- Collaborators (engineers, contractors, developers)

### 1.3 Design Principles
- **Brutal clarity**: No decorative noise. Every element earns its place.
- **Scale as language**: Type scale runs from 8px captions to 160px display headings.
- **Black ink on paper**: Near-black `#0D0D0B` backgrounds with warm `#F5F0E8` paper accents.
- **Full-bleed photography**: Projects own the viewport. Text never fights imagery.
- **Monochrome palette** with a single warm accent: `#C8B89A` (warm sand/paper tone).

---

## 2. Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | Next.js 14 (App Router) | SSR, Image optimization, file-based routing |
| Styling | Tailwind CSS + shadcn/ui | Utility-first + pre-built accessible primitives |
| Language | TypeScript | Type safety across components |
| Animation | motion/react (Motion) | Scroll parallax, entrance animations |
| 3D/Globe | cobe | Optional globe marker on contact page |
| Icons | lucide-react | Consistent SVG icon set |
| Fonts | Cormorant Garamond (display) + Space Mono (mono/UI) | Editorial luxury meets brutalist utility |
| CMS | Markdown files / MDX (optional: Sanity.io) | Project content management |
| Deployment | Vercel | Zero-config Next.js hosting |

---

## 3. File & Folder Structure

```
/
├── app/
│   ├── layout.tsx               # Root layout with fonts, dark theme
│   ├── page.tsx                 # Home (Hero + Featured Projects)
│   ├── work/
│   │   ├── page.tsx             # Full project gallery
│   │   └── [slug]/page.tsx      # Individual project page
│   ├── studio/page.tsx          # About / Philosophy page
│   ├── services/page.tsx        # Services + process breakdown
│   └── contact/page.tsx         # Contact form + globe
├── components/
│   ├── ui/                      # shadcn + 21st.dev components
│   │   ├── beams-background.tsx
│   │   ├── cobe-globe-pulse.tsx
│   │   ├── project-showcase.tsx
│   │   ├── liquid-glass-button.tsx
│   │   ├── davincho-hero-1.tsx  # Parallax hero
│   │   └── interfaces-progress.tsx
│   ├── layout/
│   │   ├── Navigation.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── HeroSection.tsx      # Parallax full-bleed hero
│   │   ├── FeaturedProjects.tsx # 2-3 hero project tiles
│   │   ├── ProjectGrid.tsx      # Full gallery grid
│   │   ├── ProjectDetail.tsx    # Single project layout
│   │   ├── StudioPhilosophy.tsx # About section
│   │   ├── ServicesSection.tsx  # Services + progress bars
│   │   └── ContactSection.tsx  # Form + globe
│   └── shared/
│       ├── ProjectCard.tsx
│       ├── NumberedList.tsx
│       └── SectionLabel.tsx
├── lib/
│   ├── utils.ts                 # cn() utility
│   └── projects.ts              # Project data types + mock data
├── public/
│   └── images/
├── styles/
│   └── globals.css              # CSS variables, custom fonts
└── content/
    └── projects/               # MDX project files (if using MDX)
```

---

## 4. Color System

```css
/* globals.css */
:root {
  --color-void:    #0D0D0B;   /* Near-black background */
  --color-smoke:   #1A1A17;   /* Secondary surface */
  --color-ash:     #2E2E2A;   /* Cards, borders */
  --color-dust:    #4A4A44;   /* Muted UI elements */
  --color-bone:    #8A8A80;   /* Secondary text */
  --color-paper:   #F5F0E8;   /* Primary text, accents */
  --color-ivory:   #EDE8DC;   /* Soft highlights */
  --color-sand:    #C8B89A;   /* Warm accent — use sparingly */
  --color-white:   #FAFAF8;   /* Pure highlights */
}
```

---

## 5. Typography System

```css
/* Fonts loaded via next/font or @import */
--font-display: 'Cormorant Garamond', serif;  /* All hero/display text */
--font-mono:    'Space Mono', monospace;       /* UI labels, captions, nav */
--font-body:    'Cormorant Garamond', serif;   /* Long-form body text */

/* Type scale */
--text-caption:  11px / 1.4  (Space Mono, uppercase, 0.12em tracking)
--text-body:     17px / 1.7  (Cormorant, book weight)
--text-subhead:  22px / 1.4  (Cormorant, italic)
--text-heading:  40px / 1.1  (Cormorant, 300 weight)
--text-display:  80px / 0.95 (Cormorant, 200 weight)
--text-hero:     clamp(72px, 12vw, 160px) / 0.9
```

---

## 6. Page Specifications

---

### 6.1 Page: Home (`/`)

**Purpose:** First impression. Communicate scale, silence, and craft.

**Sections:**

#### A. Navigation Bar
- Fixed top, transparent background
- Left: Studio wordmark in Space Mono, 13px, uppercase, tracked
- Right: Links — WORK · STUDIO · CONTACT (Space Mono, 11px, tracked)
- On scroll >80px: thin 1px `var(--color-ash)` bottom border appears

#### B. Hero Section (uses `davincho-hero-1`)
**Component:** `davincho-hero-1.tsx` (parallax scroll hero)

- Full viewport height (`100vh`)
- Background: full-bleed architecture photograph (Unsplash: concrete brutalist interior, dark)
- Parallax: background image moves at 10% of scroll speed (use `motion/react` `useScroll` + `useTransform`)
- Text overlay using `mix-blend-difference` for visibility on any image
- Display text (left-bottom): Studio name, 100–140px, Cormorant, weight 200, uppercase
- Body text (right-top): Manifesto quote, 2vw, italic, 40% width
- Scroll indicator: small Space Mono label "SCROLL" at bottom center with animated down-tick

**Props / Content:**
```ts
{
  imageSrc: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00",
  headline: "BRUTUS\nSTUDIO",
  tagline: "Architecture conceived at the edge of silence and material truth."
}
```

#### C. Featured Projects Strip
**Component:** Custom `FeaturedProjects.tsx` wrapping `ProjectShowcase`

- 2 full-width featured projects, stacked
- Each: 60vh height, full-bleed image, project title overlaid bottom-left
- Hover: image desaturates/zooms subtly, metadata fades in (year, location, type)
- Number label top-left: `01` / `02` in Space Mono, 11px

#### D. Studio Manifesto Block
- Dark section, centered
- Large single quote: `"We build for the weight of things."` — 60px Cormorant italic
- Below: two-column copy, 17px, max 480px each column
- Right-column: CTA link `→ ABOUT THE STUDIO` in Space Mono

#### E. Services Overview (uses `interfaces-progress.tsx`)
**Component:** `interfaces-progress.tsx` (Progress bars)

Services listed with progress bars representing studio capacity/specialty depth:

| Service | Progress |
|---|---|
| Residential Architecture | 95% |
| Commercial Interiors | 88% |
| Adaptive Reuse | 82% |
| Landscape Integration | 70% |
| Project Management | 90% |

- Progress bars: `var(--color-sand)` fill on `var(--color-ash)` track
- Label: Space Mono 11px, uppercase, left-aligned

#### F. Recent Work Teaser (uses `project-showcase.tsx`)
**Component:** `project-showcase.tsx` (hover image reveal list)

- Monochrome list view of 4 recent projects
- On hover: floating thumbnail preview (300×190px, dark overlay)
- Each row: Project Name · Location · Year · Type
- Animated underline on hover

#### G. Footer
- Full-width dark footer (`var(--color-smoke)`)
- Left: Address block in Space Mono
- Center: Studio mark + tagline
- Right: Social links (Instagram, LinkedIn, Dezeen profile)
- Bottom strip: copyright in 11px Space Mono

---

### 6.2 Page: Work (`/work`)

**Purpose:** Full gallery. Every project visible, filterable.

**Layout:**
- Filter bar (fixed, below nav): ALL · RESIDENTIAL · COMMERCIAL · PUBLIC
- Space Mono 11px uppercase buttons, active state underline in `var(--color-sand)`

**Grid:**
- 2-column asymmetric grid on desktop (col 1: 60%, col 2: 40%)
- Alternates: wide left / wide right for visual rhythm
- Each card: image (aspect 4:3 or 16:9), project title below, year + category in muted caption
- Mobile: single column

**Hover Effect:**
- Image expands slightly (scale 1.02), overlay fades from bottom (project metadata)
- Cursor changes to custom "VIEW →" text cursor

---

### 6.3 Page: Project Detail (`/work/[slug]`)

**Layout sequence:**
1. **Hero**: Full-bleed image, 90vh, project title overlaid using `mix-blend-difference`
2. **Info Bar**: Year · Location · Type · Area in Space Mono, horizontal
3. **Brief**: 2-column text — client brief (left) + studio response (right)
4. **Gallery**: Full-bleed alternating images — 1 wide, 2 portrait side-by-side, 1 wide...
5. **Details**: Floor plans / technical drawings section (if available)
6. **Credits**: Space Mono list — Structural Engineer, Contractor, Photography
7. **Next Project**: Full-bleed teaser for the next project → link

---

### 6.4 Page: Studio (`/studio`)

**Sections:**
1. **Portrait**: Full-width editorial photo of studio/principal, 60vh
2. **Philosophy**: Large italic pull-quote + 3 paragraphs of manifesto copy
3. **Team**: Grid of team members — photo (b&w), name, role, one-line bio
4. **Accolades**: Awards, publications, exhibitions list in Space Mono
5. **Process**: 4-step numbered process with brief descriptions

---

### 6.5 Page: Contact (`/contact`)

**Left column (60%):**
- Large heading: `LET'S BUILD\nSOMETHING.`
- Sub-copy: commission/collaboration invitation
- Contact form:
  - Name, Email, Project Type (select), Budget range, Message
  - Submit: `LiquidButton` component (from `liquid-glass-button.tsx`)
  - Form validation with error states

**Right column (40%):**
- `GlobePulse` component (from `cobe-globe-pulse.tsx`)
- Globe markers: studio locations + major project cities
- Below globe: Studio address + phone in Space Mono

---

## 7. Component Integration Guide

### 7.1 `davincho-hero-1` — Parallax Hero
**Location:** `components/ui/davincho-hero-1.tsx`
**Use on:** Home page Hero section
**Dependencies:** `motion/react` (install: `npm install motion`)
**Customizations:**
- Replace `imageSrc` with dark architectural photography
- Adjust `y` transform range: `["0%", "15%"]` for slower parallax
- Clip path creates contained scroll effect
- Text uses `mix-blend-difference` for automatic contrast

```tsx
// In HeroSection.tsx
import Hero from "@/components/ui/davincho-hero-1"

<Hero
  imageSrc="https://images.unsplash.com/photo-1587525977...wq=80"
  headline="BRUTUS\nSTUDIO"
  tagline="Architecture conceived at the edge of silence and material truth."
/>
```

---

### 7.2 `interfaces-progress` — Services Progress Bars
**Location:** `components/ui/interfaces-progress.tsx`
**Use on:** Home page Services section
**Dependencies:** `@radix-ui/react-progress` (install: `npm install @radix-ui/react-progress`)
**Customizations:**
- Override `bg-primary` with `bg-[#C8B89A]` (sand accent) for the indicator
- Wrap in custom `ServicesSection.tsx` with labeled rows

```tsx
// In ServicesSection.tsx
import { Progress } from "@/components/ui/interfaces-progress"

const services = [
  { label: "RESIDENTIAL ARCHITECTURE", value: 95 },
  { label: "COMMERCIAL INTERIORS", value: 88 },
  { label: "ADAPTIVE REUSE", value: 82 },
  { label: "LANDSCAPE INTEGRATION", value: 70 },
]

{services.map(s => (
  <div key={s.label} className="flex flex-col gap-2">
    <span className="font-mono text-[11px] tracking-[0.12em] text-[#8A8A80]">{s.label}</span>
    <Progress value={s.value} className="h-[2px] bg-[#2E2E2A] [&>div]:bg-[#C8B89A]" />
  </div>
))}
```

---

### 7.3 `project-showcase` — Hover List with Floating Thumbnails
**Location:** `components/ui/project-showcase.tsx`
**Use on:** Home page Recent Work section
**Dependencies:** `lucide-react` (install: `npm install lucide-react`)
**Customizations:**
- Replace mock project data with real studio projects
- Update image URLs to architecture photography from Unsplash
- Override theme colors to match dark palette:
  - `text-muted-foreground` → `text-[#8A8A80]`
  - `border-border` → `border-[#2E2E2A]`
  - `bg-secondary/50` → `bg-[#1A1A17]`

```tsx
// In project-showcase.tsx — update projects array
const projects = [
  {
    title: "House in the Cliff",
    description: "Residential — coastal integration study.",
    year: "2024",
    link: "/work/house-in-the-cliff",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600"
  },
  // ... more projects
]
```

---

### 7.4 `liquid-glass-button` — Contact CTA
**Location:** `components/ui/liquid-glass-button.tsx`
**Use on:** Contact page form submit button, Hero CTA
**Dependencies:** `@radix-ui/react-slot`, `class-variance-authority`
**Install:** `npm install @radix-ui/react-slot class-variance-authority`
**Customizations:**
- Use on dark backgrounds — the glass effect requires a textured/image background behind it
- Size: `xxl` default variant works well for hero CTAs

```tsx
import { LiquidButton } from "@/components/ui/liquid-glass-button"

<LiquidButton className="font-mono text-[13px] tracking-[0.1em] uppercase text-[#F5F0E8]">
  Send Enquiry
</LiquidButton>
```

---

### 7.5 `cobe-globe-pulse` — Contact Globe
**Location:** `components/ui/cobe-globe-pulse.tsx`
**Use on:** Contact page right column
**Dependencies:** `cobe` (install: `npm install cobe`)
**Customizations:**
- Update `markers` array with real studio/project city coordinates
- Use `dark: 1` setting (already in component)
- Override `markerColor` to `[0.78, 0.72, 0.60]` (sand/warm tone) to match palette

```tsx
import { GlobePulse } from "@/components/ui/cobe-globe-pulse"

const studioMarkers = [
  { id: "london", location: [51.51, -0.13], delay: 0 },
  { id: "dubai", location: [25.20, 55.27], delay: 0.5 },
  { id: "tokyo", location: [35.68, 139.65], delay: 1 },
  { id: "nyc", location: [40.71, -74.01], delay: 1.5 },
]

<GlobePulse markers={studioMarkers} className="w-full max-w-[400px] mx-auto" />
```

---

### 7.6 `beams-background` — Optional Background Effect
**Location:** `components/ui/beams-background.tsx`
**Use on:** Loading screen or Contact section background
**Dependencies:** `motion` (install: `npm install motion`)
**Note:** Override `bg-neutral-950` to `bg-[#0D0D0B]` for exact brand color

---

## 8. NPM Dependencies Summary

```bash
# Core
npm install next react react-dom typescript

# Styling
npm install tailwindcss postcss autoprefixer
npx shadcn@latest init

# Animation
npm install motion

# 21st.dev component dependencies
npm install cobe
npm install lucide-react
npm install @radix-ui/react-slot
npm install @radix-ui/react-progress
npm install class-variance-authority

# Optional
npm install @sanity/client    # If using Sanity CMS
npm install sharp              # Next.js image optimization
```

---

## 9. Tailwind Config Additions

```js
// tailwind.config.ts
module.exports = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        void:  '#0D0D0B',
        smoke: '#1A1A17',
        ash:   '#2E2E2A',
        dust:  '#4A4A44',
        bone:  '#8A8A80',
        paper: '#F5F0E8',
        ivory: '#EDE8DC',
        sand:  '#C8B89A',
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        mono:    ['Space Mono', 'monospace'],
      },
      fontSize: {
        hero: ['clamp(72px, 12vw, 160px)', { lineHeight: '0.9' }],
      },
    },
  },
}
```

---

## 10. Sample Project Data Type

```ts
// lib/projects.ts
export interface Project {
  slug: string
  title: string
  location: string
  year: number
  category: 'residential' | 'commercial' | 'public' | 'adaptive-reuse'
  area: string           // e.g. "3,200 sqm"
  status: 'completed' | 'ongoing' | 'concept'
  heroImage: string      // Unsplash URL or local path
  gallery: string[]
  brief: string          // Client brief (short paragraph)
  response: string       // Studio response (short paragraph)
  awards?: string[]
  credits?: Record<string, string>
  featured: boolean
}
```

---

## 11. SEO & Metadata

```ts
// app/layout.tsx
export const metadata: Metadata = {
  title: 'Brutus Studio — Architecture & Interior Design',
  description: 'Award-winning architecture and interior design studio. Residential, commercial, and adaptive reuse projects.',
  openGraph: {
    type: 'website',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
}
```

---

## 12. Performance Notes

- Use `next/image` for all photography — automatic WebP conversion + lazy loading
- Globe component: lazy-load with `dynamic(() => import(...), { ssr: false })`
- Parallax hero: use `will-change: transform` on animated element
- Font loading: `display: swap` on both Cormorant + Space Mono
- Target Lighthouse score: 90+ on Performance, 100 Accessibility

---

## 13. Accessibility

- All images: descriptive `alt` text with project name + location
- Navigation: keyboard-navigable, focus rings visible on dark backgrounds
- Color contrast: `var(--color-paper)` on `var(--color-void)` = 14.7:1 ✓
- Motion: respect `prefers-reduced-motion` for parallax and scroll animations
- Forms: proper label associations, error announcements via `aria-live`

---

*PRD Version 1.0 — Generated for Brutus Studio Portfolio*
*Ready for development sprint planning and component handoff*
