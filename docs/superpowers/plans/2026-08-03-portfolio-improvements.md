# Portfolio Selected Works & TechStack Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the Portfolio's Selected Works and TechStack components to enhance copywriting quality, replace Marquees with an interactive Tech Grid, and fix mobile/tablet layout overlapping and scroll-gap bugs.

**Architecture:** Switch breakpoint layout configurations from `md` (768px) to `lg` (1024px) for desktop side-by-side positioning and GSAP scroll pinning using `gsap.matchMedia`. Replace infinite Marquee animations with categorized grid chips that glow on hover.

**Tech Stack:** React, Next.js, GSAP, ScrollTrigger, Tailwind CSS.

## Global Constraints
- Target layout breakpoint for desktop-only layouts and pinning is strictly `lg` (1024px).
- Avoid using custom fixed layout heights like `h-[180vh]` on mobile/tablet views, instead setting `h-auto`.
- Ensure all copy matches the Balanced English layout (technical + creative/interactive terminology).

---

### Task 1: Redesign Selected Works (Projects) Section

**Files:**
- Modify: `src/components/ProjectsSection.tsx`

**Interfaces:**
- Consumes: None
- Produces: Updates the `ProjectsSection` component with responsive stack layouts, bulleted highlight lists, and `gsap.matchMedia` animations.

- [ ] **Step 1: Update interface and static projects data**

Modify the types and `projects` array to support line-by-line highlights:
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
Update data model instances:
```tsx
  const projects: Project[] = [
    {
      num: '01',
      title: 'CV BUILDER',
      subtitle: 'Online CV Platform & PDF Export',
      subtitleWords: [
        { word: 'Online' },
        { word: 'CV', accent: true },
        { word: 'Platform' },
        { word: '&', accent: true, italic: true },
        { word: 'PDF', accent: true },
        { word: 'Export' },
      ],
      description:
        'A comprehensive platform for customizable CV creation, template management, and high-fidelity exports.',
      highlights: [
        { title: 'Real-Time CV Builder & CMS', text: 'Built an interactive platform allowing users to customize CV templates, manage dynamic sections, and preview layout changes in real time.' },
        { title: 'Secure Authentication & Session Handling', text: 'Implemented robust authentication with HTTP-only cookies, OAuth2, role-based authorization, and silent token refresh for seamless navigation.' },
        { title: 'High-Fidelity Document Export', text: 'Engineered export pipelines to generate high-resolution PDF and image documents while maintaining 100% layout fidelity.' },
        { title: 'Multi-Language Support & Modern UX', text: 'Delivered full internationalization (English & Vietnamese) with a polished visual design and smooth transition effects.' }
      ],
      image: '/cv-builder.png',
      accent: '#00F0FF',
      tech: ['Next.js', 'React', 'TypeScript', 'Express.js', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
    },
    {
      num: '02',
      title: 'LODGING',
      titleOutline: 'MARKETPLACE',
      subtitle: 'Accommodation Booking & Listing Platform',
      subtitleWords: [
        { word: 'Accommodation' },
        { word: 'Booking', accent: true },
        { word: '&', accent: true, italic: true },
        { word: 'Listing' },
        { word: 'Platform', accent: true },
      ],
      description:
        'A multi-branch marketplace connecting hosts and travelers with real-time bookings and mapping features.',
      highlights: [
        { title: 'Branch Inventory CMS', text: 'Developed an intuitive administration panel for multi-branch inventory tracking and real-time room availability.' },
        { title: 'Interactive Spatial Filters', text: 'Integrated Mapbox to provide visual location-based searches, spatial filtering, and dynamic distance calculations.' },
        { title: 'Sub-100ms Relational Queries', text: 'Optimized database access with relational schemas to ensure fast query response times under high concurrency.' }
      ],
      image: '/lodging.png',
      accent: '#10B981',
      tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Mapbox'],
    },
  ];
```

- [ ] **Step 2: Update DescPanel to render highlights**

