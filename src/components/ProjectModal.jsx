import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Layers, AlertTriangle, Cpu, CheckCircle2 } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', handleKey);
    }
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-panel"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
              <div>
                <div className="font-mono-tech" style={{ fontSize: '0.72rem', color: 'var(--accent-copper)', marginBottom: '0.4rem' }}>
                  {project.category.toUpperCase()} • {project.year.toUpperCase()}
                </div>
                <h3 className="font-display" style={{ fontSize: '1.65rem', lineHeight: 1.15 }}>
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="btn-ghost"
                style={{ padding: '0.45rem', borderRadius: '50%' }}
                aria-label="Close case study"
              >
                <X size={18} />
              </button>
            </div>

            <p style={{ color: 'var(--ink-muted)', marginTop: '0.85rem', fontSize: '0.98rem' }}>
              {project.tagline}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '1.15rem' }}>
              {project.stack.map((tech) => (
                <span key={tech} className="tag-pill accent">
                  {tech}
                </span>
              ))}
            </div>

            <div style={{ display: 'grid', gap: '1rem', marginTop: '1.75rem' }}>
              <StoryBeat icon={<Layers size={16} />} label="01 / The Challenge" text={project.story.challenge} />
              <StoryBeat icon={<AlertTriangle size={16} />} label="02 / The Technical Blocker" text={project.story.blocker} />
              <StoryBeat icon={<Cpu size={16} />} label="03 / Engineered Solution" text={project.story.solution} />
              <StoryBeat icon={<CheckCircle2 size={16} />} label="04 / Production Outcome" text={project.story.outcome} highlight />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function StoryBeat({ icon, label, text, highlight = false }) {
  return (
    <div
      style={{
        padding: '1rem 1.15rem',
        borderRadius: '14px',
        border: `1px solid ${highlight ? 'var(--border-copper)' : 'var(--border-subtle)'}`,
        background: highlight ? 'rgba(224, 141, 88, 0.08)' : 'rgba(255, 255, 255, 0.02)',
      }}
    >
      <div
        className="font-mono-tech"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontSize: '0.73rem',
          color: highlight ? 'var(--accent-copper)' : 'var(--accent-cyan)',
          marginBottom: '0.4rem',
        }}
      >
        {icon}
        <span>{label}</span>
      </div>
      <p style={{ fontSize: '0.92rem', color: 'var(--ink-alabaster)', lineHeight: 1.6 }}>{text}</p>
    </div>
  );
}
