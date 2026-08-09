import React from 'react';
import { motion } from 'framer-motion';
import { chapters } from '../data/chapters';

/* Colour palettes per chapter for coming soon cards */
const comingSoonPalette = {
  '03': {
    bg: 'linear-gradient(135deg, #0f0c1a 0%, #1a1028 50%, #0c0f1e 100%)',
    accent: '#a78bfa',
    dot: '#7c3aed',
    grain: 'rgba(120,80,220,0.06)',
    textColor: '#fff',
    mutedColor: 'rgba(255,255,255,0.45)',
  },
  '04': {
    bg: 'linear-gradient(135deg, #1a1208 0%, #2a1f0e 50%, #0f1208 100%)',
    accent: '#fbbf24',
    dot: '#d97706',
    grain: 'rgba(200,160,60,0.06)',
    textColor: '#fff',
    mutedColor: 'rgba(255,255,255,0.45)',
  },
};

function ComingSoonCard({ chapter }) {
  const pal = comingSoonPalette[chapter.number] || comingSoonPalette['03'];

  return (
    <div
      style={{
        width: '100%',
        aspectRatio: '16/9',
        position: 'relative',
        overflow: 'hidden',
        background: pal.bg,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '1.5rem',
      }}
    >
      {/* SVG noise grain overlay */}
      <svg
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.35, pointerEvents: 'none' }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id={`grain-${chapter.number}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="4" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
          <feBlend in="SourceGraphic" mode="overlay" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#grain-${chapter.number})`} opacity="0.4" />
      </svg>

      {/* Glow blob */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 180,
        height: 180,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${pal.grain.replace('0.06', '0.18')} 0%, transparent 70%)`,
        filter: 'blur(40px)',
        pointerEvents: 'none',
      }} />

      {/* Top row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 1 }}>
        <span style={{
          fontFamily: 'var(--sans)',
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color: pal.mutedColor,
        }}>
          kior · CHAPTER {chapter.number}
        </span>
        <motion.span
          animate={{ opacity: [1, 0.4, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            fontFamily: 'var(--sans)',
            fontSize: 9,
            fontWeight: 700,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: pal.accent,
            background: `${pal.accent}18`,
            border: `1px solid ${pal.accent}40`,
            borderRadius: 100,
            padding: '0.3rem 0.85rem',
          }}
        >
          COMING SOON
        </motion.span>
      </div>

      {/* Center: big EP title */}
      <div style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1,
        pointerEvents: 'none',
      }}>
        <span style={{
          fontFamily: 'var(--serif)',
          fontSize: 'clamp(1.6rem, 4vw, 2.6rem)',
          color: `${pal.textColor}18`,
          letterSpacing: '0.08em',
          userSelect: 'none',
          whiteSpace: 'nowrap',
          fontStyle: 'italic',
        }}>
          {chapter.title}
        </span>
      </div>

      {/* Bottom: chapter info */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <p style={{
          fontFamily: 'var(--serif)',
          fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
          color: pal.textColor,
          lineHeight: 1.15,
          marginBottom: '0.3rem',
        }}>
          {chapter.title}
        </p>
        <p style={{
          fontFamily: 'var(--sans)',
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: pal.mutedColor,
        }}>
          {chapter.subtitle}
        </p>
      </div>

      {/* Accent dot bottom-right */}
      <div style={{
        position: 'absolute',
        bottom: '1.25rem',
        right: '1.25rem',
        width: 8,
        height: 8,
        borderRadius: '50%',
        background: pal.accent,
        zIndex: 1,
      }} />
    </div>
  );
}

export function FourEPJourney() {
  return (
    <section style={{ paddingBlock: '7rem', borderTop: '1px solid var(--col-border)' }}>
      <div className="wrap">

        {/* Header */}
        <div className="section-header">
          <div>
            <p className="t-accent-label" style={{ marginBottom: '0.5rem' }}>FOUR-PART ARTISTIC JOURNEY</p>
            <h2 className="section-title">The Four EPs</h2>
          </div>
          <p className="t-label" style={{ maxWidth: 280, textAlign: 'right', lineHeight: 1.7 }}>
            An evolving story told through four chapters. Two released, two upcoming.
          </p>
        </div>

        {/* Grid */}
        <div className="chapters-grid">
          {chapters.map((ch, i) => (
            <motion.div
              key={ch.number}
              className="chapter-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              {/* Art Panel */}
              {ch.isReleased && ch.artwork ? (
                <div className="chapter-art" style={{ position: 'relative' }}>
                  <img src={ch.artwork} alt={ch.title} />
                  <span className="chapter-art-badge">
                    CHAPTER {ch.number} · {ch.status}
                  </span>
                </div>
              ) : (
                <ComingSoonCard chapter={ch} />
              )}

              {/* Card body */}
              <div className="chapter-body">
                <span className="chapter-num-label">CHAPTER {ch.number}</span>
                <h3 className="chapter-title">{ch.title}</h3>
                <p className="chapter-desc">{ch.description}</p>
                <div className="chapter-tags">
                  {ch.theme.map(t => (
                    <span key={t} className="chapter-tag">#{t}</span>
                  ))}
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
