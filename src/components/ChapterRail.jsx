import React from 'react';
import { CHAPTERS } from '../data/portfolioData';

export default function ChapterRail({ activeChapter, onJump }) {
  return (
    <aside className="chapter-rail" aria-label="Chapter progress">
      {CHAPTERS.map((ch) => (
        <button
          key={ch.id}
          type="button"
          onClick={() => onJump(ch.id)}
          className={`rail-item ${activeChapter === ch.id ? 'active' : ''}`}
          aria-label={`Jump to ${ch.label}`}
        >
          <span className="rail-label">
            {ch.code} • {ch.label}
          </span>
          <span className="rail-dot" />
        </button>
      ))}
    </aside>
  );
}
