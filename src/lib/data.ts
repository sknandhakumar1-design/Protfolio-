/**
 * Verified portfolio content for NANDHA KUMAR S K.
 * Every project detail is grounded in the inspected GitHub repositories:
 *  - AgentOps-Platform-LLM-agent-observability-
 *  - DocuVerify--AI-ML-
 *  - Archonix
 *  - Resolve-Ai
 * Optional fields (like repo links for unlinked archive entries) remain null
 * so no fabricated URLs, metrics, or screenshots are ever rendered.
 */

export const profile = {
  intro:
    "I'm an AI / ML Engineer focused on building intelligent applications at the intersection of artificial intelligence and software engineering. My work spans full-stack development, machine learning, LLM-powered applications, and agentic AI systems. I enjoy turning complex technical ideas into practical products — from developing responsive interfaces and reliable backend services to integrating AI models, orchestrating intelligent workflows, and building systems that solve real-world problems. My approach combines hands-on engineering, continuous experimentation, and a focus on creating software that is useful, dependable, and thoughtfully designed.",

  pillars: [
    {
      label: 'What I Know',
      text: 'Full-stack development, Python, machine learning, LLMs, RAG, agentic AI, backend engineering, and modern software technologies.',
    },
    {
      label: 'What I Build',
      text: 'Intelligent applications, AI-powered platforms, LLM-integrated systems, agentic workflows, and scalable software products.',
    },
  ],

  interests: [
    'Full-Stack Engineering',
    'LLM Engineering',
    'Agentic AI',
    'Machine Learning',
  ],

  beyondInterests: [
    { label: 'Intelligent Systems', note: 'Systems that reason, adapt, and act reliably.' },
    { label: 'LLM Engineering', note: 'Evaluation, grounding, guardrails, and observability.' },
    { label: 'Agentic AI', note: 'Multi-agent routing, tool execution, and session replay.' },
    { label: 'Computer Vision', note: 'Forensic imaging, OCR pipelines, and real-time detection.' },
    { label: 'Developer Tools', note: 'Codebase intelligence, dependency graphs, and automation.' },
    { label: 'Software Architecture', note: 'Clean APIs, resilient pipelines, and maintainable systems.' },
  ],

  facts: [
    { label: 'Role', value: 'AI / ML Engineer' },
    { label: 'Focus', value: 'Full-Stack, LLM Engineering, Agentic AI, Machine Learning' },
    { label: 'Course', value: 'B.Tech AI & Data Science' },
    { label: 'Institution', value: 'Karunya Institute of Technology and Sciences' },
  ],
} as const;

export const stackCategories = [
  'AI & Machine Learning',
  'LLM Engineering',
  'Agentic AI',
  'Frontend',
  'Backend',
  'Databases',
  'Infrastructure',
] as const;

export type StackCategory = (typeof stackCategories)[number];

export interface TechItem {
  name: string;
  category: StackCategory;
}

export const stack: TechItem[] = [
  // 01 AI & Machine Learning
  { name: 'Python', category: 'AI & Machine Learning' },
  { name: 'PyTorch', category: 'AI & Machine Learning' },
  { name: 'TensorFlow', category: 'AI & Machine Learning' },
  { name: 'Scikit-learn', category: 'AI & Machine Learning' },
  { name: 'OpenCV', category: 'AI & Machine Learning' },
  { name: 'Computer Vision', category: 'AI & Machine Learning' },

  // 02 LLM Engineering
  { name: 'LLMs', category: 'LLM Engineering' },
  { name: 'RAG', category: 'LLM Engineering' },
  { name: 'LangChain', category: 'LLM Engineering' },
  { name: 'LangGraph', category: 'LLM Engineering' },
  { name: 'Prompt Engineering', category: 'LLM Engineering' },
  { name: 'Embeddings', category: 'LLM Engineering' },

  // 03 Agentic AI
  { name: 'AI Agents', category: 'Agentic AI' },
  { name: 'Agent Orchestration', category: 'Agentic AI' },
  { name: 'Tool Calling', category: 'Agentic AI' },
  { name: 'Multi-Agent Systems', category: 'Agentic AI' },
  { name: 'MCP', category: 'Agentic AI' },

  // 04 Frontend
  { name: 'HTML', category: 'Frontend' },
  { name: 'CSS', category: 'Frontend' },
  { name: 'JavaScript', category: 'Frontend' },
  { name: 'TypeScript', category: 'Frontend' },
  { name: 'React', category: 'Frontend' },
  { name: 'Next.js', category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'Frontend' },

  // 05 Backend
  { name: 'Python', category: 'Backend' },
  { name: 'FastAPI', category: 'Backend' },
  { name: 'Flask', category: 'Backend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Express.js', category: 'Backend' },
  { name: 'REST APIs', category: 'Backend' },

  // 06 Databases
  { name: 'MongoDB', category: 'Databases' },
  { name: 'PostgreSQL', category: 'Databases' },
  { name: 'MySQL', category: 'Databases' },
  { name: 'Redis', category: 'Databases' },
  { name: 'Vector Databases', category: 'Databases' },

  // 07 Infrastructure
  { name: 'Docker', category: 'Infrastructure' },
  { name: 'Git', category: 'Infrastructure' },
  { name: 'GitHub', category: 'Infrastructure' },
  { name: 'Linux', category: 'Infrastructure' },
  { name: 'AWS', category: 'Infrastructure' },
  { name: 'CI/CD', category: 'Infrastructure' },
];