Replace the existing `DescPanel` inside `ProjectsSection.tsx` to display key highlights in a structured list:
```tsx
  const DescPanel = ({ p, pfx }: { p: Project; pfx: 'p1' | 'p2' }) => (
    <div className={`${pfx}-panel opacity-0 flex flex-col`}>
      <div className="mb-4 pb-3 border-b border-white/[0.07]">
        <SubtitleWords words={p.subtitleWords} pfx={pfx} accent={p.accent} />
      </div>

      <p className={`${pfx}-desc opacity-0 font-sans text-xs md:text-sm text-white/55 font-light leading-relaxed mb-4`}>
        {p.description}
      </p>

      {/* Structured Key Highlights */}
      <ul className="flex flex-col gap-3.5 pb-4 mb-4 border-b border-white/[0.07]">
        {p.highlights.map((h, i) => (
          <li key={i} className="flex items-start gap-2.5 text-left">
            <span className="text-[10px] font-mono mt-0.5 shrink-0" style={{ color: p.accent }}>//</span>
            <p className="text-xs text-white/60 leading-relaxed font-light">
              <strong className="text-white/95 font-medium">{h.title}</strong>: {h.text}
            </p>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {p.tech.map((t) => (
          <span
            key={t}
            className={`${pfx}-badge opacity-0 px-2.5 py-1 text-[9px] md:text-[10px] font-mono tracking-widest uppercase border`}
            style={{ color: `${p.accent}85`, borderColor: `${p.accent}1e` }}
          >
            {t}
          </span>
        ))}
      </div>

      <div className={`${pfx}-btns opacity-0 flex gap-2.5`}>
        <a
          href="#"
          className="flex items-center gap-2 px-4 py-2.5 text-[11px] font-mono tracking-widest uppercase border border-white/10 text-white/45 hover:border-white/30 hover:text-white transition-all duration-300 bg-white/[0.02]"
        >
          <GithubLogo size={13} />
          GitHub
        </a>
        <a
          href="#"
          className="flex items-center gap-2 px-4 py-2.5 text-[11px] font-mono tracking-widest uppercase border text-white/70 hover:text-white transition-all duration-300"
          style={{ borderColor: `${p.accent}40`, background: `${p.accent}0c` }}
        >
          <ArrowSquareOut size={13} />
          Live Demo
        </a>
      </div>
    </div>
  );
```

- [ ] **Step 3: Update CSS layout class attributes for Projects JSX**

