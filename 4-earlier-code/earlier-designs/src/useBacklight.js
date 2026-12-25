import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../src/lib/useVisibleFrame';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* Red light on his edges. Idle, it is a plain CSS animation the graphics chip runs alone.
   Script only runs while a mouse or finger moves, or while the page scrolls, and then stops. */
export function useBacklight() {
  const ref = useRef(null);
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const el = ref.current;
    const now = { l: 0.6, r: 0.6, x: 0 };
    let goal = null;
    let frame = 0;
    const tick = () => {
      frame = 0;
      el.style.setProperty('--s', clamp(window.scrollY / window.innerHeight, 0, 1).toFixed(3));
      if (!goal) return;
      let moving = false;
      for (const k of ['l', 'r', 'x']) {
        const step = goal[k] - now[k];
        now[k] += step * 0.09;
        moving ||= Math.abs(step) > 0.004;
        el.style.setProperty(`--${k}`, now[k].toFixed(3));
      }
      if (moving) frame = requestAnimationFrame(tick);
    };
    const wake = () => { if (!frame && window.scrollY <= window.innerHeight) frame = requestAnimationFrame(tick); };
    const move = (e) => {
      const m = (e.clientX / window.innerWidth) * 2 - 1;
      goal = { l: clamp(0.55 - m * 0.6, 0.06, 1), r: clamp(0.55 + m * 0.6, 0.06, 1), x: m };
      el.dataset.follow = '';
      wake();
    };
    window.addEventListener('scroll', wake, { passive: true });
    el.addEventListener('pointermove', move, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', wake); el.removeEventListener('pointermove', move); };
  }, []);
  return ref;
}
