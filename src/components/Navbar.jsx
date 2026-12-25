import React from 'react';
import { FileText } from 'lucide-react';
import { CHAPTERS, PROFILE } from '../data/portfolioData';

export default function Navbar({ activeChapter, onJump }) {
  return (
    <header className="top-nav">
      <a
        href="#hero"
        className="brand-mark"
        onClick={(e) => {
          e.preventDefault();
          onJump('hero');
        }}
      >
        <span className="brand-badge">{PROFILE.shortName}</span>
        <div>
          <div className="font-display" style={{ fontSize: '0.95rem', fontWeight: 700, lineHeight: 1.1 }}>
            {PROFILE.name}
          </div>
          <div className="font-mono-tech" style={{ fontSize: '0.65rem', color: 'var(--ink-muted)' }}>
            FULL-STACK &amp; AI DEVELOPER
          </div>
        </div>
      </a>

      <nav className="nav-links" aria-label="Primary navigation">
        {CHAPTERS.slice(1).map((ch) => (
          <button
            key={ch.id}
            type="button"
            onClick={() => onJump(ch.id)}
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
      </div>
    </header>
  );
}
