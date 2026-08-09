import React from 'react';
import { motion } from 'framer-motion';
import { useAudio } from '../context/AudioContext';
import { tracks } from '../data/tracks';
import { TrackList } from './TrackList';

export function LatestRelease() {
  const { playTrack, isPlaying, currentTrack } = useAudio();
  const epIsPlaying = isPlaying && currentTrack?.release === "The Things We Don't Say";

  return (
    <section className="release">
      <div className="wrap">

        <div className="section-header">
          <div>
            <p className="t-accent-label" style={{ marginBottom: '0.5rem' }}>CURRENT RELEASE · EP 01</p>
            <h2 className="section-title">Latest Music</h2>
          </div>
          <a
            href="https://open.spotify.com/artist/4Zc0UqYZV7uLrLhomZmjYl"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            style={{ flexShrink: 0 }}
          >
            Open on Spotify
          </a>
        </div>

        <div className="release-grid">

          {/* Album Art */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <div
              className="release-art"
              onClick={() => playTrack(tracks[0])}
            >
              <img
                src="/images/releases/the-things-we-dont-say.jpg"
                alt="The Things We Don't Say EP"
              />
              <div className="release-art-overlay">
                <div className="play-circle">
                  {epIsPlaying ? (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--col-accent)">
                      <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                    </svg>
                  ) : (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--col-ink)" style={{ transform: 'translateX(2px)' }}>
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  )}
                </div>
              </div>
              <span className="release-art-badge">CHAPTER I · EP</span>
            </div>
          </motion.div>

          {/* Info + Tracklist */}
          <motion.div
            className="release-info"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="pill">RELEASED · 2026</span>
            <h3 className="release-title">The Things We Don't Say</h3>
            <p className="release-desc">
              The initial quiet after something ends. Built on unspoken confessions, late-night notes,
              and memories that refuse to fade.
            </p>

            <div className="release-ctas">
              <button
                className="btn-primary"
                onClick={() => playTrack(tracks[0])}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  {epIsPlaying
                    ? <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                    : <path d="M8 5v14l11-7z" />
                  }
                </svg>
                {epIsPlaying ? 'PAUSE EP' : 'PLAY EP'}
              </button>
              <a
                href="https://open.spotify.com/artist/4Zc0UqYZV7uLrLhomZmjYl"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                LISTEN ON SPOTIFY
              </a>
            </div>

            <div style={{ marginBottom: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="t-label">Tracklist · 5 songs</span>
              <span className="t-label">select to play</span>
            </div>

            <TrackList tracks={tracks} />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
