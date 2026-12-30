import React, { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { PROJECTS } from '../data/portfolioData';

const { story } = PROJECTS.find((p) => p.id === 'hdfc-irdai');

const STEPS = [
  { title: 'Three people, one record at a time', text: story.challenge },
  { title: 'One thing blocked automation', text: story.blocker },
  { title: 'I taught the system to get past it', text: story.solution },
  { title: 'Now it runs on its own', text: story.outcome },
];

const PEOPLE = [60, 150, 240];

function Stage({ step }) {
  const show = (on) => ({ animate: { opacity: on ? 1 : 0 }, initial: false, transition: { duration: 0.4 } });
  return (
    <svg className="case-stage" viewBox="0 0 420 300" role="img" aria-label={STEPS[step].title}>
      {/* Portal */}
      <rect x="270" y="50" width="120" height="200" rx="14" className="flow-box" />
      <text x="330" y="80" textAnchor="middle" className="flow-text">IRDAI portal</text>
      {[110, 140, 170, 200].map((y, i) => (
        <motion.rect
          key={y}
          x="290"
          y={y}
          height="12"
          rx="6"
          className="record"
          initial={false}
          animate={{ width: step === 3 ? 80 : 44, opacity: step === 3 ? 1 : 0.35 }}
          transition={{ delay: i * 0.12 }}
        />
      ))}

      {/* Manual workers, who fade away once the system takes over */}
      {PEOPLE.map((y, i) => (
        <motion.g key={y} initial={false} animate={{ opacity: step < 2 ? 1 : 0.12, x: step < 2 ? 0 : -24 }} transition={{ delay: i * 0.08 }}>
          <circle cx="50" cy={y - 12} r="13" className="person" />
          <path d={`M28 ${y + 26} a22 20 0 0 1 44 0 Z`} className="person" />
          <path d={`M82 ${y} L262 150`} className={step === 0 ? 'stream slow' : 'ink'} />
        </motion.g>
      ))}

      {/* The blocker */}
      <motion.g {...show(step === 1)}>
        <rect x="130" y="112" width="112" height="76" rx="12" className="captcha" />
        <text x="186" y="146" textAnchor="middle" className="captcha-text">x7Kq9</text>
        <text x="186" y="172" textAnchor="middle" className="scene-small">CAPTCHA</text>
      </motion.g>

      {/* The solution */}
      <motion.g initial={false} animate={{ opacity: step >= 2 ? 1 : 0 }}>
        <path d="M110 150 H270" className="stream" />
        <circle cx="160" cy="150" r="46" className="hub" />
        <text x="160" y="157" textAnchor="middle" className="hub-text">AI</text>
      </motion.g>

      <motion.g {...show(step === 3)}>
        <circle cx="330" cy="250" r="22" className="done" />
        <motion.path d="M320 250 l7 8 l14 -16" className="tick" initial={false} animate={{ pathLength: step === 3 ? 1 : 0 }} transition={{ duration: 0.6 }} />
      </motion.g>
    </svg>
  );
}

export default function CaseStory() {
  const ref = useRef(null);
  const [step, setStep] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setStep(Math.min(STEPS.length - 1, Math.floor(v * STEPS.length)));
  });

  const goTo = (i) => {
    const el = ref.current;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((i + 0.5) / STEPS.length) * (el.offsetHeight - window.innerHeight), behavior: 'smooth' });
  };

  return (
    <section id="casefile" className="case-section" ref={ref}>
      <div className="case-sticky">
        <div className="case-copy">
          <h2 className="chapter-heading">How one bottleneck became automation</h2>
          <p className="case-client">HDFC Life, IRDAI data retrieval. Scroll to follow the story.</p>
          <ol className="case-steps">
            {STEPS.map((s, i) => (
              <li key={s.title} className={i === step ? 'active' : ''}>
                <button type="button" onClick={() => goTo(i)} aria-current={i === step ? 'step' : undefined}>
                  {s.title}
                </button>
                {i === step && <p>{s.text}</p>}
              </li>
            ))}
          </ol>
        </div>
        <Stage step={step} />
      </div>
    </section>
  );
}
