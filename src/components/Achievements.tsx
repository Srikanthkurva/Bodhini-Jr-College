import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Trophy, Medal, Award, Users, TrendingUp, Crown } from 'lucide-react';

const SENIORS = [
  { name: 'Divya',         score: 955, max: 1000, stream: 'MPC',  rank: 1 },
  { name: 'Pallavi',       score: 949, max: 1000, stream: 'BiPC', rank: 2 },
  { name: 'Surekha',       score: 943, max: 1000, stream: 'BiPC', rank: 3 },
  { name: 'Someswary',     score: 938, max: 1000, stream: 'BiPC', rank: 4 },
  { name: 'MD Shameena',   score: 921, max: 1000, stream: 'MPC',  rank: 5 },
  { name: 'Teja Padmakar', score: 911, max: 1000, stream: 'MPC',  rank: 6 },
  { name: 'Vaishali',      score: 910, max: 1000, stream: 'BiPC', rank: 7 },
];

const JUNIORS = [
  { name: 'Amrin',         score: 455, max: 470, stream: 'MPC',  rank: 1 },
  { name: 'Madavi',        score: 434, max: 470, stream: 'MPC',  rank: 2 },
  { name: 'Afrin',         score: 428, max: 440, stream: 'BiPC', rank: 3 },
  { name: 'Revathi',       score: 423, max: 440, stream: 'BiPC', rank: 4 },
  { name: 'Harika',        score: 420, max: 440, stream: 'BiPC', rank: 5 },
  { name: 'Sai Sree Nidhi',score: 414, max: 470, stream: 'MPC',  rank: 6 },
];

const STATS = [
  { icon: Users, value: '500+', label: 'Total Students', color: '#60a5fa' },
  { icon: Trophy, value: '#1', label: 'College Rank', color: '#f59e0b' },
  { icon: TrendingUp, value: '98%', label: 'Pass Rate', color: '#34d399' },
  { icon: Crown, value: '100%', label: 'Placement', color: '#a78bfa' },
];

const STREAM_STYLE: Record<string, { color: string; bg: string; border: string }> = {
  MPC:  { color: '#60a5fa', bg: 'rgba(96,165,250,0.1)', border: 'rgba(96,165,250,0.3)' },
  BiPC: { color: '#34d399', bg: 'rgba(52,211,153,0.1)', border: 'rgba(52,211,153,0.3)' },
};

function AchieverCard({
  person,
  idx,
  baseDelay,
}: {
  person: typeof SENIORS[0];
  idx: number;
  baseDelay: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const pct = (person.score / person.max) * 100;
  const streamStyle = STREAM_STYLE[person.stream];

  const getRankDisplay = () => {
    if (person.rank === 1) {
      return { icon: <Trophy size={14} />, bg: 'linear-gradient(135deg, #f59e0b, #d97706)', ring: '#f59e0b' };
    }
    if (person.rank === 2) {
      return { icon: <Medal size={14} />, bg: 'linear-gradient(135deg, #94a3b8, #64748b)', ring: '#94a3b8' };
    }
    if (person.rank === 3) {
      return { icon: <Medal size={14} />, bg: 'linear-gradient(135deg, #d97706, #b45309)', ring: '#d97706' };
    }
    return { icon: <Award size={14} />, bg: 'linear-gradient(135deg, #3b82f6, #1d4ed8)', ring: '#3b82f6' };
  };

  const rankDisplay = getRankDisplay();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.4, delay: baseDelay + idx * 0.07 }}
      style={{
        background: 'rgba(15,23,42,0.6)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '1rem',
        padding: '1.25rem',
        position: 'relative',
        overflow: 'hidden',
      }}
      whileHover={{ 
        y: -4,
        borderColor: rankDisplay.ring + '40',
        boxShadow: `0 8px 32px ${rankDisplay.ring}15`,
      }}
    >
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '3px',
        background: rankDisplay.bg,
      }} />

      <div style={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        marginBottom: '1rem',
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
        }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            background: rankDisplay.bg,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            boxShadow: `0 0 12px ${rankDisplay.ring}40`,
          }}>
            {rankDisplay.icon}
          </div>
          <div>
            <p style={{
              fontSize: '0.875rem',
              fontWeight: 700,
              color: '#f1f5f9',
              lineHeight: 1.2,
            }}>
              {person.name}
            </p>
            <p style={{
              fontSize: '0.6875rem',
              color: '#64748b',
              fontWeight: 500,
            }}>
              Rank #{person.rank}
            </p>
          </div>
        </div>
        <div style={{
          padding: '0.25rem 0.625rem',
          borderRadius: '9999px',
          background: streamStyle.bg,
          border: `1px solid ${streamStyle.border}`,
          color: streamStyle.color,
          fontSize: '0.6875rem',
          fontWeight: 700,
        }}>
          {person.stream}
        </div>
      </div>

      <div style={{ marginBottom: '0.75rem' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: '0.375rem',
        }}>
          <span style={{ fontSize: '0.6875rem', color: '#64748b', fontWeight: 500 }}>Score</span>
          <span style={{ 
            fontSize: '0.8125rem', 
            fontWeight: 800, 
            color: person.rank <= 3 ? '#fbbf24' : '#94a3b8' 
          }}>
            {person.score}
            <span style={{ color: '#475569', fontWeight: 500, fontSize: '0.6875rem' }}>/{person.max}</span>
          </span>
        </div>
        <div style={{
          height: '6px',
          background: 'rgba(255,255,255,0.06)',
          borderRadius: '3px',
          overflow: 'hidden',
        }}>
          <motion.div
            initial={{ width: 0 }}
            animate={inView ? { width: `${pct}%` } : {}}
            transition={{ duration: 0.8, delay: baseDelay + idx * 0.07 + 0.3, ease: 'easeOut' }}
            style={{
              height: '100%',
              borderRadius: '3px',
              background: person.rank <= 3 
                ? 'linear-gradient(90deg, #fbbf24, #f59e0b)' 
                : 'linear-gradient(90deg, #60a5fa, #3b82f6)',
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}

function StatCard({ stat, idx, isInView }: { stat: typeof STATS[0]; idx: number; isInView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.1 + idx * 0.1, duration: 0.5 }}
      style={{
        background: 'rgba(15,23,42,0.5)',
        border: `1px solid ${stat.color}25`,
        borderRadius: '1rem',
        padding: '1.5rem',
        textAlign: 'center',
      }}
    >
      <div style={{
        width: '48px',
        height: '48px',
        borderRadius: '12px',
        background: `${stat.color}15`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto 0.75rem',
        color: stat.color,
      }}>
        <stat.icon size={24} />
      </div>
      <p style={{
        fontSize: '1.75rem',
        fontWeight: 900,
        color: '#f8fafc',
        lineHeight: 1,
        marginBottom: '0.25rem',
      }}>
        {stat.value}
      </p>
      <p style={{
        fontSize: '0.75rem',
        color: '#64748b',
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
      }}>
        {stat.label}
      </p>
    </motion.div>
  );
}

