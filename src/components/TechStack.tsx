import { useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Code, 
  Cpu, 
  Lightning
} from '@phosphor-icons/react';

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

interface TechItem {
  name: string;
  category: 'frontend' | 'backend' | 'tool';
}

interface SkillGroup {
  title: string;
  subtitle: string;
  description: string;
  skills: string[];
  icon: any;
  color: string;
  glowClass: string;
  hoverBorder: string;
}

// Magnetic Hover Component using subtle linear spring offsets
function MagneticChip({ children, isActive }: { children: React.ReactNode; accent: string; isActive: boolean }) {
  const chipRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState({ x: 0, y: 0 });
  
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isActive) return;
    const chip = chipRef.current;
    if (!chip) return;
    
    const rect = chip.getBoundingClientRect();
    const chipCenterX = rect.left + rect.width / 2;
    const chipCenterY = rect.top + rect.height / 2;
    
    const dx = e.clientX - chipCenterX;
    const dy = e.clientY - chipCenterY;
    
    // Smooth magnetic scaling multiplier
    const strength = 0.22;
    const x = dx * strength;
    const y = dy * strength;
    
    const limitedX = Math.max(-8, Math.min(8, x));
    const limitedY = Math.max(-8, Math.min(8, y));
    
    setTransform({ x: limitedX, y: limitedY });
  };
  
  const handleMouseLeave = () => {
    setTransform({ x: 0, y: 0 });
  };

  useEffect(() => {
    if (!isActive) {
      setTransform({ x: 0, y: 0 });
    }
  }, [isActive]);
  
  return (
    <div
      ref={chipRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="transition-transform duration-300 ease-out"
      style={{ transform: `translate(${transform.x}px, ${transform.y}px)` }}
    >
      {children}
    </div>
  );
}

interface TechCategoryProps {
  title: string;
  category: 'frontend' | 'backend' | 'tool';
  accent: string;
  glowColor: string;
  techs: TechItem[];
  isActive: boolean;
}

