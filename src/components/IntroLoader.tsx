import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function IntroLoader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 15) + 5;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setTimeout(() => {
          setIsVisible(false);
          setTimeout(onComplete, 1200); // Wait for exit animation
        }, 500);
      }
      setProgress(current);
    }, 100);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#090A0F]"
          initial={{ y: 0 }}
          exit={{ y: '-100%', transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] } }}
        >
          <div className="flex flex-col items-center overflow-hidden">
             <motion.h1 
               className="font-display text-6xl md:text-8xl font-bold uppercase tracking-tighter text-[#F8FAFC]"
               initial={{ y: '100%' }}
               animate={{ y: 0 }}
               transition={{ duration: 0.8, ease: 'easeOut' }}
             >
               Loading<span className="text-[#00F0FF] animate-pulse">_</span>
             </motion.h1>
             
             <div className="mt-8 font-sans text-xl md:text-3xl font-light text-[#F8FAFC]/70 tabular-nums">
               {progress.toString().padStart(3, '0')}%
             </div>
             
             <div className="w-48 h-[2px] bg-white/10 mt-6 relative overflow-hidden">
               <motion.div 
                 className="absolute top-0 left-0 bottom-0 bg-[#00F0FF]"
                 style={{ width: `${progress}%` }}
               />
             </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
