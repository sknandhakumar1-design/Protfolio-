'use client';

import { motion } from 'framer-motion';
import { useSafeReducedMotion } from '@/hooks/use-safe-reduced-motion';

/**
 * Bespoke animated architectural visuals for the four featured projects.
 * Each visual represents the project's verified system architecture using
 * crisp vector geometry, travelling signal pulses, and theme-aware tokens—
 * never generic stock imagery or fabricated UI screenshots.
 */
export function ProjectAnimatedVisual({ slug }: { slug: string }) {
  switch (slug) {
    case 'agentops':
      return <AgentOpsVisual />;
    case 'docuverify':
      return <DocuVerifyVisual />;
    case 'archonix':
      return <ArchonixVisual />;
    case 'resolve-ai':
      return <ResolveAIVisual />;
    default:
      return null;
  }
}

/* ── 01. AgentOps: OpenTelemetry Span Waterfall & Session Replay Pipeline ── */
function AgentOpsVisual() {
  const reduce = useSafeReducedMotion();
  const spans = [
    { label: 'session.start', left: 0, width: 92, color: 'bg-primary' },
    { label: 'agent.plan', left: 8, width: 52, color: 'bg-accent' },
    { label: 'tool.invoke', left: 26, width: 34, color: 'bg-primary/80' },
    { label: 'llm.complete', left: 50, width: 38, color: 'bg-accent/80' },
  ];

  return (
    <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-border bg-background-2/80 p-5 backdrop-blur-sm sm:p-7">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            OpenTelemetry · Session Replay
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-primary">
            <span className="size-1.5 rounded-full bg-primary" />
            Live Trace
          </span>
        </div>

        <div className="space-y-4 py-2">
          {/* Span waterfall */}
          <div className="space-y-2.5 rounded-md border border-border bg-surface/70 p-3.5 sm:p-4">
            {spans.map((s, i) => (
              <div key={s.label} className="grid grid-cols-12 items-center gap-2">
                <span className="col-span-4 truncate font-mono text-[10px] text-muted-foreground">
                  {s.label}
                </span>
                <div className="relative col-span-8 h-2 overflow-hidden rounded-full bg-border">
                  <motion.div
                    className={`absolute top-0 h-full rounded-full ${s.color}`}
                    style={{ left: `${s.left}%`, width: `${s.width}%` }}
                    animate={
                      reduce
                        ? undefined
                        : { opacity: [0.55, 1, 0.55], scaleX: [0.96, 1.02, 0.96] }
                    }
                    transition={{
                      duration: 2.6 + i * 0.35,
                      delay: i * 0.25,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Ingestion flow */}
          <div className="grid grid-cols-3 gap-2">
            {['FastAPI + Redis', 'ClickHouse OLAP', 'Next.js Console'].map((node, i) => (
              <motion.div
                key={node}
                className="flex items-center justify-center rounded-md border border-border bg-surface/65 px-2 py-2 text-center font-mono text-[9px] uppercase tracking-[0.08em] text-foreground/90 sm:text-[10px]"
                animate={
                  reduce
                    ? undefined
                    : {
                        borderColor: [
                          'hsl(var(--border))',
                          'hsl(var(--primary) / 0.6)',
                          'hsl(var(--border))',
                        ],
                      }
                }
                transition={{
                  duration: 3,
                  delay: i * 0.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                {node}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-border pt-3 font-mono text-[10px] text-subtle-foreground">
          <span>Cost &amp; Token Attribution</span>
          <span>PostgreSQL · Multi-Agent</span>
        </div>
      </div>
    </div>
  );
}

/* ── 02. DocuVerify: 6-Stage Evidence Pipeline (ELA + Rules + Grad-CAM) ── */
function DocuVerifyVisual() {
  const reduce = useSafeReducedMotion();
  const stages = [
    { label: 'SHA-256 Digest', state: 0.96 },
    { label: 'ELA 4×4 Grid', state: 0.78 },
    { label: 'pypdf / OCR', state: 0.88 },
    { label: 'Math Rules', state: 0.72 },
  ];

  return (
    <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-border bg-background-2/80 p-5 backdrop-blur-sm sm:p-7">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            Forensic Evidence · 6-Stage Pipeline
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-primary">
            <span className="size-1.5 rounded-full bg-primary" />
            ELA + Grad-CAM
          </span>
        </div>

        <div className="grid grid-cols-12 items-center gap-4 py-2">
          {/* Left: Evidence Stage Signals */}
          <div className="col-span-5 space-y-2.5 rounded-md border border-border bg-surface/70 p-3 sm:p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
              Deterministic Checks
            </p>
            <div className="space-y-2">
              {stages.map((s, i) => (
                <div key={s.label} className="space-y-1">
                  <div className="flex items-center justify-between font-mono text-[9px] text-subtle-foreground">
                    <span>{s.label}</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-border">
                    <motion.div
                      className="h-full rounded-full bg-primary"
                      initial={{ width: `${s.state * 100}%` }}
                      animate={
                        reduce
                          ? undefined
                          : {
                              width: [`${s.state * 100}%`, `${Math.min(1, s.state + 0.08) * 100}%`, `${s.state * 100}%`],
                              opacity: [0.65, 1, 0.65],
                            }
                      }
                      transition={{ duration: 3 + i * 0.35, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Center: Verification Signal */}
          <div className="col-span-2 flex flex-col items-center justify-center gap-2">
            <svg viewBox="0 0 80 48" className="w-full overflow-visible" aria-hidden>
              <path
                d="M 0 14 C 28 14, 28 24, 40 24 C 52 24, 52 14, 80 14"
                fill="none"
                stroke="hsl(var(--border-strong))"
                strokeWidth="1.2"
              />
              <path
                d="M 0 34 C 28 34, 28 24, 40 24 C 52 24, 52 34, 80 34"
                fill="none"
                stroke="hsl(var(--border-strong))"
                strokeWidth="1.2"
              />
              {!reduce && (
                <>
                  <motion.circle
                    r="2.8"
                    fill="hsl(var(--primary))"
                    animate={{ cx: [0, 40, 80], cy: [14, 24, 14] }}
                    transition={{ duration: 2.3, repeat: Infinity, ease: 'linear' }}
                  />
                  <motion.circle
                    r="2.8"
                    fill="hsl(var(--accent))"
                    animate={{ cx: [80, 40, 0], cy: [34, 24, 34] }}
                    transition={{ duration: 2.3, repeat: Infinity, ease: 'linear' }}
                  />
                </>
              )}
              <circle cx="40" cy="24" r="5" fill="hsl(var(--background))" stroke="hsl(var(--primary))" strokeWidth="1.5" />
            </svg>
            <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-subtle-foreground">
              Verify
            </span>
          </div>

          {/* Right: 4x4 ELA Compression Matrix + Scan Line */}
          <div className="relative col-span-5 flex aspect-[4/3] flex-col items-center justify-center overflow-hidden rounded-md border border-border bg-surface/70 p-3">
            <p className="absolute left-3 top-2.5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted-foreground">
              ResNet50 · 4×4 ELA
            </p>
            <div className="relative mt-3 grid size-20 grid-cols-4 gap-1 sm:size-24">
              {Array.from({ length: 16 }).map((_, idx) => {
                const hot = idx === 5 || idx === 6 || idx === 10;
                return (
                  <motion.span
                    key={idx}
                    className={`rounded-[2px] ${hot ? 'bg-primary/65' : 'bg-border-strong/55'}`}
                    animate={
                      reduce
                        ? undefined
                        : hot
                          ? { opacity: [0.45, 1, 0.45] }
                          : { opacity: [0.3, 0.55, 0.3] }
                    }
                    transition={{
                      duration: hot ? 2.1 : 3.5,
                      delay: idx * 0.08,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                );
              })}
              {!reduce && (
                <motion.div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent"
                  animate={{ top: ['0%', '100%', '0%'] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-border pt-3 font-mono text-[10px] text-subtle-foreground">
          <span>RapidFuzz Cross-Compare</span>
          <span>ReportLab PDF Export</span>
        </div>
      </div>
    </div>
  );
}

/* ── 03. Archonix: Repository Intelligence & SSE Dependency Graph ── */
function ArchonixVisual() {
  const reduce = useSafeReducedMotion();

  return (
    <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-border bg-background-2/80 p-5 backdrop-blur-sm sm:p-7">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage: 'radial-gradient(hsl(var(--border-strong)) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            AST Parser · Mermaid.js v11 Graph
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-primary">
            11 SSE States
          </span>
        </div>

        <div className="relative flex flex-1 items-center justify-center py-2">
          <svg viewBox="0 0 360 150" className="h-full max-h-40 w-full overflow-visible" aria-hidden>
            {/* Edges */}
            <path d="M 60 75 L 145 35" stroke="hsl(var(--border-strong))" strokeWidth="1.2" />
            <path d="M 60 75 L 145 115" stroke="hsl(var(--border-strong))" strokeWidth="1.2" />
            <path d="M 145 35 L 235 75" stroke="hsl(var(--border-strong))" strokeWidth="1.2" />
            <path d="M 145 115 L 235 75" stroke="hsl(var(--border-strong))" strokeWidth="1.2" />
            <path d="M 235 75 L 305 75" stroke="hsl(var(--primary) / 0.65)" strokeWidth="1.4" />

            {!reduce && (
              <>
                <motion.circle
                  r="3"
                  fill="hsl(var(--primary))"
                  animate={{ cx: [60, 145, 235, 305], cy: [75, 35, 75, 75] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.circle
                  r="3"
                  fill="hsl(var(--accent))"
                  animate={{ cx: [60, 145, 235, 305], cy: [75, 115, 75, 75] }}
                  transition={{ duration: 2.8, delay: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                />
              </>
            )}

            {/* Nodes */}
            {[
              { x: 60, y: 75, label: 'Git Clone' },
              { x: 145, y: 35, label: 'AST' },
              { x: 145, y: 115, label: 'Manifests' },
              { x: 235, y: 75, label: 'Graph' },
              { x: 305, y: 75, label: 'Mermaid' },
            ].map((n) => (
              <g key={n.label}>
                <rect
                  x={n.x - 34}
                  y={n.y - 16}
                  width="68"
                  height="32"
                  rx="8"
                  fill="hsl(var(--surface))"
                  stroke="hsl(var(--border-strong))"
                  strokeWidth="1.1"
                />
                <text
                  x={n.x}
                  y={n.y + 4}
                  textAnchor="middle"
                  fill="hsl(var(--foreground))"
                  fontSize="10"
                  fontFamily="var(--font-mono)"
                >
                  {n.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="flex items-center justify-between border-t border-border pt-3 font-mono text-[10px] text-subtle-foreground">
          <span>SSRF Guardrails · Shallow Clone</span>
          <span>SVG / 2× PNG Export</span>
        </div>
      </div>
    </div>
  );
}

/* ── 04. Resolve AI: LangGraph Multi-Agent Router + ChromaDB RAG ── */
function ResolveAIVisual() {
  const reduce = useSafeReducedMotion();
  const nodes = ['Guardrail', 'ChromaDB', 'OCR'];

  return (
    <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-border bg-background-2/80 p-5 backdrop-blur-sm sm:p-7">
      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            LangGraph · 7 Specialist Agents
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-primary">
            RAG + OCR
          </span>
        </div>

        <div className="relative flex flex-1 items-center justify-center py-2">
          <div className="relative flex size-44 items-center justify-center sm:size-52">
            <motion.div
              aria-hidden
              className="absolute inset-0 rounded-full border border-dashed border-border-strong"
              animate={reduce ? undefined : { rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              aria-hidden
              className="absolute inset-6 rounded-full border border-primary/40"
              animate={reduce ? undefined : { rotate: -360 }}
              transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              aria-hidden
              className="absolute inset-12 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, hsl(var(--primary) / 0.25), hsl(var(--accent) / 0.12) 60%, transparent 75%)',
              }}
              animate={reduce ? undefined : { scale: [0.9, 1.12, 0.9] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />

            <div className="relative z-10 flex flex-col items-center text-center">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-primary">
                Supervisor
              </span>
              <span className="mt-0.5 text-xs font-medium text-foreground">LangGraph</span>
            </div>

            {nodes.map((label, i) => {
              const positions = [
                'left-1/2 -top-2 -translate-x-1/2',
                '-bottom-1 -left-4',
                '-bottom-1 -right-4',
              ];
              return (
                <motion.div
                  key={label}
                  className={`absolute ${positions[i]} rounded-full border border-border bg-background/90 px-3 py-1 font-mono text-[10px] text-foreground shadow-sm`}
                  animate={
                    reduce
                      ? undefined
                      : {
                          borderColor: [
                            'hsl(var(--border))',
                            'hsl(var(--primary))',
                            'hsl(var(--border))',
                          ],
                        }
                  }
                  transition={{
                    duration: 3,
                    delay: i * 1,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  {label}
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-border pt-3 font-mono text-[10px] text-subtle-foreground">
          <span>FastAPI · Groq · Tesseract</span>
          <span>Auto Ticket Escalation</span>
        </div>
      </div>
    </div>
  );
}