Modify the JSX container structures in `ProjectsSection.tsx` to shift pinning/sticky attributes to `lg` breakpoint and use stack layouts on di động/máy tính bảng:
For Project 1:
```tsx
      {/* 2. Parent height change */}
      <div ref={p1Ref} className="relative h-auto lg:h-[180vh] w-full py-16 lg:py-0">
        <div className="absolute inset-0 bg-gradient-to-tr from-[#00F0FF]/5 to-transparent blur-3xl opacity-35 pointer-events-none z-0" />
        <div
          className="proj-num-1 absolute bottom-[-8%] right-[-4%] font-display font-black text-transparent select-none pointer-events-none z-0 leading-none lg:block hidden"
          style={{ fontSize: 'clamp(14rem, 40vw, 50rem)', WebkitTextStroke: '1px rgba(0,240,255,0.035)' }}
        >
          01
        </div>

        {/* 3. Sticky and scroll wrappers */}
        <div className="relative w-full h-auto lg:sticky lg:top-0 lg:h-screen lg:overflow-hidden lg:z-10 flex items-center">
          <div className="relative w-full max-w-6xl mx-auto px-6 md:px-12 flex flex-col gap-10 lg:block lg:h-full">
            {/* LEFT/TOP Column */}
            <div className="relative top-0 left-0 w-full translate-y-0 px-0 flex flex-col gap-4 lg:absolute lg:top-1/2 lg:-translate-y-[55%] lg:left-0 lg:w-[48%]">
              <div className="p1-col-title opacity-0 lg:opacity-0 max-lg:opacity-100">
                <span className="font-mono text-[9px] tracking-[0.32em] text-white/20 uppercase block mb-2">
                  Project — {projects[0].num}
                </span>
                <h3 className="font-display font-black uppercase leading-none tracking-tighter">
                  <span
                    className="p1-title-line block text-white"
                    style={{ fontSize: 'clamp(1.8rem, 3.2vw, 3.5rem)', clipPath: 'inset(0 100% 0 0)' }}
                  >
                    {projects[0].title}
                  </span>
                </h3>
              </div>
              <div className="p1-img w-full aspect-[16/10] origin-center">
                <Frame accent={projects[0].accent}>
                  <div className="relative w-full h-full overflow-hidden">
                    <div className="p1-parallax-inner absolute inset-0 flex items-center justify-center">
                      <img
                        src={projects[0].image}
                        alt={projects[0].subtitle}
                        className="w-full h-full object-contain"
                        style={{ transform: 'scale(1.06)', transformOrigin: 'center center' }}
                      />
                    </div>
                  </div>
                </Frame>
              </div>
            </div>
            {/* RIGHT/BOTTOM Column */}
            <div className="p1-panel opacity-0 lg:opacity-0 max-lg:opacity-100 relative top-0 w-full lg:absolute lg:top-1/2 lg:right-0 lg:w-[44%] lg:-translate-y-1/2">
              <DescPanel p={projects[0]} pfx="p1" />
            </div>
          </div>
        </div>
      </div>
```
For Project 2:
```tsx
      <div ref={p2Ref} className="relative h-auto lg:h-[180vh] w-full py-16 lg:py-0 border-t border-white/[0.04]">
        <div className="absolute inset-0 bg-gradient-to-tl from-[#10B981]/5 to-transparent blur-3xl opacity-35 pointer-events-none z-0" />
        <div
          className="proj-num-2 absolute bottom-[-8%] left-[-4%] font-display font-black text-transparent select-none pointer-events-none z-0 leading-none lg:block hidden"
          style={{ fontSize: 'clamp(14rem, 40vw, 50rem)', WebkitTextStroke: '1px rgba(16,185,129,0.035)' }}
        >
          02
        </div>

        <div className="relative w-full h-auto lg:sticky lg:top-0 lg:h-screen lg:overflow-hidden lg:z-10 flex items-center">
          <div className="relative w-full max-w-6xl mx-auto px-6 md:px-12 flex flex-col gap-10 lg:block lg:h-full">
            {/* RIGHT/TOP Column (displayed on top in mobile view) */}
            <div className="relative top-0 right-0 w-full translate-y-0 px-0 flex flex-col gap-4 lg:absolute lg:top-1/2 lg:-translate-y-[55%] lg:right-0 lg:w-[48%] order-1 lg:order-2">
              <div className="p2-col-title opacity-0 lg:opacity-0 max-lg:opacity-100">
                <span className="font-mono text-[9px] tracking-[0.32em] text-white/20 uppercase block mb-2">
                  Project — {projects[1].num}
                </span>
                <h3 className="font-display font-black uppercase leading-none tracking-tighter">
                  <span
                    className="p2-title-line block text-white"
                    style={{ fontSize: 'clamp(1.8rem, 3.2vw, 3.5rem)', clipPath: 'inset(0 100% 0 0)' }}
                  >
                    {projects[1].title}
                  </span>
                  {projects[1].titleOutline && (
                    <span
                      className="p2-title-line block text-transparent"
                      style={{
                        fontSize: 'clamp(1.8rem, 3.2vw, 3.5rem)',
                        clipPath: 'inset(0 100% 0 0)',
                        WebkitTextStroke: `1.5px ${projects[1].accent}`,
                      }}
                    >
                      {projects[1].titleOutline}
                    </span>
                  )}
                </h3>
              </div>
              <div className="p2-img w-full aspect-[16/10] origin-center">
                <Frame accent={projects[1].accent}>
                  <div className="relative w-full h-full overflow-hidden">
                    <div className="p2-parallax-inner absolute inset-0 flex items-center justify-center">
                      <img
                        src={projects[1].image}
                        alt={projects[1].subtitle}
                        className="w-full h-full object-contain"
                        style={{ transform: 'scale(1.06)', transformOrigin: 'center center' }}
                      />
                    </div>
                  </div>
                </Frame>
              </div>
            </div>
            {/* LEFT/BOTTOM Column (displayed below in mobile view) */}
            <div className="p2-panel opacity-0 lg:opacity-0 max-lg:opacity-100 relative top-0 w-full lg:absolute lg:top-1/2 lg:left-0 lg:w-[44%] lg:-translate-y-1/2 order-2 lg:order-1">
              <DescPanel p={projects[1]} pfx="p2" />
            </div>
          </div>
        </div>
      </div>
```

- [ ] **Step 4: Update GSAP trigger logic using matchMedia**