export interface ProjectDossier {
  overview: string;
  built: { label: string; text: string }[];
  completed: string[];
  limitations?: string;
}

export interface Project {
  slug: string;
  kicker: string;
  title: string;
  subtitle?: string;
  summary: string;
  status?: string;
  tags: string[];
  repo: { href: string; label?: string } | null;
  dossier?: ProjectDossier;
}

export const featuredProjects: Project[] = [
  {
    slug: 'docuverify',
    kicker: 'Computer Vision · Document Forensics',
    title: 'DocuVerify',
    subtitle: 'AI-Powered Document Verification Platform.',
    summary:
      'Full-stack document authenticity and forensics workspace engineered around evidence transparency. Combines a 6-stage FastAPI v2 pipeline—SHA-256 integrity, PDF rasterization, JPEG Error Level Analysis, OCR field extraction, deterministic rule checks, and optional ResNet50+ELA Grad-CAM models—with SQLite persistence and a React + TypeScript dashboard.',
    status: 'Explicitly reports INCONCLUSIVE when trained ML checkpoints are absent rather than fabricating authenticity verdicts or confidence scores.',
    tags: ['FastAPI', 'PyTorch', 'React', 'TypeScript', 'Tailwind CSS', 'SQLite', 'pypdfium2', 'ReportLab'],
    repo: { href: 'https://github.com/sknandhakumar1-design/DocuVerify--AI-ML-' },
    dossier: {
      overview:
        'DocuVerify extends the DocuGuard-AI foundation with a FastAPI v2 backend, SQLite persistence, resource-bounded PDF rasterization, cross-document comparison via RapidFuzz, explainable ReportLab PDF exports, and a multi-screen React 18 + Vite workspace.',
      built: [
        {
          label: '6-Stage Pipeline',
          text: 'Separates ML forgery prediction, JPEG ELA forensics, OCR/digital text extraction, deterministic math/date rules, TF-IDF + XGBoost categorization, and Isolation Forest anomaly scoring.',
        },
        {
          label: 'Forensic Analysis',
          text: 'Pure Pillow + NumPy Error Level Analysis with 4×4 compression-variance region heatmaps, SHA-256 hashing, and bounded pypdfium2 page rendering.',
        },
        {
          label: 'Document Comparator',
          text: 'Side-by-side upload reusing shared parsing and RapidFuzz matching to flag matched, inconsistent, mismatched, or missing invoice fields.',
        },
        {
          label: 'Frontend Workspace',
          text: 'Seven screens including Overview, Upload Desk, Verification Results, Comparison, History, PDF Reports, and live Runtime Diagnostics.',
        },
      ],
      completed: [
        'Streamed upload validation & %PDF- signature checks',
        'SHA-256 integrity digest & SQLite history store',
        'JPEG ELA heatmaps & 4×4 variance region analysis',
        'Cross-document RapidFuzz comparison engine',
        'Downloadable ReportLab explainable PDF reports',
        'Automated Pytest suite + FastAPI TestClient checks',
      ],
      limitations:
        'Dual-stream ResNet50 + ELA CNN (Grad-CAM), expense categorizer, and Isolation Forest anomaly detector activate automatically only when trained model weight files are supplied in models/.',
    },
  },
  {
    slug: 'archonix',
    kicker: 'Developer Tools · Software Intelligence',
    title: 'Archonix',
    subtitle: 'AI-Powered Software Intelligence Platform.',
    summary:
      'Points at any public HTTPS GitHub repository, performs a bounded shallow clone, extracts real source-code imports (Python AST, JS/TS, Go, Java, C/C++, C#, Rust, PHP, Ruby) and ecosystem manifests, classifies multi-folder project structures, and streams 11 real-time SSE lifecycle states to a React 19 workspace with interactive Mermaid.js v11 architecture diagrams.',
    status: 'Supports Azure OpenAI (primary) and OpenAI (fallback) with honest structural fallback mode when no LLM credentials are configured.',
    tags: ['FastAPI', 'React 19', 'TypeScript', 'Mermaid.js', 'SSE', 'Docker', 'Pytest'],
    repo: { href: 'https://github.com/sknandhakumar1-design/Archonix' },
    dossier: {
      overview:
        'Archonix accepts any public HTTPS Git repository, enforces DNS private-IP SSRF blocking (including IPv4-mapped IPv6), disables Git HTTP redirects, extracts imports using Python AST plus multi-language regex parsers, reads manifest dependencies, and visualizes cross-folder dependency matrices interactively.',
      built: [
        {
          label: 'Dependency Analyzer',
          text: 'Parses Python AST, JS/TS/React, Go, Java, C/C++, C#, Rust, PHP, and Ruby imports alongside package.json, requirements.txt, pyproject.toml, Cargo.toml, go.mod, pom.xml, composer.json, and Gemfile.',
        },
        {
          label: 'SSE Streaming Core',
          text: 'POST /analyze/stream emits 11 live backend lifecycle states consumed via fetch() ReadableStream with AbortController cancellation.',
        },
        {
          label: 'Interactive Diagrams',
          text: 'Locally bundled Mermaid.js v11 (strict security mode) with svg-pan-zoom controls, fullscreen explorer, source viewer, clipboard copy, SVG, and 2× PNG export.',
        },
        {
          label: 'Security Guardrails',
          text: 'Public HTTPS allowlist, DNS private-IP SSRF blocking, disabled Git HTTP redirects, clone timeouts, size/file caps, and automatic temp-dir cleanup.',
        },
      ],
      completed: [
        'Multi-language static import & manifest extraction',
        'Top-level folder classification & dependency matrix',
        '11-state live SSE analysis pipeline timeline',
        'Dual AI provider support + structural fallback mode',
        'Multi-stage Docker Compose (Nginx + Python 3.11)',
        'Pytest unit, security, API, and SSE test suite',
      ],
      limitations:
        'Stateless backend stores history in browser localStorage; supports public HTTPS repositories only without built-in auth or rate limiting.',
    },
  },
];

