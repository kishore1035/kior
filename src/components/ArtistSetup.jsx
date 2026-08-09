import React from 'react';
import { motion } from 'framer-motion';

export function ArtistSetup() {
  return (
    <section className="setup">
      <div className="wrap">
        <motion.div
          className="setup-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
        >
          <div className="setup-grid">

            <div>
              <p className="t-accent-label" style={{ marginBottom: '1.25rem' }}>
                How the music is made
              </p>
              <h2 className="setup-headline">
                One Android Phone.
                <br />
                One Laptop.
                <br />
                <em>No Studio.</em>
              </h2>
            </div>

            <div className="setup-body">
              <p className="quote">
                "I started with what I had instead of waiting until I had everything."
              </p>
              <p>
                Most of what I've created has been recorded using an Android mobile phone,
                with one laptop doing most of the rest of the work. I record vocals on the phone.
                I experiment with sounds and work on production through the laptop.
              </p>
              <p>
                I learn things as I go and figure out solutions with whatever I currently have.
                Future goal: a dedicated recording setup and fewer technical limits.
                But until then, the music doesn't wait.
              </p>
              <div style={{
                marginTop: '1rem',
                paddingTop: '1rem',
                borderTop: '1px solid var(--col-border)',
                display: 'flex',
                justifyContent: 'space-between',
              }}>
                <span className="t-label">kior · independent setup</span>
                <span className="t-accent-label">2026</span>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
