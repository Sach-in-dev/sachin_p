export const CHAPTERS = [
  { id: 'prologue', code: '00', label: 'Prologue' },
  { id: 'origin', code: '01', label: 'Origin' },
  { id: 'arsenal', code: '02', label: 'Arsenal' },
  { id: 'chronicles', code: '03', label: 'Chronicles' },
  { id: 'discipline', code: '04', label: 'Discipline' },
  { id: 'connect', code: '05', label: 'Connect' },
];

export const PROFILE = {
  name: 'Sachin Yadav',
  shortName: 'SY',
  role: 'Full Stack & AI Systems Architect',
  location: 'Mumbai, India',
  email: 'sachiny2218@gmail.com',
  phone: '+91 7218097905',
  github: 'https://github.com/Sach-in-dev',
  resumeUrl: '/sachin_resume.pdf',
  headline: 'Engineering intelligent systems that turn manual bottlenecks into autonomous craft.',
  summary:
    'Full Stack Developer pursuing an MCA (BCA, 8.7 CGPA) with hands-on production experience since 2023 at Binary Stitch — shipping scalable web platforms, AI/ML automation pipelines, conversational assistants, analytics dashboards, and VAPT-hardened enterprise workflows.',
  stats: [
    { value: '2023–Now', label: 'Production Experience' },
    { value: '9+', label: 'Shipped Systems' },
    { value: '8.7 CGPA', label: 'BCA Distinction' },
  ],
};

export const TIMELINE = [
  {
    period: '2023 — Present',
    title: 'Full Stack Developer',
    org: 'Binary Stitch',
    badge: 'Experience',
    narrative:
      'Building production full-stack applications across React.js, FastAPI, Django, Node.js, and CodeIgniter 4. Leading AI workflow automation, conversational assistants, client requirement engineering, Shopify/WordPress builds, and VAPT security assessments.',
    highlights: [
      'Delivered production AI CAPTCHA-solving & IRDAI automation for HDFC Life',
      'Architected multi-module AI & cloud platforms (SprintCart & Pari AI)',
      'Conducted Vulnerability Assessment & Penetration Testing (VAPT) & source audits',
    ],
  },
  {
    period: '2026 — Present',
    title: 'Master of Computer Applications (MCA)',
    org: 'Pursuing Postgraduate Degree',
    badge: 'Education',
    narrative:
      'Deepening systems architecture, distributed computing, and applied AI/ML engineering while actively shipping enterprise client software.',
    highlights: ['Focus: Scalable Systems, AI Orchestration & Security Engineering'],
  },
  {
    period: '2022 — 2025',
    title: 'Bachelor of Computer Applications (BCA)',
    org: 'Tilak Maharashtra Vidyapeeth, Pune',
    badge: 'Education • 8.7 CGPA',
    narrative:
      'Built strong foundations in algorithms, database internals, web engineering, and software design — balancing academics with real-world client delivery from 2023 onward.',
    highlights: ['Graduated with 8.7 CGPA', 'Early transition into production full-stack delivery'],
  },
  {
    period: 'Foundation',
    title: 'HSC & SSC',
    org: 'New Era School',
    badge: 'Early Chapter',
    narrative:
      'Where curiosity for how software works under the hood first sparked into building things for the web.',
    highlights: ['Mathematics & Computer Science foundation'],
  },
];

