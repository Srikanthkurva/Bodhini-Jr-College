import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Users, Star, Eye, BookMarked, ArrowRight } from 'lucide-react';

const REASONS = [
  {
    icon: <Users size={24} />,
    title: 'Highly Qualified Faculty',
    desc: 'Subject matter experts with 10+ years of experience consistently producing district and state-level toppers.',
    color: '#f59e0b', bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.18)', n: '01',
  },
  {
    icon: <Star size={24} />,
    title: 'Consistent Top Results',
    desc: 'Year after year, Bodhini students rank among the best in IPE examinations across the region.',
    color: '#60a5fa', bg: 'rgba(96,165,250,0.08)', border: 'rgba(96,165,250,0.18)', n: '02',
  },
  {
    icon: <Eye size={24} />,
    title: 'Individual Attention',
    desc: "Small batch sizes allow our faculty to give personalized mentoring and track every student's progress.",
    color: '#34d399', bg: 'rgba(52,211,153,0.08)', border: 'rgba(52,211,153,0.18)', n: '03',
  },
  {
    icon: <BookMarked size={24} />,
    title: 'EAPCET & NEET Guidance',
    desc: 'Dedicated coaching, study material and mock tests for EAPCET, NEET and other competitive exams.',
    color: '#a78bfa', bg: 'rgba(167,139,250,0.08)', border: 'rgba(167,139,250,0.18)', n: '04',
  },
];

export default function WhyUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      className="section-base"
      style={{ background: '#020817' }}
    >
      <div className="section-divider-top section-divider-blue" />

      {/* Radial accent */}
      <div style={{
        position: 'absolute', right: '-5%', top: '-10%',
        width: '400px', height: '400px', borderRadius: '50%', pointerEvents: 'none',
        background: 'radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)',
      }} />

      <div ref={ref} className="section-container">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <div className="section-pill" style={{
            background: 'rgba(96,165,250,0.08)', border: '1px solid rgba(96,165,250,0.2)',
            color: '#93c5fd',
          }}>
            Our Strengths
          </div>
          <h2 className="section-title">
            Why Choose <span className="text-gold">Bodhini?</span>
          </h2>
          <p className="section-sub">
            We don't just teach subjects — we build confident, capable, and career-ready individuals.
          </p>
        </motion.div>

        {/* ── Cards 2×2 ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(1, 1fr)',
          gap: '1.25rem',
          marginBottom: '3.5rem',
        }} id="why-grid">
          {REASONS.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.1 + i * 0.1 }}
              className="card"
              style={{ padding: '2rem', position: 'relative', overflow: 'hidden' }}
            >
              {/* Ghost number */}
              <span style={{
                position: 'absolute', top: '1rem', right: '1.25rem',
                fontSize: '4.5rem', fontWeight: 900, color: r.color,
                opacity: 0.05, lineHeight: 1, userSelect: 'none', pointerEvents: 'none',
              }}>
                {r.n}
              </span>

              <div className="icon-box" style={{
                background: r.bg, border: `1px solid ${r.border}`,
                color: r.color, marginBottom: '1.125rem',
                width: '52px', height: '52px',
              }}>
                {r.icon}
              </div>

              <h3 style={{
                fontWeight: 700, color: '#f1f5f9',
                fontSize: '1.0625rem', marginBottom: '0.625rem', lineHeight: 1.3,
              }}>
                {r.title}
              </h3>
              <p style={{ fontSize: '0.875rem', color: '#64748b', lineHeight: 1.7 }}>
                {r.desc}
              </p>

              {/* Accent rule */}
              <div style={{
                marginTop: '1.375rem', height: '2px', width: '2.5rem',
                borderRadius: '1px',
                background: `linear-gradient(90deg, ${r.color}, transparent)`,
                transition: 'width 0.4s ease',
              }} />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.65 }}
          style={{ textAlign: 'center' }}
        >
          <motion.button
            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn btn-primary"
            style={{ fontSize: '1rem' }}
          >
            Start Your Journey <ArrowRight size={17} />
          </motion.button>
        </motion.div>
      </div>

      <style>{`
        @media (min-width: 768px)  { #why-grid { grid-template-columns: repeat(2, 1fr) !important; } }
      `}</style>
    </section>
  );
}
