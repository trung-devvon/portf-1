# Portfolio Layout & Content Redesign Spec

## Goal Description
Improve the portfolio website's **Selected Works (Projects)** and **Technical Skills (TechStack)** sections by addressing copywriting quality, fixing layout overlaps and spacing bugs on mobile/tablet, and replacing the marquee animations with an interactive Tech Grid.

This update introduces:
1. Highly polished, balanced copywriting (technical and creative) for both sections.
2. An elegant stacked layout for mobile/tablet (< 1024px) with height-auto sizing to replace the buggy `180vh` scroll gaps.
3. Clean desktop-only (`>= 1024px`) GSAP screen-pinning effects, separated using `gsap.matchMedia`.
4. A static but highly interactive **Tech Grid** with category-based glowing hover effects, replacing the repetitive Marquee rows in the skills section.
5. Desktop/Mobile layout adjustment in the Timeline Tree to prevent text from being squished on tablets.

---

## User Review Required
No major architectural shifts are introduced, but the removal of marquee strips simplifies the `TechStack` section's visual noise while improving user interaction.

---

## Proposed Changes

### 1. Component: [ProjectsSection.tsx](file:///Users/Dinhtrung/Documents/awwwards-portfolio/src/components/ProjectsSection.tsx)

#### A. Data Model & Copywriting Updates
* Update the `Project` interface to support line-by-line highlights instead of a single description paragraph.
* Add `highlights` field to the project items:
```tsx
interface ProjectHighlight {
  title: string;
  text: string;
}

interface Project {
  num: string;
  title: string;
  titleOutline?: string;
  subtitle: string;
  subtitleWords: { word: string; accent?: boolean; italic?: boolean }[];
  description: string;
  highlights: ProjectHighlight[];
  image: string;
  accent: string;
  tech: string[];
}
```
* Update the details of project 1 **CV BUILDER**:
  * Tech Stack: `['Next.js', 'React', 'TypeScript', 'Express.js', 'PostgreSQL', 'Prisma', 'Tailwind CSS']`
  * Highlights:
    * **Real-Time CV Builder & CMS**: Built an interactive platform allowing users to customize CV templates, manage dynamic sections, and preview layout changes in real time.
    * **Secure Authentication & Session Handling**: Implemented robust authentication with HTTP-only cookies, OAuth2, role-based authorization, and silent token refresh for seamless navigation.
    * **High-Fidelity Document Export**: Engineered export pipelines to generate high-resolution PDF and image documents while maintaining 100% layout fidelity.
    * **Multi-Language Support & Modern UX**: Delivered full internationalization (English & Vietnamese) with a polished visual design and smooth transition effects.
* Update the details of project 2 **LODGING**:
  * Tech Stack: `['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Mapbox']`
  * Highlights:
    * **Branch Inventory CMS**: Developed an intuitive administration panel for multi-branch inventory tracking and real-time room availability.
    * **Interactive Spatial Filters**: Integrated Mapbox to provide visual location-based searches, spatial filtering, and dynamic distance calculations.
    * **Sub-100ms Relational Queries**: Optimized database access with relational schemas to ensure fast query response times under high concurrency.

#### B. Layout & CSS Classes
* Modify parent container wrapper heights:
  * Replace `h-[180vh]` with `h-auto lg:h-[180vh]` to avoid massive blank spaces on mobile.
* Modify inner sticky/scroll wrappers:
  * Replace `md:sticky md:top-0 md:h-screen md:overflow-hidden` with `lg:sticky lg:top-0 lg:h-screen lg:overflow-hidden`.
  * Mobile/Tablet layout: `relative w-full h-auto flex flex-col gap-8`.
* Split-column layout sizes and breakpoints:
  * Image Column: `relative w-full aspect-[16/10] lg:absolute lg:top-1/2 lg:-translate-y-[55%] lg:left-0 lg:w-[48%]`.
  * Text Column: `relative w-full opacity-100 mt-6 lg:absolute lg:top-1/2 lg:right-0 lg:w-[44%] lg:-translate-y-1/2`.
  * For Project 2, wrap in custom flex classes so that the image is rendered before the text on mobile (`flex flex-col lg:block`) while remaining on the right side on desktop.
