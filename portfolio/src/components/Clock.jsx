import { useEffect, useRef } from 'react';
import { formatTime, getShift, setShift, timeParts, useDisplayedTime } from '../lib/worldTime';
import { prefersReducedMotion, useVisibleFrame } from '../lib/useVisibleFrame';

const C = 200;
const HOUR = 3600000;
const DAY = 24 * HOUR;
const FIVES = Array.from({ length: 12 }, (_, i) => i * 5);

/* Rings are read at 3 o'clock, inside the capsule */
const polar = (deg, r) => {
  const a = (deg * Math.PI) / 180;
  return `${(C + Math.cos(a) * r).toFixed(2)} ${(C + Math.sin(a) * r).toFixed(2)}`;
};
const ticks = (from, to, keep) =>
  Array.from({ length: 60 }, (_, i) => i)
    .filter(keep)
    .map((i) => `M${polar(i * 6, from)}L${polar(i * 6, to)}`)
    .join('');
const major = (i) => i % 5 === 0;
const minor = (i) => i % 5 !== 0;

const RINGS = {
  seconds: { minor: ticks(183, 193, minor), major: ticks(177, 193, major), numbers: 157 },
  minutes: { minor: ticks(119, 127, minor), major: ticks(115, 127, major), numbers: 98 },
};

function Ring({ name, ref }) {
  const ring = RINGS[name];
  return (
    <g ref={ref} className={`clock__ring clock__ring--${name}`}>
      <g>
        <path d={ring.minor} className="clock__tick" />
        <path d={ring.major} className="clock__tick clock__tick--major" />
      </g>
      {FIVES.map((n) => (
        <text key={n} transform={`translate(${polar(n * 6, ring.numbers)})`}>{n}</text>
      ))}
    </g>
  );
}

/* Turns a ring so that `value` (0 to 60) sits in the capsule; the numbers stay upright */
function turnRing(el, value, radius, clearCapsule) {
  const [marks, ...numbers] = el.children;
  marks.setAttribute('transform', `rotate(${(-value * 6).toFixed(3)} ${C} ${C})`);
  numbers.forEach((number, i) => {
    const deg = (FIVES[i] - value) * 6;
    number.setAttribute('transform', `translate(${polar(deg, radius)})`);
    if (!clearCapsule) return;
    // The large minute takes this place, so ring numbers fade out as they reach it
    const away = Math.abs(((((deg + 180) % 360) + 360) % 360) - 180);
    number.setAttribute('opacity', Math.max(0, Math.min(1, (away - 19) / 9)).toFixed(2));
  });
}

/* The hour stands still while the minutes and seconds turn around it. Drag the dial
   (or use the arrow keys) to change the time; it eases back to now when let go. */
export default function Clock({ place }) {
  const root = useRef(null);
  const seconds = useRef(null);
  const minutes = useRef(null);
  const motion = useRef({ dragging: false, angle: 0, releaseAt: 0, reduced: false });
  const time = useDisplayedTime();
  const { hour, minute, period } = time ? timeParts(time, place.tz) : {};

  useEffect(() => {
    motion.current.reduced = prefersReducedMotion();
  }, []);

  useVisibleFrame(root, (now, dt) => {
    const s = motion.current;
    let shift = getShift();
    // Let go: hold for a moment so the times can be read, then ease back to now
    if (shift && !s.dragging && now > s.releaseAt) {
      shift = s.reduced ? 0 : shift * Math.exp(-dt * 4);
      setShift(Math.abs(shift) < 400 ? 0 : shift);
      shift = getShift();
    }
    const real = Date.now();
    const sec = (real / 1000) % 60;
    turnRing(seconds.current, s.reduced ? Math.floor(sec) : sec, RINGS.seconds.numbers);
    turnRing(minutes.current, ((real + shift) / 60000) % 60, RINGS.minutes.numbers, true);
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
    turn((-delta / 360) * HOUR); // the minute ring stays under the pointer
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
      aria-valuetext={time ? `${formatTime(time, place.tz)} in ${place.city}` : undefined}
      data-drag
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={release}
      onPointerCancel={release}
      onKeyDown={onKeyDown}
    >
      <svg viewBox="0 0 400 400" aria-hidden="true">
        <path d="M396 170H284a30 30 0 0 0 0 60H396" className="clock__capsule" />
        <Ring name="seconds" ref={seconds} />
        <Ring name="minutes" ref={minutes} />
        <text key={`${place.code}${hour}`} x="196" y={C} className="clock__hour">{hour}</text>
        <text x="196" y="246" className="clock__period">{period}</text>
        <text x="288" y={C} className="clock__minute">{minute}</text>
      </svg>
    </div>
  );
}
