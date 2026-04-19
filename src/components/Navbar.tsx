import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home',         href: '#home' },
  { label: 'About',        href: '#about' },
  { label: 'Courses',      href: '#courses' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact',      href: '#contact' },
];

const scrollTo = (href: string) => {
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
};

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false);
  const [menuOpen,    setMenuOpen]    = useState(false);
  const [activeLink,  setActiveLink]  = useState('#home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setActiveLink(href);
    setMenuOpen(false);
    scrollTo(href);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
          background: scrolled ? 'rgba(9,14,40,0.95)' : 'rgba(9,14,40,0.4)',
          backdropFilter: 'blur(16px)',
          borderBottom: scrolled ? '1px solid rgba(245,158,11,0.12)' : '1px solid rgba(255,255,255,0.05)',
          boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.3)' : 'none',
          transition: 'background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease',
          height: '72px',
        }}
      >
        <div className="section-container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px' }}>

            {/* ── Logo ── */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              onClick={() => handleNav('#home')}
              className="flex items-center gap-3 cursor-pointer"
            >
              <div className="relative w-16 h-16 rounded-full overflow-hidden bg-white flex items-center justify-center border-2 border-amber-500/20 shadow-xl shadow-amber-500/10">
                <img 
                  src="/logo.png" 
                  alt="Bodhini Logo" 
                  className="w-full h-full object-contain p-1.5"
                />
              </div>
              <div className="flex flex-col">
                <p style={{ fontWeight: 900, color: '#f8fafc', fontSize: '1.25rem', lineHeight: 1, letterSpacing: '-0.02em' }}>
                  BODHINI
                </p>
                <p style={{ fontSize: '0.75rem', color: '#f59e0b', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  Junior College
                </p>
              </div>
            </motion.div>

            {/* ── Desktop Links ── */}
            <div style={{ display: 'none', gap: '2.25rem', alignItems: 'center' }}
              className="lg-flex">
              {NAV_LINKS.map(link => (
                <button
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  className={`nav-link ${activeLink === link.href ? 'active' : ''}`}
                  style={{ color: activeLink === link.href ? '#f1f5f9' : '' }}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* ── CTA + Hamburger ── */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <motion.button
                whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                onClick={() => handleNav('#contact')}
                className="btn btn-primary"
                style={{ padding: '0.6rem 1.375rem', fontSize: '0.875rem', display: 'none' }}
                id="nav-cta"
              >
                Admissions Open <ChevronRight size={15} />
              </motion.button>

              <button
                onClick={() => setMenuOpen(p => !p)}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  width: '40px', height: '40px', borderRadius: '8px',
                  background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
                  color: '#cbd5e1', cursor: 'pointer',
                }}
                aria-label="Toggle menu"
                id="hamburger-btn"
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            style={{
              position: 'fixed', top: '72px', left: 0, right: 0, zIndex: 999,
              background: 'rgba(9,14,40,0.98)',
              borderBottom: '1px solid rgba(245,158,11,0.15)',
              backdropFilter: 'blur(24px)',
              padding: '1.25rem 1.5rem 1.5rem',
              display: 'flex', flexDirection: 'column', gap: '0.375rem',
            }}
          >
            {NAV_LINKS.map((link, i) => (
              <motion.button
                key={link.href}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => handleNav(link.href)}
                style={{
                  textAlign: 'left', padding: '0.875rem 1rem',
                  borderRadius: '0.625rem', fontSize: '0.9375rem', fontWeight: 500,
                  color: activeLink === link.href ? '#fbbf24' : '#94a3b8',
                  background: activeLink === link.href ? 'rgba(245,158,11,0.08)' : 'transparent',
                  borderLeft: `3px solid ${activeLink === link.href ? '#f59e0b' : 'transparent'}`,
                  cursor: 'pointer', transition: 'all 0.15s ease',
                }}
              >
                {link.label}
              </motion.button>
            ))}
            <motion.button
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}
              onClick={() => handleNav('#contact')}
              className="btn btn-primary"
              style={{ marginTop: '0.75rem', width: '100%', justifyContent: 'center' }}
            >
              Admissions Open <ChevronRight size={16} />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Inline style to show/hide desktop elements */}
      <style>{`
        @media (min-width: 1024px) {
          .lg-flex { display: flex !important; }
          #nav-cta { display: inline-flex !important; }
          #hamburger-btn { display: none !important; }
        }
      `}</style>
    </>
  );
}
