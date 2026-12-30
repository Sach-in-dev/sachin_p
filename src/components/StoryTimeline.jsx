import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { TIMELINE } from '../data/portfolioData';

const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  show: (i = 0) => ({ pathLength: 1, opacity: 1, transition: { delay: i * 0.25, duration: 0.8 } }),
};

const pop = {
  hidden: { opacity: 0, y: 14 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.22, duration: 0.45 } }),
};

function Scene({ children, label }) {
  return (
    <motion.svg
      className="scene"
      viewBox="0 0 320 220"
      role="img"
      aria-label={label}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
    >
      {children}
    </motion.svg>
  );
}

const SCHOOL = (
  <Scene label="A code window where the first lines are being written">
    <motion.rect x="30" y="30" width="260" height="160" rx="14" className="ink" variants={draw} />
    <motion.path d="M30 66 H290" className="ink" variants={draw} custom={1} />
    <motion.path d="M70 100 L52 118 L70 136" className="accent" variants={draw} custom={2} />
    <motion.path d="M250 100 L268 118 L250 136" className="accent" variants={draw} custom={2} />
    <motion.path d="M96 102 H200" className="teal" variants={draw} custom={3} />
    <motion.path d="M96 120 H224" className="ink" variants={draw} custom={4} />
    <motion.path d="M96 138 H170" className="green" variants={draw} custom={5} />
    <rect x="178" y="130" width="3" height="16" className="caret" />
  </Scene>
);

const DEGREE = (
  <Scene label="A progress ring filling to a CGPA of 8.7 out of 10">
    <circle cx="160" cy="110" r="72" className="ring-bg" />
    <motion.circle
      cx="160"
      cy="110"
      r="72"
      className="ring-fill"
      transform="rotate(-90 160 110)"
      variants={{ hidden: { pathLength: 0 }, show: { pathLength: 0.87, transition: { duration: 1.6, ease: 'easeOut' } } }}
    />
    <text x="160" y="112" textAnchor="middle" className="scene-big">8.7</text>
    <text x="160" y="136" textAnchor="middle" className="scene-small">CGPA</text>
  </Scene>
);

const WORK = (
  <Scene label="Layers of a product stacking up: database, backend, interface, AI and security">
    {['Database', 'Backend APIs', 'Interface', 'AI and security'].map((name, i) => (
      <motion.g key={name} variants={pop} custom={i}>
        <rect x={40 + i * 8} y={166 - i * 46} width={240 - i * 16} height="38" rx="9" className={`layer layer-${i}`} />
        <text x="160" y={190 - i * 46} textAnchor="middle" className="layer-text">{name}</text>
      </motion.g>
    ))}
  </Scene>
);

const NODES = [[60, 60], [60, 160], [160, 110], [260, 55], [260, 165]];
const LINKS = ['M60 60 L160 110', 'M60 160 L160 110', 'M160 110 L260 55', 'M160 110 L260 165'];

const MASTERS = (
  <Scene label="A distributed system of connected nodes">
    {LINKS.map((d, i) => (
      <g key={d}>
        <motion.path d={d} className="ink" variants={draw} custom={i} />
        <path d={d} className="stream" />
      </g>
    ))}
    {NODES.map(([cx, cy], i) => (
      <motion.circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={i === 2 ? 24 : 15} className={i === 2 ? 'hub' : 'node'} variants={pop} custom={i} />
    ))}
  </Scene>
);

// Told oldest first. Keys match TIMELINE titles.
const CHAPTER_ART = {
  'HSC & SSC': { heading: 'It started with curiosity', art: SCHOOL },
  'Bachelor of Computer Applications (BCA)': { heading: 'Then I learned the foundations', art: DEGREE },
  'Full Stack Developer': { heading: 'I started shipping for real clients', art: WORK },
  'Master of Computer Applications (MCA)': { heading: 'Now I am going deeper', art: MASTERS },
};

const ORDER = Object.keys(CHAPTER_ART);

export default function StoryTimeline() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <div className="story-line" ref={ref}>
      <div className="story-spine">
        <motion.div className="story-spine-fill" style={{ scaleY }} />
      </div>
      {ORDER.map((title) => {
        const item = TIMELINE.find((t) => t.title === title);
        const { heading, art } = CHAPTER_ART[title];
        return (
          <article key={title} className="story-beat">
            <span className="story-dot" />
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
            >
              <div className="story-period">{item.period}</div>
              <h3 className="story-heading">{heading}</h3>
              <div className="story-role">{item.title}, {item.org}</div>
              <p className="story-text">{item.narrative}</p>
              <ul className="story-points">
                {item.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </motion.div>
            <div className="story-art">{art}</div>
          </article>
        );
      })}
    </div>
  );
}
