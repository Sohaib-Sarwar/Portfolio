import { useEffect, useLayoutEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../src/lib/useVisibleFrame';
import { CAP, LETTERS } from './letters';

/* Big words drawn from League Gothic's own outlines, so they never wait for a font or show in the wrong one.
   In a tall box only the straight parts of each letter grow; in a wide box the letters widen a little, then the gaps open. */
const OVER = 16;
const LEAN = 0.1255;
const WIDEST = 1.55;
const useBeforePaint = typeof window === 'undefined' ? useEffect : useLayoutEffect;
const n = (v) => Math.round(v * 10) / 10;

const outline = (char, x0, kx, ky, extra, base) => LETTERS[char].d.map(([op, ...p]) => {
  let s = op;
  for (let i = 0; i < p.length; i += 3) {
    let [x, y] = [p[i], p[i + 1]];
    const up = y + extra * p[i + 2];
    // The bar of the A slides along the slanted legs
    if (char === 'A' && y === 528) { const dx = ((up * CAP) / (CAP + extra) - 528) * LEAN; x += x < 389 ? dx : -dx; }
    y = base - up * ky;
    s += `${i ? ' ' : ''}${n(x0 + x * kx)} ${n(y)}`;
  }
  return s;
}).join('');

function place(text, width, height) {
  const chars = [...text];
  const total = chars.reduce((sum, c) => sum + LETTERS[c].w, 0) - 60;
  const fit = width / total;
  const natural = (CAP + 2 * OVER) * fit;
  const ky = Math.min(fit, height / (CAP + 2 * OVER));
  const kx = Math.min(fit, ky * WIDEST);
  const gap = (width - total * kx) / (chars.length - 1);
  let x = -30 * kx;
  const spots = chars.map((c) => { const at = x; x += LETTERS[c].w * kx + gap; return at; });
  return { natural, shapes: (h) => chars.map((c, i) => { const full = Math.max(0, h(i) / ky - CAP - 2 * OVER); return outline(c, spots[i], kx, ky, full, (CAP + full + OVER) * ky); }) };
}
const spring = (t) => 1 - Math.exp(-5.5 * t) * Math.cos(6 * t);

export default function Word({ text, ratio = 0.44 }) {
  const ref = useRef(null);
  useBeforePaint(() => {
    const svg = ref.current;
    const paths = [...svg.querySelectorAll('path')];
    let last = '';
    let frame = 0;
    const draw = () => {
      const { width, height } = svg.getBoundingClientRect();
      const key = `${Math.round(width)} ${Math.round(height)}`;
      if (!width || key === last) return;
      const first = !last;
      last = key;
      cancelAnimationFrame(frame);
      svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
      const { natural, shapes } = place(text, width, height);
      const paint = (h) => shapes(h).forEach((d, i) => paths[i].setAttribute('d', d));
      if (!first || height < natural * 1.25 || prefersReducedMotion()) { paint(() => height); return; }
      // Tall box: the letters start short and spring down to full length, one after another
      const begin = performance.now() + 250;
      const step = (now) => {
        const t = (now - begin) / 1000;
        paint((i) => natural + (height - natural) * spring(Math.max(0, t - i * 0.045)));
        if (t < 1.7) frame = requestAnimationFrame(step); else paint(() => height);
      };
      paint(() => natural);
      frame = requestAnimationFrame(step);
    };
    draw();
    const watch = new ResizeObserver(draw);
    watch.observe(svg);
    return () => { watch.disconnect(); cancelAnimationFrame(frame); };
  }, [text]);
  const start = place(text, 1000, 1000 * ratio).shapes(() => 1000 * ratio);
  const id = `fade-${text.replace(/\W/g, '')}`;
  return (
    <svg className="word" ref={ref} viewBox={`0 0 1000 ${1000 * ratio}`} preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100%"><stop offset=".22" stopColor="var(--ac)" /><stop offset="1" stopColor="var(--ac-end)" /></linearGradient></defs>
      {start.map((d, i) => <path key={i} d={d} fill={`url(#${id})`} style={{ '--i': i }} />)}
    </svg>
  );
}
