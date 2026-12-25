import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowUpRight,
  Copy,
  Check,
  Mail,
  Phone,
  MapPin,
  Code2,
  FileText,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import StoryCanvas from './components/StoryCanvas';
import Navbar from './components/Navbar';
import ChapterRail from './components/ChapterRail';
import ProjectModal from './components/ProjectModal';
import {
  CHAPTERS,
  PROFILE,
  TIMELINE,
  SKILL_CLUSTERS,
  PROJECTS,
  DISCIPLINE_PILLARS,
} from './data/portfolioData';

const PROJECT_FILTERS = ['All', 'AI & Automation', 'Full Stack & AI', 'Full Stack & Commerce', 'Full Stack & Analytics'];

export default function App() {
  const scrollProgressRef = useRef(0);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  const [activeChapter, setActiveChapter] = useState('prologue');
  const [interactive3D, setInteractive3D] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      scrollProgressRef.current = latest;
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveChapter(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px' }
    );

    CHAPTERS.forEach((ch) => {
      const el = document.getElementById(ch.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const jumpTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const filteredProjects =
    selectedFilter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === selectedFilter);

  return (
    <>
      <motion.div className="scroll-progress-bar" style={{ scaleX: smoothProgress, width: '100%' }} />
      <StoryCanvas scrollProgress={scrollProgressRef} interactive={interactive3D} />
      <div className="grain-overlay" />

      <Navbar
        activeChapter={activeChapter}
        interactive3D={interactive3D}
        onToggle3D={() => setInteractive3D((v) => !v)}
        onJump={jumpTo}
      />

      <ChapterRail activeChapter={activeChapter} onJump={jumpTo} />

      <main className="story-shell">
        {/* CHAPTER 00 — PROLOGUE / HERO */}
        <section id="prologue" className="hero-section">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="chapter-eyebrow">Chapter 00 • The Signal</div>
            <h1 className="hero-title">
              Crafting{' '}
              <span className="font-serif-italic" style={{ color: 'var(--accent-copper)', fontWeight: 400 }}>
                intelligent
              </span>{' '}
              systems &amp; resilient web craft.
            </h1>
            <p className="chapter-lead">{PROFILE.summary}</p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem', marginTop: '2rem' }}>
              <button type="button" className="btn-primary" onClick={() => jumpTo('chronicles')}>
                <span>Explore the Chronicles</span>
                <ArrowDownRight size={17} />
              </button>
              <button type="button" className="btn-ghost" onClick={() => jumpTo('connect')}>
                <Mail size={15} />
                <span>Start a Conversation</span>
              </button>
            </div>

            <div className="hero-stats">
              {PROFILE.stats.map((st) => (
                <div key={st.label}>
                  <div className="stat-value">{st.value}</div>
                  <div className="stat-label">{st.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right column leaves breathing room for the 3D Architectural Core */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'flex-end', minHeight: '280px' }}>
            <motion.div
              className="glass-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              style={{ padding: '1.15rem 1.35rem', maxWidth: '300px' }}
            >
              <div className="font-mono-tech" style={{ fontSize: '0.7rem', color: 'var(--accent-cyan)', marginBottom: '0.35rem' }}>
                LIVE TELEMETRY // 3D STAGE
              </div>
              <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', lineHeight: 1.55 }}>
                Scroll through the chapters to morph the 3D neural core, or click{' '}
                <strong style={{ color: 'var(--ink-alabaster)' }}>Inspect 3D</strong> in the top bar to orbit freely.
              </p>
            </motion.div>
          </div>
        </section>

        {/* CHAPTER 01 — ORIGIN & EXPERIENCE */}
        <section id="origin" className="chapter-section">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <div className="chapter-eyebrow">Chapter 01 • Origin &amp; Trajectory</div>
            <h2 className="chapter-heading">
              From{' '}
              <span className="font-serif-italic" style={{ color: 'var(--accent-gold)' }}>
                curiosity
              </span>{' '}
              to production-grade delivery.
            </h2>
            <p className="chapter-lead">
              Based in Mumbai, my journey blends formal computer applications training with real-world client engineering
              since 2023 at Binary Stitch — shipping everything from AI CAPTCHA solvers to enterprise analytics and VAPT
              audits.
            </p>
          </motion.div>

          <div className="timeline-grid">
            {TIMELINE.map((item, idx) => (
              <motion.article
                key={item.title + item.period}
                className="glass-card"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                style={{ padding: '1.65rem' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <span className="font-mono-tech" style={{ fontSize: '0.74rem', color: 'var(--accent-copper)' }}>
                    {item.period}
                  </span>
                  <span className="tag-pill accent">{item.badge}</span>
                </div>
                <h3 className="font-display" style={{ fontSize: '1.28rem', marginBottom: '0.2rem' }}>
                  {item.title}
                </h3>
                <div className="font-mono-tech" style={{ fontSize: '0.78rem', color: 'var(--accent-cyan)', marginBottom: '0.85rem' }}>
                  {item.org}
                </div>
                <p style={{ fontSize: '0.92rem', color: 'var(--ink-muted)', marginBottom: '1rem', lineHeight: 1.6 }}>
                  {item.narrative}
                </p>
                <ul style={{ listStyle: 'none', display: 'grid', gap: '0.45rem' }}>
                  {item.highlights.map((hl) => (
                    <li
                      key={hl}
                      style={{ fontSize: '0.84rem', color: 'var(--ink-alabaster)', display: 'flex', gap: '0.5rem' }}
                    >
                      <span style={{ color: 'var(--accent-copper)' }}>▸</span>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </section>

        {/* CHAPTER 02 — THE ARSENAL (SKILLS) */}
        <section id="arsenal" className="chapter-section">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <div className="chapter-eyebrow">Chapter 02 • The Arsenal</div>
            <h2 className="chapter-heading">
              A polyglot stack built for{' '}
              <span className="font-serif-italic" style={{ color: 'var(--accent-copper)' }}>
                speed, scale &amp; intelligence
              </span>
              .
            </h2>
            <p className="chapter-lead">
              Every layer of the stack — from React interfaces and FastAPI/CodeIgniter services to OpenAI, Hugging Face
              pipelines, SQL/NoSQL data engines, and security hardening.
            </p>
          </motion.div>

          <div className="skills-grid">
            {SKILL_CLUSTERS.map((cluster, idx) => (
              <motion.div
                key={cluster.title}
                className="glass-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                style={{ padding: '1.5rem' }}
              >
                <div className="font-mono-tech" style={{ fontSize: '0.7rem', color: 'var(--accent-copper)', marginBottom: '0.3rem' }}>
                  {cluster.subtitle.toUpperCase()}
                </div>
                <h3 className="font-display" style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>
                  {cluster.title}
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {cluster.items.map((skill) => (
                    <span key={skill} className="tag-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CHAPTER 03 — THE CHRONICLES (PROJECTS) */}
        <section id="chronicles" className="chapter-section">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
          >
            <div className="chapter-eyebrow">Chapter 03 • The Chronicles</div>
            <h2 className="chapter-heading">
              Selected{' '}
              <span className="font-serif-italic" style={{ color: 'var(--accent-cyan)' }}>
                case studies
              </span>{' '}
              in production.
            </h2>
            <p className="chapter-lead">
              Click any chronicle to open the full engineering breakdown — from initial bottleneck and technical blocker
              to shipped production outcome.
            </p>

            <div className="filter-bar">
              {PROJECT_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedFilter(cat)}
                  className={`filter-tab ${selectedFilter === cat ? 'active' : ''}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>

          <div className="projects-grid">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                className="glass-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                onClick={() => setActiveProject(project)}
                style={{ padding: '1.65rem', cursor: 'pointer', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
                    <span className="font-mono-tech" style={{ fontSize: '0.72rem', color: 'var(--accent-copper)' }}>
                      {project.category}
                    </span>
                    <span className="font-mono-tech" style={{ fontSize: '0.7rem', color: 'var(--ink-dim)' }}>
                      {project.year}
                    </span>
                  </div>

                  <h3 className="font-display" style={{ fontSize: '1.3rem', lineHeight: 1.2, marginBottom: '0.6rem' }}>
                    {project.title}
                  </h3>

                  <p style={{ fontSize: '0.91rem', color: 'var(--ink-muted)', lineHeight: 1.6, marginBottom: '1rem' }}>
                    {project.tagline}
                  </p>
                </div>

                <div>
                  <div
                    className="font-mono-tech"
                    style={{
                      fontSize: '0.74rem',
                      color: 'var(--accent-emerald)',
                      marginBottom: '0.9rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                    }}
                  >
                    <Sparkles size={13} />
                    <span>{project.impact}</span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.38rem' }}>
                      {project.stack.slice(0, 3).map((s) => (
                        <span key={s} className="tag-pill">
                          {s}
                        </span>
                      ))}
                    </div>
                    <span
                      className="font-mono-tech"
                      style={{ fontSize: '0.74rem', color: 'var(--accent-copper)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
                    >
                      Read Story <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* CHAPTER 04 — THE DISCIPLINE */}
        <section id="discipline" className="chapter-section">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <div className="chapter-eyebrow">Chapter 04 • Engineering Discipline</div>
            <h2 className="chapter-heading">
              Beyond syntax:{' '}
              <span className="font-serif-italic" style={{ color: 'var(--accent-emerald)' }}>
                security, clarity &amp; ownership
              </span>
              .
            </h2>
            <p className="chapter-lead">
              Great software isn’t just shipped — it’s threat-modeled, documented, and aligned with real business
              outcomes.
            </p>
          </motion.div>

          <div className="discipline-grid">
            {DISCIPLINE_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.code}
                className="glass-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                style={{ padding: '1.65rem' }}
              >
                <div
                  className="font-mono-tech"
                  style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.74rem', color: 'var(--accent-copper)', marginBottom: '0.75rem' }}
                >
                  <ShieldCheck size={15} />
                  <span>{pillar.code}</span>
                </div>
                <h3 className="font-display" style={{ fontSize: '1.22rem', marginBottom: '0.65rem' }}>
                  {pillar.title}
                </h3>
                <p style={{ fontSize: '0.91rem', color: 'var(--ink-muted)', lineHeight: 1.65 }}>{pillar.detail}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CHAPTER 05 — EPILOGUE / CONNECT */}
        <section id="connect" className="chapter-section" style={{ minHeight: '80vh' }}>
          <motion.div
            className="glass-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            style={{ padding: '3rem 2.5rem' }}
          >
            <div className="chapter-eyebrow">Chapter 05 • Epilogue</div>
            <h2 className="chapter-heading" style={{ maxWidth: '720px' }}>
              Let’s build your next{' '}
              <span className="font-serif-italic" style={{ color: 'var(--accent-copper)' }}>
                unfair advantage
              </span>
              .
            </h2>
            <p className="chapter-lead" style={{ marginBottom: '2rem' }}>
              Open to full-stack engineering roles, AI automation consulting, and high-impact product collaborations.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', marginBottom: '2.25rem' }}>
              <a href={`mailto:${PROFILE.email}`} className="btn-primary">
                <Mail size={16} />
                <span>{PROFILE.email}</span>
              </a>

              <button type="button" onClick={handleCopyEmail} className="btn-ghost">
                {copiedEmail ? <Check size={15} /> : <Copy size={15} />}
                <span>{copiedEmail ? 'Copied Email!' : 'Copy Email'}</span>
              </button>

              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <Code2 size={15} />
                <span>GitHub / Sach-in-dev</span>
              </a>

              <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <FileText size={15} />
                <span>Download Resume PDF</span>
              </a>
            </div>

            <div
              className="font-mono-tech"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1.75rem',
                paddingTop: '1.5rem',
                borderTop: '1px solid var(--border-subtle)',
                fontSize: '0.78rem',
                color: 'var(--ink-muted)',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <MapPin size={14} color="var(--accent-copper)" /> {PROFILE.location}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <Phone size={14} color="var(--accent-copper)" /> {PROFILE.phone}
              </span>
              <span style={{ marginLeft: 'auto', color: 'var(--ink-dim)' }}>
                © {new Date().getFullYear()} {PROFILE.name} • React &amp; Three.js
              </span>
            </div>
          </motion.div>
        </section>
      </main>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </>
  );
}
