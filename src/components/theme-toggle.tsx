'use client';

import { Moon, Sun } from 'lucide-react';
import { toggleTheme } from '@/lib/theme';
import { cn } from '@/lib/utils';

export default function ThemeToggle({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        toggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }}
      className={cn(
        'relative inline-flex size-10 items-center justify-center rounded-full text-muted-foreground',
        'transition-colors duration-base hover:bg-surface hover:text-foreground',
        className
      )}
    >
      <span className="sr-only">
        <span className="dark:hidden">Switch to dark theme</span>
        <span className="hidden dark:inline">Switch to light theme</span>
      </span>
      <Sun aria-hidden className="size-[18px] rotate-90 scale-0 transition-transform duration-slow ease-out-expo dark:rotate-0 dark:scale-100" />
      <Moon aria-hidden className="absolute size-[18px] rotate-0 scale-100 transition-transform duration-slow ease-out-expo dark:-rotate-90 dark:scale-0" />
    </button>
  );
}
