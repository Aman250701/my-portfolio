/**
 * Centralized portfolio configuration for Aman Kumar.
 * Edit this file to update content across Home (/), Project Case Studies (/projects/[slug]),
 * and Resume (/resume).
 */

export type ProjectCategory = 'Full-Stack' | 'Systems';
export type PreviewTheme = 'adoption' | 'lifetracker' | 'akos' | 'smartgrid' | 'parallel';

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface Highlight {
  value: string;
  label: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  category: ProjectCategory;
  context: string;
  year: string;
  role: string;
  team: string;
  timeline: string;
  tagline: string;
  summary: string;
  /** Optional path to a real screenshot in /public/images (e.g. "/images/project.png"). */
  image?: string;
  imageAlt?: string;
  /** Built-in architectural preview rendered when `image` is not provided. */
  previewTheme: PreviewTheme;
  stack: string[];
  metrics: ProjectMetric[];
  liveUrl?: string;
  repoUrl?: string;
  problem: string;
  approach: string;
  outcome: string;
  highlights: string[];
  featured?: boolean;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  recognition?: string;
  summary: string;
  groups: {
    title: string;
    bullets: string[];
  }[];
  stack: string[];
}

export interface AchievementItem {
  year: string;
  title: string;
  detail: string;
}

export interface SkillGroup {
  title: string;
  description: string;
  items: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  location: string;
  score: string;
  summary: string;
  coursework?: string;
  note?: string;
}

export interface QuickFact {
  label: string;
  value: string;
}

export const siteConfig = {
  /** Update after deploying to Vercel or adding a custom domain. */
  url: 'https://aman-swe.vercel.app',
  title: 'Aman Kumar — Software Engineer',
  description:
    'Portfolio of Aman Kumar, a Software Engineer at Amdocs in Pune, India (M.Tech IT, NITK Surathkal) building scalable Java/Spring Boot microservices, developer platforms, and distributed systems.',
  /**
   * Optional Formspree (or compatible POST) endpoint for the contact form.
   * Leave empty ('') to open a prefilled mailto draft until connected.
   */
  formEndpoint: '',
  copyrightYear: new Date().getFullYear(),
};

export const profile = {
  name: 'Aman Kumar',
  firstName: 'Aman',
  monogram: 'A',
  monogramPair: 'AK',
  role: 'Software Engineer',
  headlineStart: 'Engineering resilient',
  headlineAccent: 'backend & platform',
  headlineEnd: 'systems at scale.',
  subheadline:
    'Software Engineer at Amdocs in Pune, India and M.Tech graduate from NITK Surathkal. I build scalable Java/Spring Boot microservices, developer platforms, and high-throughput distributed systems.',
  availability: {
    active: true,
    text: 'Software Engineer @ Amdocs · Pune, India',
  },
  location: 'Pune, India',
  email: 'aman.nitk.it@gmail.com',
  /**
   * Uses the built-in printable resume page (/resume) synced to this file.
   * To serve a custom PDF instead, copy it to /public/resume.pdf and set '/resume.pdf'.
   */
  resumeUrl: '/resume',
  /** Optional portrait path inside /public/images (e.g. '/images/portrait.jpg'). */
  portraitImage: '',
  portraitAlt: 'Portrait of Aman Kumar',
  aboutParagraphs: [
    'I am a software engineer passionate about distributed systems, backend architecture, and developer platforms. At Amdocs, I build scalable developer-experience APIs, governance dashboards, and automated data-migration microservices.',
    'Before joining Amdocs in Pune, I completed my M.Tech in Information Technology at NITK Surathkal (8.96 CGPA) and my B.Tech in Computer Science & Engineering at BCE Bhagalpur (8.76 CGPA). Across work and research, I focus on systems that are measurable, fault-tolerant, and straightforward to operate.',
  ],
  principles: [
    {
      title: 'Reliability by design',
      body: 'Clean boundaries, defensive validation, and automated checks baked into the architecture from day one.',
    },
    {
      title: 'Measurable engineering impact',
      body: 'Whether cutting environment setup time by 85% or achieving 46× parallel speedup, I anchor decisions in concrete numbers.',
    },
    {
      title: 'Maintainable developer tooling',
      body: 'Building observable, well-documented APIs and dashboards that help engineering teams move faster with confidence.',
    },
  ],
  quickFacts: [
    { label: 'Company', value: 'Amdocs' },
    { label: 'Role', value: 'Software Engineer' },
    { label: 'Location', value: 'Pune, India' },
    { label: 'Education', value: 'M.Tech IT, NITK Surathkal' },
  ] satisfies QuickFact[],
};

