import React from 'react';
import { NavLink } from 'react-router-dom';
import { socials } from '../data/socials';

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">

        <NavLink to="/" className="footer-logo">kior</NavLink>

        <nav className="footer-links">
          <NavLink to="/music" className="footer-link">Music</NavLink>
          <NavLink to="/story" className="footer-link">Story</NavLink>
          <NavLink to="/chapters" className="footer-link">Chapters</NavLink>
          <NavLink to="/visuals" className="footer-link">Visuals</NavLink>
          <NavLink to="/connect" className="footer-link">Connect</NavLink>
        </nav>

        <div className="footer-right">
          <div className="footer-social-row">
            {socials.map(s => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                {s.name}
              </a>
            ))}
          </div>
          <span className="footer-copy">© 2026 kior. All rights reserved.</span>
        </div>

      </div>
    </footer>
  );
}
