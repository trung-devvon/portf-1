import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import AsciiAvatar from './AsciiAvatar';

export default function AboutAsciiSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftTextRef = useRef<HTMLDivElement>(null);
  const rightTextRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const leftWords = leftTextRef.current?.querySelectorAll('.left-word');
    const rightWords = rightTextRef.current?.querySelectorAll('.right-word');
    const centerEl = centerRef.current;

    if (!leftWords || !rightWords || !centerEl) return;

    const ctx = gsap.context(() => {
      // Stagger reveal Name on the left column
      gsap.fromTo(
        leftWords,
        {
          x: -60,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
            end: 'top 35%',
            scrub: 1.2,
          },
        }
      );

      // Stagger reveal Role on the right column
      gsap.fromTo(
        rightWords,
        {
          x: 60,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
            end: 'top 35%',
            scrub: 1.2,
          },
        }
      );

      // Pop and scale in the Center ASCII Avatar
      gsap.fromTo(
        centerEl,
        {
          scale: 0.85,
          opacity: 0,
        },
        {
          scale: 1,
          opacity: 1,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
            end: 'top 35%',
            scrub: 1.2,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="about-ascii"
      className="min-h-screen w-full relative flex flex-col justify-center items-center py-24 px-6 md:px-12 overflow-hidden bg-[#090A0F]"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,_rgba(0,240,255,0.06)_0%,_transparent_75%)] blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/3 right-1/4 translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,_rgba(139,92,246,0.06)_0%,_transparent_75%)] blur-3xl pointer-events-none"></div>

      {/* Cyber mesh grid overlay (subtle) */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.005)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

      <div className="w-full max-w-6xl relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-10 xl:gap-16 items-center px-4 md:px-8">
        
        {/* Mobile-only Badge: Ordered 1st */}
        <div className="lg:hidden order-1 flex justify-center w-full select-none mb-2">
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00F0FF]/30 bg-[#090A0F]/90 text-[10px] font-mono tracking-[0.25em] text-[#00F0FF] shadow-[0_0_15px_rgba(0,240,255,0.1)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-pulse"></span>
            HI THERE, I AM
          </div>
        </div>

        {/* Left Column: Stacked Name */}
        <div
          ref={leftTextRef}
          className="lg:col-span-4 flex flex-col justify-center items-center lg:items-end text-center lg:text-right gap-3 order-2 lg:order-1 select-none w-full"
        >
          <h2 className="left-word font-display text-4xl md:text-6xl lg:text-[4.5rem] font-extrabold tracking-tighter uppercase text-white leading-[0.85]">
            NGUYỄN
          </h2>
          <h2 className="left-word font-display text-4xl md:text-6xl lg:text-[4.5rem] font-extrabold tracking-tighter uppercase text-white leading-[0.85]">
            ĐÌNH
          </h2>
          <h2 className="left-word font-display text-4xl md:text-6xl lg:text-[4.5rem] font-extrabold tracking-tighter uppercase text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.35)] hover:[-webkit-text-stroke:1px_#00F0FF] hover:drop-shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all duration-500 leading-[0.85] cursor-default">
            TRUNG
          </h2>
        </div>

        {/* Center Column: Interactive ASCII Avatar (Borderless & Minimal Frame) */}
        <div
          ref={centerRef}
          className="lg:col-span-4 flex justify-center items-center order-3 lg:order-2"
        >
          <div className="relative p-2 group">
            {/* "HI THERE, I AM" cyber-indicator badge (Desktop only) */}
            <div className="hidden lg:flex absolute -top-10 left-1/2 -translate-x-1/2 items-center gap-2 px-3 py-1 rounded-full border border-[#00F0FF]/30 bg-[#090A0F]/90 backdrop-blur-md text-[9px] font-mono tracking-[0.25em] text-[#00F0FF] select-none shadow-[0_0_15px_rgba(0,240,255,0.1)] z-20 transition-all duration-300 group-hover:border-[#00F0FF]/60 group-hover:shadow-[0_0_20px_rgba(0,240,255,0.2)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-pulse"></span>
              HI THERE, I AM
            </div>

            {/* Cyber Corner Brackets (Sits slightly outside) */}
            {/* Top-Left Bracket */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-white/20 group-hover:border-[#00F0FF] transition-all duration-500"></div>
            {/* Top-Right Bracket */}
            <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-white/20 group-hover:border-[#00F0FF] transition-all duration-500"></div>
            {/* Bottom-Left Bracket */}
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-white/20 group-hover:border-[#00F0FF] transition-all duration-500"></div>
            {/* Bottom-Right Bracket */}
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-white/20 group-hover:border-[#00F0FF] transition-all duration-500"></div>

            {/* Subtle floating tech label tags */}
            <div className="absolute top-2 left-6 text-[8px] font-mono text-white/10 group-hover:text-white/20 select-none tracking-widest pointer-events-none transition-colors">SYS_LNK_01</div>
            <div className="absolute bottom-2 right-6 text-[8px] font-mono text-white/10 group-hover:text-[#00F0FF]/30 select-none tracking-widest pointer-events-none transition-colors">OP_DIST_ACTV</div>

            {/* Cyber Scanline Effect */}
            <div className="cyber-scanline absolute left-2 right-2 h-[1px] bg-gradient-to-r from-transparent via-[#00F0FF]/25 to-transparent pointer-events-none select-none z-10"></div>

            {/* Center Canvas */}
            <AsciiAvatar />
          </div>
        </div>

        {/* Right Column: Stacked Role */}
        <div
          ref={rightTextRef}
          className="lg:col-span-4 flex flex-col justify-center items-center lg:items-start text-center lg:text-left gap-3 order-4 lg:order-3 select-none w-full"
        >
          <h2 className="right-word font-display text-3xl md:text-5xl lg:text-[3.8rem] font-extrabold tracking-tighter uppercase text-[#00F0FF] leading-[0.85] drop-shadow-[0_0_15px_rgba(0,240,255,0.15)]">
            FULLSTACK
          </h2>
          <h2 className="right-word font-display text-3xl md:text-5xl lg:text-[3.8rem] font-extrabold tracking-tighter uppercase text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.35)] hover:[-webkit-text-stroke:1px_#8B5CF6] hover:drop-shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all duration-500 leading-[0.85] cursor-default">
            DEVELOPER
          </h2>
        </div>

      </div>
    </section>
  );
}
