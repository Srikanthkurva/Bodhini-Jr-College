import { Phone, MapPin } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Courses', href: '#courses' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

// const SOCIALS = [
//   { icon: <Share2 size={17} />, label: 'Facebook' },
//   { icon: <Heart size={17} />, label: 'Instagram' },
//   { icon: <MessageCircle size={17} />, label: 'Twitter' },
//   { icon: <Play size={17} />, label: 'YouTube' },
// ];

const scrollTo = (href: string) =>
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

export default function Footer() {
  return (
    <footer style={{
      background: 'linear-gradient(180deg, #020817 0%, #01040e 100%)',
      borderTop: '1px solid rgba(245,158,11,0.12)',
    }}>
      <div className="section-container" style={{ paddingTop: '4.5rem', paddingBottom: '2rem' }}>

        {/* ── Top grid ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '3rem',
          marginBottom: '3rem',
        }} id="footer-grid">

          {/* Brand */}
          <div style={{ maxWidth: '340px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1.75rem' }}>
              <div className="relative w-20 h-20 rounded-full overflow-hidden bg-white flex items-center justify-center border-4 border-amber-500/10 shadow-2xl shadow-black/50">
                <img
                  src="/logo.png"
                  alt="Bodhini Logo"
                  className="w-full h-full object-contain p-2"
                />
              </div>
              <div>
                <p style={{ fontWeight: 900, color: '#f8fafc', fontSize: '1.125rem', lineHeight: 1, letterSpacing: '-0.02em' }}>
                  BODHINI
                </p>
                <p style={{ fontSize: '0.75rem', color: '#f59e0b', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                  Junior College
                </p>
              </div>
            </div>

            <p style={{
              fontSize: '0.875rem', color: '#334155', lineHeight: 1.75,
              marginBottom: '1.5rem',
            }}>
              Nurturing Excellence, Shaping Futures. A premier institution dedicated to academic
              excellence and holistic student development in Shanthinagar.
            </p>

            {/* Social icons */}
            {/* <div style={{ display: 'flex', gap: '0.625rem' }}>
              {SOCIALS.map(s => (
                <motion.button
                  key={s.label} whileHover={{ y: -3 }} whileTap={{ scale: 0.93 }}
                  aria-label={s.label}
                  style={{
                    width: '38px', height: '38px', borderRadius: '10px',
                    background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
                    color: '#475569', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(245,158,11,0.1)';
                    e.currentTarget.style.borderColor = 'rgba(245,158,11,0.3)';
                    e.currentTarget.style.color = '#f59e0b';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                    e.currentTarget.style.color = '#475569';
                  }}
                >
                  {s.icon}
                </motion.button>
              ))}
            </div> */}
          </div>

          {/* Quick links */}
          <div>
            <h4 style={{
              fontWeight: 700, color: '#64748b', fontSize: '0.75rem',
              letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1.25rem',
            }}>
              Quick Links
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {NAV_LINKS.map(link => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    style={{
                      background: 'none', border: 'none', cursor: 'pointer',
                      fontSize: '0.9rem', color: '#334155', fontFamily: 'inherit',
                      display: 'flex', alignItems: 'center', gap: '0.5rem',
                      transition: 'color 0.2s',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#fbbf24')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#334155')}
                  >
                    <span style={{
                      width: '5px', height: '5px', borderRadius: '50%',
                      background: 'currentColor', flexShrink: 0,
                    }} />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 style={{
              fontWeight: 700, color: '#64748b', fontSize: '0.75rem',
              letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1.25rem',
            }}>
              Contact
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.125rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <Phone size={15} color="#f59e0b" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <p style={{ fontSize: '0.75rem', color: '#334155', marginBottom: '0.2rem' }}>
                    Phone / Admissions
                  </p>
                  <a
                    href="tel:+919951860868"
                    style={{ fontSize: '0.9375rem', fontWeight: 700, color: '#f1f5f9', textDecoration: 'none' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#fbbf24')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#f1f5f9')}
                  >
                    +91 99518 60868
                  </a>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <MapPin size={15} color="#60a5fa" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <p style={{ fontSize: '0.75rem', color: '#334155', marginBottom: '0.2rem' }}>
                    Address
                  </p>
                  <p style={{ fontSize: '0.9375rem', fontWeight: 600, color: '#cbd5e1' }}>
                    Shanthinagar, Telangana
                  </p>
                </div>
              </div>

              <div style={{
                padding: '1rem 1.125rem', borderRadius: '0.875rem',
                background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.15)',
                textAlign: 'center',
              }}>
                <p style={{ color: '#fbbf24', fontWeight: 700, fontSize: '0.875rem' }}>
                  🎓 Admissions Open
                </p>
                <p style={{ color: '#334155', fontSize: '0.75rem', marginTop: '0.25rem' }}>
                  Academic Year 2026–27
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Divider ── */}
        <div style={{
          height: '1px', marginBottom: '1.5rem',
          background: 'linear-gradient(90deg, transparent, rgba(245,158,11,0.18), transparent)',
        }} />

        {/* ── Copyright ── */}
        <div style={{
          display: 'flex', flexWrap: 'wrap', alignItems: 'center',
          justifyContent: 'space-between', gap: '0.5rem',
        }}>
          <p style={{ fontSize: '0.8125rem', color: '#1e293b' }}>
            © {new Date().getFullYear()} Bodhini Junior College, Shanthinagar. All rights reserved.
          </p>
        </div>
      </div>

      <style>{`
        @media (min-width: 640px)  { #footer-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (min-width: 1024px) { #footer-grid { grid-template-columns: 2fr 1fr 1fr !important; } }
      `}</style>
    </footer>
  );
}