Replace the `useEffect` inside `ProjectsSection.tsx` with:
```typescript
  useEffect(() => {
    const p1 = p1Ref.current;
    const p2 = p2Ref.current;
    if (!p1 || !p2) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      let textTl1: gsap.core.Timeline;
      let textTl2: gsap.core.Timeline;

      // ── DESKTOP ANIMATIONS (>= 1024px) ──────────────────────────────────────
      mm.add('(min-width: 1024px)', () => {
        // Initialize timeline for desktop
        textTl1 = gsap.timeline({ paused: true });
        textTl1.to('.p1-col-title', { opacity: 1, duration: 0.25 });
        textTl1.fromTo('.p1-title-line',
          { clipPath: 'inset(0 100% 0 0)', letterSpacing: '0.25em' },
          { clipPath: 'inset(0 0% 0 0)', letterSpacing: '-0.02em', ease: 'power3.inOut', duration: 1.1, stagger: 0.08 },
          '<'
        );
        textTl1.fromTo('.p1-panel',
          { opacity: 0, x: 45 },
          { opacity: 1, x: 0, ease: 'power3.out', duration: 1.1 },
          '<+=0.15'
        );
        textTl1.to('.p1-sub-word',
          { clipPath: 'inset(0 0% 0 0)', ease: 'power3.inOut', duration: 0.55, stagger: 0.04 },
          '<+=0.1'
        );
        textTl1.fromTo('.p1-desc', { opacity: 0, y: 12 }, { opacity: 1, y: 0, ease: 'power2.out', duration: 0.75 }, '<+=0.1');
        textTl1.fromTo('.p1-badge', { opacity: 0, y: 8 }, { opacity: 1, y: 0, stagger: 0.03, ease: 'power2.out', duration: 0.35 }, '<+=0.1');
        textTl1.fromTo('.p1-btns', { opacity: 0, y: 10 }, { opacity: 1, y: 0, ease: 'power2.out', duration: 0.5 }, '<+=0.08');

        textTl2 = gsap.timeline({ paused: true });
        textTl2.to('.p2-col-title', { opacity: 1, duration: 0.25 });
        textTl2.fromTo('.p2-title-line',
          { clipPath: 'inset(0 100% 0 0)', letterSpacing: '0.25em' },
          { clipPath: 'inset(0 0% 0 0)', letterSpacing: '-0.02em', ease: 'power3.inOut', duration: 1.1, stagger: 0.08 },
          '<'
        );
        textTl2.fromTo('.p2-panel',
          { opacity: 0, x: -45 },
          { opacity: 1, x: 0, ease: 'power3.out', duration: 1.1 },
          '<+=0.15'
        );
        textTl2.to('.p2-sub-word',
          { clipPath: 'inset(0 0% 0 0)', ease: 'power3.inOut', duration: 0.55, stagger: 0.04 },
          '<+=0.1'
        );
        textTl2.fromTo('.p2-desc', { opacity: 0, y: 12 }, { opacity: 1, y: 0, ease: 'power2.out', duration: 0.75 }, '<+=0.15');
        textTl2.fromTo('.p2-badge', { opacity: 0, y: 8 }, { opacity: 1, y: 0, stagger: 0.03, ease: 'power2.out', duration: 0.35 }, '<+=0.1');
        textTl2.fromTo('.p2-btns', { opacity: 0, y: 10 }, { opacity: 1, y: 0, ease: 'power2.out', duration: 0.5 }, '<+=0.08');

        // Project 1 Pin Timeline
        const tl1 = gsap.timeline({
          scrollTrigger: {
            trigger: p1,
            start: 'top top',
            end: 'bottom bottom',
            pin: true,
            scrub: 1.4,
            invalidateOnRefresh: true,
          },
        });

        tl1.fromTo('.p1-img',
          { scale: 2.05, xPercent: 52 },
          { scale: 1, xPercent: 0, ease: 'power2.inOut', duration: 3 }
        );

        tl1.to('.p1-overlay', { opacity: 0, ease: 'power1.in', duration: 1.6 }, '<+=0.6');

        tl1.call(() => {
          const isForward = tl1.scrollTrigger ? tl1.scrollTrigger.direction > 0 : true;
          if (isForward) {
            textTl1.play();
          } else {
            textTl1.reverse();
          }
        }, null, 2.0);

        // Project 2 Pin Timeline
        const tl2 = gsap.timeline({
          scrollTrigger: {
            trigger: p2,
            start: 'top top',
            end: 'bottom bottom',
            pin: true,
            scrub: 1.4,
            invalidateOnRefresh: true,
          },
        });

        tl2.fromTo('.p2-img',
          { scale: 2.05, xPercent: -52 },
          { scale: 1, xPercent: 0, ease: 'power2.inOut', duration: 3 }
        );

        tl2.to('.p2-overlay', { opacity: 0, ease: 'power1.in', duration: 1.6 }, '<+=0.6');

        tl2.call(() => {
          const isForward = tl2.scrollTrigger ? tl2.scrollTrigger.direction > 0 : true;
          if (isForward) {
            textTl2.play();
          } else {
            textTl2.reverse();
          }
        }, null, 2.0);
      });

      // ── MOBILE/TABLET ANIMATIONS (< 1024px) ─────────────────────────────────
      mm.add('(max-width: 1023px)', () => {
        textTl1 = gsap.timeline({ paused: true });
        textTl1.to('.p1-col-title', { opacity: 1, duration: 0.25 });
        textTl1.fromTo('.p1-title-line',
          { clipPath: 'inset(0 100% 0 0)' },
          { clipPath: 'inset(0 0% 0 0)', ease: 'power3.inOut', duration: 1.0 },
          '<'
        );
        textTl1.fromTo('.p1-panel',
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, ease: 'power3.out', duration: 1.0 },
          '<+=0.1'
        );
        textTl1.to('.p1-sub-word',
          { clipPath: 'inset(0 0% 0 0)', ease: 'power3.inOut', duration: 0.55, stagger: 0.04 },
          '<+=0.1'
        );

        textTl2 = gsap.timeline({ paused: true });
        textTl2.to('.p2-col-title', { opacity: 1, duration: 0.25 });
        textTl2.fromTo('.p2-title-line',
          { clipPath: 'inset(0 100% 0 0)' },
          { clipPath: 'inset(0 0% 0 0)', ease: 'power3.inOut', duration: 1.0 },
          '<'
        );
        textTl2.fromTo('.p2-panel',
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, ease: 'power3.out', duration: 1.0 },
          '<+=0.1'
        );
        textTl2.to('.p2-sub-word',
          { clipPath: 'inset(0 0% 0 0)', ease: 'power3.inOut', duration: 0.55, stagger: 0.04 },
          '<+=0.1'
        );

        // ScrollTrigger to play text transition when scrolling past it
        ScrollTrigger.create({
          trigger: p1,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
          onEnter: () => textTl1.play(),
          onLeaveBack: () => textTl1.reverse(),
        });

        ScrollTrigger.create({
          trigger: p2,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
          onEnter: () => textTl2.play(),
          onLeaveBack: () => textTl2.reverse(),
        });

        // Soft fade & scale for images on mobile scroll
        gsap.fromTo('.p1-img',
          { opacity: 0.6, scale: 0.98 },
          {
            opacity: 1,
            scale: 1,
            ease: 'power2.out',
            duration: 1.0,
            scrollTrigger: {
              trigger: p1,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            }
          }
        );

        gsap.fromTo('.p2-img',
          { opacity: 0.6, scale: 0.98 },
          {
            opacity: 1,
            scale: 1,
            ease: 'power2.out',
            duration: 1.0,
            scrollTrigger: {
              trigger: p2,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            }
          }
        );
      });

      // ── Parallax Image Scroll Trigger (Continuous) ────────────────────────
      gsap.fromTo('.p1-parallax-inner',
        { yPercent: -3 },
        {
          yPercent: 3,
          ease: 'none',
          scrollTrigger: {
            trigger: p1,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      gsap.fromTo('.p2-parallax-inner',
        { yPercent: -3 },
        {
          yPercent: 3,
          ease: 'none',
          scrollTrigger: {
            trigger: p2,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      // Giant background number parallax
      gsap.to('.proj-num-1', { y: '-20%', ease: 'none', scrollTrigger: { trigger: p1, start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.to('.proj-num-2', { y: '-20%', ease: 'none', scrollTrigger: { trigger: p2, start: 'top bottom', end: 'bottom top', scrub: true } });
    }, sectionRef);

    return () => ctx.revert();
  }, []);
```

