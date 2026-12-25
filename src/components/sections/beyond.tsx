import { profile } from '@/lib/data';
import { site } from '@/lib/site';
import { Container, Eyebrow, SectionLabel } from '@/components/ui/layout';
import { Reveal, RevealItem } from '@/components/motion/reveal';

/**
 * Scene 06 — Beyond Engineering.
 * Deliberate, high-whitespace editorial pause before the final convergence.
 */
export default function Beyond() {
  return (
    <section
      id="beyond"
      aria-labelledby="beyond-heading"
      className="relative py-[clamp(3.5rem,6.5vw,5.5rem)]"
    >
      <Container>
        <SectionLabel id="beyond" />

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-6">
            <Eyebrow className="text-muted-foreground">{site.roles.join(' · ')}</Eyebrow>
            <h2
              id="beyond-heading"
              className="mt-5 text-display-lg font-medium tracking-[-0.04em]"
            >
              Beyond Engineering
            </h2>
            <p className="mt-5 max-w-md text-lead text-muted-foreground">
              Ongoing areas of curiosity across applied intelligence, developer tooling, and resilient system design.
            </p>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5 lg:col-start-8">
            <Eyebrow>Focus &amp; Curiosity</Eyebrow>
            <Reveal as="ul" stagger={0.07} className="mt-4 divide-y divide-border border-y border-border">
              {profile.beyondInterests.map((interest, i) => (
                <RevealItem
                  as="li"
                  key={interest.label}
                  className="flex items-start justify-between gap-6 py-4"
                >
                  <div>
                    <span className="block text-sm font-medium text-foreground sm:text-base">
                      {interest.label}
                    </span>
                    <span className="mt-0.5 block text-xs text-muted-foreground sm:text-sm">
                      {interest.note}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-primary">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </RevealItem>
              ))}
            </Reveal>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
