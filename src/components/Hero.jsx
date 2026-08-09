import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAudio } from '../context/AudioContext';
import { tracks } from '../data/tracks';

export function Hero() {
  const navigate = useNavigate();
  const { togglePlay, isPlaying, playTrack } = useAudio();

  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-grid">

          {/* Left: Text Content */}
          <div>
            <motion.div
              className="hero-eyebrow"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="hero-dot" />
              <span className="t-label">Independent Pop Project</span>
            </motion.div>

            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
            >
              kior
              <br />
              Pop songs about the <br />
              moments that <em>stay with you.</em>
            </motion.h1>

            <motion.p
              className="hero-body"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
            >
              Turning raw feelings, nostalgia, and unsaid thoughts into melodic pop.
              Recorded with one Android mobile phone, one laptop, and the desire to keep making music.
            </motion.p>

            <motion.div
              className="hero-ctas"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.26 }}
            >
              <button
                className="btn-primary"
                onClick={() => playTrack(tracks[0])}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
                {isPlaying ? 'NOW PLAYING' : 'LISTEN NOW'}
              </button>
              <button
                className="btn-secondary"
                onClick={() => navigate('/story')}
              >
                READ THE STORY
              </button>
            </motion.div>

            <motion.div
              className="hero-meta"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.38 }}
            >
              <span className="t-label">One Phone · One Laptop · One Artist</span>
              <span className="t-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                Scroll
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 5v14M5 12l7 7 7-7" />
                </svg>
              </span>
            </motion.div>
          </div>

          {/* Right: Artist Photo */}
          <motion.div
            className="hero-photo"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.14 }}
          >
            <img
              src="/images/artist/hero.jpg"
              alt="kior — artist portrait"
            />
            <span className="hero-photo-badge">kior · 2026</span>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
