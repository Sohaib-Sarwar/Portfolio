import { useEffect, useRef } from 'react';
import { DOT_COUNT, LAND_BITS } from '../../src/data/landDots';
import { getShift, HOME, PLACES } from '../../src/lib/worldTime';
import { prefersReducedMotion, useVisibleFrame } from '../../src/lib/useVisibleFrame';

const RAD = Math.PI / 180;
const DRIFT = 5; // degrees per second when nobody is touching it
const REST_TILT = 16;
const SHADES = 6;
const wrap = (deg) => ((((deg + 180) % 360) + 360) % 360) - 180;

const toVector = (lat, lon) => [
  Math.cos(lat * RAD) * Math.sin(lon * RAD),
  Math.sin(lat * RAD),
  Math.cos(lat * RAD) * Math.cos(lon * RAD),
];

/* Unpacks the land mask into unit vectors: x, y, z, x, y, z... */
function landVectors() {
  const bits = atob(LAND_BITS);
  const golden = Math.PI * (3 - Math.sqrt(5));
  const out = [];
  for (let i = 0; i < DOT_COUNT; i++) {
    if (!(bits.charCodeAt(i >> 3) & (1 << (i & 7)))) continue;
    const y = 1 - (2 * (i + 0.5)) / DOT_COUNT;
    const r = Math.sqrt(1 - y * y);
    out.push(r * Math.sin(i * golden), y, r * Math.cos(i * golden));
  }
  return new Float32Array(out);
}

/* Direction of the sun, good to about a degree: enough to shade day and night */
function sunVector(ms) {
  const d = new Date(ms);
  const hours = d.getUTCHours() + d.getUTCMinutes() / 60;
  const day = (ms - Date.UTC(d.getUTCFullYear(), 0, 0)) / 86400000;
  return toVector(-23.44 * Math.cos((2 * Math.PI * (day + 10)) / 365), wrap((12 - hours) * 15));
}

/* Great circle between two cities, lifted off the surface in the middle */
function arcPoints(a, b, steps = 48) {
  const angle = Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]);
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const p = Math.sin((1 - t) * angle) / Math.sin(angle);
    const q = Math.sin(t * angle) / Math.sin(angle);
    const lift = 1 + 0.16 * Math.sin(Math.PI * t);
    return a.map((v, k) => (v * p + b[k] * q) * lift);
  });
}

const CITIES = PLACES.map((p) => ({ place: p, at: toVector(p.lat, p.lon) }));
const ROUTES = CITIES.filter((c) => c.place !== HOME).map((c) => arcPoints(toVector(HOME.lat, HOME.lon), c.at));

