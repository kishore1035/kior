import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAudio } from '../context/AudioContext';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { isPlaying, togglePlay } = useAudio();

  const links = [
    { label: 'MUSIC', to: '/music' },
    { label: 'STORY', to: '/story' },
    { label: 'CHAPTERS', to: '/chapters' },
    { label: 'VISUALS', to: '/visuals' },
    { label: 'CONNECT', to: '/connect' },
  ];

  return (
    <>
      <header className="nav">
        <div className="wrap nav-inner">
          <NavLink to="/" onClick={() => setOpen(false)} className="nav-logo">
            kior
          </NavLink>

          <nav className="nav-links">
            {links.map(l => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {l.label}
              </NavLink>
            ))}
            <button
              onClick={togglePlay}
              className={`nav-sound-btn${isPlaying ? ' playing' : ''}`}
            >
              {isPlaying ? (
                <span className="eq-bars">
                  <span className="eq-bar" />
                  <span className="eq-bar" />
                  <span className="eq-bar" />
                </span>
              ) : (
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'currentColor', display: 'inline-block' }} />
              )}
              {isPlaying ? 'PLAYING' : 'SOUND'}
            </button>
          </nav>

          <button
            className="nav-hamburger"
            onClick={() => setOpen(!open)}
          >
            {open ? 'CLOSE' : 'MENU'}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav className="mobile-menu-links">
              {links.map(l => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) => `mobile-menu-link${isActive ? ' active' : ''}`}
                >
                  {l.label}
                </NavLink>
              ))}
            </nav>
            <div className="mobile-menu-footer">
              <span style={{ fontFamily: 'var(--sans)', fontSize: 10, letterSpacing: '0.12em', color: 'var(--col-dim)' }}>
                kior — official website
              </span>
              <span style={{ fontFamily: 'var(--sans)', fontSize: 10, color: 'var(--col-dim)' }}>2026</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
