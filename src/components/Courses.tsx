import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FlaskConical, Microscope, BarChart3, BookOpen, Calculator } from 'lucide-react';

const COURSES = [
  {
    id: 'mpc',
    icon: <Calculator size={26} />,
    code: 'MPC',
    name: 'Maths, Physics, Chemistry',
    desc: 'Ideal for engineering aspirants. Prepares for JEE, EAPCET and other competitive exams.',
    accentColor: '#3b82f6',
    accentBg: 'rgba(59,130,246,0.08)',
    accentBorder: 'rgba(59,130,246,0.18)',
    popular: true,
  },
  {
    id: 'bipc',
    icon: <Microscope size={26} />,
    code: 'BiPC',
    name: 'Biology, Physics, Chemistry',
    desc: 'Designed for medical aspirants. Comprehensive NEET & EAPCET coaching.',
    accentColor: '#34d399',
    accentBg: 'rgba(52,211,153,0.08)',
    accentBorder: 'rgba(52,211,153,0.18)',
    popular: false,
  },
  {
    id: 'cec',
    icon: <BarChart3 size={26} />,
    code: 'CEC',
    name: 'Commerce, Economics, Civics',
    desc: 'Foundation for CA, Business & Law aspirants with strong commerce training.',
    accentColor: '#f59e0b',
    accentBg: 'rgba(245,158,11,0.08)',
    accentBorder: 'rgba(245,158,11,0.18)',
    popular: false,
  },
  {
    id: 'hec',
    icon: <BookOpen size={26} />,
    code: 'HEC',
    name: 'History, Economics, Civics',
    desc: 'Ideal for humanities aspirants preparing for civil services and government exams.',
    accentColor: '#a78bfa',
    accentBg: 'rgba(167,139,250,0.08)',
    accentBorder: 'rgba(167,139,250,0.18)',
    popular: false,
  },
  {
    id: 'mec',
    icon: <FlaskConical size={26} />,
    code: 'MEC',
    name: 'Maths, Economics, Commerce',
    desc: 'Perfect blend for aspiring economists, banking professionals and analysts.',
    accentColor: '#f472b6',
    accentBg: 'rgba(244,114,182,0.08)',
    accentBorder: 'rgba(244,114,182,0.18)',
    popular: false,
  },
];

export default function Courses() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="courses"
      className="section-base"
      style={{ background: '#020817' }}
    >
      <div className="section-divider-top section-divider-blue" />

      {/* Background radial */}
      <div style={{
        position: 'absolute', left: '-5%', bottom: '-10%',
        width: '420px', height: '420px', borderRadius: '50%', pointerEvents: 'none',
        background: 'radial-gradient(circle, rgba(59,130,246,0.07) 0%, transparent 70%)',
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
            background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.2)',
            color: '#93c5fd',
          }}>
            Academic Programs
          </div>
          <h2 className="section-title">
            Our <span className="text-gold">Courses</span>
          </h2>
          <p className="section-sub">
            Five specialized streams offered primarily in the{' '}
            <span style={{ color: '#fbbf24', fontWeight: 600 }}>Telugu Medium</span> as per state norms.
          </p>
        </motion.div>

        {/* Medium badges */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          style={{
            display: 'flex', justifyContent: 'center', gap: '0.75rem',
            marginBottom: '3rem',
          }}
        >
          {[
            { label: 'Telugu Medium', color: '#fbbf24', bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.22)' },
            { label: 'English Medium', color: '#93c5fd', bg: 'rgba(59,130,246,0.08)', border: 'rgba(59,130,246,0.22)' },
          ].map(m => (
            <div
              key={m.label}
              style={{
                padding: '0.4375rem 1.125rem', borderRadius: '9999px',
                background: m.bg, border: `1px solid ${m.border}`,
                color: m.color, fontSize: '0.8125rem', fontWeight: 600,
              }}
            >
              {m.label}
            </div>
          ))}
        </motion.div>

        {/* ── Course cards grid ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(1, 1fr)',
          gap: '1.25rem',
        }} id="courses-grid">
          {COURSES.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.08 + i * 0.08 }}
              className="card"
              style={{ padding: '1.75rem', position: 'relative' }}
            >
              {/* Popular badge */}
              {c.popular && (
                <div style={{
                  position: 'absolute', top: '1.125rem', right: '1.125rem',
                  padding: '0.25rem 0.75rem', borderRadius: '9999px',
                  background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                  color: '#05081a', fontSize: '0.6875rem', fontWeight: 800,
                  letterSpacing: '0.02em',
                }}>
                  Popular
                </div>
              )}

              {/* Top row: icon + code */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div className="icon-box" style={{
                  background: c.accentBg,
                  border: `1px solid ${c.accentBorder}`,
                  color: c.accentColor, width: '52px', height: '52px',
                }}>
                  {c.icon}
                </div>
                <div>
                  <p style={{
                    fontSize: '1.375rem', fontWeight: 900,
                    color: c.accentColor, lineHeight: 1.1,
                  }}>
                    {c.code}
                  </p>
                  <p style={{ fontSize: '0.75rem', color: '#475569', marginTop: '0.1rem' }}>
                    {c.name}
                  </p>
                </div>
              </div>

              {/* Description */}
              <p style={{ fontSize: '0.875rem', color: '#64748b', lineHeight: 1.65 }}>
                {c.desc}
              </p>

              {/* Bottom rule */}
              <div style={{
                marginTop: '1.25rem',
                height: '1px',
                background: `linear-gradient(90deg, ${c.accentColor}30, transparent)`,
              }} />

              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                marginTop: '0.875rem',
              }}>
                <span style={{ fontSize: '0.75rem', color: '#334155' }}>2-Year Program</span>
                <span style={{ fontSize: '0.75rem', color: c.accentColor, fontWeight: 600 }}>
                  TM & EM →
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.75 }}
          style={{
            textAlign: 'center', marginTop: '3rem',
            fontSize: '0.875rem', color: '#334155',
          }}
        >
          All courses include coaching for{' '}
          <span style={{ color: '#fbbf24' }}>EAPCET</span>,{' '}
          <span style={{ color: '#34d399' }}>NEET</span> &{' '}
          <span style={{ color: '#60a5fa' }}>other competitive exams</span>.
        </motion.p>
      </div>

      <style>{`
        @media (min-width: 640px)  { #courses-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (min-width: 1024px) { #courses-grid { grid-template-columns: repeat(3, 1fr) !important; } }
      `}</style>
    </section>
  );
}
