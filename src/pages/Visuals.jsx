import React from 'react';
import { motion } from 'framer-motion';
import { PageTransition } from '../components/PageTransition';

const assets = [
  {
    category: 'Artist Portrait',
    title: 'kior — Silhouette',
    note: 'Official artist photograph.',
    src: '/images/artist/hero.jpg',
  },
  {
    category: 'Official EP 01 Cover',
    title: "The Things We Don\u2019t Say",
    note: 'Official Chapter I artwork.',
    src: '/images/releases/the-things-we-dont-say.jpg',
  },
  {
    category: 'Official EP 02 Cover',
    title: 'Say It Anyway',
    note: 'Official Chapter II artwork.',
    src: '/images/releases/say-it-anyway.jpg',
  },
];

export function Visuals() {
  return (
    <PageTransition>
      <div className="page-content">
        <div className="wrap">

          <div style={{ paddingTop: '3rem', paddingBottom: '3.5rem', borderBottom: '1px solid var(--col-border)', marginBottom: '3.5rem' }}>
            <p className="t-accent-label" style={{ marginBottom: '0.75rem' }}>Official Assets Only</p>
            <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(3rem, 8vw, 6rem)', color: 'var(--col-ink)', lineHeight: 1, letterSpacing: '-0.02em' }}>
              Visuals
            </h1>
            <p style={{ marginTop: '1rem', fontSize: '0.95rem', color: 'var(--col-dim)', maxWidth: 520, lineHeight: 1.75 }}>
              Official photography and release artwork only. No fake galleries. No stock images.
            </p>
          </div>

          <div className="visuals-grid">
            {assets.map((a, i) => (
              <motion.div
                key={a.title}
                className="visual-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="visual-img">
                  <img src={a.src} alt={a.title} />
                </div>
                <div className="visual-info">
                  <div className="visual-category">{a.category}</div>
                  <div className="visual-name">{a.title}</div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--col-dim)', marginTop: '0.35rem' }}>{a.note}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </PageTransition>
  );
}

export default Visuals;
