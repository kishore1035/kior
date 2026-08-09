import React from 'react';
import { motion } from 'framer-motion';
import { bios } from '../data/bios';

const paragraphs = bios.identity.trim().split('\n\n');

export function WhoIsKior() {
  return (
    <section style={{
      paddingBlock: '8rem',
      borderTop: '1px solid var(--col-border)',
      background: 'var(--col-ink)',
      color: '#fff',
    }}>
      <div className="wrap">

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '5rem',
          alignItems: 'start',
        }}
          className="who-grid"
        >

          {/* Left: Label + Headline */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
            style={{ position: 'sticky', top: 'calc(var(--nav-h) + 2rem)' }}
          >
            <p style={{
              fontFamily: 'var(--sans)',
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.4)',
              marginBottom: '1.5rem',
            }}>
              WHO IS KIOR
            </p>

            <h2 style={{
              fontFamily: 'var(--serif)',
              fontSize: 'clamp(2.75rem, 6vw, 5rem)',
              lineHeight: 1,
              letterSpacing: '-0.02em',
              color: '#fff',
              marginBottom: '2rem',
            }}>
              kior isn't
              <br />
              just a name.
              <br />
              <span style={{ color: 'rgba(255,255,255,0.35)', fontStyle: 'italic' }}>
                It's a feeling.
              </span>
            </h2>

            <p style={{
              fontFamily: 'var(--sans)',
              fontSize: '0.9rem',
              color: 'rgba(255,255,255,0.45)',
              lineHeight: 1.75,
              maxWidth: 340,
            }}>
              A character that already lives inside almost everyone — he just didn't have a name until now.
            </p>
          </motion.div>

          {/* Right: Scrolling Bio Paragraphs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {paragraphs.map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                style={{
                  fontFamily: i === 0 ? 'var(--serif)' : 'var(--sans)',
                  fontSize: i === 0 ? 'clamp(1.25rem, 2.5vw, 1.65rem)' : '1rem',
                  fontStyle: i === 0 ? 'normal' : 'normal',
                  color: i === 0 ? '#fff' : 'rgba(255,255,255,0.62)',
                  lineHeight: i === 0 ? 1.45 : 1.85,
                  paddingBottom: i < paragraphs.length - 1 ? '2.5rem' : 0,
                  borderBottom: i < paragraphs.length - 1 ? '1px solid rgba(255,255,255,0.08)' : 'none',
                }}
              >
                {para}
              </motion.p>
            ))}

            {/* Sign-off line */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              style={{
                paddingTop: '1.5rem',
                borderTop: '1px solid rgba(255,255,255,0.12)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
              }}
            >
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--col-accent)', display: 'inline-block', flexShrink: 0 }} />
              <span style={{
                fontFamily: 'var(--sans)',
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.3)',
              }}>
                That's the whole point.
              </span>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Responsive grid fix */}
      <style>{`
        @media (max-width: 860px) {
          .who-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
          .who-grid > *:first-child {
            position: static !important;
          }
        }
      `}</style>
    </section>
  );
}
