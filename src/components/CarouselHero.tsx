import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDES = [
  {
    image: '/Ad1.jpeg',
    tagline: 'Premier Junior College • IPE 2026',
    title: 'Shape Your Future With Excellence',
    desc: 'Empowering students in Shanthinagar since 2011 with quality education and disciplined learning.',
  },
  {
    image: '/Ad2.jpeg',
    tagline: 'Admissions Open • 2026 Batch',
    title: 'Your Academic Success Starts Here',
    desc: 'Expert faculty and state-of-the-art facilities dedicated to your growth and mastery.',
  },
  {
    image: '/Ad3.jpeg',
    tagline: 'Trust & Legacy • 15+ Years',
    title: 'Lead Tomorrow Through Mastery',
    desc: 'Join the top-rated co-educational institution in Mahbubnagar for a brighter tomorrow.',
  },
];

export default function CarouselHero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % SLIDES.length);
  const prev = () => setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  return (
    <section id="home" className="relative pt-32 md:pt-40 pb-12 bg-[#020617]">
      <div className="section-container">
        {/* Aggressive clearance to stop Navbar overlap */}
        <div className="relative h-[250px] md:h-[400px] lg:h-[500px] w-full max-w-6xl mx-auto rounded-xl md:rounded-2xl overflow-hidden shadow-2xl border border-white/5 glow-blue group bg-[#020617]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0"
            >
              {/* Force the image to start slightly lower inside the box if needed, but bg-contain + bg-top is usually best. 
                  I'll use bg-[center_top] and ensuring the box height is reasonable. */}
              <div
                className="absolute inset-0 bg-contain bg-top bg-no-repeat"
                style={{ backgroundImage: `url(${SLIDES[current].image})` }}
              />
              {/* Subtle Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
            </motion.div>
          </AnimatePresence>

          {/* Minimal Floating CTA */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-6 left-6 md:bottom-10 md:left-10 z-30"
          >
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-6 py-2.5 md:px-8 md:py-3.5 rounded-full bg-amber-500 text-slate-950 text-xs md:text-sm font-black uppercase tracking-widest shadow-xl shadow-amber-500/20 hover:scale-105 hover:bg-amber-400 transition-all flex items-center gap-2 group"
            >
              Enroll Now
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          {/* Navigation Arrows - Compact & Hover Only */}
          <div className="absolute inset-y-0 inset-x-4 flex items-center justify-between z-30 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-all active:scale-90"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-all active:scale-90"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Indicators */}
          <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 flex gap-2 z-30">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-1 rounded-full transition-all duration-300 ${current === i ? 'w-8 bg-amber-500' : 'w-2 bg-white/30'
                  }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