- [ ] **Step 5: Verify build compile**

Run: `npx tsc --noEmit`
Expected: Compile succeeds with zero errors.

---

### Task 2: Redesign TechStack (Skills) Section

**Files:**
- Modify: `src/components/TechStack.tsx`

**Interfaces:**
- Consumes: None
- Produces: Updates the `TechStack` component to replace marquee flows with a categorised Tech Grid and fix responsive tree dimensions.

- [ ] **Step 1: Rewrite skill groups descriptions**

Modify `skillGroups` array inside `TechStack.tsx` to use the updated descriptions:
```typescript
  const skillGroups: SkillGroup[] = [
    {
      title: 'Frontend Development',
      subtitle: 'Client-side Engineering',
      description: 'Architecting immersive digital spaces. Weaving fluid animations using GSAP, Framer Motion, and WebGL, while prioritizing rendering performance, semantic structure, and responsive layout integrity.',
      skills: ['HTML5/CSS3', 'JavaScript', 'TypeScript', 'React.js', 'Next.js', 'Tailwind CSS', 'GSAP', 'Framer Motion', 'Lenis Scroll', 'Three.js / WebGL'],
      icon: Code,
      color: '#00F0FF',
      glowClass: 'shadow-[0_0_15px_rgba(0,240,255,0.15)] border-[#00F0FF]/20',
      hoverBorder: 'group-hover:from-[#00F0FF]/50 group-hover:to-transparent',
    },
    {
      title: 'Backend Development',
      subtitle: 'Server & API Architecture',
      description: 'Engineering robust, scalable backend services. Building type-safe RESTful APIs and real-time systems using Node.js and NestJS, with a strong focus on schema design and optimized query execution.',
      skills: ['Node.js', 'Express.js', 'NestJS', 'RESTful API', 'System Design'],
      icon: Cpu,
      color: '#8B5CF6',
      glowClass: 'shadow-[0_0_15px_rgba(139,92,246,0.15)] border-[#8B5CF6]/20',
      hoverBorder: 'group-hover:from-[#8B5CF6]/50 group-hover:to-transparent',
    },
    {
      title: 'Tools & AI Workflow',
      subtitle: 'Developer Velocity & CI/CD',
      description: 'Commanding modern development ecosystems. Leveraging AI-assisted coding frameworks to accelerate code quality, managing git-flow version control, and orchestrating deployment pipelines.',
      skills: ['Git / GitHub', 'Claude Code', 'AI-Assisted Dev', 'Code Optimization'],
      icon: Lightning,
      color: '#00FF87',
      glowClass: 'shadow-[0_0_15px_rgba(0,255,135,0.15)] border-[#00FF87]/20',
      hoverBorder: 'group-hover:from-[#00FF87]/50 group-hover:to-transparent',
    }
  ];
```