export const heroHighlights: Highlight[] = [
  { value: '10K+', label: 'Concurrent internal users supported' },
  { value: '85%', label: 'Faster environment setup via automation' },
  { value: '46×', label: 'End-to-end speedup with MPI parallelism' },
];

export const socials: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/aman250701', handle: '@aman250701' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aman250701', handle: 'in/aman250701' },
];

export const projects: Project[] = [
  {
    slug: 'enterprise-adoption-tracking-platform',
    index: '01',
    title: 'Enterprise Adoption Tracking Platform',
    category: 'Full-Stack',
    context: 'Enterprise Platform · Amdocs',
    year: '2025–26',
    role: 'Backend & Full-Stack Engineer',
    team: 'Developer Experience',
    timeline: 'Dec 2025 — Present',
    tagline: 'Organization-wide visibility into MCPs, personas, rules, and skills adoption across 10K+ users.',
    summary:
      'Designed scalable Java/Spring Boot and PostgreSQL APIs plus a React drill-down dashboard supporting 10,000+ concurrent internal users with a real-time news feed and peer ratings.',
    previewTheme: 'adoption',
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'React', 'REST APIs', 'MCP'],
    metrics: [
      { value: '10K+', label: 'Concurrent internal users' },
      { value: 'Multi-Region', label: 'Role & org drill-down' },
      { value: 'Live Feed', label: 'News & peer-rating system' },
    ],
    problem:
      'As teams authored custom MCPs, AI personas, rules, and skills independently, leadership lacked cross-regional visibility into reuse, quality signals, and governance.',
    approach:
      'Architected scalable RESTful APIs in Java/Spring Boot backed by PostgreSQL to power adoption metrics, a real-time news feed, and a peer-rating system. Paired the backend with a React dashboard featuring drill-down filters across regions and roles.',
    outcome:
      'Established a central system of record for AI asset reuse and governance, allowing engineering managers to monitor team-level adoption and surface high-performing shared capabilities for 10,000+ concurrent internal users.',
    highlights: [
      'Built resilient Java/Spring Boot REST APIs and PostgreSQL schemas engineered for 10,000+ concurrent internal users.',
      'Implemented a real-time news feed and peer-rating workflow to promote reuse of high-signal MCPs, personas, and skills.',
      'Delivered a React analytics dashboard with multi-dimensional filtering across regions, organizations, and roles.',
    ],
    featured: true,
  },
  {
    slug: 'life-tracker',
    index: '02',
    title: 'Life Tracker',
    category: 'Full-Stack',
    context: 'Personal Project · Open Source',
    year: '2026',
    role: 'Creator & Full-Stack Engineer',
    team: 'Solo Build',
    timeline: 'Ongoing (M0–M6 shipped)',
    tagline: 'Zero-knowledge personal Life Operating System with client-side envelope encryption.',
    summary:
      'Monorepo full-stack app visualizing life from birth onward in a 60fps Life-in-Weeks grid, with goals, habit heatmaps, journals, health trends, and finance tracking encrypted client-side in the browser.',
    previewTheme: 'lifetracker',
    stack: ['React 19', 'NestJS', 'TypeScript', 'PostgreSQL', 'Prisma', 'AES-256-GCM', 'Argon2id'],
    metrics: [
      { value: 'AES-256', label: 'Client-side envelope encryption' },
      { value: 'Argon2id', label: '64 MiB key derivation (WASM)' },
      { value: '6+ Modules', label: 'Grid, goals, health & finance' },
    ],
    repoUrl: 'https://github.com/Aman250701/life-tracker',
    problem:
      'Personal tracking tools typically store sensitive journal entries, health metrics, and financial records in plaintext on third-party servers, forcing users to choose between convenience and privacy.',
    approach:
      'Built a TypeScript monorepo (apps/web, apps/api, packages/contracts, packages/crypto) with React 19, Vite, Tailwind v4, NestJS 11, and NeonDB PostgreSQL via Prisma. Every record is encrypted in the browser before sync using a RAM-only non-extractable VMK derived via Argon2id and per-record HKDF-SHA256 subkeys with AES-256-GCM and canonical AAD binding.',
    outcome:
      'Shipped six working modules on free-tier infrastructure (Vercel + Render + NeonDB): Life-in-Weeks grid with eras and milestones, delta sync with encrypted cache, sanitized Markdown weekly journal, cascading goals and habit heatmaps, health records with Recharts trends, and minor-unit finance tracking with budgets and net worth.',
    highlights: [
      'Shared @life-tracker/crypto package runs identically in browsers (Web Crypto + WASM) and Node.js 22+ with recovery-key wrapping.',
      'Defense-in-depth defaults: strict CSP (wasm-unsafe-eval), Helmet, rate throttling, no-referrer, and frame-ancestors none.',
      'End-to-end typed contracts across API and client with Vitest, Jest, ESLint, and automated CI checks.',
    ],
    featured: true,
  },
  {
    slug: 'akos',
    index: '03',
    title: 'AKOS — Browser Operating System',
    category: 'Systems',
    context: 'Personal Project · Open Source',
    year: '2026',
    role: 'Creator & Systems Engineer',
    team: 'Solo Build',
    timeline: 'Personal Build',
    tagline: 'Hybrid microkernel desktop in the browser with an IndexedDB VFS and live Alpine Linux VM.',
    summary:
      'Instant-booting React + TypeScript web OS featuring a POSIX-style persistent filesystem, process manager, interactive shell, 10 built-in apps, sandboxed plugin SDK, and two-way 9P sync with Alpine Linux running via v86/WASM.',
    previewTheme: 'akos',
    stack: ['React 19', 'TypeScript', 'Vite', 'IndexedDB', 'v86 / WASM', 'xterm.js', 'CodeMirror 6'],
    metrics: [
      { value: '10 Apps', label: 'Built-in desktop app suite' },
      { value: 'v86 + 9P', label: 'Two-way Linux WASM sync' },
      { value: 'POSIX VFS', label: 'IndexedDB-persisted filesystem' },
    ],
    repoUrl: 'https://github.com/Aman250701/akos',
    problem:
      'Web desktops are usually shallow UI demos without real file persistence, process semantics, or genuine Unix tooling — while pure WASM VMs take too long to boot before anything feels usable.',
    approach:
      'Designed a hybrid microkernel architecture: an instant-booting native web desktop powered by a POSIX-style IndexedDB virtual filesystem, PID-based process manager, typed IPC event bus, and akos-sh shell (pipes, redirects, chaining, $VARS), paired with a lazy-loaded v86 x86-to-WASM Linux VM (Alpine 3.25 / Buildroot 6.8) synced live via 9P.',
    outcome:
      'Delivered a complete browser workspace with File Explorer (drag-and-drop, Recycle Bin, JSZip downloads), dual-tab Terminal, CodeMirror 6 Notes & Code (with Run in Linux), Web Playground, Canvas Studio, Gallery & Media, Task Manager (live SVG sparklines), Settings, and a sandboxed iframe Plugin SDK over postMessage.',
    highlights: [
      'Cross-origin isolated (COOP: same-origin, COEP: credentialless) to enable SharedArrayBuffer for WebAssembly virtualization.',
      'Binary-safe host drag-and-drop import, per-file downloads, and live two-way 9P sync across /home/user directories.',
      'Sandboxed App Store & Plugin SDK allowing third-party iframe plugins to request vfs:read, vfs:write, notify, and window actions via postMessage.',
    ],
    featured: true,
  },
  {
    slug: 'smart-grid-dual-blockchain',
    index: '04',
    title: 'Smart Grid P2P Energy Trading',
    category: 'Systems',
    context: 'Research Project · NITK Surathkal',
    year: '2025',
    role: 'Developer & Researcher',
    team: 'Academic Research',
    timeline: 'M.Tech Project',
    tagline: 'Dual-chain Ethereum energy marketplace using Nash equilibrium matching.',
    summary:
      'Architected a peer-to-peer energy trading system powered by game-theoretic matching and two decoupled blockchains, cutting main utility grid load by 47%.',
    previewTheme: 'smartgrid',
    stack: ['Ethereum', 'Solidity', 'Blockchain', 'Game Theory', 'Smart Contracts'],
    metrics: [
      { value: '47%', label: 'Utility grid load reduction' },
      { value: '2 Chains', label: 'P2P vs. settlement split' },
      { value: 'Nash Eq.', label: 'Multi-party matching model' },
    ],
    problem:
      'Direct peer-to-peer energy trading over a single blockchain suffers from throughput bottlenecks when high-frequency local trades share ledger space with slower utility financial settlements.',
    approach:
      'Designed a dual-chain Ethereum architecture separating high-frequency P2P energy exchange from low-frequency P2Grid financial settlements, paired with a Solidity game-theoretic Nash equilibrium algorithm to fairly match prosumers and buyers.',
    outcome:
      'Achieved a 47% reduction in main utility grid load through localized energy exchange while improving throughput, separation of concerns, and settlement auditability.',
    highlights: [
      'Modeled multi-party buyer and seller matching with a game-theoretic Nash equilibrium trading algorithm.',
      'Decoupled high-frequency peer-to-peer energy trades from low-frequency P2Grid financial settlements across two chains.',
      'Authored smart contracts in Solidity on Ethereum to maintain transparent, auditable energy transaction records.',
    ],
    featured: true,
  },
  {
    slug: 'high-performance-parallel-sorting',
    index: '05',
    title: 'Distributed Parallel Sorting',
    category: 'Systems',
    context: 'Systems Project',
    year: '2024',
    role: 'Systems Engineer',
    team: 'Academic Project',
    timeline: 'Distributed Computing',
    tagline: 'MPI-based parallel quicksort scaling across up to 16 distributed processes.',
    summary:
      'Implemented a dynamically load-balanced distributed quicksort in C/C++ with MPI, delivering 46× end-to-end speedup on a 5M-element dataset.',
    previewTheme: 'parallel',
    stack: ['C / C++', 'MPI', 'Distributed Systems', 'Parallel Algorithms'],
    metrics: [
      { value: '46×', label: 'End-to-end speedup' },
      { value: '5M', label: 'Elements sorted' },
      { value: '16 Procs', label: 'Scaling benchmark' },
    ],
    problem:
      'Single-node sorting becomes compute- and memory-bound on large datasets, while naive parallel splits often suffer from severe pivot skew and imbalanced worker loads.',
    approach:
      'Engineered a distributed parallel quicksort in C/C++ using MPI collective and point-to-point operations to dynamically partition, scatter, balance, and gather array segments across multiple worker processes.',
    outcome:
      'Demonstrated 46× end-to-end speedup on a 5M-element dataset when scaling from 1 to 16 processes, showcasing effective parallelism and low communication overhead.',
    highlights: [
      'Used MPI operations to dynamically distribute, rebalance, and collect array partitions across worker nodes.',
      'Minimized idle worker time by balancing workload distribution across 1 to 16 concurrent processes.',
      'Benchmarked strong scaling behavior end-to-end on a 5M-element dataset to quantify real speedup gains.',
    ],
    featured: true,
  },
];

