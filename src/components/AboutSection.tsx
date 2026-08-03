import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  // Smooth-scroll viewport to slide index scrub position
  const handleNodeClick = (index: number) => {
    const trigger = ScrollTrigger.getById('pillars-scroll');
    if (!trigger) return;
    const start = trigger.start;
    const end = trigger.end;
    // Calculate exact scroll location for this slide
    const targetScroll = start + (index / 3) * (end - start) + 5; // offset slightly to ensure trigger fires
    window.scrollTo({
      top: targetScroll,
      behavior: 'smooth'
    });
  };

  useEffect(() => {
    const textEl = textRef.current;
    if (!textEl) return;

    // Split text into words
    const rawText = textEl.innerText;
    const words = rawText.split(/\s+/);
    
    // Wrap each word in a span with semantic highlight categories and inline margins to prevent sticking
    textEl.innerHTML = words
      .map((word) => {
        // Strip punctuation for matching
        const cleanWord = word.replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, "").toUpperCase();
        
        let highlight = 'reveal-white'; // Default crisp white
        if (
          cleanWord === 'FULLSTACK' || 
          cleanWord === 'DEVELOPER' || 
          cleanWord === 'SYSTEMS' || 
          cleanWord === 'ENGINEERING'
        ) {
          highlight = 'reveal-cyan'; // Cyber Cyan Highlight
        } else if (
          cleanWord === 'DESIGN' || 
          cleanWord === 'USER' || 
          cleanWord === 'EXPERIENCES' || 
          cleanWord === 'SIMPLICITY'
        ) {
          highlight = 'reveal-purple'; // Hologram Purple Highlight
        } else if (
          cleanWord === 'EFFICIENT' || 
          cleanWord === 'SCALABLE' || 
          cleanWord === 'SMOOTH' || 
          cleanWord === 'PERFORMANCE'
        ) {
          highlight = 'reveal-amber'; // Amber Gold Highlight
        }

        // Use inline style with explicit margin-right and display flex block to prevent text sticking
        return `<span class="reveal-word inline-block text-white/10 transition-colors duration-200" style="margin-right: 0.35em; transform-style: preserve-3d; filter: blur(10px);" data-highlight="${highlight}">${word}</span>`;
      })
      .join(' '); // Join with a space for fallback separation

    const spans = textEl.querySelectorAll('.reveal-word');

    // GSAP ScrollTrigger animations
    const ctx = gsap.context(() => {
      // 3D Perspective Reveal of words with smooth blur fade-in on scroll (Manifesto Sub-section)
      gsap.fromTo(spans, 
        {
          color: 'rgba(255, 255, 255, 0.05)',
          y: 50,
          rotationX: -80,
          opacity: 0,
          filter: 'blur(10px)',
        },
        {
          color: (index, target) => {
            const type = target.getAttribute('data-highlight');
            if (type === 'reveal-cyan') return '#00F0FF';
            if (type === 'reveal-purple') return '#C084FC'; // Glowing medium purple
            if (type === 'reveal-amber') return '#FBBF24';  // Glowing gold
            return '#F8FAFC'; // Solid white
          },
          y: 0,
          rotationX: 0,
          opacity: 1,
          filter: 'blur(0px)',
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            id: 'about-text-reveal',
            trigger: textEl,
            start: 'top 85%',
            end: 'bottom 50%',
            scrub: 1.2,
          },
        }
      );

      // Oversized background marquee text layers scrolling in opposite directions
      gsap.to('.marquee-left', {
        xPercent: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      });

      gsap.to('.marquee-right', {
        xPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      });

      // Background ambient glow scaling/movement on scroll (Manifesto Section)
      gsap.to('.about-glow-core', {
        scale: 1.3,
        opacity: 0.35,
        duration: 2,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      });

      // --- Pinned Pillars Interactive Slideshow (Desktop-Only via matchMedia) ---
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        // Setup initial static states for bi-directional support and zero-overlap
        gsap.set('.slide-0', { opacity: 1, y: 0, pointerEvents: 'auto' });
        gsap.set('.slide-1, .slide-2, .slide-3', { opacity: 0, y: 45, pointerEvents: 'none' });
        
        gsap.set('.word-0', { scale: 1, opacity: 0.04 });
        gsap.set('.word-1, .word-2, .word-3', { scale: 0.7, opacity: 0 });
        
        gsap.set('.tree-dot-0', { opacity: 1 });
        gsap.set('.tree-dot-1, .tree-dot-2, .tree-dot-3', { opacity: 0 });
        
        gsap.set('.tree-text-0', { color: '#00F0FF', textShadow: '0 0 8px rgba(0,240,255,0.4)' });
        gsap.set('.tree-text-1, .tree-text-2, .tree-text-3', { color: 'rgba(255,255,255,0.3)', textShadow: 'none' });

        const tl = gsap.timeline({
          scrollTrigger: {
            id: 'pillars-scroll',
            trigger: '.pillars-container',
            pin: '.sticky-wrapper', // Pin the wrapper containing cards & tree
            start: 'top top',
            end: '+=300%', // 3 dynamic slide transitions
            scrub: 1,
            snap: {
              snapTo: 1 / 3, // Snap precisely to each of the 4 slides (0, 0.33, 0.66, 1.0)
              duration: { min: 0.15, max: 0.35 },
              delay: 0.05, // minimal delay for snappy response
              ease: 'power1.out'
            },
            invalidateOnRefresh: true,
          }
        });

        // Transition 1: Slide 0 -> Slide 1 (no overlap, duration 0.4, gap 0.4)
        tl.to('.slide-0', { opacity: 0, y: -45, duration: 0.4 }, 0.3)
          .to('.slide-0', { pointerEvents: 'none', duration: 0.1 }, 0.3)
          .to('.word-0', { scale: 5, opacity: 0, duration: 0.4 }, 0.3)
          .to('.tree-progress-line', { height: '33%', duration: 0.4 }, 0.3)
          .to('.tree-dot-0', { opacity: 0, duration: 0.2 }, 0.3)
          .to('.tree-text-0', { color: 'rgba(255,255,255,0.3)', textShadow: 'none', duration: 0.2 }, 0.3)
          
          .to('.slide-1', { opacity: 1, y: 0, duration: 0.4 }, 0.7)
          .to('.slide-1', { pointerEvents: 'auto', duration: 0.1 }, 0.7)
          .to('.word-1', { scale: 1, opacity: 0.04, duration: 0.4 }, 0.7)
          .to('.tree-dot-1', { opacity: 1, duration: 0.2 }, 0.7)
          .to('.tree-text-1', { color: '#C084FC', textShadow: '0 0 8px rgba(192,132,252,0.4)', duration: 0.2 }, 0.7)
          .to('.pillar-spotlight', { backgroundImage: 'radial-gradient(circle, rgba(192,132,252,0.05) 0%, transparent 70%)', duration: 0.4 }, 0.7)

        // Transition 2: Slide 1 -> Slide 2 (no overlap, duration 0.4, gap 0.4)
        tl.to('.slide-1', { opacity: 0, y: -45, duration: 0.4 }, 1.3)
          .to('.slide-1', { pointerEvents: 'none', duration: 0.1 }, 1.3)
          .to('.word-1', { scale: 5, opacity: 0, duration: 0.4 }, 1.3)
          .to('.tree-progress-line', { height: '66%', duration: 0.4 }, 1.3)
          .to('.tree-dot-1', { opacity: 0, duration: 0.2 }, 1.3)
          .to('.tree-text-1', { color: 'rgba(255,255,255,0.3)', textShadow: 'none', duration: 0.2 }, 1.3)

          .to('.slide-2', { opacity: 1, y: 0, duration: 0.4 }, 1.7)
          .to('.slide-2', { pointerEvents: 'auto', duration: 0.1 }, 1.7)
          .to('.word-2', { scale: 1, opacity: 0.04, duration: 0.4 }, 1.7)
          .to('.tree-dot-2', { opacity: 1, duration: 0.2 }, 1.7)
          .to('.tree-text-2', { color: '#FBBF24', textShadow: '0 0 8px rgba(251,191,36,0.4)', duration: 0.2 }, 1.7)
          .to('.pillar-spotlight', { backgroundImage: 'radial-gradient(circle, rgba(251,191,36,0.05) 0%, transparent 70%)', duration: 0.4 }, 1.7)

        // Transition 3: Slide 2 -> Slide 3 (no overlap, duration 0.4, gap 0.4)
        tl.to('.slide-2', { opacity: 0, y: -45, duration: 0.4 }, 2.3)
          .to('.slide-2', { pointerEvents: 'none', duration: 0.1 }, 2.3)
          .to('.word-2', { scale: 5, opacity: 0, duration: 0.4 }, 2.3)
          .to('.tree-progress-line', { height: '100%', duration: 0.4 }, 2.3)
          .to('.tree-dot-2', { opacity: 0, duration: 0.2 }, 2.3)
          .to('.tree-text-2', { color: 'rgba(255,255,255,0.3)', textShadow: 'none', duration: 0.2 }, 2.3)

          .to('.slide-3', { opacity: 1, y: 0, duration: 0.4 }, 2.7)
          .to('.slide-3', { pointerEvents: 'auto', duration: 0.1 }, 2.7)
          .to('.word-3', { scale: 1, opacity: 0.04, duration: 0.4 }, 2.7)
          .to('.tree-dot-3', { opacity: 1, duration: 0.2 }, 2.7)
          .to('.tree-text-3', { color: '#10B981', textShadow: '0 0 8px rgba(16,185,129,0.4)', duration: 0.2 }, 2.7)
          .to('.pillar-spotlight', { backgroundImage: 'radial-gradient(circle, rgba(16,185,129,0.05) 0%, transparent 70%)', duration: 0.4 }, 2.7);
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full bg-[#090A0F]">
      
      {/* ================= SECTION A: THE MANIFESTO ================= */}
      <section 
        id="about" 
        className="min-h-[90vh] w-full relative flex flex-col justify-center items-center py-24 px-6 md:px-12 overflow-hidden"
      >
        {/* Background Marquee Text Parallax Layers (Moving in opposite directions) */}
        <div className="absolute inset-0 flex flex-col justify-between py-16 pointer-events-none select-none overflow-hidden opacity-20 z-0">
          <div className="marquee-left font-display text-[8vw] font-black uppercase text-white/[0.015] tracking-widest whitespace-nowrap -translate-x-10">
            FULLSTACK DEVELOPER // EFFICIENT SCALABLE SYSTEMS // FULLSTACK DEVELOPER // EFFICIENT SCALABLE SYSTEMS
          </div>
          <div className="marquee-right font-display text-[8vw] font-black uppercase text-white/[0.015] tracking-widest whitespace-nowrap translate-x-10">
            CLEAN DESIGN // PRACTICAL ENGINEERING // SIMPLICITY PERFORMANCE // CLEAN DESIGN // PRACTICAL ENGINEERING
          </div>
        </div>

        {/* Moving Aurora Ambient Glow Background */}
        <div className="about-glow-core absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[radial-gradient(circle,_rgba(139,92,246,0.08)_0%,_rgba(0,240,255,0.05)_40%,_transparent_70%)] blur-3xl pointer-events-none opacity-40 animate-[spin_45s_linear_infinite] z-0"></div>
        <div className="absolute top-10 left-10 w-[250px] h-[250px] rounded-full bg-[radial-gradient(circle,_rgba(0,240,255,0.04)_0%,_transparent_75%)] blur-2xl pointer-events-none z-0"></div>

        <div className="w-full max-w-6xl relative z-10 flex flex-col gap-8">
          
          {/* Section Header */}
          <div className="flex items-center gap-4">
            <span className="font-sans text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-[#00F0FF]">
              01 / THE MANIFESTO
            </span>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-[#00F0FF]/30 to-transparent"></div>
          </div>

          {/* Giant Manifesto Text with 3D Perspective Wrapper */}
          <div className="mt-8 max-w-5xl [perspective:1000px]">
            <p 
              ref={textRef} 
              className="font-display text-3xl md:text-5xl lg:text-6xl font-bold leading-[1.3] uppercase tracking-tight text-left select-none text-white"
              style={{ transformStyle: 'preserve-3d' }}
            >
              I’m a fullstack developer with a focus on building efficient, scalable systems. I enjoy combining clean design with practical engineering to create smooth and reliable user experiences. My work is driven by simplicity, performance, and continuous improvement.
            </p>
          </div>
        </div>
      </section>

      {/* ================= SECTION B: THE PILLARS (DESKTOP INTERACTIVE PINNED SLIDESHOW) ================= */}
      <section className="pillars-container relative w-full h-[400vh] bg-[#090A0F] hidden md:block overflow-hidden border-t border-white/5">
        
        {/* Sticky viewport frame */}
        <div className="sticky-wrapper sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
          
          {/* Zooming ghost background keywords */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-0">
            <div className="pillar-bg-word word-0 absolute text-[28vw] font-display font-black uppercase text-transparent [-webkit-text-stroke:1px_rgba(0,240,255,0.03)] select-none opacity-0">SYSTEMS</div>
            <div className="pillar-bg-word word-1 absolute text-[28vw] font-display font-black uppercase text-transparent [-webkit-text-stroke:1px_rgba(192,132,252,0.03)] select-none opacity-0">DESIGN</div>
            <div className="pillar-bg-word word-2 absolute text-[28vw] font-display font-black uppercase text-transparent [-webkit-text-stroke:1px_rgba(251,191,36,0.03)] select-none opacity-0">SPEED</div>
            <div className="pillar-bg-word word-3 absolute text-[28vw] font-display font-black uppercase text-transparent [-webkit-text-stroke:1px_rgba(16,185,129,0.03)] select-none opacity-0">GROWTH</div>
          </div>

          <div className="w-full max-w-6xl relative h-[65vh] flex items-center justify-between px-6 z-10">
            
            {/* The Left Sidebar Tree Navigation */}
            <div className="relative w-[280px] h-full flex flex-col justify-between py-8">
              {/* Vertical trunk line indicator */}
              <div className="absolute left-[5px] top-4 bottom-4 w-[1px] bg-white/10">
                <div className="tree-progress-line absolute top-0 left-0 w-full bg-gradient-to-b from-[#00F0FF] via-[#C084FC] to-[#10B981] h-0 transition-all duration-100"></div>
              </div>

              {[
                { id: '01', title: 'SYSTEMS' },
                { id: '02', title: 'ENGINEERING' },
                { id: '03', title: 'PERFORMANCE' },
                { id: '04', title: 'ITERATION' },
              ].map((node, i) => (
                <div 
                  key={i} 
                  onClick={() => handleNodeClick(i)}
                  className="relative flex items-center gap-6 group cursor-pointer"
                >
                  {/* Glowing Node Bullet */}
                  <div className="relative w-[11px] h-[11px] rounded-full border border-white/20 bg-[#090A0F] z-10 flex items-center justify-center group-hover:border-white transition-colors">
                    <div className={`w-1.5 h-1.5 rounded-full bg-white opacity-0 transition-opacity duration-300 tree-dot-${i}`}></div>
                  </div>
                  
                  {/* Lateral horizontal branch arm */}
                  <div className="absolute left-[5px] top-1/2 -translate-y-1/2 w-4 h-[1px] bg-white/10 group-hover:bg-white/30 transition-colors"></div>
                  
                  <span className={`font-mono text-xs tracking-widest text-white/30 transition-colors uppercase group-hover:text-white tree-text-${i} pl-2 select-none`}>
                    {node.id} / {node.title}
                  </span>
                </div>
              ))}
            </div>

            {/* The Right L-Shaped Content Card Container (Only left/bottom border, zero radius) */}
            <div className="relative flex-1 max-w-2xl h-[380px] border-l border-b border-white/10 ml-16 flex flex-col justify-center">
              
              {/* Corner tech highlights */}
              <div className="absolute top-0 left-0 w-[1px] h-8 bg-gradient-to-b from-[#00F0FF]/30 to-transparent"></div>
              <div className="absolute bottom-0 right-0 h-[1px] w-8 bg-gradient-to-l from-[#00F0FF]/30 to-transparent"></div>

              {/* Dynamic spotlight gradient */}
              <div className="pillar-spotlight absolute bottom-0 left-0 w-64 h-64 rounded-full bg-[radial-gradient(circle,_rgba(0,240,255,0.05)_0%,_transparent_70%)] blur-2xl pointer-events-none transition-all duration-700"></div>

              {/* Slide 0: Systems */}
              <div className="pillar-slide-content slide-0 absolute inset-0 p-10 flex flex-col justify-center opacity-100 translate-y-0">
                <span className="font-mono text-[9px] tracking-widest uppercase text-[#00F0FF]">01 / Architecture</span>
                <h3 className="font-display text-4xl font-black uppercase text-white mt-4 tracking-tight">Efficient & Scalable</h3>
                <p className="font-sans text-sm text-white/50 mt-4 leading-relaxed font-light max-w-lg">
                  Designing robust backends and database architectures that handle high traffic loads seamlessly. Building systems prepared for tomorrow.
                </p>
              </div>

              {/* Slide 1: Engineering */}
              <div className="pillar-slide-content slide-1 absolute inset-0 p-10 flex flex-col justify-center opacity-0 translate-y-12 pointer-events-none">
                <span className="font-mono text-[9px] tracking-widest uppercase text-[#C084FC]">02 / Usability</span>
                <h3 className="font-display text-4xl font-black uppercase text-white mt-4 tracking-tight">Clean & Practical</h3>
                <p className="font-sans text-sm text-white/50 mt-4 leading-relaxed font-light max-w-lg">
                  Bridging the gap between visual design and practical software engineering. Creating intuitive, responsive user experiences that feel natural.
                </p>
              </div>

              {/* Slide 2: Performance */}
              <div className="pillar-slide-content slide-2 absolute inset-0 p-10 flex flex-col justify-center opacity-0 translate-y-12 pointer-events-none">
                <span className="font-mono text-[9px] tracking-widest uppercase text-[#FBBF24]">03 / Speed</span>
                <h3 className="font-display text-4xl font-black uppercase text-white mt-4 tracking-tight">Simplicity & Speed</h3>
                <p className="font-sans text-sm text-white/50 mt-4 leading-relaxed font-light max-w-lg">
                  Writing lean, lightweight code to deliver zero-lag interfaces. Minimizing bloat, maximizing memory efficiency and rendering frame rates.
                </p>
              </div>

              {/* Slide 3: Iteration */}
              <div className="pillar-slide-content slide-3 absolute inset-0 p-10 flex flex-col justify-center opacity-0 translate-y-12 pointer-events-none">
                <span className="font-mono text-[9px] tracking-widest uppercase text-[#10B981]">04 / Growth</span>
                <h3 className="font-display text-4xl font-black uppercase text-white mt-4 tracking-tight">Continuous Iteration</h3>
                <p className="font-sans text-sm text-white/50 mt-4 leading-relaxed font-light max-w-lg">
                  Constantly studying new tech, refining automated pipeline deployments, and iterating on codebases. Never content with the status quo, always perfecting.
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ================= SECTION C: MOBILE-ONLY STATIC STACKED VIEW ================= */}
      <div className="md:hidden w-full flex flex-col gap-10 py-16 px-6 z-10 border-t border-white/5">
        
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-4">
          <span className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#00F0FF]">
            02 / CORE PILLARS
          </span>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-[#00F0FF]/30 to-transparent"></div>
        </div>

        {[
          {
            id: '01',
            title: 'Efficient & Scalable',
            category: 'Architecture',
            desc: 'Designing robust backends and database architectures that handle high traffic loads seamlessly. Building systems prepared for tomorrow.',
            word: 'SYSTEMS',
            textTheme: 'text-[#00F0FF]',
            spotlight: 'rgba(0,240,255,0.03)'
          },
          {
            id: '02',
            title: 'Clean & Practical',
            category: 'Usability',
            desc: 'Bridging the gap between visual design and practical software engineering. Creating intuitive, responsive user experiences that feel natural.',
            word: 'DESIGN',
            textTheme: 'text-[#C084FC]',
            spotlight: 'rgba(192,132,252,0.03)'
          },
          {
            id: '03',
            title: 'Simplicity & Speed',
            category: 'Speed',
            desc: 'Writing lean, lightweight code to deliver zero-lag interfaces. Minimizing bloat, maximizing memory efficiency and rendering frame rates.',
            word: 'SPEED',
            textTheme: 'text-[#FBBF24]',
            spotlight: 'rgba(251,191,36,0.03)'
          },
          {
            id: '04',
            title: 'Continuous Iteration',
            category: 'Growth',
            desc: 'Constantly studying new tech, refining automated pipeline deployments, and iterating on codebases. Never content with the status quo, always perfecting.',
            word: 'GROWTH',
            textTheme: 'text-[#10B981]',
            spotlight: 'rgba(16,185,129,0.03)'
          }
        ].map((card, i) => (
          <div 
            key={i} 
            className="relative w-full border-l border-b border-white/10 p-8 flex flex-col justify-between min-h-[220px] overflow-hidden rounded-none"
          >
            {/* L-shape frame tech corners */}
            <div className="absolute top-0 left-0 w-[1px] h-6 bg-gradient-to-b from-white/10 to-transparent"></div>
            <div className="absolute bottom-0 right-0 h-[1px] w-6 bg-gradient-to-l from-white/10 to-transparent"></div>

            {/* Background word */}
            <div className="absolute -bottom-8 -right-8 text-[18vw] font-display font-black uppercase text-white/[0.015] select-none pointer-events-none z-0">
              {card.word}
            </div>
            
            {/* Spotlight blur */}
            <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full pointer-events-none z-0 blur-2xl" style={{ backgroundImage: `radial-gradient(circle, ${card.spotlight} 0%, transparent 70%)` }}></div>
            
            <div className="relative z-10 flex justify-between items-start">
              <span className="font-sans text-[10px] text-white/40 uppercase tracking-widest">{card.id} / {card.category}</span>
              <span className={`font-mono text-[9px] ${card.textTheme}`}>ACTIVE</span>
            </div>
            
            <div className="relative z-10 mt-8">
              <h4 className="font-display text-xl uppercase text-white">
                {card.title}
              </h4>
              <p className="font-sans text-xs text-white/50 mt-2 font-light leading-relaxed">
                {card.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
