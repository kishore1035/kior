import React from 'react';
import { motion } from 'framer-motion';
import { socials } from '../data/socials';
import { siteConfig } from '../data/siteConfig';

export function ConnectSection() {
  return (
    <section className="connect-section">
      <div className="wrap">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
        >
          <p className="t-accent-label" style={{ marginBottom: '1rem' }}>GET IN TOUCH</p>
          <h2 className="connect-title">Let's Connect</h2>
          <p className="connect-body">
            Follow the journey, stream new music, or reach out directly for bookings and inquiries.
          </p>

          <div className="connect-links">
            {socials.map(s => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                {s.name}
              </a>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '4rem' }}>
            <div className="connect-card">
              <div className="connect-card-label">Management / Contact</div>
              <a href={`mailto:${siteConfig.email}`} className="connect-card-email" style={{ color: 'inherit', textDecoration: 'none' }}>
                {siteConfig.email}
              </a>
              <div className="connect-card-note">Official contact for bookings, press &amp; management</div>
            </div>
          </div>

          <div className="connect-signoff">
            <p className="connect-quote">"see you somewhere in the music."</p>
            <p className="connect-sig">kior</p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
