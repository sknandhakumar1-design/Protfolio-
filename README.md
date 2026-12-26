# Nandha Kumar S K — AI / ML Engineer Portfolio

Personal portfolio website for **Nandha Kumar S K**, an AI / ML Engineer building intelligent applications at the intersection of full-stack engineering, machine learning, LLM engineering, and agentic AI systems.

Built with Next.js, React, TypeScript, Tailwind CSS, Framer Motion, Lenis smooth scrolling, and a responsive Three.js WebGL ambient backdrop with light and dark theme support.

## Overview

The portfolio is structured as a continuous seven-scene narrative with smooth anchor navigation, scroll-linked active section detection, and subtle motion choreography:

1. **01 Arrival** — Editorial hero split with an interactive typographic identity monolith (no profile photographs).
2. **02 About** — Scroll-scrubbed professional summary, **What I Know** and **What I Build** supporting blocks, focus areas, and a 2×2 key-details grid.
3. **03 Stack** — Compact interactive category-based skill explorer covering seven technical domains with keyboard-accessible tabs and animated transitions.
4. **04 Work** — Featured engineering showcase (**DocuVerify** and **Archonix**) with bespoke animated architecture diagrams and expandable dossiers, plus the **Project Archive**.
5. **05 Journey** — Scroll-linked timeline of internship experience and academic milestones.
6. **06 Beyond** — Minimal editorial overview of ongoing engineering interests.
7. **07 Contact** — Closing section with email, phone, copy-to-clipboard actions, and social links.

## Key Technical Domains

- **Full-Stack Engineering** — End-to-end web interfaces, typed component systems, and REST/SSE backend services.
- **LLM Engineering** — Retrieval-augmented generation (RAG), prompt engineering, embeddings, and LangChain/LangGraph pipelines.
- **Agentic AI** — Multi-agent orchestration, tool calling, guardrails, and observability workflows.
- **Machine Learning** — Applied ML, computer vision, PyTorch, TensorFlow, Scikit-learn, and OpenCV.

## Technologies Used

### Application Stack
- **Framework:** Next.js 15 (App Router, static export configured via `output: 'export'`)
- **UI & Language:** React 18, TypeScript 5
- **Styling:** Tailwind CSS 3.4, CSS design tokens (`HSL`), `clsx`, `tailwind-merge`, `class-variance-authority`
- **Motion & Scrolling:** Framer Motion 11, Lenis smooth scrolling
- **3D Visuals:** Three.js (GLSL volumetric ambient shader)
- **Icons & Primitives:** Lucide React, Radix UI Slot
- **Typography:** Syne, Plus Jakarta Sans, Inter, JetBrains Mono (via `next/font/google`)

### Skills Showcased
- **AI & Machine Learning:** Python, PyTorch, TensorFlow, Scikit-learn, OpenCV, Computer Vision
- **LLM Engineering:** LLMs, RAG, LangChain, LangGraph, Prompt Engineering, Embeddings
- **Agentic AI:** AI Agents, Agent Orchestration, Tool Calling, Multi-Agent Systems, MCP
- **Frontend:** HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS
- **Backend:** Python, FastAPI, Flask, Node.js, Express.js, REST APIs
- **Databases:** MongoDB, PostgreSQL, MySQL, Redis, Vector Databases
- **Infrastructure:** Docker, Git, GitHub, Linux, AWS, CI/CD

## Featured Projects

### 01. DocuVerify — AI-Powered Document Verification Platform
Full-stack document authenticity and forensics workspace engineered around evidence transparency. Combines a 6-stage FastAPI v2 pipeline (SHA-256 integrity hashing, PDF rasterization via `pypdfium2`, JPEG Error Level Analysis with 4×4 variance regions, OCR/digital text extraction, deterministic rule checks, and optional ResNet50 + ELA Grad-CAM models) with SQLite persistence, RapidFuzz cross-document comparison, ReportLab PDF export, and a React + TypeScript dashboard. Explicitly reports `INCONCLUSIVE` when trained ML checkpoints are absent.

- **Repository:** https://github.com/sknandhakumar1-design/DocuVerify--AI-ML-

