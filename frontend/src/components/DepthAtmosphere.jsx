import { useEffect } from 'react';

/**
 * Low-cost ambient parallax. Updates CSS custom properties only and never
 * causes React renders on pointer or scroll events.
 */
export default function DepthAtmosphere() {
  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) return undefined;

    let frame = 0;
    let pointerX = 0;
    let scrollDepth = 0;

    const paint = () => {
      root.style.setProperty('--ambient-left-x', `${pointerX * -18}px`);
      root.style.setProperty('--ambient-left-y', `${scrollDepth * -46}px`);
      root.style.setProperty('--ambient-right-x', `${pointerX * 22}px`);
      root.style.setProperty('--ambient-right-y', `${scrollDepth * -72}px`);
      frame = 0;
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(paint);
    };

    const onPointerMove = (event) => {
      if (event.pointerType !== 'mouse') return;
      pointerX = (event.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      schedule();
    };

    const onScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollDepth = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      schedule();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      root.style.removeProperty('--ambient-left-x');
      root.style.removeProperty('--ambient-left-y');
      root.style.removeProperty('--ambient-right-x');
      root.style.removeProperty('--ambient-right-y');
    };
  }, []);

  return null;
}
