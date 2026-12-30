import React from 'react';
import { motion } from 'framer-motion';

const STEPS = [
  { label: 'A manual problem', y: 30 },
  { label: 'Code and APIs', y: 130 },
  { label: 'AI automation', y: 230 },
  { label: 'Security tested', y: 330 },
  { label: 'Live in production', y: 430 },
];

/* The hero graphic: how one piece of work travels from problem to production. */
export default function HeroFlow() {
  return (
    <svg className="hero-flow" viewBox="0 0 320 470" role="img" aria-label="From a manual problem, through code, AI and security testing, to production">
      <motion.path
        d="M40 30 V430"
        className="flow-track"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2.4, ease: 'easeInOut' }}
      />
      <circle r="6" cx="40" className="flow-packet" />
      {STEPS.map((step, i) => (
        <motion.g
          key={step.label}
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 + i * 0.45, duration: 0.4 }}
        >
          <circle cx="40" cy={step.y} r="13" className="flow-node" />
          <rect x="76" y={step.y - 24} width="224" height="48" rx="10" className="flow-box" />
          <text x="94" y={step.y + 5} className="flow-text">{step.label}</text>
        </motion.g>
      ))}
    </svg>
  );
}