/* Dotted globe lit by the real sun. Drag to spin it; it keeps its momentum, then drifts. */
export default function Globe({ place, focusKey }) {
  const canvasRef = useRef(null);
  const view = useRef(null);
  const state = useRef({
    lon: HOME.lon - 20, tilt: REST_TILT, speed: DRIFT, tiltSpeed: 0, holdUntil: 0, target: null, drag: null, reduced: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const s = state.current;
    s.reduced = prefersReducedMotion();
    const resize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const css = getComputedStyle(canvas);
      const num = (name, fallback) => parseFloat(css.getPropertyValue(name)) || fallback;
      const R = Math.min(w * num('--globe-w', 0.32), h * num('--globe-h', 0.42));
      const cx = w * num('--globe-x', 0.34);
      const cy = h * num('--globe-y', 0.56);
      const ctx = canvas.getContext('2d');
      const body = ctx.createRadialGradient(cx - R * 0.4, cy - R * 0.5, R * 0.1, cx, cy, R);
      body.addColorStop(0, '#161616');
      body.addColorStop(1, '#000');
      view.current = { accent: css.getPropertyValue('--ac-text').trim() || '#fff', ctx, w, h, dpr, R, cx, cy, body, dots: view.current?.dots ?? landVectors() };
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, []);

  // A city was picked: glide there and stay a while before drifting again
  useEffect(() => {
    if (!focusKey) return;
    const s = state.current;
    s.target = { lon: place.lon, tilt: Math.min(place.lat * 0.6, 28) };
    s.speed = 0;
    s.tiltSpeed = 0;
  }, [place, focusKey]);

  useVisibleFrame(canvasRef, (now, dt) => {
    const v = view.current;
    if (!v) return;
    const s = state.current;

    if (s.drag) {
      // The pointer moves the globe directly
    } else if (s.target) {
      const ease = s.reduced ? 1 : 1 - Math.exp(-dt * 3.6);
      const dLon = wrap(s.target.lon - s.lon);
      const dTilt = s.target.tilt - s.tilt;
      s.lon += dLon * ease;
      s.tilt += dTilt * ease;
      if (Math.abs(dLon) + Math.abs(dTilt) < 0.2) {
        s.target = null;
        s.holdUntil = now + 5000;
      }
    } else if (!s.reduced) {
      // One rule for momentum and drift: speed relaxes towards its resting value
      const rest = now < s.holdUntil ? 0 : DRIFT;
      s.speed += (rest - s.speed) * (1 - Math.exp(-dt * 1.6));
      s.lon -= s.speed * dt;
      if (now >= s.holdUntil) {
        s.tiltSpeed *= Math.exp(-dt * 4);
        s.tilt += s.tiltSpeed * dt + (REST_TILT - s.tilt) * (1 - Math.exp(-dt * 0.5));
        s.tilt = Math.max(-60, Math.min(60, s.tilt));
      }
    }

    const { accent, ctx, w, h, dpr, R, cx, cy, body, dots } = v;
    const cl = Math.cos(s.lon * RAD);
    const sl = Math.sin(s.lon * RAD);
    const ct = Math.cos(s.tilt * RAD);
    const st = Math.sin(s.tilt * RAD);
    const project = ([x, y, z]) => {
      const x1 = x * cl - z * sl;
      const z1 = x * sl + z * cl;
      return [cx + x1 * R, cy - (y * ct - z1 * st) * R, y * st + z1 * ct];
    };

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, 7);
    ctx.fillStyle = body;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Land: sorted into a few shades by sunlight and depth, one path per shade
    const sun = sunVector(Date.now() + getShift());
    const size = Math.max(0.8, R / 135);
    const paths = Array.from({ length: SHADES }, () => new Path2D());
    for (let i = 0; i < dots.length; i += 3) {
      const x = dots[i];
      const y = dots[i + 1];
      const z = dots[i + 2];
      const z1 = x * sl + z * cl;
      const depth = y * st + z1 * ct;
      if (depth < 0.04) continue;
      const px = cx + (x * cl - z * sl) * R;
      const py = cy - (y * ct - z1 * st) * R;
      const light = Math.max(0, Math.min(1, (x * sun[0] + y * sun[1] + z * sun[2] + 0.12) / 0.3));
      const shade = (0.36 + 0.64 * light) * (0.35 + 0.65 * depth);
      const path = paths[Math.min(SHADES - 1, Math.floor(shade * SHADES))];
      const r = size * (0.55 + 0.45 * depth);
      path.moveTo(px + r, py);
      path.arc(px, py, r, 0, 7);
    }
    paths.forEach((path, i) => {
      ctx.fillStyle = `rgba(255,255,255,${((i + 1) / SHADES).toFixed(2)})`;
      ctx.fill(path);
    });

    // Routes from Islamabad, each with a light travelling along it
    const visible = ([x, y, z]) => z > 0 || (x - cx) ** 2 + (y - cy) ** 2 > R * R;
    ROUTES.forEach((route, n) => {
      const pts = route.map(project);
      ctx.beginPath();
      pts.forEach((p, i) => {
        if (!visible(p)) return;
        if (i && visible(pts[i - 1])) ctx.lineTo(p[0], p[1]);
        else ctx.moveTo(p[0], p[1]);
      });
      ctx.strokeStyle = 'rgba(255,255,255,0.34)';
      ctx.stroke();
      if (s.reduced) return;
      const at = ((now / 3800 + n * 0.5) % 1) * (pts.length - 1);
      const i = Math.floor(at);
      const a = pts[i];
      const b = pts[Math.min(i + 1, pts.length - 1)];
      if (!visible(a)) return;
      ctx.beginPath();
      ctx.arc(a[0] + (b[0] - a[0]) * (at - i), a[1] + (b[1] - a[1]) * (at - i), 1.8, 0, 7);
      ctx.fillStyle = '#fff';
      ctx.fill();
    });

    // Cities; the chosen one takes the accent and a slow pulse
    CITIES.forEach(({ place: p, at }) => {
      const [x, y, z] = project(at);
      if (z < 0.05) return;
      const on = p === place;
      if (on) {
        const t = s.reduced ? 0.4 : (now / 2400) % 1;
        ctx.beginPath();
        ctx.arc(x, y, 4 + t * 12, 0, 7);
        ctx.strokeStyle = accent;
        ctx.globalAlpha = 0.7 * (1 - t);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
      ctx.beginPath();
      ctx.arc(x, y, on ? 4 : 3, 0, 7);
      ctx.fillStyle = on ? accent : '#fff';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#000';
      ctx.stroke();
      ctx.lineWidth = 1;
    });
  });

  const onPointerDown = (e) => {
    const v = view.current;
    if (e.button !== 0 || !v) return;
    const box = canvasRef.current.getBoundingClientRect();
    if (Math.hypot(e.clientX - box.left - v.cx, e.clientY - box.top - v.cy) > v.R * 1.1) return;
    canvasRef.current.setPointerCapture(e.pointerId);
    const s = state.current;
    s.target = null;
    s.holdUntil = 0;
    s.speed = 0;
    s.tiltSpeed = 0;
    s.drag = { x: e.clientX, y: e.clientY, t: e.timeStamp };
  };
  const onPointerMove = (e) => {
    const s = state.current;
    if (!s.drag) return;
    const perPixel = 1 / (view.current.R * RAD);
    const dx = (e.clientX - s.drag.x) * perPixel;
    const dy = (e.clientY - s.drag.y) * perPixel;
    const dt = Math.max((e.timeStamp - s.drag.t) / 1000, 0.004);
    s.lon -= dx;
    s.tilt = Math.max(-60, Math.min(60, s.tilt + dy));
    s.speed += (dx / dt - s.speed) * 0.35;
    s.tiltSpeed += (dy / dt - s.tiltSpeed) * 0.35;
    s.drag = { x: e.clientX, y: e.clientY, t: e.timeStamp };
  };
  const release = (e) => {
    const s = state.current;
    if (!s.drag) return;
    // Held still before letting go: no throw
    if (e.timeStamp - s.drag.t > 80 || s.reduced) {
      s.speed = 0;
      s.tiltSpeed = 0;
    }
    s.speed = Math.max(-420, Math.min(420, s.speed));
    s.drag = null;
  };

  return (
    <canvas
      ref={canvasRef}
      className="about__globe"
      role="img"
      aria-label="Globe showing daylight now, with routes from Islamabad to London and New York"
      data-drag
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={release}
      onPointerCancel={release}
    />
  );
}