export const experience: ExperienceItem[] = [
  {
    period: 'June 2025 — Present',
    role: 'Software Engineer',
    company: 'Amdocs',
    location: 'Pune, India',
    recognition: 'Star Performer of the Month · Feb 2026',
    summary:
      'Building scalable developer-experience APIs, governance dashboards, and automated data-migration microservices.',
    groups: [
      {
        title: 'Enterprise Adoption Tracking Platform',
        bullets: [
          'Architecting an enterprise-wide platform tracking adoption of MCPs, personas, rules, and skills across teams and regions for reuse and governance visibility.',
          'Designed scalable RESTful APIs with Java/Spring Boot and PostgreSQL powering adoption tracking, a real-time news feed, and peer ratings supporting 10,000+ concurrent internal users.',
          'Built a React dashboard with drill-down filtering across regions and roles so managers can monitor team-level adoption metrics.',
        ],
      },
      {
        title: 'Data Migration Microservice',
        bullets: [
          'Engineered a fully automated Java/Spring Boot microservice to migrate account records across Couchbase environments, reducing environment setup time by 85% and eliminating manual effort.',
          'Automated collection provisioning via cron-driven scripts and built a Kubernetes log analysis pipeline for real-time anomaly detection and hotfix validation.',
        ],
      },
    ],
    stack: ['Java', 'Spring Boot', 'Microservices', 'PostgreSQL', 'Kafka', 'Redis', 'Couchbase', 'Kubernetes', 'Docker', 'React'],
  },
];

