'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { stack, stackCategories, type StackCategory } from '@/lib/data';
import { sceneController } from '@/lib/scene-controller';
import { duration, ease } from '@/lib/motion';
import { useSafeReducedMotion } from '@/hooks/use-safe-reduced-motion';
import { cn } from '@/lib/utils';
import { Section, Eyebrow } from '@/components/ui/layout';

/**
 * Scene 03 — The Toolbox (Compact Interactive Category Skill Explorer).
 * Renders one category at a time with horizontal pill navigation, smooth
 * fade/slide transitions, keyboard roving focus, and zero layout jump.
 */
export default function Stack() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduce = useSafeReducedMotion();

  const activeCategory: StackCategory = stackCategories[selectedIndex];
  const activeItems = stack.filter((t) => t.category === activeCategory);

  useEffect(() => {
    sceneController.setActiveCluster(selectedIndex);
    return () => sceneController.setActiveCluster(null);
  }, [selectedIndex]);

  const selectAndFocus = (nextIndex: number) => {
    setSelectedIndex(nextIndex);
    const el = tabRefs.current[nextIndex];
    if (el) {
      el.focus();
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', inline: 'nearest', block: 'nearest' });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    const count = stackCategories.length;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      selectAndFocus((index + 1) % count);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      selectAndFocus((index - 1 + count) % count);
    } else if (e.key === 'Home') {
      e.preventDefault();
      selectAndFocus(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      selectAndFocus(count - 1);
    }
  };

  return (
    <Section
      id="stack"
      title="Tools I build with"
      intro="Categorized technologies spanning AI & machine learning, LLM engineering, agentic orchestration, full-stack development, databases, and infrastructure."
    >
      {/* Horizontal Scrollable Category Navigation Tabs */}
      <div className="-mx-gutter overflow-x-auto px-gutter pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div
          role="tablist"
          aria-label="Technology categories"
          className="flex min-w-max items-center gap-2 border-b border-border pb-6 lg:min-w-0 lg:flex-wrap"
        >
          {stackCategories.map((cat, i) => {
            const isSelected = i === selectedIndex;
            return (
              <button
                key={cat}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                id={`stack-tab-${i}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="stack-tabpanel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setSelectedIndex(i)}
                onKeyDown={(e) => handleKeyDown(e, i)}
                className={cn(
                  'relative inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-medium backdrop-blur-sm transition-colors duration-base sm:text-sm',
                  isSelected
                    ? 'border-primary/70 text-foreground'
                    : 'border-border bg-surface/40 text-muted-foreground hover:border-border-strong hover:bg-surface/60 hover:text-foreground'
                )}
              >
                {isSelected && (
                  <motion.span
                    layoutId="stack-pill-active"
                    aria-hidden
                    className="absolute inset-0 -z-10 rounded-full bg-primary/15 ring-1 ring-primary/35"
                    transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                  />
                )}
                <span className="font-mono text-[10px] text-primary">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Category Content (Fixed Minimum Height Prevents Layout Jump) */}
      <div
        id="stack-tabpanel"
        role="tabpanel"
        aria-labelledby={`stack-tab-${selectedIndex}`}
        className="mt-8 min-h-[300px] sm:min-h-[280px] lg:min-h-[320px]"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: reduce ? 0 : duration.base, ease: ease.outExpo }}
          >
            <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-border/80 pb-3.5">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-primary">
                  {String(selectedIndex + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-title font-semibold tracking-[-0.02em] text-foreground">
                  {activeCategory}
                </h3>
              </div>
              <Eyebrow className="shrink-0">
                {activeItems.length} {activeItems.length === 1 ? 'technology' : 'technologies'}
              </Eyebrow>
            </div>

            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {activeItems.map((t, idx) => (
                <li
                  key={`${activeCategory}-${t.name}`}
                  className="group flex min-h-[124px] flex-col justify-between rounded-xl border border-border bg-surface/45 p-5 backdrop-blur-sm transition-all duration-base hover:-translate-y-0.5 hover:border-primary/50 hover:bg-surface/65"
                >
                  <span className="font-mono text-[11px] text-subtle-foreground transition-colors duration-base group-hover:text-primary">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-lg font-medium leading-tight tracking-[-0.015em] text-foreground">
                    {t.name}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </Section>
  );
}
