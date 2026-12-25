'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { certifications, journey } from '@/lib/data';
import { useSafeReducedMotion } from '@/hooks/use-safe-reduced-motion';
import { cn } from '@/lib/utils';
import { Container, Eyebrow, SectionLabel } from '@/components/ui/layout';
import { SplitHeading } from '@/components/motion/split-heading';
import { StatusDot, Tag } from '@/components/ui/primitives';
import { Reveal, RevealItem } from '@/components/motion/reveal';

/**
 * Scene 05 — The Journey (Sticky Left Header + Scroll-Linked Milestone Stream).
 */
export default function Journey() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = useSafeReducedMotion();
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 75%', 'end 65%'],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 180, damping: 32, restDelta: 0.001 });

  return (
    <section id="journey" aria-labelledby="journey-heading" className="relative py-section">
      <Container>
        <SectionLabel id="journey" />

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <SplitHeading
              id="journey-heading"
              text="Career Trajectory"
              className="text-display-lg font-semibold"
            />
            <p className="mt-5 max-w-sm text-lead text-muted-foreground">
              Internships and academic milestones shaping my engineering path in AI and software systems.
            </p>
          </div>

          <div ref={trackRef} className="relative pl-6 sm:pl-10 lg:col-span-8">
            <div
              aria-hidden
              className="pointer-events-none absolute bottom-2 left-1.5 top-2 w-px bg-border sm:left-2.5"
            >
              <motion.div
                style={reduce ? undefined : { scaleY }}
                className="h-full w-full origin-top bg-gradient-to-b from-primary via-accent to-primary/30"
              />
            </div>

            <Reveal as="ol" stagger={0.07} className="space-y-6">
              {journey.map((m, i) => (
                <RevealItem as="li" key={`${m.org}-${m.title}`} className="relative">
                  <span
                    aria-hidden
                    className={cn(
                      'absolute -left-[22px] top-6 size-2.5 rounded-full border sm:-left-[34px]',
                      m.current
                        ? 'border-primary bg-primary shadow-[0_0_12px_hsl(var(--primary)/0.65)]'
                        : 'border-border-strong bg-background'
                    )}
                  />

                  <article className="rounded-xl border border-border bg-surface/40 p-6 backdrop-blur-sm transition-colors duration-base hover:border-border-strong sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="font-mono text-xs uppercase tracking-[0.1em] text-primary">
                        {m.period}
                      </p>
                      <Eyebrow>
                        {String(i + 1).padStart(2, '0')} · {m.kind === 'education' ? 'Education' : 'Experience'}
                      </Eyebrow>
                    </div>

                    <h3 className="mt-3 text-title font-semibold">{m.title}</h3>
                    <p className="mt-1 text-muted-foreground">
                      {m.org}
                      {m.location && <span className="text-subtle-foreground"> · {m.location}</span>}
                    </p>

                    {m.current && (
                      <p className="mt-3 inline-flex items-center gap-2 text-sm">
                        <StatusDot /> {m.kind === 'education' ? 'In progress' : 'Current role'}
                      </p>
                    )}

                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {m.description}
                    </p>

                    {m.tech && (
                      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Details">
                        {m.tech.map((t) => (
                          <li key={t}>
                            <Tag>{t}</Tag>
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                </RevealItem>
              ))}
            </Reveal>

            {certifications.length > 0 && (
              <Reveal className="mt-10 rounded-xl border border-border bg-surface/35 p-6 backdrop-blur-sm sm:p-7">
                <Eyebrow>Certifications</Eyebrow>
                <ul className="mt-4 divide-y divide-border border-y border-border">
                  {certifications.map((cert) => (
                    <li key={cert.title} className="flex flex-wrap items-baseline justify-between gap-2 py-3 text-sm">
                      <span className="font-medium text-foreground">{cert.title}</span>
                      <span className="font-mono text-xs text-muted-foreground">
                        {cert.issuer}
                        {cert.year ? ` · ${cert.year}` : ''}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
