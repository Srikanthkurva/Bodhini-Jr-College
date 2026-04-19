import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Award, ShieldCheck, TrendingUp, CheckCircle2 } from 'lucide-react';

const VALUES = [
  {
    icon: <Award size={22} />,
    title: 'Excellence',
    desc: 'Consistently producing top state-level results in IPE examinations year after year.',
    color: '#f59e0b', bg: 'rgba(245,158,11,0.09)', border: 'rgba(245,158,11,0.2)',
  },
  {
    icon: <ShieldCheck size={22} />,
    title: 'Discipline',
    desc: 'A structured environment that builds character, responsibility, and academic focus.',
    color: '#60a5fa', bg: 'rgba(96,165,250,0.09)', border: 'rgba(96,165,250,0.2)',
  },
  {
    icon: <TrendingUp size={22} />,
    title: 'Career Growth',
    desc: 'Dedicated EAPCET & NEET coaching to empower students for professional careers.',
    color: '#34d399', bg: 'rgba(52,211,153,0.09)', border: 'rgba(52,211,153,0.2)',
  },
];

const HIGHLIGHTS = [
  'Established in 2011 with a focus on rural education',
  'Located in Waddepally, Mahbubnagar District',
  'Grades 11 & 12 (Junior College) Co-educational',
  'Telugu medium of instructions for better clarity',
  'Well-maintained library with 100+ books',
  'Functional science labs and spacious playground',
];

const STATS = [
  { value: '15+', label: 'Years of Excellence' },
  { value: '500+', label: 'Toppers Produced' },
  { value: '5', label: 'Streams Offered' },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="about"
      className="section-base"
      style={{ background: '#060c24' }}
    >
      {/* Top divider */}
      <div className="section-divider-top section-divider-gold" />

      {/* Radial glow */}
      <div style={{
        position: 'absolute', right: '-8%', top: '50%', transform: 'translateY(-50%)',
        width: '480px', height: '480px', borderRadius: '50%', pointerEvents: 'none',
        background: 'radial-gradient(circle, rgba(30,58,138,0.12) 0%, transparent 70%)',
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
            background: 'rgba(245,158,11,0.09)', border: '1px solid rgba(245,158,11,0.22)',
            color: '#fbbf24',
          }}>
            Who We Are
          </div>
          <h2 className="section-title">
            About <span className="text-gold">Bodhini</span> Junior College
          </h2>
          <p className="section-sub">
            A premier institution in Shanthinagar committed to academic excellence
            and the holistic development of every student.
          </p>
        </motion.div>

        {/* ── Two column layout ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '4rem',
          alignItems: 'start',
        }} id="about-grid">

          {/* ── Left – Text ── */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            <p style={{
              fontSize: '1.0625rem', lineHeight: 1.8, color: '#cbd5e1',
              marginBottom: '1.25rem',
            }}>
              <strong style={{ color: '#f1f5f9', fontWeight: 700 }}>
                Bodhini Junior College, Shanthinagar
              </strong>{' '}
              was established in 2011. Located in the Waddepally block of Mahbubnagar district,
              Telangana, our institution is dedicated to bringing quality higher secondary
              education to the rural community.
            </p>
            <p style={{
              fontSize: '0.9375rem', lineHeight: 1.8, color: '#64748b',
              marginBottom: '2rem',
            }}>
              We provide a disciplined, co-educational environment for Grades 11 and 12,
              focusing on the Telugu medium of instruction. Our private campus features
              well-maintained classrooms, functional laboratories, and a playground
              to ensure a balanced academic life.
            </p>

            {/* Highlights */}
            <div style={{
              background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '1rem', padding: '1.25rem 1.5rem', marginBottom: '2rem',
            }}>
              {HIGHLIGHTS.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -14 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.07 }}
                  className="check-item"
                >
                  <CheckCircle2 size={16} color="#f59e0b" style={{ flexShrink: 0 }} />
                  <span>{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ── Right – Cards ── */}
          <div>
            {/* Value cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
              {VALUES.map((v, i) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, x: 32 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.12 + i * 0.1 }}
                  className="card"
                  style={{
                    display: 'flex', alignItems: 'flex-start',
                    gap: '1.125rem', padding: '1.375rem 1.5rem',
                  }}
                >
                  <div className="icon-box" style={{
                    background: v.bg, border: `1px solid ${v.border}`, color: v.color,
                  }}>
                    {v.icon}
                  </div>
                  <div>
                    <h3 style={{
                      fontWeight: 700, color: '#f1f5f9',
                      fontSize: '1rem', marginBottom: '0.3rem',
                    }}>
                      {v.title}
                    </h3>
                    <p style={{ fontSize: '0.875rem', color: '#64748b', lineHeight: 1.6 }}>
                      {v.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.55 }}
              style={{
                display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '0.75rem',
              }}
            >
              {STATS.map(s => (
                <div key={s.label} className="stat-chip">
                  <p style={{ fontSize: '1.625rem', fontWeight: 900, lineHeight: 1 }}
                    className="text-gold">
                    {s.value}
                  </p>
                  <p style={{ fontSize: '0.75rem', color: '#475569', marginTop: '0.375rem', lineHeight: 1.4 }}>
                    {s.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          #about-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </section>
  );
}