export const achievements: AchievementItem[] = [
  {
    year: '2026',
    title: 'Star Performer of the Month',
    detail: 'Amdocs — February 2026',
  },
  {
    year: '2024',
    title: 'Flipkart Grid 6.0 — Level 1 Qualified',
    detail: 'Top 3% among 487K+ candidates',
  },
  {
    year: '2022',
    title: 'National Finalist',
    detail: 'Cisco Ideathon 2022',
  },
  {
    year: '2020',
    title: 'Rank 1,888 globally',
    detail: 'TCS CodeVita Season 10 — 1 Lakh+ participants, 87 countries',
  },
  {
    year: '2019',
    title: 'Rank 172 among 40K+',
    detail: 'BCECE 2019',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: 'Languages',
    description: 'Core languages across backend services, scripts, and parallel systems.',
    items: ['Java', 'Python', 'Go', 'JavaScript', 'SQL', 'C / C++'],
  },
  {
    title: 'Backend & Systems',
    description: 'Scalable APIs, event-driven architectures, and distributed design.',
    items: ['Spring Boot', 'Node.js', 'Microservices', 'REST APIs', 'Kafka', 'System Design'],
  },
  {
    title: 'Data & Storage',
    description: 'Relational, document, and low-latency caching layers.',
    items: ['PostgreSQL', 'Redis', 'Couchbase', 'SQL Optimization'],
  },
  {
    title: 'DevOps & Cloud',
    description: 'Containers, automation, and production diagnostics.',
    items: ['Kubernetes', 'OpenShift', 'Docker', 'Git', 'Bash'],
  },
  {
    title: 'Generative AI',
    description: 'Modern AI-assisted engineering tools and developer workflows.',
    items: ['MCPs', 'Cursor', 'GitHub Copilot', 'Codex'],
  },
  {
    title: 'Web & CS Fundamentals',
    description: 'Strong theoretical base paired with modern web UI delivery.',
    items: ['React', 'HTML / CSS', 'DSA & OOP', 'Computer Networks', 'Operating Systems', 'Blockchain'],
  },
];

export const education: EducationItem[] = [
  {
    period: '2023 — 2025',
    degree: 'M.Tech in Information Technology',
    institution: 'National Institute of Technology Karnataka (NITK Surathkal)',
    location: 'Karnataka, India',
    score: 'CGPA: 8.96 / 10',
    summary:
      'Focused on distributed systems, scalable data management, and applied machine learning. Culminated in a dual-chain Ethereum smart grid energy trading project using game-theoretic matching.',
    coursework:
      'Distributed Computing Systems · Advanced Database Systems · Deep Learning · NLP · Computer Vision · Soft Computing · Blockchain Technology · Web Computing',
    note: 'Teaching Assistant — Object-Oriented Programming & Computer Networks (Jan – May 2025)',
  },
  {
    period: '2019 — 2023',
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Bhagalpur College of Engineering (BCE Bhagalpur)',
    location: 'Bihar, India',
    score: 'CGPA: 8.76 / 10',
    summary:
      'Built strong foundations in computer science theory, algorithms, and software engineering while participating in national coding and innovation competitions (Cisco Ideathon 2022 Finalist, CodeVita).',
    coursework:
      'Data Structures & Algorithms · Object-Oriented Programming · Operating Systems · Database Management Systems · Computer Networks',
  },
];
