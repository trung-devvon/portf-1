import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GithubLogo, ArrowSquareOut } from '@phosphor-icons/react';

gsap.registerPlugin(ScrollTrigger);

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

// ── Cyberpunk Frame ────────────────────────────────────────────────────────────
function Frame({ children, accent }: { children: React.ReactNode; accent: string }) {
  return (
    <div
      className="relative w-full h-full border border-white/[0.12]"
      style={{ boxShadow: `0 32px 80px rgba(0,0,0,0.9), inset 0 0 0 0.5px ${accent}10` }}
    >
      <span className="absolute top-0 left-0 w-6 h-px block" style={{ background: accent }} />
      <span className="absolute top-0 left-0 w-px h-6 block" style={{ background: accent }} />
      <span className="absolute top-0 right-0 w-6 h-px block" style={{ background: accent }} />
      <span className="absolute top-0 right-0 w-px h-6 block" style={{ background: accent }} />
      <span className="absolute bottom-0 left-0 w-6 h-px block" style={{ background: accent }} />
      <span className="absolute bottom-0 left-0 w-px h-6 block" style={{ background: accent }} />
      <span className="absolute bottom-0 right-0 w-6 h-px block" style={{ background: accent }} />
      <span className="absolute bottom-0 right-0 w-px h-6 block" style={{ background: accent }} />
      <span
        className="absolute top-0 left-6 right-6 h-px opacity-30 pointer-events-none"
        style={{ background: `linear-gradient(90deg,transparent,${accent},transparent)` }}
      />
      <div className="w-full h-full overflow-hidden border border-white/[0.04] bg-black/60">
        {children}
      </div>
    </div>
  );
}

// ── Per-word subtitle with 4-direction clipPath reveals ────────────────────────
const CLIP_DIRS = [
  'inset(0 100% 0 0)',   // left → right
  'inset(100% 0 0 0)',   // top → bottom
  'inset(0 0 0 100%)',   // right → left
  'inset(0 0 100% 0)',   // bottom → top
];