export const archiveProjects: Project[] = [
  {
    slug: 'agentops',
    kicker: 'Observability · Multi-Agent Telemetry',
    title: 'AgentOps',
    subtitle: 'AI Agent Observability and Session Replay Platform.',
    summary:
      'Self-hostable observability, tracing, and session replay platform for autonomous AI agents—built on OpenTelemetry semantic conventions with a FastAPI ingestion core, ClickHouse OLAP storage, Redis task queues, PostgreSQL/Supabase metadata, and a Next.js 14 dashboard.',
    tags: ['Python', 'FastAPI', 'Next.js 14', 'ClickHouse', 'Redis', 'PostgreSQL', 'OpenTelemetry'],
    repo: { href: 'https://github.com/sknandhakumar1-design/AgentOps-Platform-LLM-agent-observability-' },
  },
  {
    slug: 'resolve-ai',
    kicker: 'Agentic AI · Multi-Agent RAG',
    title: 'Resolve AI',
    subtitle: 'Enterprise Multi-Agent AI IT Operations & Support Platform.',
    summary:
      'Full-stack multi-agent IT support platform pairing FastAPI and a compiled LangGraph workflow (input guardrail → supervisor → ChromaDB RAG → 7 specialist agents) with Tesseract OCR screenshot diagnosis, Groq LLM inference, JWT-protected admin analytics, and automated SQLite ticket escalation.',
    tags: ['LangGraph', 'LangChain', 'FastAPI', 'ChromaDB', 'RAG', 'PyTorch', 'Streamlit', 'SQLAlchemy'],
    repo: { href: 'https://github.com/sknandhakumar1-design/Resolve-Ai' },
  },
  {
    slug: 'arogyam',
    kicker: 'Healthcare AI · Multilingual',
    title: 'Arogyam',
    subtitle: 'AI-Powered Multilingual Village Health Assistant.',
    summary:
      'Multilingual conversational health assistant concept focused on accessible community guidance and clear information delivery for rural users.',
    tags: ['AI', 'NLP', 'Multilingual', 'Healthcare'],
    repo: null,
  },
  {
    slug: 'traffic-violation-detection',
    kicker: 'Computer Vision · Real-Time',
    title: 'Real-Time Intelligent Traffic Violation Detection',
    summary:
      'Computer vision system focused on automated real-time detection and monitoring of traffic rule violations from video streams.',
    tags: ['Computer Vision', 'Python', 'Deep Learning', 'Real-Time'],
    repo: null,
  },
];

export interface Milestone {
  period: string;
  title: string;
  org: string;
  location?: string;
  kind: 'work' | 'education';
  current?: boolean;
  description: string;
  tech?: string[];
}

export const journey: Milestone[] = [
  {
    period: 'August 2026 – November 2026',
    title: 'Associate Product Engineering Intern',
    org: 'Zenthiran',
    kind: 'work',
    current: false,
    description:
      'Contributed to product engineering workflows, building and refining intelligent software features across backend and application layers.',
  },
  {
    period: 'September 2025 – March 2026',
    title: 'Data Scientist Intern',
    org: 'Rubixe AI Solution Company',
    kind: 'work',
    current: false,
    description:
      'Worked on applied data science and machine learning workflows spanning data preparation, modeling, evaluation, and practical AI problem solving.',
  },
  {
    period: '2023 – Present',
    title: 'B.Tech Artificial Intelligence and Data Science',
    org: 'Karunya Institute of Technology and Sciences',
    kind: 'education',
    current: true,
    description: 'Undergraduate degree focused on artificial intelligence, data science, and software engineering. Current CGPA: 7.41/10.',
    tech: ['CGPA: 7.41/10', 'Artificial Intelligence', 'Data Science'],
  },
];

/**
 * Add verified certifications from your resume here when ready.
 * Empty by default so no unverified credentials are displayed.
 */
export interface Certification {
  title: string;
  issuer: string;
  year?: string;
}

export const certifications: Certification[] = [];
