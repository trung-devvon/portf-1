import { useState, useEffect } from 'react';
import SmoothScroll from './components/SmoothScroll';
import IntroLoader from './components/IntroLoader';
import AboutSection from './components/AboutSection';
import AboutAsciiSection from './components/AboutAsciiSection';
import GlitchLogo from './components/GlitchLogo';
import ProjectsSection from './components/ProjectsSection';
import TechStack from './components/TechStack';
import ContactSection from './components/ContactSection';
import MenuOverlay from './components/MenuOverlay';
import { ArrowDown } from '@phosphor-icons/react';
import gsap from 'gsap';

function App() {
  const [loadingComplete, setLoadingComplete] = useState(false);

  useEffect(() => {
    // Global mouse tracking for Spotlight Hover and Background light effects
    const handleMouseMove = (e: MouseEvent) => {
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    if (!loadingComplete) return;

    // GSAP ScrollTrigger for Hero Zoom, Parallax & Golden Label Effects
    const ctx = gsap.context(() => {
      // Zoom & Fade main title to background
      gsap.to('.hero-title', {
        scale: 2.2,
        opacity: 0.02,
        y: -80,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });

      // Quick fade & slide up for helper elements
      gsap.to('.hero-fade-out', {
        opacity: 0,
        y: -120,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: '50% top',
          scrub: true,
        }
      });

      // Set initial state for golden explore label
      gsap.set('.fixed-explore-label', { x: -50, opacity: 0 });

      // Fade & slide in the golden explore label when entering About section
      gsap.to('.fixed-explore-label', {
        x: 0,
        opacity: 1,
        ease: 'power1.out',
        scrollTrigger: {
          trigger: '#about',
          start: 'top 80%',
          end: 'top 50%',
          scrub: 1,
        }
      });
    });

    return () => ctx.revert();
  }, [loadingComplete]);

  return (
    <>
      <IntroLoader onComplete={() => setLoadingComplete(true)} />
      
      {loadingComplete && (
        <>
          {/* Creative Morphing Slime Menu */}
          <MenuOverlay />
          
          <SmoothScroll>
            <main className="min-h-screen w-full relative bg-[#090A0F] text-[#F8FAFC]">
              
              {/* Logo - Custom Styled 'trung dev' Glitch Logo */}
              <GlitchLogo />

              {/* Sticky Golden Explore Label (revealed from About section onwards) */}
              <div className="fixed-explore-label fixed left-8 top-1/2 -translate-y-1/2 z-40 opacity-0 pointer-events-none hidden md:block">
                <div className="flex items-center gap-4 -rotate-90 origin-left translate-x-3 relative">
                  {/* Layer 1: Spin outer circle border */}
                  <div className="absolute -inset-4 rounded-full border border-amber-500/10 bg-amber-500/[0.01] animate-[spin_20s_linear_infinite] pointer-events-none"></div>
                  {/* Layer 2: Skewed back box */}
                  <div className="absolute inset-0.5 rounded-tl-2xl rounded-br-2xl border border-amber-500/20 bg-amber-600/[0.02] skew-x-3 pointer-events-none"></div>
                  {/* Layer 3: Rotated outer thin border */}
                  <div className="absolute -inset-2 rounded-tl-xl rounded-br-xl border border-dashed border-amber-400/10 rotate-2 pointer-events-none"></div>

                  {/* Main Label Card (Glass panel with custom border shape) */}
                  <div className="relative px-6 py-3 rounded-tl-2xl rounded-br-2xl rounded-tr-md rounded-bl-md border border-amber-400/50 bg-gradient-to-r from-amber-500/15 via-amber-600/5 to-transparent backdrop-blur-md shadow-[0_0_25px_rgba(245,158,11,0.15)] flex items-center gap-3 group hover:border-amber-400 hover:shadow-[0_0_35px_rgba(245,158,11,0.35)] transition-all duration-500">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 absolute"></span>
                    <span className="font-sans text-[10px] md:text-xs font-black uppercase tracking-[0.25em] text-amber-300 group-hover:text-amber-100 transition-colors">
                      SCROLL TO EXPLORE
                    </span>
                  </div>
                  <div className="w-16 h-[1px] bg-gradient-to-r from-amber-400/30 to-transparent"></div>
                </div>
              </div>
              
              {/* Hero Section */}
              <section className="hero-section sticky top-0 h-screen w-full flex flex-col justify-center items-center overflow-hidden px-6 md:px-12 bg-[#090A0F] z-10">
                {/* Dynamic ambient mouse-tracking light background */}
                <div 
                  className="absolute inset-0 z-0 opacity-40 pointer-events-none transition-all duration-200"
                  style={{
                    background: 'radial-gradient(800px circle at var(--mouse-x) var(--mouse-y), rgba(139,92,246,0.12) 0%, rgba(0,240,255,0.03) 40%, transparent 70%)'
                  }}
                ></div>
                
                {/* Fine mesh grid lines for space/cyber tech feel */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none z-0"></div>

                <div className="z-10 text-center flex flex-col items-center select-none max-w-5xl mt-12">
                  {/* Visual Label */}
                  <span className="hero-fade-out font-sans text-xs md:text-sm font-semibold uppercase tracking-[0.25em] text-[#00F0FF] mb-8 animate-pulse">
                    TRUNG DEV // INTERACTIVE SPACE
                  </span>

                  {/* Main Hero Title - Zoom & Outline Text style */}
                  <h1 className="hero-title font-display text-[12vw] font-bold uppercase leading-[0.8] tracking-tighter text-white select-none">
                    <span className="block drop-shadow-[0_0_80px_rgba(139,92,246,0.1)]">CREATIVE</span>
                    <span className="block text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.25)] hover:[-webkit-text-stroke:1px_#00F0FF] hover:drop-shadow-[0_0_30px_rgba(0,240,255,0.2)] transition-all duration-500 cursor-default">DEVELOPER</span>
                  </h1>
                  
                  <p className="hero-fade-out mt-10 max-w-xl font-sans text-sm md:text-lg text-white/60 font-light leading-relaxed">
                    Crafting next-generation digital experiences. Specializing in high-end aesthetics, fluid motion, and zero-lag performance.
                  </p>
                  
                  {/* Call to action */}
                  <a 
                    href="#about"
                    className="hero-fade-out mt-12 p-1 rounded-full spotlight-hover glass-panel cursor-pointer inline-block group"
                  >
                    <div className="px-8 py-4 rounded-full bg-black/40 group-hover:bg-[#00F0FF] group-hover:text-black transition-all duration-300 font-sans text-xs md:text-sm uppercase tracking-widest text-[#00F0FF] font-semibold flex items-center gap-2">
                      Enter My Universe
                      <ArrowDown size={14} className="group-hover:translate-y-1 transition-transform duration-300" />
                    </div>
                  </a>
                </div>

                {/* Bottom indicators */}
                <div className="absolute bottom-10 left-6 right-6 md:left-12 md:right-12 z-10 flex justify-between items-center font-sans text-[10px] tracking-widest text-white/30 hero-fade-out">
                  <span>SCROLL TO EXPLORE</span>
                  <span>BASED IN VIETNAM</span>
                </div>
              </section>
              
              {/* About Section */}
              <div className="relative z-20 bg-[#090A0F]">
                <AboutSection />
              </div>

              {/* Interactive ASCII Avatar Section */}
              <div className="relative z-20 bg-[#090A0F]">
                <AboutAsciiSection />
              </div>

              {/* Tech Stack Section */}
              <div className="relative z-20 bg-[#090A0F]">
                <TechStack />
              </div>

              {/* Projects Section */}
              <div className="relative z-20 bg-[#090A0F]">
                <ProjectsSection />
              </div>

              {/* Contact Section */}
              <div className="relative z-20 bg-[#090A0F]">
                <ContactSection />
              </div>
              
            </main>
          </SmoothScroll>
        </>
      )}
    </>
  );
}

export default App;
