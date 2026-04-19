import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Phone, MapPin, GraduationCap, Send, User, MessageSquare, Mail, Loader2 } from 'lucide-react';
import emailjs from '@emailjs/browser';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
const EMAILJS_ADMIN_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || ''; 
const EMAILJS_USER_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_USER_TEMPLATE_ID || '';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));
    setError('');
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // 1. Send Full Details to Admin
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_ADMIN_TEMPLATE_ID,
        {
          name: form.name,
          email: form.email,
          phone: form.phone,
          message: form.message,
        },
        EMAILJS_PUBLIC_KEY
      );

      // 2. Send "Thank You" Confirmation to User 
      if (EMAILJS_USER_TEMPLATE_ID && EMAILJS_USER_TEMPLATE_ID !== 'your_user_template_id') {
        try {
          await emailjs.send(
            EMAILJS_SERVICE_ID,
            EMAILJS_USER_TEMPLATE_ID,
            {
              // Sending multiple variants to match whatever is in your template
              name: form.name,
              to_name: form.name,
              email: form.email,
              to_email: form.email,
              message: "Thank you for contacting Bodhini Junior College. We have received your enquiry and our team will get back to you within 24 hours."
            },
            EMAILJS_PUBLIC_KEY
          );
        } catch (userEmailErr) {
          console.error('Confirmation email failed. Check if template exists and keys match:', userEmailErr);
        }
      }

      setSent(true);
      setForm({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setSent(false), 5000);
    } catch (err) {
      console.error('EmailJS Error:', err);
      setError('Failed to send enquiry. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="section-base"
      style={{ background: '#060c24' }}
    >
      <div className="section-divider-top section-divider-gold" />

      {/* Radial */}
      <div style={{
        position: 'absolute', bottom: '-10%', right: '-6%',
        width: '420px', height: '420px', borderRadius: '50%', pointerEvents: 'none',
        background: 'radial-gradient(circle, rgba(30,58,138,0.1) 0%, transparent 70%)',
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
            Reach Out
          </div>
          <h2 className="section-title">
            Get In <span className="text-gold">Touch</span>
          </h2>
          <p className="section-sub">
            Ready to take the next step? Contact us for admissions, inquiries, or to schedule a visit.
          </p>
        </motion.div>

        {/* ── 2-col layout ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '2.5rem',
          alignItems: 'start',
        }} id="contact-grid">

          {/* ── Left: Info ── */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
          >
            {/* Principal card */}
            <div style={{
              padding: '1.75rem',
              background: 'linear-gradient(135deg, rgba(30,58,138,0.35), rgba(13,27,75,0.55))',
              border: '1px solid rgba(245,158,11,0.18)',
              borderRadius: '1.25rem',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.125rem', marginBottom: '1rem' }}>
                <div style={{
                  width: '56px', height: '56px', borderRadius: '14px', flexShrink: 0,
                  background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                  boxShadow: '0 8px 24px rgba(245,158,11,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <GraduationCap size={26} color="#05081a" strokeWidth={2.5} />
                </div>
                <div>
                  <p style={{ fontSize: '0.75rem', color: '#475569', fontWeight: 500, marginBottom: '0.2rem' }}>
                    Principal
                  </p>
                  <h3 style={{ fontWeight: 800, color: '#f1f5f9', fontSize: '1.125rem', lineHeight: 1.2 }}>
                    K. Gajendra
                  </h3>
                  <p style={{ fontSize: '0.8125rem', color: '#f59e0b', marginTop: '0.1rem' }}>
                    MSc Org Chemistry, B.Ed
                  </p>
                </div>
              </div>
              <p style={{ fontSize: '0.875rem', color: '#64748b', lineHeight: 1.7 }}>
                With extensive experience in academic leadership, Principal K. Gajendra leads Bodhini
                with a vision to empower every student through quality education and strong values.
              </p>
            </div>

            {/* Phone */}
            <a
              href="tel:+919951860868"
              style={{ textDecoration: 'none' }}
            >
              <motion.div
                whileHover={{ x: 4 }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '1rem',
                  padding: '1.25rem 1.375rem', borderRadius: '0.875rem',
                  background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)',
                  transition: 'border-color 0.2s ease', cursor: 'pointer',
                }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(245,158,11,0.3)')}
                onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)')}
              >
                <div className="icon-box" style={{
                  background: 'rgba(245,158,11,0.09)', border: '1px solid rgba(245,158,11,0.2)',
                  color: '#f59e0b', flexShrink: 0,
                }}>
                  <Phone size={20} />
                </div>
                <div>
                  <p style={{ fontSize: '0.75rem', color: '#475569', marginBottom: '0.2rem' }}>
                    Phone / WhatsApp
                  </p>
                  <p style={{ fontSize: '1rem', fontWeight: 700, color: '#f1f5f9' }}>
                    +91 99518 60868
                  </p>
                </div>
              </motion.div>
            </a>

            {/* Location */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: '1rem',
              padding: '1.25rem 1.375rem', borderRadius: '0.875rem',
              background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)',
            }}>
              <div className="icon-box" style={{
                background: 'rgba(96,165,250,0.09)', border: '1px solid rgba(96,165,250,0.2)',
                color: '#60a5fa', flexShrink: 0,
              }}>
                <MapPin size={20} />
              </div>
              <div>
                <p style={{ fontSize: '0.75rem', color: '#475569', marginBottom: '0.2rem' }}>
                  Location
                </p>
                <p style={{ fontSize: '1rem', fontWeight: 700, color: '#f1f5f9' }}>
                  Shanthinagar, Telangana
                </p>
              </div>
            </div>

            {/* Map placeholder */}
            <div style={{
              height: '180px', borderRadius: '1rem', overflow: 'hidden',
              background: 'linear-gradient(135deg, rgba(30,58,138,0.25), rgba(13,27,75,0.45))',
              border: '1px solid rgba(96,165,250,0.15)',
              position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <div style={{
                position: 'absolute', inset: 0, opacity: 0.12,
                backgroundImage: `linear-gradient(rgba(96,165,250,0.5) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(96,165,250,0.5) 1px, transparent 1px)`,
                backgroundSize: '28px 28px',
              }} />
              <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                <motion.div
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                  style={{
                    width: '40px', height: '40px', borderRadius: '50%',
                    background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 0.625rem',
                    boxShadow: '0 4px 16px rgba(245,158,11,0.4)',
                  }}
                >
                  <MapPin size={18} color="#05081a" />
                </motion.div>
                <p style={{ color: '#60a5fa', fontWeight: 600, fontSize: '0.875rem' }}>
                  Bodhini Junior College
                </p>
                <p style={{ color: '#334155', fontSize: '0.75rem', marginTop: '0.2rem' }}>
                  Shanthinagar, AP
                </p>
                <a
                  href="https://maps.google.com"
                  target="_blank" rel="noopener noreferrer"
                  style={{ display: 'inline-block', marginTop: '0.5rem', fontSize: '0.7rem', color: '#fbbf24', textDecoration: 'underline' }}
                >
                  Open in Google Maps ↗
                </a>
              </div>
            </div>
          </motion.div>

          {/* ── Right: Form ── */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.2 }}
          >
            <form
              onSubmit={onSubmit}
              style={{
                background: 'linear-gradient(135deg, rgba(30,58,138,0.18), rgba(13,27,75,0.38))',
                border: '1px solid rgba(245,158,11,0.13)',
                borderRadius: '1.5rem',
                padding: '2.25rem',
              }}
            >
              <h3 style={{
                fontWeight: 800, color: '#f1f5f9',
                fontSize: '1.375rem', marginBottom: '0.375rem',
              }}>
                Send an Enquiry
              </h3>
              <p style={{
                fontSize: '0.875rem', color: '#475569',
                marginBottom: '2rem', lineHeight: 1.6,
              }}>
                Fill in your details and we'll get back to you within 24 hours.
              </p>

              {/* Name */}
              <div style={{ marginBottom: '1.25rem' }}>
                <label className="form-label">
                  <User size={13} style={{ display: 'inline', marginRight: '0.375rem', verticalAlign: 'middle' }} />
                  Your Name
                </label>
                <input
                  type="text" name="name" value={form.name}
                  onChange={onChange} required
                  placeholder="Enter your full name"
                  className="form-input"
                />
              </div>

              {/* Email */}
              <div style={{ marginBottom: '1.25rem' }}>
                <label className="form-label">
                  <Mail size={13} style={{ display: 'inline', marginRight: '0.375rem', verticalAlign: 'middle' }} />
                  Email Address
                </label>
                <input
                  type="email" name="email" value={form.email}
                  onChange={onChange} required
                  placeholder="your@email.com"
                  className="form-input"
                />
              </div>

              {/* Phone */}
              <div style={{ marginBottom: '1.25rem' }}>
                <label className="form-label">
                  <Phone size={13} style={{ display: 'inline', marginRight: '0.375rem', verticalAlign: 'middle' }} />
                  Phone Number
                </label>
                <input
                  type="tel" name="phone" value={form.phone}
                  onChange={onChange} required
                  placeholder="+91 XXXXX XXXXX"
                  className="form-input"
                />
              </div>

              {/* Message */}
              <div style={{ marginBottom: '1.75rem' }}>
                <label className="form-label">
                  <MessageSquare size={13} style={{ display: 'inline', marginRight: '0.375rem', verticalAlign: 'middle' }} />
                  Message
                </label>
                <textarea
                  name="message" value={form.message}
                  onChange={onChange} required rows={5}
                  placeholder="Ask about admissions, courses, fees…"
                  className="form-input"
                  style={{ resize: 'none' }}
                />
              </div>

              <motion.button
                type="submit"
                disabled={loading || sent}
                whileHover={{ scale: loading || sent ? 1 : 1.03 }} whileTap={{ scale: loading || sent ? 1 : 0.97 }}
                className="btn btn-primary"
                style={{ 
                  width: '100%', justifyContent: 'center', fontSize: '1rem',
                  opacity: loading || sent ? 0.7 : 1,
                  cursor: loading || sent ? 'not-allowed' : 'pointer',
                }}
              >
                {loading ? (<Loader2 size={17} className="animate-spin" />) : sent ? '✓ Message Sent!' : (<>Send Enquiry <Send size={17} /></>)}
              </motion.button>

              {error && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                  style={{ textAlign: 'center', marginTop: '1rem', color: '#f87171', fontSize: '0.875rem' }}
                >
                  {error}
                </motion.p>
              )}

              {sent && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                  style={{
                    textAlign: 'center', marginTop: '1rem',
                    color: '#34d399', fontSize: '0.875rem',
                  }}
                >
                  We'll contact you within 24 hours. Thank you!
                </motion.p>
              )}
            </form>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          #contact-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </section>
  );
}
