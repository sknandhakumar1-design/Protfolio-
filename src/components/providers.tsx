'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'framer-motion';
import { sceneController } from '@/lib/scene-controller';
import { watchSystemTheme } from '@/lib/theme';

const LenisContext = createContext<Lenis | null>(null);

export const useLenis = () => useContext(LenisContext);

export default function Providers({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const unwatchTheme = watchSystemTheme();

    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    const atTop = !window.location.hash || window.location.hash === '#top';
    if (atTop) {
      window.scrollTo(0, 0);
    }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;

    sceneController.measureAnchors();
    if (atTop) {
      sceneController.updateScroll(0);
    }
    const ro = new ResizeObserver(() => sceneController.measureAnchors());
    ro.observe(document.body);
    const onResize = () => sceneController.measureAnchors();
    window.addEventListener('resize', onResize, { passive: true });

    if (reduce || coarse) {
      const onScroll = () => sceneController.updateScroll(window.scrollY);
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => {
        unwatchTheme();
        ro.disconnect();
        window.removeEventListener('resize', onResize);
        window.removeEventListener('scroll', onScroll);
      };
    }

    const instance = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      autoRaf: true,
      anchors: { offset: -16 },
    });
    if (atTop) {
      instance.scrollTo(0, { immediate: true });
    }
    instance.on('scroll', ({ scroll }: { scroll: number }) => {
      sceneController.updateScroll(scroll);
    });
    setLenis(instance);

    return () => {
      unwatchTheme();
      ro.disconnect();
      window.removeEventListener('resize', onResize);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return (
    <LenisContext.Provider value={lenis}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LenisContext.Provider>
  );
}