function SubtitleWords({
  words,
  pfx,
  accent,
}: {
  words: Project['subtitleWords'];
  pfx: string;
  accent: string;
}) {
  return (
    <div className="flex flex-wrap gap-x-[0.35em] gap-y-1 items-baseline">
      {words.map(({ word, accent: isAccent, italic }, i) => (
        <span
          key={i}
          className={`${pfx}-sub-word inline-block font-display font-bold uppercase tracking-tight`}
          style={{
            fontSize: 'clamp(0.95rem, 2vw, 1.8rem)',
            clipPath: CLIP_DIRS[i % 4],
            color: isAccent ? accent : 'rgba(255,255,255,0.85)',
            fontStyle: italic ? 'italic' : undefined,
            lineHeight: 1.15,
          }}
        >
          {word}
        </span>
      ))}
    </div>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────────
export default function ProjectsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const p1Ref = useRef<HTMLDivElement>(null);
  const p2Ref = useRef<HTMLDivElement>(null);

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
        }, undefined, 2.0);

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
        }, undefined, 2.0);
      });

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
        textTl1.fromTo('.p1-desc', { opacity: 0, y: 10 }, { opacity: 1, y: 0, ease: 'power2.out', duration: 0.7 }, '<+=0.1');
        textTl1.fromTo('.p1-badge', { opacity: 0, y: 6 }, { opacity: 1, y: 0, stagger: 0.03, ease: 'power2.out', duration: 0.35 }, '<+=0.1');
        textTl1.fromTo('.p1-btns', { opacity: 0, y: 8 }, { opacity: 1, y: 0, ease: 'power2.out', duration: 0.4 }, '<+=0.08');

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
        textTl2.fromTo('.p2-desc', { opacity: 0, y: 10 }, { opacity: 1, y: 0, ease: 'power2.out', duration: 0.7 }, '<+=0.1');
        textTl2.fromTo('.p2-badge', { opacity: 0, y: 6 }, { opacity: 1, y: 0, stagger: 0.03, ease: 'power2.out', duration: 0.35 }, '<+=0.1');
        textTl2.fromTo('.p2-btns', { opacity: 0, y: 8 }, { opacity: 1, y: 0, ease: 'power2.out', duration: 0.4 }, '<+=0.08');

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

  // ── Description panel ─────────────────────────────────────────────────────────
  const DescPanel = ({ p, pfx }: { p: Project; pfx: 'p1' | 'p2' }) => (
    <div className={`${pfx}-panel opacity-0 flex flex-col`}>
      <div className="mb-4 pb-3 border-b border-white/[0.07]">
        <SubtitleWords words={p.subtitleWords} pfx={pfx} accent={p.accent} />
      </div>

      <p className={`${pfx}-desc opacity-0 font-sans text-xs md:text-sm text-white/55 font-light leading-relaxed mb-4`}>
        {p.description}
      </p>

      {/* Structured Key Highlights */}
      <ul className="flex flex-col gap-3.5 pb-4 mb-4 border-b border-white/[0.07] text-left">
        {p.highlights.map((h, i) => (
          <li key={i} className="flex items-start gap-2.5">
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
          onClick={(e) => e.preventDefault()}
          className="flex items-center gap-2 px-4 py-2.5 text-[11px] font-mono tracking-widest uppercase border border-white/10 text-white/45 hover:border-white/30 hover:text-white transition-all duration-300 bg-white/[0.02] cursor-pointer"
        >
          <GithubLogo size={13} />
          GitHub
        </a>
        <a
          onClick={(e) => e.preventDefault()}
          className="flex items-center gap-2 px-4 py-2.5 text-[11px] font-mono tracking-widest uppercase border text-white/70 hover:text-white transition-all duration-300 cursor-pointer"
          style={{ borderColor: `${p.accent}40`, background: `${p.accent}0c` }}
        >
          <ArrowSquareOut size={13} />
          Live Demo
        </a>
      </div>
    </div>
  );

  // ── JSX ───────────────────────────────────────────────────────────────────────
  return (
    <section id="work" ref={sectionRef} className="relative w-full bg-[#090A0F] overflow-hidden">

      {/* Section header */}
      <div className="px-6 md:px-12 pt-24 pb-16 max-w-6xl mx-auto relative z-20">
        <div className="flex items-center gap-4">
          <span className="font-sans text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-[#00F0FF] whitespace-nowrap">
            03 / SELECTED WORKS
          </span>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-[#00F0FF]/30 to-transparent" />
        </div>
      </div>

      {/* ═════════════════════════════════════════
          PROJECT 1 ─ CV BUILDER
      ═════════════════════════════════════════ */}
      <div ref={p1Ref} className="relative h-auto lg:h-[180vh] w-full py-16 lg:py-0">
        <div className="absolute inset-0 bg-gradient-to-tr from-[#00F0FF]/5 to-transparent blur-3xl opacity-35 pointer-events-none z-0" />
        <div
          className="proj-num-1 absolute bottom-[-8%] right-[-4%] font-display font-black text-transparent select-none pointer-events-none z-0 leading-none lg:block hidden"
          style={{ fontSize: 'clamp(14rem, 40vw, 50rem)', WebkitTextStroke: '1px rgba(0,240,255,0.035)' }}
        >
          01
        </div>

        <div className="relative w-full h-auto lg:sticky lg:top-0 lg:h-screen lg:overflow-hidden lg:z-10 flex items-center">

          {/* Big overlay title (desktop only) */}
          <div className="p1-overlay absolute inset-0 z-40 flex flex-col items-center justify-center pointer-events-none lg:flex hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_50%,transparent_35%,rgba(9,10,15,0.78)_100%)]" />
            <h3
              className="relative font-display font-black uppercase text-center leading-[0.88] tracking-tighter text-white"
              style={{ fontSize: 'clamp(3.5rem, 10.5vw, 12rem)', textShadow: '0 0 140px rgba(0,240,255,0.1)' }}
            >
              CV<br />BUILDER
            </h3>
            <div className="relative mt-8 flex items-center gap-5 opacity-50">
              <div className="h-px w-14" style={{ background: `linear-gradient(90deg, transparent, #00F0FF)` }} />
              <span className="font-mono text-[10px] tracking-[0.38em] text-white/55 uppercase">
                scroll to explore
              </span>
              <div className="h-px w-14" style={{ background: `linear-gradient(90deg, #00F0FF, transparent)` }} />
            </div>
          </div>

          {/* Centered layout container */}
          <div className="relative w-full max-w-6xl mx-auto px-6 md:px-12 flex flex-col gap-10 lg:block lg:h-full">

             {/* LEFT/TOP: title + image */}
            <div className="relative w-full flex flex-col gap-4 lg:absolute lg:top-1/2 lg:-translate-y-[55%] lg:left-0 lg:w-[48%]">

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

              {/* Image frame */}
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

            {/* RIGHT/BOTTOM: description */}
            <div
              className="relative w-full lg:absolute lg:top-1/2 lg:right-0 lg:w-[44%] lg:-translate-y-1/2"
            >
              <DescPanel p={projects[0]} pfx="p1" />
            </div>
          </div>
        </div>
      </div>

      {/* ═════════════════════════════════════════
          PROJECT 2 ─ LODGING
      ═════════════════════════════════════════ */}
      <div ref={p2Ref} className="relative h-auto lg:h-[180vh] w-full py-16 lg:py-0 border-t border-white/[0.04]">
        <div className="absolute inset-0 bg-gradient-to-tl from-[#10B981]/5 to-transparent blur-3xl opacity-35 pointer-events-none z-0" />
        <div
          className="proj-num-2 absolute bottom-[-8%] left-[-4%] font-display font-black text-transparent select-none pointer-events-none z-0 leading-none lg:block hidden"
          style={{ fontSize: 'clamp(14rem, 40vw, 50rem)', WebkitTextStroke: '1px rgba(16,185,129,0.035)' }}
        >
          02
        </div>

        <div className="relative w-full h-auto lg:sticky lg:top-0 lg:h-screen lg:overflow-hidden lg:z-10 flex items-center">

          {/* Big overlay title (desktop only) */}
          <div className="p2-overlay absolute inset-0 z-40 flex flex-col items-center justify-center pointer-events-none lg:flex hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_50%,transparent_35%,rgba(9,10,15,0.78)_100%)]" />
            <h3
              className="relative font-display font-black uppercase text-center leading-[0.88] tracking-tighter text-white"
              style={{ fontSize: 'clamp(3.5rem, 10.5vw, 12rem)', textShadow: '0 0 140px rgba(16,185,129,0.1)' }}
            >
              LODGING
            </h3>
            <div className="relative mt-8 flex items-center gap-5 opacity-50">
              <div className="h-px w-14" style={{ background: `linear-gradient(90deg, transparent, #10B981)` }} />
              <span className="font-mono text-[10px] tracking-[0.38em] text-white/55 uppercase">
                scroll to explore
              </span>
              <div className="h-px w-14" style={{ background: `linear-gradient(90deg, #10B981, transparent)` }} />
            </div>
          </div>

          <div className="relative w-full max-w-6xl mx-auto px-6 md:px-12 flex flex-col gap-10 lg:block lg:h-full">

             {/* RIGHT/TOP: title + image (rendered above description on mobile/tablet) */}
            <div className="relative w-full flex flex-col gap-4 lg:absolute lg:top-1/2 lg:-translate-y-[55%] lg:right-0 lg:w-[48%]">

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

            {/* LEFT/BOTTOM: description (rendered below image on mobile/tablet) */}
            <div
              className="relative w-full lg:absolute lg:top-1/2 lg:left-0 lg:w-[44%] lg:-translate-y-1/2"
            >
              <DescPanel p={projects[1]} pfx="p2" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
