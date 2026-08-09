import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PageTransition } from '../components/PageTransition';
import { TrackList } from '../components/TrackList';
import { releases } from '../data/releases';
import { tracks } from '../data/tracks';
import { useAudio } from '../context/AudioContext';

export function Music() {
  const [activeTab, setActiveTab] = useState('tracklist');
  const { playTrack } = useAudio();

  return (
    <PageTransition>
      <div className="page-content">
        <div className="wrap">

          {/* Header */}
          <div style={{ paddingTop: '3rem', paddingBottom: '3.5rem', borderBottom: '1px solid var(--col-border)', marginBottom: '3.5rem' }}>
            <p className="t-accent-label" style={{ marginBottom: '0.75rem' }}>Discography & Lyrics</p>
            <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(3rem, 8vw, 6rem)', color: 'var(--col-ink)', lineHeight: 1, letterSpacing: '-0.02em' }}>
              Music
            </h1>
          </div>

          {/* Releases */}
          {releases.map((rel, i) => (
            <motion.div
              key={rel.id}
              className="music-release-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="release-grid">
                <div className="release-art" onClick={() => rel.tracks[0] !== 'Tracklist to be updated' && playTrack(tracks[0])} style={{ cursor: rel.isReleased ? 'pointer' : 'default' }}>
                  <img src={rel.artwork} alt={rel.title} />
                  <span className="release-art-badge">CHAPTER {rel.chapterNumber} · {rel.type}</span>
                </div>

                <div className="release-info">
                  <span className="pill">{rel.status}</span>
                  <h2 className="release-title">{rel.title}</h2>
                  <p className="release-desc">{rel.description}</p>
                  {(rel.spotify || rel.appleMusic) && (
                    <div className="release-ctas">
                      {rel.spotify && (
                        <a
                          href={rel.spotify}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary"
                        >
                          Listen on Spotify
                        </a>
                      )}
                      {rel.appleMusic && (
                        <a
                          href={rel.appleMusic}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary"
                        >
                          Apple Music
                        </a>
                      )}
                    </div>
                  )}
                  <p className="t-label" style={{ marginBottom: '0.5rem' }}>Tracks</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                    {rel.tracks.map((t, ti) => (
                      <span key={ti} style={{ fontSize: '0.88rem', color: 'var(--col-dim)', paddingLeft: '0.5rem', borderLeft: '2px solid var(--col-border)' }}>
                        {ti + 1 < 10 ? `0${ti + 1}` : ti + 1}. {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Tracklist + Lyrics Tab Block */}
          <div style={{ background: 'var(--col-white)', border: '1px solid var(--col-border)', borderRadius: 24, padding: 'clamp(2rem, 4vw, 3.5rem)', marginBottom: '3rem', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>

            <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '1px solid var(--col-border)', paddingBottom: '1rem', marginBottom: '2rem' }}>
              {['tracklist', 'lyrics'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    fontFamily: 'var(--sans)',
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    padding: '0.45rem 1.1rem',
                    borderRadius: 100,
                    border: 'none',
                    background: activeTab === tab ? 'var(--col-ink)' : 'transparent',
                    color: activeTab === tab ? '#fff' : 'var(--col-dim)',
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>

            {activeTab === 'tracklist' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <span className="t-accent-label">EP 01 · The Things We Don't Say</span>
                  <span className="t-label">5 songs</span>
                </div>
                <TrackList tracks={tracks} />
              </div>
            )}

            {activeTab === 'lyrics' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {tracks.map(t => (
                  <div key={t.id} style={{ padding: '1.5rem', background: 'var(--col-bg)', borderRadius: 16, border: '1px solid var(--col-border)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                      <div>
                        <span className="t-accent-label">{t.trackNumber}</span>
                        <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.25rem', color: 'var(--col-ink)', marginTop: '0.25rem' }}>{t.title}</h3>
                      </div>
                      <span className="t-label">{t.duration}</span>
                    </div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--col-dim)', lineHeight: 1.75, fontStyle: 'italic' }}>
                      {t.description}
                    </p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--col-border)', marginTop: '1rem', fontFamily: 'var(--sans)', paddingTop: '0.75rem', borderTop: '1px solid var(--col-border)' }}>
                      [Official lyrics to be added for this track]
                    </p>
                  </div>
                ))}
              </div>
            )}

          </div>

        </div>
      </div>
    </PageTransition>
  );
}

export default Music;