- [ ] **Step 2: Clean up all Marquee imports and hooks**

* Remove the unused refs:
```typescript
  // Remove these:
  const marqueeRef1 = useRef<HTMLDivElement>(null);
  const marqueeRef2 = useRef<HTMLDivElement>(null);
  const mobileMarqueeRef1 = useRef<HTMLDivElement>(null);
  const mobileMarqueeRef2 = useRef<HTMLDivElement>(null);
```
* Remove the direct DOM manipulation of marquees inside `useEffect`:
```typescript
      // Remove this block:
      ScrollTrigger.create({
        trigger: containerRef.current,
        ...
        onToggle: (self) => { ... }
      });
```
* Update the `techs` array definition to categorise items into frontend, backend, and tools:
```typescript
interface TechItem {
  name: string;
  category: 'frontend' | 'backend' | 'tool';
}

const techs: TechItem[] = [
  { name: 'HTML5 / CSS3', category: 'frontend' },
  { name: 'JavaScript', category: 'frontend' },
  { name: 'TypeScript', category: 'frontend' },
  { name: 'React.js', category: 'frontend' },
  { name: 'Next.js', category: 'frontend' },
  { name: 'Framer Motion', category: 'frontend' },
  { name: 'GSAP', category: 'frontend' },
  { name: 'Three.js / WebGL', category: 'frontend' },
  { name: 'Lenis Scroll', category: 'frontend' },
  
  { name: 'Node.js', category: 'backend' },
  { name: 'Express.js', category: 'backend' },
  { name: 'NestJS', category: 'backend' },
  { name: 'RESTful API', category: 'backend' },
  { name: 'System Design', category: 'backend' },
  
  { name: 'Tailwind CSS', category: 'tool' },
  { name: 'Git / GitHub', category: 'tool' },
  { name: 'Claude Code', category: 'tool' },
  { name: 'AI Assistance', category: 'tool' },
];
```

