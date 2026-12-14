import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

ScrollTrigger.config({
  ignoreMobileResize: true,
});

export { gsap, ScrollTrigger, useGSAP };

export function isReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Ensures ScrollTrigger recalculates positions after web fonts and images finish loading.
 */
export function initScrollTriggerRefresh(): () => void {
  let timeoutId: number | undefined;

  const scheduleRefresh = () => {
    window.clearTimeout(timeoutId);
    timeoutId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
  };

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(scheduleRefresh);
  }

  window.addEventListener('load', scheduleRefresh);
  window.addEventListener('resize', scheduleRefresh, { passive: true });

  return () => {
    window.clearTimeout(timeoutId);
    window.removeEventListener('load', scheduleRefresh);
    window.removeEventListener('resize', scheduleRefresh);
  };
}
