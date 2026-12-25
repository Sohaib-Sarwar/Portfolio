import { useEffect, useRef } from 'react';
import { formatTime, getShift, setShift, useDisplayedTime, zoneOffset } from '../lib/worldTime';
import { prefersReducedMotion, useVisibleFrame } from '../lib/useVisibleFrame';

const C = 150;
const HOUR = 3600000;
const DAY = 24 * HOUR;

const polar = (deg, r) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return `${(C + Math.cos(a) * r).toFixed(2)} ${(C + Math.sin(a) * r).toFixed(2)}`;
};
const ticks = (keep, from, to) =>
  Array.from({ length: 60 }, (_, i) => i)
    .filter(keep)
    .map((i) => `M${polar(i * 6, from)}L${polar(i * 6, to)}`)
    .join('');
const MINUTES = ticks((i) => i % 5 !== 0, 130, 136);
const HOURS = ticks((i) => i % 5 === 0 && i % 15 !== 0, 120, 136);
const QUARTERS = ticks((i) => i % 15 === 0, 112, 136);

/* A quiet analog dial. The hands glide every frame; drag (or use the arrow keys)
   to turn time, and it eases back to now when let go. */
export default function Clock({ place }) {
  const root = useRef(null);
  const hour = useRef(null);
  const minute = useRef(null);
  const second = useRef(null);
  const motion = useRef({ offset: null, dragging: false, angle: 0, releaseAt: 0, reduced: false });
  const time = useDisplayedTime();

  useEffect(() => {
    motion.current.reduced = prefersReducedMotion();
  }, []);

  useVisibleFrame(root, (now, dt) => {
    const s = motion.current;
    const real = Date.now();

    // Let go: hold for a moment so the times can be read, then ease back to now
    let shift = getShift();
    if (shift && !s.dragging && now > s.releaseAt) {
      shift = s.reduced ? 0 : shift * Math.exp(-dt * 4);
      setShift(Math.abs(shift) < 400 ? 0 : shift);
      shift = getShift();
    }

    // Changing city sweeps the hands to the new zone
    const target = zoneOffset(place.tz, real + shift);
    if (s.offset === null || s.reduced) s.offset = target;
    s.offset += (target - s.offset) * (1 - Math.exp(-dt * 4.5));
    if (Math.abs(target - s.offset) < 300) s.offset = target;

    const wall = (real + shift + s.offset) % DAY;
    const sec = s.reduced ? Math.floor(real / 1000) % 60 : (real / 1000) % 60;
    hour.current.setAttribute('transform', `rotate(${((wall / (12 * HOUR)) * 360) % 360} ${C} ${C})`);
    minute.current.setAttribute('transform', `rotate(${((wall / HOUR) * 360) % 360} ${C} ${C})`);
    second.current.setAttribute('transform', `rotate(${sec * 6} ${C} ${C})`);
  });

  const pointerAngle = (e) => {
    const r = root.current.getBoundingClientRect();
    return (Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180) / Math.PI;
  };
  const turn = (ms) => setShift(Math.max(-DAY, Math.min(DAY, getShift() + ms)));

  const onPointerDown = (e) => {
    if (e.button !== 0) return;
    root.current.setPointerCapture(e.pointerId);
    motion.current.dragging = true;
    motion.current.angle = pointerAngle(e);
  };
  const onPointerMove = (e) => {
    const s = motion.current;
    if (!s.dragging) return;
    const angle = pointerAngle(e);
    const delta = ((angle - s.angle + 540) % 360) - 180; // shortest way round
    s.angle = angle;
    turn((delta / 360) * HOUR);
  };
  const release = () => {
    motion.current.dragging = false;
    motion.current.releaseAt = performance.now() + 1400;
  };
  const onKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    motion.current.releaseAt = performance.now() + 3000;
    turn(step * 15 * 60000);
  };

  const label = time ? formatTime(time, place.tz) : '';

  return (
    <div
      ref={root}
      className="clock"
      role="slider"
      tabIndex={0}
      aria-label="Clock. Turn it to compare the time in each city"
      aria-valuemin={-24}
      aria-valuemax={24}
      aria-valuenow={Math.round((getShift() / HOUR) * 4) / 4}
      aria-valuetext={`${label} in ${place.city}`}
      data-drag
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={release}
      onPointerCancel={release}
      onKeyDown={onKeyDown}
    >
      <svg viewBox="0 0 300 300" aria-hidden="true">
        <circle cx={C} cy={C} r="148.5" className="clock__rim" />
        <circle cx={C} cy={C} r="142" className="clock__face" />
        <path d={MINUTES} className="clock__minutes" />
        <path d={HOURS} className="clock__hours" />
        <path d={QUARTERS} className="clock__quarters" />
        <text x={C} y="98" className="clock__city">{place.city}</text>
        <text x={C} y="212" className="clock__digits">{label}</text>
        <g ref={hour}>
          <path d="M150 168V84" className="clock__halo" strokeWidth="11" />
          <path d="M150 168V84" className="clock__hand" strokeWidth="6" />
        </g>
        <g ref={minute}>
          <path d="M150 172V46" className="clock__halo" strokeWidth="8.5" />
          <path d="M150 172V46" className="clock__hand" strokeWidth="3.5" />
        </g>
        <g ref={second}>
          <path d="M150 178V34" className="clock__second" />
        </g>
        <circle cx={C} cy={C} r="5" className="clock__pin" />
      </svg>
    </div>
  );
}
