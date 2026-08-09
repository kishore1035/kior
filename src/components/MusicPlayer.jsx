import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAudio } from '../context/AudioContext';

function formatTime(s) {
  if (!s || isNaN(s)) return '0:00';
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec < 10 ? '0' : ''}${sec}`;
}

export function MusicPlayer() {
  const {
    currentTrack, isPlaying, currentTime, duration,
    volume, togglePlay, handleNextTrack, handlePrevTrack,
    seek, changeVolume,
  } = useAudio();

  const [expanded, setExpanded] = useState(false);
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleSeekClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    seek(((e.clientX - rect.left) / rect.width) * duration);
  };

  if (!currentTrack) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: '1.5rem',
      right: '1.5rem',
      zIndex: 90,
    }}>
      <AnimatePresence mode="wait">

        {/* ── EXPANDED PANEL ── */}
        {expanded && (
          <motion.div
            key="expanded"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            style={{
              width: 300,
              background: 'rgba(255,255,255,0.98)',
              backdropFilter: 'blur(20px)',
              border: '1px solid var(--col-border)',
              borderRadius: 20,
              boxShadow: '0 20px 60px rgba(0,0,0,0.12)',
              padding: '1.25rem',
              marginBottom: '0.65rem',
            }}
          >
            {/* Track row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{ width: 42, height: 42, borderRadius: 10, overflow: 'hidden', flexShrink: 0, background: 'var(--col-border)' }}>
                <img src={currentTrack.artwork} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontFamily: 'var(--sans)', fontSize: '0.82rem', fontWeight: 600, color: 'var(--col-ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {currentTrack.title}
                </div>
                <div style={{ fontFamily: 'var(--sans)', fontSize: 10, color: 'var(--col-dim)', marginTop: 2 }}>
                  kior · {currentTrack.release}
                </div>
              </div>
              <button
                onClick={() => setExpanded(false)}
                style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'var(--col-dim)', fontSize: 16, cursor: 'pointer', flexShrink: 0, lineHeight: 1, padding: '0.25rem' }}
                aria-label="Minimize"
              >
                ×
              </button>
            </div>

            {/* Seekbar */}
            <div style={{ marginBottom: '0.875rem' }}>
              <div
                onClick={handleSeekClick}
                style={{ height: 4, background: 'var(--col-border)', borderRadius: 4, cursor: 'pointer', position: 'relative', overflow: 'hidden' }}
              >
                <div style={{ height: '100%', width: `${progress}%`, background: 'var(--col-ink)', borderRadius: 4, transition: 'background 0.15s' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.35rem' }}>
                <span style={{ fontFamily: 'var(--sans)', fontSize: 10, color: 'var(--col-dim)' }}>{formatTime(currentTime)}</span>
                <span style={{ fontFamily: 'var(--sans)', fontSize: 10, color: 'var(--col-dim)' }}>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Controls */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
              <button
                onClick={handlePrevTrack}
                style={{ background: 'none', border: 'none', color: 'var(--col-dim)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', width: 32, height: 32, borderRadius: '50%', transition: 'background 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--col-bg)'}
                onMouseLeave={e => e.currentTarget.style.background = 'none'}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M6 6h2v12H6zm3.5 6 8.5 6V6z" /></svg>
              </button>

              <button
                onClick={togglePlay}
                style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--col-ink)', border: 'none', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--col-accent)'}
                onMouseLeave={e => e.currentTarget.style.background = 'var(--col-ink)'}
              >
                {isPlaying
                  ? <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" /></svg>
                  : <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{ transform: 'translateX(1px)' }}><path d="M8 5v14l11-7z" /></svg>
                }
              </button>

              <button
                onClick={handleNextTrack}
                style={{ background: 'none', border: 'none', color: 'var(--col-dim)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', width: 32, height: 32, borderRadius: '50%', transition: 'background 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--col-bg)'}
                onMouseLeave={e => e.currentTarget.style.background = 'none'}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" /></svg>
              </button>
            </div>

            {/* Volume */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem', paddingTop: '0.875rem', borderTop: '1px solid var(--col-border)' }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="var(--col-dim)"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z" /></svg>
              <input
                type="range" min={0} max={1} step={0.02} value={volume}
                onChange={e => changeVolume(parseFloat(e.target.value))}
                style={{ flex: 1, height: 3, accentColor: 'var(--col-accent)', cursor: 'pointer' }}
              />
            </div>
          </motion.div>
        )}

        {/* ── MINI PILL (always visible) ── */}
        {!expanded && (
          <motion.button
            key="mini"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.18 }}
            onClick={() => setExpanded(true)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.625rem',
              background: 'rgba(255,255,255,0.97)',
              backdropFilter: 'blur(16px)',
              border: '1px solid var(--col-border)',
              borderRadius: 100,
              padding: '0.5rem 1rem 0.5rem 0.6rem',
              boxShadow: '0 8px 30px rgba(0,0,0,0.1)',
              cursor: 'pointer',
              transition: 'box-shadow 0.2s, transform 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.15)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.1)'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            {/* Album thumb */}
            <div style={{ width: 28, height: 28, borderRadius: 8, overflow: 'hidden', flexShrink: 0, background: 'var(--col-border)' }}>
              <img src={currentTrack.artwork} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>

            {/* Track name */}
            <span style={{
              fontFamily: 'var(--sans)',
              fontSize: '0.75rem',
              fontWeight: 600,
              color: 'var(--col-ink)',
              maxWidth: 110,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}>
              {currentTrack.title}
            </span>

            {/* Play/Pause inline */}
            <button
              onClick={e => { e.stopPropagation(); togglePlay(); }}
              style={{
                width: 26, height: 26, borderRadius: '50%',
                background: 'var(--col-ink)', border: 'none', color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', flexShrink: 0, transition: 'background 0.15s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--col-accent)'}
              onMouseLeave={e => e.currentTarget.style.background = 'var(--col-ink)'}
            >
              {isPlaying
                ? <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" /></svg>
                : <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor" style={{ transform: 'translateX(0.5px)' }}><path d="M8 5v14l11-7z" /></svg>
              }
            </button>

            {/* EQ bars when playing */}
            {isPlaying && (
              <span className="eq-bars" style={{ height: 14 }}>
                <span className="eq-bar" />
                <span className="eq-bar" />
                <span className="eq-bar" />
              </span>
            )}
          </motion.button>
        )}

      </AnimatePresence>
    </div>
  );
}