- [ ] **Step 3: Replace Marquees in TechStack JSX with Tech Grid**

Replace the marquee container inside the header layout with an interactive categorized Tech Grid:
```tsx
        {/* Layout: Rebalanced Title & Tech Grid */}
        <div className="relative w-full min-h-[150px] lg:min-h-[250px] flex flex-col lg:flex-row lg:items-start lg:justify-between gap-12">
          {/* Headline - Spans left/full width */}
          <h3 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold uppercase leading-none text-white tracking-tight max-w-2xl z-20">
            THE ENGINE <br />BEHIND THE <br />EXPERIENCE
          </h3>

          {/* Tech Grid - Desktop (absolute-ish alignment) & Mobile stacked */}
          <div className="w-full lg:w-[48%] flex flex-col gap-6 z-20">
            {/* Frontend Category */}
            <div>
              <span className="text-[10px] font-mono tracking-widest text-[#00F0FF]/50 uppercase block mb-2.5">// Frontend & Creative Motion</span>
              <div className="flex flex-wrap gap-2">
                {techs.filter(t => t.category === 'frontend').map(t => (
                  <span
                    key={t.name}
                    className="px-3.5 py-1.5 text-xs font-sans tracking-wide text-white/80 border border-white/10 bg-white/[0.01] hover:border-[#00F0FF]/50 hover:text-[#00F0FF] hover:shadow-[0_0_15px_rgba(0,240,255,0.12)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                  >
                    {t.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Backend Category */}
            <div>
              <span className="text-[10px] font-mono tracking-widest text-[#8B5CF6]/50 uppercase block mb-2.5">// Backend & API Architecture</span>
              <div className="flex flex-wrap gap-2">
                {techs.filter(t => t.category === 'backend').map(t => (
                  <span
                    key={t.name}
                    className="px-3.5 py-1.5 text-xs font-sans tracking-wide text-white/80 border border-white/10 bg-white/[0.01] hover:border-[#8B5CF6]/50 hover:text-[#8B5CF6] hover:shadow-[0_0_15px_rgba(139,92,246,0.12)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                  >
                    {t.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Tools Category */}
            <div>
              <span className="text-[10px] font-mono tracking-widest text-[#00FF87]/50 uppercase block mb-2.5">// Developer Tools & AI Velocity</span>
              <div className="flex flex-wrap gap-2">
                {techs.filter(t => t.category === 'tool').map(t => (
                  <span
                    key={t.name}
                    className="px-3.5 py-1.5 text-xs font-sans tracking-wide text-white/80 border border-white/10 bg-white/[0.01] hover:border-[#00FF87]/50 hover:text-[#00FF87] hover:shadow-[0_0_15px_rgba(0,255,135,0.12)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                  >
                    {t.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
```
* Also remove the duplicate `Mobile Horizontal Marquees` block (`<div className="block md:hidden w-full overflow-hidden...`) entirely.

- [ ] **Step 4: Update Timeline Tree responsive layout classes**

In the Timeline container of `TechStack.tsx`, change `md` breakpoint styling rules to `lg`:
- Spine container:
  ```tsx
  <div className="absolute left-6 lg:left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-white/5 z-0">
  ```
- Center Node Point:
  ```tsx
  <div 
    className="absolute left-6 lg:left-1/2 -translate-x-1/2 top-8 w-4 h-4 rounded-full border bg-[#090A0F] z-20 transition-all duration-300 flex items-center justify-center"
  ```
- Main Card layout spacer & column offset:
  ```tsx
  <div 
    key={group.title}
    className="timeline-node-card relative flex w-full items-start justify-between lg:odd:flex-row-reverse will-change-transform-opacity"
  >
    {/* Left/Right Card spacer to push to correct side */}
    <div className="hidden lg:block w-[calc(50%-32px)]" />

    ...

    {/* Main Card */}
    <div className="relative w-[calc(100%-48px)] ml-12 lg:ml-0 lg:w-[calc(50%-32px)] group">
  ```

- [ ] **Step 5: Verify build compile**

Run: `npx tsc --noEmit`
Expected: Compile succeeds with zero errors.
