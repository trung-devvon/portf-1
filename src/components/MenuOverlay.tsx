import { useState, useRef } from 'react';
import gsap from 'gsap';

export default function MenuOverlay() {
  const [isOpen, setIsOpen] = useState(false);
  const [bgOpaque, setBgOpaque] = useState(false); // Controls opaque state after opening
  
  // 3 Refs for layered morphing paths
  const backPathRef1 = useRef<SVGPathElement>(null);
  const backPathRef2 = useRef<SVGPathElement>(null);
  const frontPathRef = useRef<SVGPathElement>(null);
  
  const menuContainerRef = useRef<HTMLDivElement>(null);

  const menuItems = [
    { label: 'About', href: '#about', index: '01' },
    { label: 'Tech', href: '#tech', index: '02' },
    { label: 'Projects', href: '#work', index: '03' },
    { label: 'Contact', href: '#contact', index: '04' }
  ];

  // Curves parameters for absolute Slime morphing (Open and Perfect Reverse Close)
  const paths = {
    closed: "M100,0 Q100,50 100,100 L100,100 L100,0 Z",
    curveOpen: "M100,0 Q-35,50 100,100 L100,100 L100,0 Z", // Smooth lồi kéo căng mạnh sang trái
    open: "M0,0 Q0,50 0,100 L100,100 L100,0 Z",
    // Reverse closing path: still bulging to the left while retreating to the right
    curveCloseReverse: "M100,0 Q30,50 100,100 L100,100 L100,0 Z" 
  };

  const toggleMenu = () => {
    if (isOpen) {
      // CLOSE MENU ANIMATION (SPEED UP BY ~30%)
      setBgOpaque(false);

      const tl = gsap.timeline({
        onComplete: () => {
          setIsOpen(false);
        }
      });

      // Stage 1: Fade & slide out text elements to the right (takes 0.25s total)
      tl.to('.menu-item-row', {
        opacity: 0,
        x: 80,
        stagger: 0.03,
        duration: 0.2,
        ease: 'power3.in'
      }, 0)
      .to('.menu-title-side', {
        opacity: 0,
        x: -25,
        duration: 0.2,
        ease: 'power2.in'
      }, 0.03)
      .to('.menu-footer-fade', {
        opacity: 0,
        y: 10,
        duration: 0.2,
        ease: 'power2.in'
      }, 0.03);

      // Stage 2: Turn off solid opaque background right as the black slime starts sliding away (at 0.25s)
      tl.add(() => {
        setBgOpaque(false);
      }, 0.25);

      // Stage 3: Morph paths back to the right in REVERSE order (Black -> Cyan -> Purple) starting at 0.25s
      // Morph Path 3 (Front - Black Core)
      tl.to(frontPathRef.current, {
        duration: 0.32,
        attr: { d: paths.curveCloseReverse },
        ease: 'power3.in'
      }, 0.25)
      .to(frontPathRef.current, {
        duration: 0.28,
        attr: { d: paths.closed },
        ease: 'power3.out'
      }, 0.57);

      // Morph Path 2 (Mid - Cyan) - offset 0.04s (at 0.29s)
      tl.to(backPathRef2.current, {
        duration: 0.32,
        attr: { d: paths.curveCloseReverse },
        ease: 'power3.in'
      }, 0.29)
      .to(backPathRef2.current, {
        duration: 0.28,
        attr: { d: paths.closed },
        ease: 'power3.out'
      }, 0.61);

      // Morph Path 1 (Back - Purple) - offset 0.08s (at 0.33s)
      tl.to(backPathRef1.current, {
        duration: 0.32,
        attr: { d: paths.curveCloseReverse },
        ease: 'power3.in'
      }, 0.33)
      .to(backPathRef1.current, {
        duration: 0.28,
        attr: { d: paths.closed },
        ease: 'power3.out'
      }, 0.65);

      // Animate Hamburger Lines back
      gsap.to('.hamburger-line-1', { rotate: 0, y: 0, duration: 0.25 });
      gsap.to('.hamburger-line-2', { rotate: 0, y: 0, duration: 0.25 });
      gsap.to('.hamburger-line-3', { opacity: 1, x: 0, duration: 0.25 });
    } else {
      // OPEN MENU ANIMATION (SPEED UP BY ~30%)
      setIsOpen(true);

      const tl = gsap.timeline();

      // Reset DOM state of content elements to hidden initially
      gsap.set(['.menu-title-side', '.menu-item-row', '.menu-footer-fade'], { opacity: 0 });
      gsap.set('.menu-title-side', { x: -40 });
      gsap.set('.menu-item-row', { x: 80 });
      gsap.set('.menu-footer-fade', { y: 10 });

      // Stage 1: Animate Path 1 (Back wave - Hologram Purple)
      tl.to(backPathRef1.current, {
        duration: 0.28,
        attr: { d: paths.curveOpen },
        ease: 'power3.in'
      }, 0)
      .to(backPathRef1.current, {
        duration: 0.35,
        attr: { d: paths.open },
        ease: 'power3.out'
      }, 0.28);

      // Animate Path 2 (Mid wave - Cyber Cyan) - offset 0.04s
      tl.to(backPathRef2.current, {
        duration: 0.28,
        attr: { d: paths.curveOpen },
        ease: 'power3.in'
      }, 0.04)
      .to(backPathRef2.current, {
        duration: 0.35,
        attr: { d: paths.open },
        ease: 'power3.out'
      }, 0.32);

      // Animate Path 3 (Front wave - Black Core) - offset 0.08s
      tl.to(frontPathRef.current, {
        duration: 0.28,
        attr: { d: paths.curveOpen },
        ease: 'power3.in'
      }, 0.08)
      .to(frontPathRef.current, {
        duration: 0.35,
        attr: { d: paths.open },
        ease: 'power3.out',
        onComplete: () => {
          setBgOpaque(true); // Opaque background to hide content completely
        }
      }, 0.36);

      // Stage 2: Slide in side label ONLY AFTER black core background has fully settled (at 0.71s)
      tl.fromTo('.menu-title-side',
        { opacity: 0, x: -45 },
        { opacity: 0.7, x: 0, duration: 0.3, ease: 'power2.out' },
        0.71
      )
      // Stage 3: Slide in menu links row-by-row from right to left
      .fromTo('.menu-item-row', 
        { opacity: 0, x: 80 },
        { 
          opacity: 1, 
          x: 0, 
          stagger: 0.08, 
          duration: 0.4, 
          ease: 'power3.out' 
        },
        "-=0.2"
      )
      // Stage 4: Fade in compact footer
      .fromTo('.menu-footer-fade',
        { opacity: 0, y: 10 },
        { opacity: 0.4, y: 0, duration: 0.3 },
        "-=0.15"
      );

      // Animate Hamburger Lines to Close shape (X)
      gsap.to('.hamburger-line-1', { rotate: 45, y: 6, duration: 0.25 });
      gsap.to('.hamburger-line-2', { rotate: -45, y: -6, duration: 0.25 });
      gsap.to('.hamburger-line-3', { opacity: 0, x: -10, duration: 0.25 });
    }
  };

  const handleLinkClick = (href: string) => {
    toggleMenu();
    const target = document.querySelector(href);
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth' });
      }, 550); // Matches the faster close time
    }
  };

  return (
    <>
      {/* Hamburger Button - Fixed top right - Creative Cyber Glass Accord Design */}
      <button 
        onClick={toggleMenu}
        aria-label="Toggle Menu"
        className="fixed top-6 right-6 md:top-8 md:right-8 z-[100] w-14 h-14 bg-[#090A0F]/45 backdrop-blur-md border border-white/10 flex flex-col items-center justify-center gap-1.5 cursor-pointer rounded-xl hover:border-[#00F0FF]/50 shadow-[0_0_20px_rgba(255,255,255,0.02)] hover:shadow-[0_0_25px_rgba(0,240,255,0.2)] transition-all duration-500 group overflow-hidden"
      >
        {/* Layer 1: Ambient color flow inside button when hovered */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#8B5CF6]/15 via-transparent to-[#00F0FF]/15 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
        
        {/* Layer 2: Double thin technology corners (crosshairs) */}
        {/* Top-Left Crosshair */}
        <div className="absolute top-1.5 left-1.5 w-1.5 h-1.5 border-t border-l border-[#00F0FF]/40 group-hover:border-[#00F0FF] transition-colors"></div>
        {/* Bottom-Right Crosshair */}
        <div className="absolute bottom-1.5 right-1.5 w-1.5 h-1.5 border-b border-r border-[#8B5CF6]/40 group-hover:border-[#8B5CF6] transition-colors"></div>
        
        {/* Decorative thin corner dots */}
        <div className="absolute top-1.5 right-1.5 w-1 h-1 rounded-full bg-white/20 group-hover:bg-white group-hover:animate-ping"></div>
        <div className="absolute bottom-1.5 left-1.5 w-1 h-1 rounded-full bg-white/20 group-hover:bg-white"></div>

        {/* Burger lines with rhythmic width (Awwwards style) */}
        <div className="hamburger-line-1 w-6 h-[1.5px] bg-white group-hover:bg-[#00F0FF] transition-all origin-center"></div>
        <div className="hamburger-line-3 w-4 h-[1.5px] bg-white group-hover:bg-white transition-all self-center group-hover:w-6"></div>
        <div className="hamburger-line-2 w-6 h-[1.5px] bg-white group-hover:bg-[#8B5CF6] transition-all origin-center"></div>
      </button>

      {/* SVG Liquid Overlay Canvas */}
      <div 
        ref={menuContainerRef}
        className={`fixed inset-0 w-screen h-screen z-50 transition-colors duration-200 ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'} ${bgOpaque ? 'bg-[#090A0F]' : 'bg-transparent'}`}
      >
        {/* Layered morphing waves (No neon outlines, pure visual blending) */}
        <svg 
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 100 100" 
          preserveAspectRatio="none"
        >
          {/* Layer 1: Hologram Purple (Back wave - 15% opacity) */}
          <path 
            ref={backPathRef1}
            fill="rgba(139, 92, 246, 0.15)"
            d={paths.closed} 
            className="transition-all"
          />
          {/* Layer 2: Cyber Cyan (Mid wave - 10% opacity) */}
          <path 
            ref={backPathRef2}
            fill="rgba(0, 240, 255, 0.1)"
            d={paths.closed} 
            className="transition-all"
          />
          {/* Layer 3: Front Dark Core (Opaque - 100% opacity) */}
          <path 
            ref={frontPathRef}
            fill="#090A0F"
            d={paths.closed} 
            className="transition-all"
          />
        </svg>

        {/* Menu Navigation Links - Always in DOM to prevent React mount timing issues with GSAP */}
        <div 
          className={`absolute inset-0 z-10 flex items-center justify-between px-6 lg:px-24 max-w-6xl mx-auto h-full w-full transition-all duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        >
          {/* Left side: MENU text rotated -90 degrees (Desktop-only to save mobile width) */}
          <div className="hidden lg:block menu-title-side font-display text-[5vw] font-black tracking-[0.3em] text-[#00F0FF]/15 uppercase select-none pointer-events-none -rotate-90 origin-left translate-y-16 translate-x-6">
            MENU
          </div>

          {/* Right side: Centered menu links on mobile, offset on desktop */}
          <div className="flex-1 flex flex-col justify-between h-[65vh] max-w-xl self-center ml-0 lg:ml-24 px-4 lg:px-0">
            
            {/* Menu items */}
            <nav className="flex flex-col gap-5 lg:gap-8 justify-center flex-1">
              {menuItems.map((item) => (
                <div 
                  key={item.href} 
                  className="menu-item-row flex items-center gap-3 lg:gap-4 group cursor-pointer"
                  onClick={() => handleLinkClick(item.href)}
                >
                  {/* Floating Gold Bullet */}
                  <div className="w-2 lg:w-2.5 h-2 lg:h-2.5 rounded-full bg-amber-400 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 shadow-[0_0_15px_#fbbf24] transition-all duration-300"></div>
                  
                  <div className="flex items-baseline gap-3 lg:gap-6">
                    <span className="font-display text-[10px] lg:text-sm text-white/30 group-hover:text-amber-400 transition-colors duration-300 select-none">
                      {item.index}
                    </span>
                    {/* High contrast responsive text size */}
                    <span className="font-display text-4xl sm:text-5xl lg:text-8xl font-black uppercase text-white/80 group-hover:text-white group-hover:drop-shadow-[0_0_35px_rgba(255,255,255,0.45)] tracking-tighter transition-all duration-300 group-hover:translate-x-2 lg:group-hover:translate-x-3 group-hover:skew-x-1">
                      {item.label}
                    </span>
                  </div>
                </div>
              ))}
            </nav>

            {/* Compact Footer */}
            <div className="menu-footer-fade flex flex-col sm:flex-row justify-between gap-4 text-[10px] lg:text-xs text-white/30 font-sans border-t border-white/5 pt-6 w-full">
              <a href="mailto:ngdinhtrungg.01@gmail.com" className="hover:text-white transition-colors">ngdinhtrungg.01@gmail.com</a>
              <span>Vietnam  |  © 2026 Portfolio</span>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}
