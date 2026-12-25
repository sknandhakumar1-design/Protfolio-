'use client';

import type { CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { site } from '@/lib/site';
import { cn } from '@/lib/utils';
import { useSafeReducedMotion } from '@/hooks/use-safe-reduced-motion';
import { HeroScroll } from '@/components/motion/hero-scroll';
import { Magnetic } from '@/components/motion/magnetic';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/layout';
import { ArrowLink } from '@/components/ui/primitives';

const at = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

const HEADLINE_LINES = [
  { text: 'Building Intelligent Systems', muted: false, delay: 0.08 },
  { text: 'Engineering Software That Makes Them Useful', muted: true, delay: 0.34 },
] as const;

function Headline() {
  let n = 0;
  return (
    <span aria-hidden className="block space-y-2 md:space-y-2.5">
      {HEADLINE_LINES.map((line, lineIdx) => {
        const words = line.text.split(' ');
        return (
          <span
            key={line.text}
            className={cn(
              'block [text-wrap:balance]',
              lineIdx === 0
                ? 'font-display text-[clamp(2rem,5.2vw,4.35rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-foreground'
                : 'font-editorial text-[clamp(1.25rem,2.6vw,2.15rem)] font-medium leading-[1.2] tracking-[-0.025em] text-muted-foreground'
            )}
          >
            {words.map((word, w) => (
              <span key={w}>
                <span className="inline-block overflow-hidden whitespace-nowrap pb-[0.06em] align-bottom">
                  {[...word].map((ch, i) => (
                    <span
                      key={i}
                      className="inline-block animate-rise"
                      style={at(line.delay + n++ * 0.012)}
                    >
                      {ch}
                    </span>
                  ))}
                  {w === words.length - 1 && (
                    <span
                      className="inline-block animate-rise text-primary"
                      style={at(line.delay + n * 0.012 + 0.04)}
                    >
                      .
                    </span>
                  )}
                </span>
                {w < words.length - 1 && ' '}
              </span>
            ))}
          </span>
        );
      })}
    </span>
  );
}

/**
 * Architectural Typographic Monolith (replaces the reference portrait slot).
 * Zero photographs or avatars—pure typographic geometry, architectural grid,
 * rotating hairline rings, and verified engineering metadata.
 */
function IdentityMonolith() {
  const reduce = useSafeReducedMotion();
  const pillars = [
    { key: '01', label: 'LLM Observability' },
    { key: '02', label: 'Agentic AI & RAG' },
    { key: '03', label: 'Machine Learning' },
    { key: '04', label: 'Full-Stack Systems' },
  ];

  return (
    <div className="group relative mx-auto max-w-sm overflow-hidden rounded-2xl border border-border-strong/70 bg-surface/60 p-2.5 shadow-lg backdrop-blur-md lg:max-w-none">
      <div className="bg-grid relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-xl bg-background-2/90 p-5 sm:p-6">
        {/* Soft atmospheric glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(85% 65% at 50% 38%, hsl(var(--primary) / 0.16), hsl(var(--accent) / 0.06) 52%, transparent 80%)',
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-background/90 via-background/30 to-transparent"
        />

        {/* Top technical eyebrow */}
        <div className="relative flex items-center justify-between border-b border-border/80 pb-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            {site.name}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-primary">
            <span className="size-1.5 rounded-full bg-primary" />
            AI / ML
          </span>
        </div>

        {/* Center typographic emblem with subtle geometric orbital rings */}
        <div className="relative my-auto flex flex-col items-center justify-center py-6">
          <div className="relative flex size-44 items-center justify-center sm:size-48">
            <motion.div
              aria-hidden
              className="absolute inset-0 rounded-full border border-dashed border-border-strong/80"
              animate={reduce ? undefined : { rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              aria-hidden
              className="absolute inset-5 rounded-full border border-primary/35"
              animate={reduce ? undefined : { rotate: -360 }}
              transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              aria-hidden
              className="absolute inset-9 rounded-full border border-border"
              animate={reduce ? undefined : { scale: [0.97, 1.03, 0.97] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            />
            <span className="relative font-display text-[clamp(3.25rem,6vw,4.5rem)] font-bold leading-none tracking-[-0.06em] text-foreground transition-transform duration-slow ease-out-expo group-hover:scale-105">
              NK
              <span className="text-primary">.</span>
            </span>
          </div>

          <ul className="relative mt-6 w-full space-y-1.5 border-t border-border/70 pt-4">
            {pillars.map((item) => (
              <li
                key={item.key}
                className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground"
              >
                <span>{item.label}</span>
                <span className="text-primary">{item.key}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom metadata strip matching the reference composition */}
        <div className="relative flex items-center justify-between pt-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-foreground/90">
            {site.role}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-primary">
            01 / 07
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Scene 01 — The Arrival (Split Magazine Cover).
 * Preserves the reference's asymmetric split and oversized Syne display
 * typography while replacing the portrait slot with a pure typographic monolith.
 */
export default function Hero() {
  const fade = 'animate-fade-up';
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <HeroScroll className="relative flex flex-1 flex-col">
        <Container className="flex flex-1 flex-col justify-center pb-14 pt-[calc(var(--header-h)+1.5rem)] lg:pb-24">
          <div className="my-auto grid items-center gap-10 py-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8">
              <p className={cn(fade, 'mb-3 font-mono text-xs uppercase tracking-[0.16em] text-foreground/85')} style={at(0.08)}>
                {site.name} · <span className="text-primary">{site.role}</span>
              </p>
              <p className={cn(fade, 'mb-6 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground')} style={at(0.14)}>
                {site.roles.join(' / ')}
              </p>

              <h1
                id="hero-heading"
                aria-label={`${site.name} — Building Intelligent Systems. Engineering Software That Makes Them Useful.`}
                className="max-w-3xl"
              >
                <Headline />
              </h1>

              <p className={cn(fade, 'mt-7 max-w-xl text-lead text-muted-foreground')} style={at(0.45)}>
                Building practical, dependable software at the intersection of full-stack engineering, machine
                learning, LLM engineering, and agentic AI systems.
              </p>

              <div className={cn(fade, 'mt-8 flex flex-wrap items-center gap-3')} style={at(0.55)}>
                <Magnetic>
                  <Button asChild size="lg">
                    <a href="#work">View My Work</a>
                  </Button>
                </Magnetic>
                <Magnetic>
                  <Button asChild size="lg" variant="outline">
                    <a href="#journey">Explore My Journey</a>
                  </Button>
                </Magnetic>
                {site.resumeUrl && (
                  <Magnetic>
                    <Button asChild size="lg" variant="ghost">
                      <a href={site.resumeUrl} download>
                        Download CV
                      </a>
                    </Button>
                  </Magnetic>
                )}
              </div>

              <ul className={cn(fade, 'mt-8 flex flex-wrap gap-x-6 gap-y-2')} style={at(0.65)}>
                {site.socials.map((s) => (
                  <li key={s.label}>
                    <ArrowLink href={s.href} className="text-sm text-muted-foreground hover:text-foreground">
                      {s.label}
                    </ArrowLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className={cn(fade, 'lg:col-span-4')} style={at(0.32)}>
              <IdentityMonolith />
            </div>
          </div>
        </Container>
      </HeroScroll>
    </section>
  );
}
