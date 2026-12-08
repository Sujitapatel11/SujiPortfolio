import { useEffect, useRef } from 'react';

/**
 * A restrained desktop pointer light. It is decorative only, never captures
 * pointer events, and is disabled for touch / reduced-motion environments.
 */
export default function PointerSpotlight() {
  const spotlightRef = useRef(null);

  useEffect(() => {
    const element = spotlightRef.current;
    if (!element) return undefined;

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerPreference = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (motionPreference.matches || !pointerPreference.matches) return undefined;

    let frame = 0;
    const handlePointerMove = (event) => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        element.style.setProperty('--spotlight-x', `${event.clientX}px`);
        element.style.setProperty('--spotlight-y', `${event.clientY}px`);
        element.classList.add('is-visible');
      });
    };

    const handlePointerLeave = () => element.classList.remove('is-visible');

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={spotlightRef} className="pointer-spotlight" aria-hidden="true" />;
}
