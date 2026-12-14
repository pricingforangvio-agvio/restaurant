import { useEffect, useRef, useState } from 'react';
import { gsap, isReducedMotion } from '../animations/gsapConfig';

type CursorVariant = 'default' | 'interactive' | 'image';

/**
 * Desktop-only 60fps editorial cursor powered by gsap.quickTo.
 * Automatically disabled on touch devices and when prefers-reduced-motion is set.
 */
export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [enabled] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: fine)').matches &&
      !isReducedMotion()
  );

  useEffect(() => {
    if (!enabled || !ringRef.current || !dotRef.current) return;

    const ring = ringRef.current;
    const dot = dotRef.current;

    const xRing = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power3.out' });
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power3.out' });
    const xDot = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power2.out' });
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power2.out' });

    const onMove = (e: MouseEvent) => {
      xRing(e.clientX);
      yRing(e.clientY);
      xDot(e.clientX);
      yDot(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setVariant('default');
        return;
      }

      if (target.closest('[data-cursor="image"], .food-image-cursor')) {
        setVariant('image');
      } else if (
        target.closest('a, button, [role="button"], [role="tab"], input, select')
      ) {
        setVariant('interactive');
      } else {
        setVariant('default');
      }
    };

    const onLeave = () => {
      gsap.to([ring, dot], { opacity: 0, duration: 0.2 });
    };

    const onEnter = () => {
      gsap.to([ring, dot], { opacity: 1, duration: 0.2 });
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[70] pointer-events-none hidden lg:flex items-center justify-center -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <div
          className={`flex items-center justify-center rounded-full border transition-all duration-200 ${
            variant === 'image'
              ? 'h-14 w-14 border-[#C49A54] bg-[#24170F]/75 backdrop-blur-xs'
              : variant === 'interactive'
              ? 'h-11 w-11 border-[#C49A54] bg-[#C49A54]/15'
              : 'h-7 w-7 border-[#C49A54]/60 bg-transparent'
          }`}
        >
          {variant === 'image' && (
            <span className="text-[9px] uppercase tracking-[0.18em] text-[#DFBD7E]">
              View
            </span>
          )}
        </div>
      </div>

      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[71] pointer-events-none hidden lg:block h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C49A54] will-change-transform"
      />
    </>
  );
}
