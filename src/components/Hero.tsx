import { motion } from 'framer-motion';
import { Award, BookOpen, Users } from 'lucide-react';
import heroImage from '../assets/hero_students.png';

const FEATURES = [
  { icon: Award, label: 'Top Ranked College', color: '#f59e0b' },
  { icon: BookOpen, label: 'Expert Faculty', color: '#3b82f6' },
  { icon: Users, label: '500+ Students', color: '#10b981' },
];

const STATS = [
  { value: '98%', label: 'Pass Rate', sub: ' Consistently High' },
  { value: '#1', label: 'College', sub: ' in Town' },
  { value: '15+', label: 'Years', sub: ' of Excellence' },
  { value: '100%', label: 'Placement', sub: ' Support' },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[750px] lg:min-h-screen flex items-center overflow-hidden bg-[#020617] pt-28 lg:pt-12 pb-16"
    >
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[70%] h-[70%] bg-blue-600/10 rounded-full blur-[180px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[50%] h-[50%] bg-amber-500/8 rounded-full blur-[150px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#020617_100%)]" />
      </div>

      <div className="absolute inset-0 opacity-[0.04] bg-dot-grid" />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-24 items-center">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="order-2 lg:order-1"
          >
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl md:text-5xl lg:text-6xl font-black leading-[1.05] tracking-tight mb-8"
            >
              <span className="text-white">Build Your</span><br />
              <span className="shimmer inline-block">
                Future Here
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-lg md:text-xl text-slate-400 leading-relaxed max-w-2xl mb-24"
            >
              Join the premier institution where innovation meets tradition. We shape brilliant minds for <span className="text-amber-400 font-bold decoration-amber-400/30 underline-offset-4">Intermediate Public Exams 2026</span> and competitive academic excellence.
            </motion.p>


            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="flex flex-wrap items-center gap-8 py-8 border-y border-white/5 my-12 mb-32"
            >
              {FEATURES.map((f) => (
                <div key={f.label} className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg"
                    style={{ backgroundColor: `${f.color}15`, color: f.color, border: `1px solid ${f.color}25` }}
                  >
                    <f.icon size={20} />
                  </div>
                  <span className="text-sm font-bold text-slate-300 tracking-wide">{f.label}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-6"
            >
              {STATS.map((stat, i) => (
                <div key={stat.label} className="relative group">
                  <div className="absolute inset-0 bg-white/5 blur-xl group-hover:bg-amber-500/5 transition-colors rounded-full" />
                  <div className="relative">
                    <p
                      className="text-3xl md:text-4xl font-black mb-1"
                      style={{ color: i === 0 ? '#10b981' : i === 1 ? '#f59e0b' : 'white' }}
                    >
                      {stat.value}
                    </p>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">{stat.label}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Image Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative w-full max-w-[620px] ml-auto">
              {/* Decorative elements */}
              <div className="absolute -top-12 -left-12 w-48 h-48 bg-blue-500/20 rounded-full blur-[80px] animate-pulse" />
              <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-amber-500/15 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />

              {/* Main Image Container */}
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-[0_0_80px_rgba(59,130,246,0.15)] group">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-transparent mix-blend-overlay z-10" />
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                  src={heroImage}
                  alt="Bodhini Students"
                  className="w-full h-auto object-cover transform transition-transform duration-700"
                />

                {/* Bottom Gradient overlay */}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#020617] via-[#020617]/40 to-transparent z-10" />
              </div>

              {/* Decorative rings */}
              <div className="absolute -top-15 -right-15 w-40 h-40 border-2 border-white/5 rounded-full" />
              <div className="absolute -bottom-10 -left-10 w-24 h-24 border-2 border-amber-500/10 rounded-full" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