// Cyberpunk-themed category container with mouse tracking glow
function TechCategory({ title, accent, glowColor, techs, isActive }: TechCategoryProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [glowPos, setGlowPos] = useState({ x: 0, y: 0, opacity: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isActive) return;
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setGlowPos({ x, y, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setGlowPos(prev => ({ ...prev, opacity: 0 }));
  };

  useEffect(() => {
    if (!isActive) {
      setGlowPos(prev => ({ ...prev, opacity: 0 }));
    }
  }, [isActive]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative p-6 border border-white/5 bg-[#0c0d13]/40 backdrop-blur-md overflow-hidden group transition-colors duration-500 hover:border-white/10 ${!isActive ? 'pointer-events-none' : ''}`}
      style={{
        clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))'
      }}
    >
      {/* Radial Hover Glow Backdrop */}
      <div
        className="absolute pointer-events-none transition-opacity duration-300 blur-2xl"
        style={{
          left: `${glowPos.x}px`,
          top: `${glowPos.y}px`,
          width: '180px',
          height: '180px',
          background: `radial-gradient(circle, ${glowColor}15 0%, transparent 70%)`,
          opacity: glowPos.opacity,
          transform: 'translate(-50%, -50%)',
        }}
      />
      <span className="text-[10px] font-mono tracking-widest uppercase block mb-3.5" style={{ color: `${accent}bb` }}>
        {title}
      </span>
      <div className="flex flex-wrap gap-2 relative z-10">
        {techs.map(t => (
          <MagneticChip key={t.name} accent={accent} isActive={isActive}>
            <span 
              className="px-3.5 py-1.5 text-xs font-sans tracking-wide text-white/80 border border-white/10 bg-white/[0.01] transition-all duration-300 cursor-pointer block"
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = accent;
                e.currentTarget.style.color = '#fff';
                e.currentTarget.style.boxShadow = `0 0 15px ${accent}20`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.color = 'rgba(255, 255, 255, 0.8)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {t.name}
            </span>
          </MagneticChip>
        ))}
      </div>
    </div>
  );
}

interface LetterParticle {
  char: string;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  vx: number;
  vy: number;
  opacity: number;
  targetOpacity: number;
}

function FluidTypographyCanvas({ activeTab }: { activeTab: 'ui' | 'code' }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, radius: 100 });
  const particlesRef = useRef<LetterParticle[]>([]);
  const activeTabRef = useRef(activeTab);

  // Keep activeTab reference fresh for loop
  useEffect(() => {
    activeTabRef.current = activeTab;
    
    // Trigger morph transition
    particlesRef.current.forEach(p => p.targetOpacity = 0);
    
    const timeout = setTimeout(() => {
      initParticles();
    }, 400);

    return () => clearTimeout(timeout);
  }, [activeTab]);

  const getWordsForTab = (tab: 'ui' | 'code') => {
    return tab === 'ui'
      ? ["FLUID MOTION", "INTERACTIVE UI", "ZERO LAG", "CREATIVE DEV"]
      : ["CLEAN CODEBASE", "TYPESCRIPT", "SCALABLE", "MODULAR"];
  };

  const initParticles = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    ctx.font = 'bold 28px sans-serif';
    
    const lines = getWordsForTab(activeTabRef.current);
    const lineHeight = 48;
    const totalHeight = lines.length * lineHeight;
    const topMargin = (height - totalHeight) / 2 + lineHeight / 2;

    const newParticles: LetterParticle[] = [];

    lines.forEach((line, lineIdx) => {
      const chars = line.split('');
      const totalLineWidth = ctx.measureText(line).width;
      let currentX = (width - totalLineWidth) / 2;
      const y = topMargin + lineIdx * lineHeight;

      chars.forEach((char) => {
        const charWidth = ctx.measureText(char).width;
        const targetX = currentX + charWidth / 2;
        
        // Spawn letters slightly offset for organic drift-in
        newParticles.push({
          char,
          x: targetX + (Math.random() - 0.5) * 40,
          y: y + (Math.random() - 0.5) * 40,
          targetX,
          targetY: y,
          vx: 0,
          vy: 0,
          opacity: 0,
          targetOpacity: 1,
        });

        currentX += charWidth;
      });
    });

    particlesRef.current = newParticles;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      initParticles();
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const handleMouseMove = (e: globalThis.MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    const animate = () => {
      if (!ctx || !canvas) return;
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      const themeColor = activeTabRef.current === 'ui' ? '#00F0FF' : '#8B5CF6';
      const friction = 0.82;
      const spring = 0.08;
      const repulsionRadius = 90;
      const repulsionStrength = 0.8;

      ctx.font = 'bold 28px sans-serif';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'center';

      particlesRef.current.forEach((p) => {
        // Mouse interaction
        const dx = p.x - mouseRef.current.x;
        const dy = p.y - mouseRef.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < repulsionRadius) {
          const force = (repulsionRadius - dist) / repulsionRadius;
          const angle = Math.atan2(p.y - mouseRef.current.y, p.x - mouseRef.current.x);
          p.vx += Math.cos(angle) * force * repulsionStrength * 4;
          p.vy += Math.sin(angle) * force * repulsionStrength * 4;
        }

        // Spring physics back to target
        const ax = (p.targetX - p.x) * spring;
        const ay = (p.targetY - p.y) * spring;

        p.vx = (p.vx + ax) * friction;
        p.vy = (p.vy + ay) * friction;

        p.x += p.vx;
        p.y += p.vy;

        // Smooth opacity transitions
        p.opacity += (p.targetOpacity - p.opacity) * 0.1;

        // Render settings
        ctx.save();
        if (dist < repulsionRadius) {
          const ratio = (repulsionRadius - dist) / repulsionRadius;
          ctx.shadowColor = themeColor;
          ctx.shadowBlur = 12 * ratio;
          ctx.fillStyle = themeColor;
        } else {
          ctx.shadowBlur = 0;
          ctx.fillStyle = `rgba(255, 255, 255, ${0.45 * p.opacity})`;
        }

        ctx.fillText(p.char, p.x, p.y);
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full block bg-[#0c0d13]/20 relative z-10" />;
}

export default function TechStack() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgTextRef = useRef<HTMLDivElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const [isActive, setIsActive] = useState(false);
  const [activeTab, setActiveTab] = useState<'ui' | 'code'>('ui');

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

  useEffect(() => {
    // 1. Highly Optimized Scroll Listener to Disable Hover During Scroll
    let scrollTimeout: number;
    const handleScroll = () => {
      if (containerRef.current) {
        containerRef.current.classList.add('is-scrolling');
      }
      window.clearTimeout(scrollTimeout);
      scrollTimeout = window.setTimeout(() => {
        if (containerRef.current) {
          containerRef.current.classList.remove('is-scrolling');
        }
      }, 120);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // 2. Performance Freezing Controller
    const isInView = { current: false };
    const isUserActive = { current: true };
    let activityTimeout: number;

    const updateActiveState = () => {
      const nextActive = isInView.current && isUserActive.current;
      setIsActive(nextActive);
    };

    const resetInactivityTimer = () => {
      isUserActive.current = true;
      updateActiveState();
      window.clearTimeout(activityTimeout);
      activityTimeout = window.setTimeout(() => {
        isUserActive.current = false;
        updateActiveState();
      }, 2000);
    };

    const handleMouseMoveGlobal = () => {
      resetInactivityTimer();
    };

    window.addEventListener('mousemove', handleMouseMoveGlobal, { passive: true });

    const observer = new IntersectionObserver(([entry]) => {
      isInView.current = entry.isIntersecting;
      updateActiveState();
    }, { threshold: 0.05 });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    // 3. GSAP Context
    const ctx = gsap.context(() => {
      // Zoom background giant text
      if (bgTextRef.current) {
        gsap.fromTo(bgTextRef.current,
          { scale: 0.75, y: 50, opacity: 0.01 },
          {
            scale: 1.35,
            y: -50,
            opacity: 0.05,
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            }
          }
        );
      }

      // Entrance scroll animation for title lines
      gsap.fromTo(['.p-title-line-1', '.p-title-line-2', '.p-title-line-3'],
        { yPercent: 120, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 1.1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.p-title-line-1',
            start: 'top 95%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Timeline spine & glow tracker animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.timeline-container',
          start: 'top 70%',
          end: 'bottom 80%',
          scrub: 0.5,
        }
      });

      tl.fromTo(spineRef.current, 
        { scaleY: 0 }, 
        { scaleY: 1, ease: 'none' }, 
        0
      ).fromTo(glowRef.current,
        { top: '0%' },
        { top: '100%', ease: 'none' },
        0
      );

      // Stagger fade/slide-in for timeline nodes
      gsap.utils.toArray('.timeline-node-card').forEach((node: any, idx) => {
        const isLeft = idx % 2 === 0;
        gsap.fromTo(node,
          { 
            opacity: 0, 
            x: isLeft ? -40 : 40,
            scale: 0.98
          },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: node,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            }
          }
        );
      });

      // Background ambient glows animation
      gsap.to('.tech-bg-glow', {
        scale: 1.15,
        opacity: 0.25,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      });
    }, containerRef);

    return () => {
      ctx.revert();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMoveGlobal);
      window.clearTimeout(scrollTimeout);
      window.clearTimeout(activityTimeout);
      observer.disconnect();
    };
  }, []);

  // 4. Letter Flickering Loop (controlled by active/viewport/inactivity state)
  useEffect(() => {
    let flickerInterval: number;
    if (isActive) {
      flickerInterval = window.setInterval(() => {
        const chars = document.querySelectorAll('.p-title-char-2');
        if (chars.length > 0) {
          const count = Math.random() > 0.5 ? 2 : 1;
          for (let i = 0; i < count; i++) {
            const randIdx = Math.floor(Math.random() * chars.length);
            const charEl = chars[randIdx] as HTMLElement;
            if (charEl && charEl.textContent !== '\u00A0' && charEl.textContent !== ' ') {
              gsap.fromTo(charEl,
                { color: '#00F0FF', textShadow: '0 0 8px rgba(0,240,255,0.8)', WebkitTextStroke: '1.5px #00F0FF', scale: 1.08 },
                { color: 'transparent', textShadow: 'none', WebkitTextStroke: '1.5px rgba(255, 255, 255, 0.2)', scale: 1, duration: 0.45 }
              );
            }
          }
        }
      }, 500);
    }
    return () => {
      window.clearInterval(flickerInterval);
    };
  }, [isActive]);

  const CLIP_PATH_STYLE = {
    clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))'
  };

  return (
    <section 
      id="tech" 
      ref={containerRef}
      className="w-full relative bg-[#090A0F] py-32 px-6 md:px-12 overflow-hidden border-t border-white/5"
    >
      {/* Ambient Glows */}
      <div className="tech-bg-glow absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,_rgba(0,240,255,0.06)_0%,_transparent_75%)] blur-3xl pointer-events-none opacity-20 transition-all duration-1000"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,_rgba(139,92,246,0.06)_0%,_transparent_75%)] blur-3xl pointer-events-none"></div>

      {/* Giant Parallax Background Text */}
      <div 
        ref={bgTextRef}
        className="absolute right-[-5%] top-[8%] font-display text-[16vw] font-black text-transparent select-none pointer-events-none opacity-5 tracking-tighter z-0 will-change-transform"
        style={{ WebkitTextStroke: '1.2px rgba(255, 255, 255, 0.45)' }}
      >
        ENGINE
      </div>

      <div className="w-full max-w-6xl mx-auto relative z-10 flex flex-col gap-24">
        {/* Section Header */}
        <div className="flex items-center gap-4">
          <span className="font-sans text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-[#00F0FF]">
            02 / TECHNICAL SKILLS
          </span>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-[#00F0FF]/30 to-transparent"></div>
        </div>

        {/* Layout: Rebalanced Title & Tech Grid */}
        <div className="relative w-full min-h-[150px] lg:min-h-[250px] flex flex-col lg:flex-row lg:items-start lg:justify-between gap-12">
          {/* Headline - Spans full width, layered above background elements */}
          <h3 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold uppercase leading-[0.9] text-white tracking-tight max-w-2xl z-20 flex flex-col gap-1">
            <span className="relative block overflow-hidden">
              <span className="p-title-line-1 block font-black text-white">THE ENGINE</span>
            </span>
            <span className="relative block overflow-hidden">
              <span className="p-title-line-2 block text-transparent">
                {"BEHIND THE".split("").map((char, index) => (
                  <span
                    key={index}
                    className="p-title-char-2 inline-block transition-all duration-300"
                    style={{ WebkitTextStroke: '1.5px rgba(255, 255, 255, 0.2)' }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </span>
                ))}
              </span>
            </span>
            <span className="relative block overflow-hidden">
              <span className={`p-title-line-3 block bg-gradient-to-r from-[#00F0FF] via-[#8B5CF6] to-[#00FF87] bg-clip-text text-transparent ${isActive ? 'animate-gradient-shift' : ''}`}>
                EXPERIENCE
              </span>
            </span>
          </h3>

          {/* Tech Grid - Desktop (aligned right) & Mobile (stacked) */}
          <div className="w-full lg:w-[48%] flex flex-col gap-6 z-20 text-left">
            <TechCategory
              title="// Frontend & Creative Motion"
              category="frontend"
              accent="#00F0FF"
              glowColor="#00F0FF"
              techs={techs.filter(t => t.category === 'frontend')}
              isActive={isActive}
            />

            <TechCategory
              title="// Backend & API Architecture"
              category="backend"
              accent="#8B5CF6"
              glowColor="#8B5CF6"
              techs={techs.filter(t => t.category === 'backend')}
              isActive={isActive}
            />

            <TechCategory
              title="// Developer Tools & AI Velocity"
              category="tool"
              accent="#00FF87"
              glowColor="#00FF87"
              techs={techs.filter(t => t.category === 'tool')}
              isActive={isActive}
            />
          </div>
        </div>

        {/* Interactive Sandbox Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch z-20 border-t border-white/5 pt-12 text-left">
          {/* Left Side: Philosophy & Interactive Triggers (Col Span 5) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-4">
              <span className="font-mono text-[10px] tracking-widest text-[#00F0FF] uppercase block opacity-80">// CORE PHILOSOPHY</span>
              <p className="font-sans text-sm md:text-base text-white/60 font-light leading-relaxed max-w-md">
                A modern, focused development stack designed to build responsive, interactive, and user-friendly interfaces. I focus on writing structured code and implementing seamless user flows.
              </p>
            </div>

            {/* Interactive Trigger Tabs */}
            <div className="flex flex-col gap-4">
              {/* Interactive UI Tab Button */}
              <button
                onClick={() => setActiveTab('ui')}
                onMouseEnter={() => setActiveTab('ui')}
                className={`p-4 text-left transition-all duration-300 border backdrop-blur-md rounded-none group flex gap-4 items-start ${
                  activeTab === 'ui'
                    ? 'bg-[#00F0FF]/5 border-[#00F0FF]/30 shadow-[0_0_15px_rgba(0,240,255,0.05)]'
                    : 'bg-transparent border-white/5 hover:border-white/20'
                }`}
                style={{
                  clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))'
                }}
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-300 ${
                  activeTab === 'ui' ? 'bg-[#00F0FF]/15 text-[#00F0FF]' : 'bg-white/5 text-white/50'
                }`}>
                  <Lightning size={20} className={activeTab === 'ui' ? 'animate-pulse' : ''} />
                </div>
                <div className="flex flex-col gap-1">
                  <h5 className={`font-display text-sm uppercase font-semibold transition-colors duration-300 ${
                    activeTab === 'ui' ? 'text-[#00F0FF]' : 'text-white'
                  }`}>Interactive UI</h5>
                  <p className="font-sans text-xs text-white/40 leading-normal">Focusing on smooth transitions and engaging web interactions.</p>
                </div>
              </button>

              {/* Clean Codebase Tab Button */}
              <button
                onClick={() => setActiveTab('code')}
                onMouseEnter={() => setActiveTab('code')}
                className={`p-4 text-left transition-all duration-300 border backdrop-blur-md rounded-none group flex gap-4 items-start ${
                  activeTab === 'code'
                    ? 'bg-[#8B5CF6]/5 border-[#8B5CF6]/30 shadow-[0_0_15px_rgba(139,92,246,0.05)]'
                    : 'bg-transparent border-white/5 hover:border-white/20'
                }`}
                style={{
                  clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))'
                }}
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-300 ${
                  activeTab === 'code' ? 'bg-[#8B5CF6]/15 text-[#8B5CF6]' : 'bg-white/5 text-white/50'
                }`}>
                  <Cpu size={20} />
                </div>
                <div className="flex flex-col gap-1">
                  <h5 className={`font-display text-sm uppercase font-semibold transition-colors duration-300 ${
                    activeTab === 'code' ? 'text-[#8B5CF6]' : 'text-white'
                  }`}>Clean Codebase</h5>
                  <p className="font-sans text-xs text-white/40 leading-normal">Writing structured, modular, and readable code using React and TypeScript.</p>
                </div>
              </button>
            </div>
          </div>

          {/* Right Side: Interactive Sandbox Console (Col Span 7) */}
          <div className="lg:col-span-7 flex flex-col h-[380px] relative border border-white/5 bg-[#0c0d13]/30 backdrop-blur-md overflow-hidden group">
            {/* Custom cyberpunk polygon clip path matching the container theme */}
            <div className="absolute inset-0 z-0 pointer-events-none border border-white/5" style={{
              clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))'
            }} />
            
            {/* IDE Window Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-[#08090d]/60 relative z-20 shrink-0">
              {/* macOS Window Controls */}
              <div className="flex gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]/60" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]/60" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]/60" />
              </div>
              
              {/* Window Title */}
              <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">
                {activeTab === 'ui' ? 'Interactive_Fluid' : 'Clean_Architecture'}
              </span>

              {/* Status Indicator */}
              <div className="flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full animate-ping ${activeTab === 'ui' ? 'bg-[#00F0FF]' : 'bg-[#8B5CF6]'}`} />
                <span className="text-[8px] font-mono text-white/30 tracking-wider">LIVE</span>
              </div>
            </div>

            {/* Sandbox content area */}
            <div className="flex-1 relative overflow-hidden bg-[#0c0d13]/20">
              <FluidTypographyCanvas activeTab={activeTab} />
            </div>
          </div>
        </div>

        {/* Timeline Tree Component */}
        <div className="timeline-container relative w-full mt-8 py-12">
          {/* Vertical spine container */}
          <div className="absolute left-6 lg:left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-white/5 z-0">
            {/* Scale-animated spine */}
            <div 
              ref={spineRef}
              className="absolute top-0 bottom-0 left-0 right-0 origin-top bg-gradient-to-b from-[#00F0FF] via-[#8B5CF6] to-[#00FF87] will-change-transform"
            />
            {/* Glow tracker indicator */}
            <div 
              ref={glowRef}
              className="absolute -left-[5px] w-3 h-3 rounded-full bg-[#00F0FF] shadow-[0_0_12px_#00F0FF] will-change-[top] -translate-y-1/2"
            />
          </div>

          {/* Cards Stack */}
          <div className="relative z-10 flex flex-col gap-16 w-full">
            {skillGroups.map((group) => {
              const IconComp = group.icon;

              return (
                <div 
                  key={group.title}
                  className="timeline-node-card relative flex w-full items-start justify-between lg:odd:flex-row-reverse will-change-transform-opacity"
                >
                  {/* Left/Right Card spacer to push to correct side */}
                  <div className="hidden lg:block w-[calc(50%-32px)]" />

                  {/* Center Node Point */}
                  <div 
                    className="absolute left-6 lg:left-1/2 -translate-x-1/2 top-8 w-4 h-4 rounded-full border bg-[#090A0F] z-20 transition-all duration-300 flex items-center justify-center"
                    style={{ 
                      borderColor: group.color, 
                      boxShadow: `0 0 10px ${group.color}40` 
                    }}
                  >
                    <div 
                      className="w-1.5 h-1.5 rounded-full" 
                      style={{ backgroundColor: group.color }}
                    />
                  </div>

                  {/* Main Card */}
                  <div className="relative w-[calc(100%-48px)] ml-12 lg:ml-0 lg:w-[calc(50%-32px)] group text-left">
                    <div 
                      className={`relative p-[1px] bg-white/5 transition-all duration-500 rounded-none overflow-hidden ${group.hoverBorder}`}
                      style={{
                        ...CLIP_PATH_STYLE,
                        backgroundImage: `linear-gradient(to bottom right, rgba(255,255,255,0.05), rgba(255,255,255,0.01))`
                      }}
                    >
                      {/* Internal Card Content */}
                      <div 
                        className="relative bg-[#0c0d13]/95 backdrop-blur-xl p-8 flex flex-col gap-6"
                        style={CLIP_PATH_STYLE}
                      >
                        {/* Corner ambient blur glow */}
                        <div 
                          className="absolute -top-16 -right-16 w-32 h-32 rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-all duration-700 pointer-events-none"
                          style={{ backgroundColor: group.color }}
                        />

                        {/* Card Header */}
                        <div className="flex items-center justify-between border-b border-white/5 pb-4">
                          <div>
                            <span 
                              className="font-sans text-[10px] uppercase font-bold tracking-wider"
                              style={{ color: group.color }}
                            >
                              {group.subtitle}
                            </span>
                            <h4 className="font-display text-xl uppercase font-bold text-white tracking-tight mt-1">
                              {group.title}
                            </h4>
                          </div>
                          <div 
                            className="w-10 h-10 rounded-lg flex items-center justify-center border transition-all duration-500"
                            style={{ 
                              backgroundColor: `${group.color}08`, 
                              borderColor: `${group.color}20`,
                              boxShadow: `inset 0 0 8px ${group.color}05`
                            }}
                          >
                            <IconComp size={22} style={{ color: group.color }} />
                          </div>
                        </div>

                        {/* Card Description */}
                        <p className="font-sans text-xs md:text-sm text-white/55 leading-relaxed font-light">
                          {group.description}
                        </p>

                        {/* Skills Badges */}
                        <div className="flex flex-wrap gap-2 mt-2">
                          {group.skills.map((skill) => (
                            <span 
                              key={skill}
                              className="px-3 py-1 text-[10px] font-sans text-white/40 border border-white/5 bg-white/[0.01] hover:border-white/10 hover:text-white/70 transition-colors duration-300"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* CSS Keyframes & Scroll Interactivity Tweaks */}
      <style>{`
        /* Avoid hover calculation triggers when scrolling to ensure smooth 60fps */
        .is-scrolling .pointer-events-auto {
          pointer-events: none !important;
        }

        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient-shift {
          background-size: 200% auto;
          animation: gradientShift 5s linear infinite;
        }
      `}</style>
    </section>
  );
}