function SectionHeader({ isInView }: { isInView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      style={{ textAlign: 'center', marginBottom: '3rem' }}
    >
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.5rem',
        padding: '0.375rem 1rem',
        borderRadius: '9999px',
        background: 'rgba(245,158,11,0.1)',
        border: '1px solid rgba(245,158,11,0.25)',
        color: '#fbbf24',
        fontSize: '0.6875rem',
        fontWeight: 700,
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
        marginBottom: '1.25rem',
      }}>
        <Trophy size={14} />
        <span>IPE 2026 Results</span>
      </div>

      <h2 style={{
        fontSize: 'clamp(2rem, 5vw, 2.75rem)',
        fontWeight: 900,
        color: '#f8fafc',
        marginBottom: '0.75rem',
        lineHeight: 1.1,
      }}>
        Our <span style={{ color: '#fbbf24' }}>Top Achievers</span>
      </h2>

      <p style={{
        fontSize: '1rem',
        color: '#64748b',
        maxWidth: '480px',
        margin: '0 auto',
        lineHeight: 1.6,
      }}>
        Celebrating outstanding achievements of our brilliant students in Intermediate Public Examinations 2026
      </p>
    </motion.div>
  );
}

export default function Achievements() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="achievements"
      style={{
        background: '#020617',
        paddingBlock: '5rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '800px',
        height: '400px',
        borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(251,191,36,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)',
        backgroundSize: '32px 32px',
        pointerEvents: 'none',
      }} />

      <div ref={ref} className="section-container" style={{ position: 'relative', zIndex: 1 }}>
        <SectionHeader isInView={isInView} />

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '1rem',
            marginBottom: '4rem',
            maxWidth: '800px',
            marginInline: 'auto',
          }}
          id="stats-grid"
        >
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} idx={i} isInView={isInView} />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.5 }}
          style={{ marginBottom: '3rem' }}
        >
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            marginBottom: '1.5rem',
          }}>
            <div style={{ flex: 1, height: '1px', maxWidth: '120px', background: 'linear-gradient(90deg, transparent, rgba(245,158,11,0.3))' }} />
            <div style={{
              padding: '0.5rem 1.25rem',
              borderRadius: '9999px',
              background: 'rgba(245,158,11,0.1)',
              border: '1px solid rgba(245,158,11,0.3)',
              color: '#fbbf24',
              fontSize: '0.75rem',
              fontWeight: 700,
              whiteSpace: 'nowrap',
            }}>
              🎓 Senior Inter (MPC & BiPC)
            </div>
            <div style={{ flex: 1, height: '1px', maxWidth: '120px', background: 'linear-gradient(90deg, rgba(245,158,11,0.3), transparent)' }} />
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(1, 1fr)',
            gap: '1rem',
          }} id="seniors-grid">
            {SENIORS.map((s, i) => (
              <AchieverCard key={s.name} person={s} idx={i} baseDelay={0.35} />
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            marginBottom: '1.5rem',
          }}>
            <div style={{ flex: 1, height: '1px', maxWidth: '120px', background: 'linear-gradient(90deg, transparent, rgba(96,165,250,0.3))' }} />
            <div style={{
              padding: '0.5rem 1.25rem',
              borderRadius: '9999px',
              background: 'rgba(96,165,250,0.1)',
              border: '1px solid rgba(96,165,250,0.3)',
              color: '#60a5fa',
              fontSize: '0.75rem',
              fontWeight: 700,
              whiteSpace: 'nowrap',
            }}>
              📚 Junior Inter (MPC & BiPC)
            </div>
            <div style={{ flex: 1, height: '1px', maxWidth: '120px', background: 'linear-gradient(90deg, rgba(96,165,250,0.3), transparent)' }} />
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(1, 1fr)',
            gap: '1rem',
          }} id="juniors-grid">
            {JUNIORS.map((s, i) => (
              <AchieverCard key={s.name} person={s} idx={i} baseDelay={0.5} />
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (min-width: 640px)  {
          #stats-grid { grid-template-columns: repeat(4, 1fr) !important; }
          #seniors-grid { grid-template-columns: repeat(2, 1fr) !important; }
          #juniors-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (min-width: 1024px) {
          #seniors-grid { grid-template-columns: repeat(4, 1fr) !important; }
          #juniors-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}
