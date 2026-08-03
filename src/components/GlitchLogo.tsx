import { useState, useRef } from 'react';

export default function GlitchLogo() {
  const target = ['T', 'R', 'U', 'N', 'G'];
  const [displayLetters, setDisplayLetters] = useState(target);
  const isAnimating = useRef(false);

  const handleMouseEnter = () => {
    if (isAnimating.current) return;
    isAnimating.current = true;

    // Cyberpunk character matrix set
    const chars = ['!', '@', '#', '$', '%', '&', '*', '?', 'X', 'Ø', 'Δ', 'Ω', '1', '0'];
    let frame = 0;
    const totalFrames = 14;

    const interval = setInterval(() => {
      frame++;
      
      const nextLetters = target.map((char, index) => {
        // Sequential reveal from left to right
        const revealThreshold = (frame / totalFrames) * target.length;
        if (index < revealThreshold) {
          return char;
        }
        return chars[Math.floor(Math.random() * chars.length)];
      });

      setDisplayLetters(nextLetters);

      if (frame >= totalFrames) {
        clearInterval(interval);
        setDisplayLetters(target);
        isAnimating.current = false;
      }
    }, 30); // ~33 FPS
  };

  return (
    <div 
      onMouseEnter={handleMouseEnter}
      className="absolute top-6 left-6 md:top-8 md:left-8 z-50 flex items-center gap-2 select-none hover:scale-[1.03] transition-all duration-300 group cursor-default"
    >
      <div className="flex items-center font-display font-black text-xl md:text-2xl uppercase tracking-tighter">
        {/* 'T' - Bold Solid White */}
        <span className="text-white w-[14px] md:w-[17px] inline-block text-center">
          {displayLetters[0]}
        </span>
        {/* 'R' - Cyan Outline */}
        <span className="text-transparent [-webkit-text-stroke:1px_#00F0FF] drop-shadow-[0_0_8px_rgba(0,240,255,0.4)] w-[14px] md:w-[17px] inline-block text-center">
          {displayLetters[1]}
        </span>
        {/* 'U' - Solid White */}
        <span className="text-white w-[14px] md:w-[17px] inline-block text-center">
          {displayLetters[2]}
        </span>
        {/* 'N' - Slanted/Italic White */}
        <span className="text-white italic w-[14px] md:w-[17px] inline-block text-center">
          {displayLetters[3]}
        </span>
        {/* 'G' - Hologram Purple */}
        <span className="text-[#8B5CF6] drop-shadow-[0_0_8px_rgba(139,92,246,0.4)] w-[14px] md:w-[17px] inline-block text-center">
          {displayLetters[4]}
        </span>
      </div>
      
      {/* Slanted Slash Divider */}
      <span className="text-white/20 font-light text-sm mx-0.5 select-none animate-pulse">/</span>
      
      {/* 'DEV' Cyber Badge */}
      <span className="font-mono text-[9px] md:text-[10px] font-black uppercase tracking-[0.25em] px-2 py-0.5 rounded border border-[#00F0FF]/30 bg-[#00F0FF]/5 text-[#00F0FF] shadow-[0_0_12px_rgba(0,240,255,0.15)] group-hover:border-[#00F0FF] group-hover:text-white group-hover:bg-[#00F0FF]/15 transition-all duration-300">
        DEV
      </span>
    </div>
  );
}
