import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { 
  PaperPlaneRight, 
  GithubLogo, 
  LinkedinLogo, 
  TwitterLogo, 
  ArrowUp
} from '@phosphor-icons/react';

export default function ContactSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    }, 1500);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in form and footer on scroll
      gsap.from('.contact-animate', {
        opacity: 0,
        y: 40,
        stagger: 0.2,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section 
      id="contact" 
      ref={containerRef}
      className="min-h-screen w-full relative bg-[#090A0F] pt-32 pb-12 px-6 md:px-12 flex flex-col justify-between overflow-hidden border-t border-white/5"
    >
      {/* Background Big Text */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 select-none pointer-events-none opacity-[0.01] w-full text-center">
        <span className="font-display text-[15vw] font-bold uppercase leading-none tracking-tighter text-white">
          SAY HELLO
        </span>
      </div>

      {/* Floating lights */}
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,_rgba(139,92,246,0.05)_0%,_transparent_70%)] blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-6xl mx-auto z-10 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Left Side: Text info */}
        <div className="lg:col-span-5 flex flex-col gap-6 contact-animate">
          <span className="font-sans text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-[#00F0FF]">
            04 / CONTACT INQUIRIES
          </span>
          <h3 className="font-display text-4xl md:text-6xl font-bold uppercase leading-none text-white tracking-tight">
            LET'S SHAPE <br />THE FUTURE
          </h3>
          <p className="font-sans text-sm md:text-base text-white/50 font-light leading-relaxed max-w-md">
            Em đang có một ý tưởng táo bạo hoặc dự án cần thiết kế tối ưu chuyển động và trải nghiệm đỉnh cao? Hãy gửi tin nhắn cho Anh ngay nhé.
          </p>

          <div className="flex flex-col gap-2 mt-4 font-sans text-sm">
            <span className="text-white/40">Direct Email:</span>
            <a href="mailto:hello@antigravity.dev" className="text-white hover:text-[#00F0FF] transition-colors font-medium">
              hello@antigravity.dev
            </a>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="lg:col-span-7 contact-animate w-full">
          <div className="glass-panel p-8 md:p-12 rounded-3xl border border-white/5 relative">
            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
              <div className="relative group">
                <input 
                  type="text" 
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your Name" 
                  className="w-full bg-transparent border-b border-white/10 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#00F0FF] transition-colors duration-300 font-sans"
                />
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#00F0FF] group-focus-within:w-full transition-all duration-500"></span>
              </div>

              <div className="relative group">
                <input 
                  type="email" 
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="Your Email" 
                  className="w-full bg-transparent border-b border-white/10 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#00F0FF] transition-colors duration-300 font-sans"
                />
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#00F0FF] group-focus-within:w-full transition-all duration-500"></span>
              </div>

              <div className="relative group">
                <textarea 
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Your Message" 
                  className="w-full bg-transparent border-b border-white/10 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#00F0FF] transition-colors duration-300 resize-none font-sans"
                />
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#00F0FF] group-focus-within:w-full transition-all duration-500"></span>
              </div>

              <button 
                type="submit" 
                disabled={status !== 'idle'}
                className="self-start flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black font-sans text-xs uppercase tracking-widest font-bold hover:bg-[#00F0FF] hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] hover:scale-105 active:scale-95 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed group"
              >
                {status === 'idle' && (
                  <>
                    Send Message 
                    <PaperPlaneRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                  </>
                )}
                {status === 'sending' && 'Transmitting...'}
                {status === 'success' && 'Message Received!'}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Footer block */}
      <footer className="w-full max-w-6xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-white/40 font-sans">
        <div className="flex gap-6">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center gap-1">
            <GithubLogo size={16} /> GitHub
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center gap-1">
            <LinkedinLogo size={16} /> LinkedIn
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center gap-1">
            <TwitterLogo size={16} /> Twitter
          </a>
        </div>

        <span>© 2026 CREATIVE PORTFOLIO. ALL RIGHTS RESERVED.</span>

        <button 
          onClick={scrollToTop}
          className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/5 bg-white/2 hover:bg-white/5 hover:border-white/20 transition-all text-white/60 hover:text-white"
        >
          Back To Top <ArrowUp size={12} />
        </button>
      </footer>
    </section>
  );
}