### 02. Archonix — AI-Powered Software Intelligence Platform
Analyzes public HTTPS GitHub repositories via bounded shallow clones, extracts multi-language source-code imports (Python AST, JS/TS, Go, Java, C/C++, C#, Rust, PHP, Ruby) and manifest dependencies, classifies multi-folder project structures, and streams 11 real-time SSE lifecycle states to a React 19 workspace with interactive Mermaid.js v11 architecture diagrams. Includes SSRF/private-IP guardrails and structural fallback mode when no LLM credentials are configured.

- **Repository:** https://github.com/sknandhakumar1-design/Archonix

## Project Archive

- **AgentOps** — Self-hostable AI agent observability, tracing, and session replay platform documenting an OpenTelemetry-native Python SDK, FastAPI ingestion core, Redis, ClickHouse OLAP, PostgreSQL/Supabase, and Next.js 14 console.  
  **Repository:** https://github.com/sknandhakumar1-design/AgentOps-Platform-LLM-agent-observability-
- **Resolve AI** — Enterprise multi-agent AI IT operations and support platform built with FastAPI, a compiled LangGraph 7-specialist routing workflow, prompt-injection guardrails, ChromaDB RAG (`all-MiniLM-L6-v2`), Tesseract OCR error-code diagnosis, JWT admin analytics, SQLAlchemy ticket escalation, and a Streamlit UI.  
  **Repository:** https://github.com/sknandhakumar1-design/Resolve-Ai
- **Arogyam** — AI-powered multilingual village health assistant concept focused on accessible community guidance.
- **Real-Time Intelligent Traffic Violation Detection** — Computer vision project focused on real-time detection and monitoring of traffic rule violations from video streams.

## Project Structure

```text
├── src/
│   ├── app/                  # Next.js App Router layout, global styles, icon, robots, sitemap
│   ├── components/
│   │   ├── 3d/               # Three.js volumetric ambient aurora canvas
│   │   ├── motion/           # Reusable Framer Motion reveal, cursor, magnetic & scroll primitives
│   │   ├── sections/         # Hero, About, Stack, Work, Journey, Beyond, Contact
│   │   ├── ui/               # Shared layout, button, tag, link, and status primitives
│   │   ├── header.tsx        # Sticky header, mobile menu, and floating bottom dock
│   │   ├── footer.tsx        # Footer
│   │   ├── copy-button.tsx   # Clipboard copy control with live status feedback
│   │   ├── project-visuals.tsx # Animated architectural SVG diagrams
│   │   ├── providers.tsx     # Lenis smooth scroll and MotionConfig providers
│   │   └── theme-toggle.tsx  # Circular View Transitions light/dark theme switch
│   ├── hooks/                # Active section and reduced-motion hooks
│   └── lib/                  # Site config, verified data, motion tokens, theme & scene controller
├── .eslintrc.json
├── .gitignore
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

## Local Setup

### Prerequisites
- Node.js 18+ (tested with Node.js 24)
- npm

### Installation

```bash
git clone https://github.com/sknandhakumar1-design/Protfolio-.git
cd Protfolio-
npm install
```

### Development

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

### Quality Checks

```bash
npm run typecheck
npm run lint
```

### Production Build

```bash
npm run build
```

Because `next.config.ts` enables `output: 'export'`, the production build generates a static site inside the `out/` directory.

## Deployment (Vercel)

This project can be deployed to Vercel as a Next.js static export:

1. Push the repository to GitHub.
2. Sign in to [Vercel](https://vercel.com/) and select **Add New Project**.
3. Import `sknandhakumar1-design/Protfolio-`.
4. Keep the detected **Next.js** framework preset (build command: `npm run build`).
5. Deploy. No environment variables are required for the current implementation.

*(Note: No live deployment URL is currently configured.)*

## Customization Notes

- **Resume download:** Place your PDF inside `public/` and update `resumeUrl` in `src/lib/site.ts`.
- **LinkedIn URL:** Configured in `src/lib/site.ts` (`https://www.linkedin.com/in/nandha-kumar-s-k-9a8097321/`).
- **Certifications:** Add verified entries to `certifications` in `src/lib/data.ts` to render them automatically inside the Journey section.

## Contact

- **Email:** sknandhakumar1@gmail.com
- **GitHub:** https://github.com/sknandhakumar1-design