* Highlights component:
  * Render key highlights as a structured list with custom bullet formatting:
  ```tsx
  <ul className="flex flex-col gap-3.5 border-t border-white/5 pt-4 mt-2">
    {p.highlights.map((h, index) => (
      <li key={index} className="flex items-start gap-2.5">
        <span className="text-[10px] font-mono mt-0.5" style={{ color: p.accent }}>//</span>
        <p className="text-xs text-white/60 leading-relaxed font-light">
          <strong className="text-white/95 font-medium">{h.title}</strong>: {h.text}
        </p>
      </li>
    ))}
  </ul>
  ```

#### C. GSAP Animation Breakpoints
* Wrap animations in `gsap.matchMedia()`:
  * `(min-width: 1024px)`: Execute pinning timeline (`tl1`, `tl2`) and image zooming/slide operations.
  * `(max-width: 1023px)`: Simple ScrollTrigger animation that fades and slides up the text content and image smoothly without locking the viewport.

---

## Proposed Changes (TechStack)

### 2. Component: [TechStack.tsx](file:///Users/Dinhtrung/Documents/awwwards-portfolio/src/components/TechStack.tsx)

#### A. Copywriting Updates
* Update `skillGroups` descriptions to use high-end technical and creative terminology:
  * **Frontend Development**: "Architecting immersive digital spaces. Weaving fluid animations using GSAP, Framer Motion, and WebGL, while prioritizing rendering performance, semantic structure, and responsive layout integrity."
  * **Backend Development**: "Engineering robust, scalable backend services. Building type-safe RESTful APIs and real-time systems using Node.js and NestJS, with a strong focus on schema design and optimized query execution."
  * **Tools & AI Workflow**: "Commanding modern development ecosystems. Leveraging AI-assisted coding frameworks to accelerate code quality, managing git-flow version control, and orchestrating deployment pipelines."

#### B. Replace Marquees with Tech Grid
* Remove all elements and references to `marqueeRef1`, `marqueeRef2`, `mobileMarqueeRef1`, `mobileMarqueeRef2`.
* Implement a **Tech Grid** on the right-hand side of the main title on desktop (stacked below on mobile/tablet):
  * Organize `techs` array into three categories: Frontend/Motion (`core`/`motion`), Backend (`core`), and Tools (`tool`).
  * On desktop, place the Tech Grid on the right: `lg:absolute lg:right-0 lg:top-[-10%] lg:w-[48%]`.
  * On mobile/tablet, stack it below the main description grid.
  * Design the chips with an interactive glass border:
    * Frontend: cyan glow (`hover:border-[#00F0FF]/50 hover:shadow-[0_0_15px_rgba(0,240,255,0.25)]`)
    * Backend: purple glow (`hover:border-[#8B5CF6]/50 hover:shadow-[0_0_15px_rgba(139,92,246,0.25)]`)
    * Tools: green glow (`hover:border-[#00FF87]/50 hover:shadow-[0_0_15px_rgba(0,255,135,0.25)]`)

#### C. Responsive Timeline layout
* Shift the center spine and card layout breakpoint to `lg` (1024px):
  * Spine positioning: `left-6 lg:left-1/2`.
  * Node centering: `left-6 lg:left-1/2`.
  * Card size: `w-[calc(100%-48px)] ml-12 lg:ml-0 lg:w-[calc(50%-32px)]`.
  * Odd/Even alternate layout: `lg:odd:flex-row-reverse`.

---

## Verification Plan

### Automated Tests
* Run Type Checker to ensure code compiling with no errors:
  ```bash
  npx tsc --noEmit
  ```

### Manual Verification
* Deploy/run server locally:
  - Verify that CV Builder's new description and highlight points list properly.
  - Verify that the layout transitions cleanly at `1024px` width.
  - Resize screen using Chrome Inspector to mobile (375px - 425px) and tablet (768px - 900px) and confirm that text descriptions no longer overlay images.
  - Confirm the Tech Grid chips light up correctly on hover and categories match the designated colors.
