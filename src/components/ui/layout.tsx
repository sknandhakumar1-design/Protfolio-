import * as React from 'react';
import { cn } from '@/lib/utils';
import { sectionIndex, sections, type SectionId } from '@/lib/site';
import { SplitHeading, type HeadingText } from '@/components/motion/split-heading';
import { Reveal } from '@/components/motion/reveal';

export function Container({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('mx-auto w-full max-w-container px-gutter', className)} {...props} />;
}

export function Eyebrow({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn('eyebrow', className)} {...props} />;
}

export function SectionLabel({ id }: { id: SectionId }) {
  const label = sections.find((s) => s.id === id)?.label;
  return (
    <div className="flex items-center justify-between border-t border-border pt-5">
      <div className="flex items-center gap-4">
        <span aria-hidden className="size-1.5 rounded-full bg-primary" />
        <Eyebrow className="text-foreground">({sectionIndex(id)})</Eyebrow>
        <Eyebrow>{label}</Eyebrow>
      </div>
      <Eyebrow className="hidden text-subtle-foreground sm:inline">
        Scene {sectionIndex(id)} / 07
      </Eyebrow>
    </div>
  );
}

interface SectionProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  id: SectionId;
  title: HeadingText;
  intro?: React.ReactNode;
  containerClassName?: string;
}

export function Section({ id, title, intro, className, containerClassName, children, ...props }: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className={cn('relative py-section', className)} {...props}>
      <Container className={containerClassName}>
        <header className="mb-14 md:mb-20">
          <SectionLabel id={id} />
          <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end">
            <SplitHeading id={headingId} text={title} className="text-display-lg font-medium lg:col-span-8" />
            {intro && (
              <Reveal delay={0.25} className="lg:col-span-4">
                <p className="max-w-prose text-lead text-muted-foreground">{intro}</p>
              </Reveal>
            )}
          </div>
        </header>
        {children}
      </Container>
    </section>
  );
}
