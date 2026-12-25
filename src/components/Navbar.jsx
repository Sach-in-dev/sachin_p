import React, { useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { CHAPTERS, PROFILE } from '../data/portfolioData';

export default function Navbar({ activeChapter, onJump }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (id) => {
    setMenuOpen(false);
    onJump(id);
  };

  return (
    <>
      <header className="top-nav">
        <a
          href="#hero"
          className="brand-mark"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('hero');
          }}
        >
          <img src="/sachin-photo.jpg" alt={PROFILE.name} className="brand-avatar" />
          <div>
            <div className="font-display" style={{ fontSize: '0.95rem', fontWeight: 700, lineHeight: 1.1 }}>
              {PROFILE.name}
            </div>
            <div className="font-mono-tech" style={{ fontSize: '0.62rem', color: 'var(--ink-muted)' }}>
              FULL-STACK &amp; AI DEVELOPER
            </div>
          </div>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {CHAPTERS.slice(1).map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => handleNavClick(ch.id)}
              className={`nav-link ${activeChapter === ch.id ? 'active' : ''}`}
            >
              {ch.label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            <FileText size={14} />
            <span>Resume</span>
          </a>

          <button
            type="button"
            className="btn-ghost mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile navigation">
          {CHAPTERS.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => handleNavClick(ch.id)}
              className={`mobile-drawer-link ${activeChapter === ch.id ? 'active' : ''}`}
            >
              {ch.label}
            </button>
          ))}
        </div>
      )}
    </>
  );
}
