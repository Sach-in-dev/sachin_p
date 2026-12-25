import React from 'react';
import { Orbit, FileText } from 'lucide-react';
import { CHAPTERS, PROFILE } from '../data/portfolioData';

export default function Navbar({ activeChapter, interactive3D, onToggle3D, onJump }) {
  return (
    <header className="top-nav">
      <a href="#prologue" className="brand-mark" onClick={(e) => { e.preventDefault(); onJump('prologue'); }}>
        <span className="brand-badge">{PROFILE.shortName}</span>
        <div>
          <div className="font-display" style={{ fontSize: '0.95rem', fontWeight: 700, lineHeight: 1.1 }}>
            {PROFILE.name}
          </div>
          <div className="font-mono-tech" style={{ fontSize: '0.65rem', color: 'var(--ink-muted)' }}>
            MUMBAI • FULL STACK &amp; AI
          </div>
        </div>
      </a>

      <nav className="nav-links" aria-label="Story chapters">
        {CHAPTERS.slice(1).map((ch) => (
          <button
            key={ch.id}
            type="button"
            onClick={() => onJump(ch.id)}
            className={`nav-link ${activeChapter === ch.id ? 'active' : ''}`}
          >
            {ch.code} {ch.label}
          </button>
        ))}
      </nav>

      <div className="nav-actions">
        <button
          type="button"
          onClick={onToggle3D}
          className={`btn-ghost ${interactive3D ? 'active' : ''}`}
          title="Toggle interactive 3D orbit controls"
        >
          <Orbit size={14} />
          <span>{interactive3D ? '3D Orbit: ON' : 'Inspect 3D'}</span>
        </button>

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