export const SKILL_CLUSTERS = [
  {
    title: 'Core Languages',
    subtitle: 'Polyglot execution',
    accent: 'copper',
    items: ['Python', 'JavaScript (ES6+)', 'PHP', 'SQL'],
  },
  {
    title: 'Frontend Craft',
    subtitle: 'Interactive interfaces',
    accent: 'cyan',
    items: ['React.js', 'Three.js / R3F', 'HTML5 & CSS3', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    title: 'Backend & APIs',
    subtitle: 'High-throughput services',
    accent: 'copper',
    items: ['FastAPI', 'Django', 'Node.js', 'CodeIgniter 4', 'REST APIs'],
  },
  {
    title: 'AI / ML & Automation',
    subtitle: 'Applied intelligence',
    accent: 'emerald',
    items: [
      'OpenAI APIs',
      'Hugging Face APIs',
      'AI Chatbots',
      'Generative AI',
      'Prompt Engineering',
      'AI Automation',
      'Resume Parsing',
    ],
  },
  {
    title: 'Data Layer',
    subtitle: 'SQL & NoSQL engines',
    accent: 'cyan',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Supabase', 'Firebase', 'SQLite'],
  },
  {
    title: 'Commerce, Cloud & Security',
    subtitle: 'Ship, scale & harden',
    accent: 'emerald',
    items: ['Shopify', 'WordPress', 'Docker', 'AWS', 'Git & GitHub', 'Linux', 'Postman / Apidog', 'Figma', 'VAPT'],
  },
];

export const PROJECTS = [
  {
    id: 'hdfc-irdai',
    category: 'AI & Automation',
    year: 'Enterprise Production',
    title: 'HDFC Life — IRDAI Data Retrieval Automation',
    tagline: 'Replacing a 3-person manual verification bottleneck with AI-powered browser & CAPTCHA automation.',
    stack: ['Python', 'AI Automation', 'CAPTCHA Solver', 'Workflow Engine'],
    impact: 'Eliminated 3-person manual workload • Live in production at HDFC Life',
    story: {
      challenge:
        'An IRDAI-based PAN verification and data retrieval workflow required three employees to manually log into the portal and extract records one by one.',
      blocker:
        'CAPTCHA verification stood as the critical technical blocker preventing end-to-end automation.',
      solution:
        'Engineered an AI-based CAPTCHA-solving pipeline integrated directly into the automated retrieval workflow and business process.',
      outcome:
        'Delivered a production-ready, zero-touch automation system currently actively used by HDFC Life.',
    },
  },
  {
    id: 'sprintcart',
    category: 'Full Stack & AI',
    year: 'Multi-Service Platform',
    title: 'SprintCart — AI & Multi-Service Ecosystem',
    tagline: 'A unified digital platform housing Pari AI, Genius Card, Digi Bhasha, and Digi Safe.',
    stack: ['React.js', 'FastAPI', 'OpenAI APIs', 'PHP', 'CodeIgniter 4', 'MySQL'],
    impact: '4 integrated digital products + conversational AI assistant',
    story: {
      challenge:
        'Businesses needed a single ecosystem combining AI assistance, digital identity, multilingual media translation, and cloud document storage.',
      blocker:
        'Orchestrating multiple distinct services with consistent auth, low-latency REST APIs, and contextual AI actions.',
      solution:
        'Built dynamic web modules, FastAPI & CodeIgniter 4 REST APIs, MySQL schemas, and Pari AI (OpenAI-powered conversational assistant). Also contributed to Genius Card (digital business cards), Digi Bhasha (multilingual video & poster translation), and Digi Safe (cloud document vault).',
      outcome:
        'Unified multi-service platform where users query, configure, and manage products conversationally.',
    },
  },
  {
    id: 'nyaayvaad',
    category: 'AI & Automation',
    year: 'LegalTech AI',
    title: 'NyaayVaad — AI Legal Assistant',
    tagline: 'Conversational legal intelligence that turns plain-language context into structured legal documents.',
    stack: ['React.js', 'FastAPI', 'AI Orchestration', 'Prompt Engineering'],
    impact: 'Automated contextual legal document drafting',
    story: {
      challenge:
        'Everyday users struggle to navigate common legal procedures and draft properly structured legal documents.',
      blocker:
        'Mapping free-form user conversations reliably into formal, context-accurate legal templates.',
      solution:
        'Architected a React.js conversational frontend paired with a FastAPI backend orchestrating multi-turn AI context and structured document generation.',
      outcome:
        'Empowers users to generate structured legal drafts directly from guided conversational flows.',
    },
  },
  {
    id: 'resume-matching',
    category: 'AI & Automation',
    year: 'HR Tech AI',
    title: 'AI Resume Screening & Candidate Matching',
    tagline: 'Automated resume parsing, structured candidate indexing, and JD-to-resume relevance scoring.',
    stack: ['Python', 'Hugging Face APIs', 'Database', 'NLP'],
    impact: 'High-accuracy semantic JD matching with hosted Hugging Face models',
    story: {
      challenge:
        'Recruiters needed to rapidly scan incoming resumes, extract structured profiles, and rank candidates against Job Descriptions.',
      blocker:
        'Locally deployed models lacked sufficient accuracy and throughput for nuanced JD vs. resume comparison.',
      solution:
        'Integrated hosted Hugging Face AI models via API for deep semantic parsing and JD-relevance scoring, backed by searchable structured candidate storage.',
      outcome:
        'Accelerated candidate shortlisting with AI-assisted recruitment decision support.',
    },
  },
  {
    id: '26-retails',
    category: 'Full Stack & Commerce',
    year: 'Current Build',
    title: '26 Retails — Affiliate & Influencer Commerce',
    tagline: 'Multi-sided beauty commerce engine connecting beauticians, affiliates, influencers, vendors, and shoppers.',
    stack: ['Full Stack', 'Commission Engine', 'Referral Tracking', 'REST APIs'],
    impact: 'Real-time affiliate attribution & multi-role commerce workflows',
    story: {
      challenge:
        'Beauty brands and vendors needed a unified platform to empower beauticians and influencers as revenue-sharing distribution partners.',
      blocker:
        'Handling multi-product selection, unique referral link generation, and accurate commission attribution across roles.',
      solution:
        'Built end-to-end onboarding, product curation, unique link generation, and an automated affiliate commission model.',
      outcome:
        'Active multi-role commerce platform driving referral-based sales and partner payouts.',
    },
  },
  {
    id: 'beautibaran',
    category: 'Full Stack & Analytics',
    year: 'Data Analytics',
    title: 'Beautibaran — E-Commerce Analytics Dashboard',
    tagline: 'Interactive executive intelligence for a large beauty retail & e-commerce enterprise.',
    stack: ['React.js', 'Data Analytics', 'Visualization', 'REST APIs'],
    impact: 'Unified multi-metric visibility for stakeholder decision-making',
    story: {
      challenge:
        'A large beauty retail company needed clear visibility across fragmented sales, inventory, and customer datasets.',
      blocker:
        'Transforming diverse, high-volume e-commerce datasets into responsive, intuitive visual components.',
      solution:
        'Engineered interactive React.js dashboard modules that surface real-time business and e-commerce KPIs.',
      outcome:
        'Enabled leadership to monitor platform health and make faster data-driven decisions.',
    },
  },
  {
    id: 'just-fine-love',
    category: 'Full Stack & Commerce',
    year: 'Shopify E-Commerce',
    title: 'Just Fine Love — Jewelry Storefront',
    tagline: 'Bespoke Shopify jewelry commerce experience with custom checkout and payment integrations.',
    stack: ['Shopify', 'Liquid', 'Payment Gateways', 'Third-Party APIs'],
    impact: 'End-to-end custom luxury storefront & checkout flow',
    story: {
      challenge:
        'Craft a high-trust, visually refined online jewelry storefront with seamless catalog browsing and checkout.',
      blocker:
        'Customizing storefront behavior and integrating third-party payment and logistics APIs cleanly.',
      solution:
        'Designed and customized the Shopify theme, product catalog, cart, checkout, and payment gateway integrations.',
      outcome:
        'Production-ready jewelry e-commerce store tailored for conversion.',
    },
  },
  {
    id: 'travel-to-revel',
    category: 'Full Stack & Commerce',
    year: 'WordPress Portal',
    title: 'Travel to Revel — Content & Travel Portal',
    tagline: 'Custom-themed WordPress travel publication engineered for SEO and editorial velocity.',
    stack: ['WordPress', 'Custom Themes', 'Custom Plugins', 'SEO'],
    impact: 'Responsive editorial portal with custom plugin APIs',
    story: {
      challenge:
        'Deliver a fast, SEO-optimized travel blog and content portal with custom editorial layouts.',
      blocker:
        'Off-the-shelf themes lacked the required custom API integrations and performance characteristics.',
      solution:
        'Built custom WordPress themes, plugins, REST integrations, and responsive layouts.',
      outcome:
        'Maintainable, search-optimized travel publication platform.',
    },
  },
];

export const DISCIPLINE_PILLARS = [
  {
    code: 'SEC-01',
    title: 'VAPT & Security Audits',
    detail:
      'Hands-on Vulnerability Assessment and Penetration Testing (VAPT), source code security reviews, and formal remediation documentation — including security assessment reports delivered for HDFC Life.',
  },
  {
    code: 'DEL-02',
    title: 'Client & Requirement Engineering',
    detail:
      'Direct client collaboration from discovery to launch: translating ambiguous business goals into crisp technical specifications, sprint milestones, and predictable delivery.',
  },
  {
    code: 'ARC-03',
    title: 'Scalable API & Resource Architecture',
    detail:
      'Designing resilient CodeIgniter 4, FastAPI, Django, and Node.js REST APIs tested rigorously via Postman & Apidog, while coordinating technical teams and skill allocation.',
  },
];
