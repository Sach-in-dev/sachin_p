import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
import Navbar from './components/Navbar';
import ChapterRail from './components/ChapterRail';
import ProjectModal from './components/ProjectModal';
import PortraitCard from './components/PortraitCard';
import ContactForm from './components/ContactForm';
import {
  CHAPTERS,
  PROFILE,
  TIMELINE,
  SKILL_CLUSTERS,
  PROJECTS,
  DISCIPLINE_PILLARS,
} from './data/portfolioData';

const PROJECT_FILTERS = ['All', 'AI & Automation', 'Full Stack & AI', 'Full Stack & Commerce', 'Full Stack & Analytics'];

const MOVING_ROLES = [
  '01 // Full-Stack Web Architect',
  '02 // AI Automation & LLM Engineer',
  '03 // FastAPI & CodeIgniter Builder',
  '04 // Security & VAPT Specialist',
];

const MARQUEE_STACK = [
  'React.js',
  'Python',
  'FastAPI',
  'OpenAI APIs',
  'Hugging Face',
  'CodeIgniter 4',
  'Django',
  'Node.js',
  'PostgreSQL',
  'MongoDB',
  'Shopify',
  'VAPT Security',
  'Docker',
  'AWS',
];

export default function App() {
  const [activeChapter, setActiveChapter] = useState('hero');
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % MOVING_ROLES.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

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
      <Navbar activeChapter={activeChapter} onJump={jumpTo} />
      <ChapterRail activeChapter={activeChapter} onJump={jumpTo} />

      <main className="story-shell">
        {/* HERO */}
        <section id="hero" className="hero-section">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="chapter-eyebrow">Mumbai, India • Full-Stack &amp; AI Developer</div>
            <h1 className="hero-title" style={{ fontSize: 'clamp(2.5rem, 4.8vw, 4.2rem)', lineHeight: 1.04 }}>
              Hi, I&apos;m{' '}
              <span className="font-serif-italic" style={{ color: 'var(--accent-copper)', fontWeight: 400 }}>
                Sachin Yadav
              </span>
              .<br />
              I build AI &amp; web systems.
            </h1>
            <div className="rotating-role-wrap" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.span
                  key={MOVING_ROLES[roleIndex]}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                >
                  {MOVING_ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
            <p className="chapter-lead">{PROFILE.summary}</p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem', marginTop: '2rem' }}>
              <button type="button" className="btn-primary" onClick={() => jumpTo('projects')}>
                <span>View Projects</span>
                <ArrowDownRight size={17} />
              </button>
              <button type="button" className="btn-ghost" onClick={() => jumpTo('contact')}>
                <Mail size={15} />
                <span>Contact Me</span>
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
        </section>

        {/* MOVING KINETIC TECH MARQUEE */}
        <div className="marquee-strip" aria-hidden="true">
          <div className="marquee-track">
            {[...MARQUEE_STACK, ...MARQUEE_STACK].map((item, idx) => (
              <span key={`${item}-${idx}`} className="marquee-item">
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* JOURNEY & EXPERIENCE */}
        <section id="journey" className="chapter-section">
          <div className="journey-header-grid">
            <div
            >
              <div className="chapter-eyebrow">Experience &amp; Education</div>
              <h2 className="chapter-heading">
                My{' '}
                <span className="font-serif-italic" style={{ color: 'var(--accent-gold)' }}>
                  engineering
                </span>{' '}
                journey.
              </h2>
              <p className="chapter-lead">
                Combining computer applications academics with production software delivery since 2023 at Binary Stitch —
                building AI automation, full-stack platforms, and security-audited enterprise workflows.
              </p>
            </div>

            <PortraitCard />
          </div>

          <div className="timeline-grid">
            {TIMELINE.map((item, idx) => (
              <article
                key={item.title + item.period}
                className="glass-card"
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
              </article>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="chapter-section">
          <div
          >
            <div className="chapter-eyebrow">Technical Skills</div>
            <h2 className="chapter-heading">
              Tech stack &amp;{' '}
              <span className="font-serif-italic" style={{ color: 'var(--accent-copper)' }}>
                capabilities
              </span>
              .
            </h2>
            <p className="chapter-lead">
              End-to-end engineering across React interfaces, Python/PHP/Node backends, OpenAI &amp; Hugging Face
              pipelines, SQL/NoSQL databases, and cloud tooling.
            </p>
          </div>

          <div className="skills-grid">
            {SKILL_CLUSTERS.map((cluster, idx) => (
              <div
                key={cluster.title}
                className="glass-card"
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
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="chapter-section">
          <div
          >
            <div className="chapter-eyebrow">Projects</div>
            <h2 className="chapter-heading">
              Featured{' '}
              <span className="font-serif-italic" style={{ color: 'var(--accent-cyan)' }}>
                work &amp; case studies
              </span>
              .
            </h2>
            <p className="chapter-lead">
              Click any project card to read the full engineering story — the challenge, technical blocker, solution, and
              production outcome.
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
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project, idx) => (
              <article
                key={project.id}
                className="glass-card"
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
                      Read Case Study <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SECURITY & DELIVERY */}
        <section id="security" className="chapter-section">
          <div
          >
            <div className="chapter-eyebrow">Security &amp; Delivery</div>
            <h2 className="chapter-heading">
              Security,{' '}
              <span className="font-serif-italic" style={{ color: 'var(--accent-emerald)' }}>
                clarity &amp; ownership
              </span>
              .
            </h2>
            <p className="chapter-lead">
              From VAPT security assessments to client requirement analysis and API architecture.
            </p>
          </div>

          <div className="discipline-grid">
            {DISCIPLINE_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.code}
                className="glass-card"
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
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="chapter-section" style={{ minHeight: '80vh' }}>
          <div
            className="glass-card contact-card"
          >
            <div className="contact-grid">
              <div>
                <div className="chapter-eyebrow">Get In Touch</div>
                <h2 className="chapter-heading">
                  Let&apos;s build something{' '}
                  <span className="font-serif-italic" style={{ color: 'var(--accent-copper)' }}>
                    impactful
                  </span>{' '}
                  together.
                </h2>
                <p className="chapter-lead" style={{ marginBottom: '1.75rem' }}>
                  Open to full-stack engineering roles, AI automation projects, and product collaborations. Send a
                  message directly through the form and it will arrive straight in my inbox.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', marginBottom: '1.75rem' }}>
                  <a href={`mailto:${PROFILE.email}`} className="btn-ghost">
                    <Mail size={15} />
                    <span>{PROFILE.email}</span>
                  </a>

                  <button type="button" onClick={handleCopyEmail} className="btn-ghost">
                    {copiedEmail ? <Check size={15} /> : <Copy size={15} />}
                    <span>{copiedEmail ? 'Copied!' : 'Copy Email'}</span>
                  </button>

                  <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                    <Code2 size={15} />
                    <span>GitHub</span>
                  </a>

                  <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                    <FileText size={15} />
                    <span>Resume PDF</span>
                  </a>
                </div>
              </div>

              <ContactForm />
            </div>

            <div className="font-mono-tech contact-footer">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <MapPin size={14} color="var(--accent-copper)" /> {PROFILE.location}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <Phone size={14} color="var(--accent-copper)" /> {PROFILE.phone}
              </span>
              <span className="contact-copyright">
                © {new Date().getFullYear()} {PROFILE.name}
              </span>
            </div>
          </div>
        </section>
      </main>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </>
  );
}
