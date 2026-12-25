import { useSyncExternalStore } from 'react';

/* The moment shown by the clock, the globe's daylight and the city list.
   shift is how far (ms) the visitor has turned the clock away from now. */
export const PLACES = [
  { code: 'GB', city: 'London', country: 'United Kingdom', tz: 'Europe/London', lat: 51.5, lon: -0.1 },
  { code: 'PK', city: 'Islamabad', country: 'Pakistan', tz: 'Asia/Karachi', lat: 33.7, lon: 73 },
  { code: 'US', city: 'New York', country: 'United States', tz: 'America/New_York', lat: 40.7, lon: -74 },
];
export const HOME = PLACES[1];

let shift = 0;
let minute = 0;
const listeners = new Set();

const refresh = () => {
  const next = Math.floor((Date.now() + shift) / 60000);
  if (next === minute) return;
  minute = next;
  listeners.forEach((fn) => fn());
};

export const getShift = () => shift;
export const setShift = (ms) => {
  shift = ms;
  refresh();
};

let timer = 0;
const subscribe = (fn) => {
  listeners.add(fn);
  if (!timer) timer = setInterval(refresh, 1000);
  refresh();
  return () => {
    listeners.delete(fn);
    if (!listeners.size) {
      clearInterval(timer);
      timer = 0;
    }
  };
};

/* The displayed moment as a Date, updated once a minute; null while pre-rendering */
export function useDisplayedTime() {
  const m = useSyncExternalStore(subscribe, () => minute, () => 0);
  return m ? new Date(m * 60000) : null;
}

const formatters = new Map();
const formatter = (tz, options) => {
  const key = tz + JSON.stringify(options);
  if (!formatters.has(key)) formatters.set(key, new Intl.DateTimeFormat('en-US', { timeZone: tz, ...options }));
  return formatters.get(key);
};

export const formatTime = (date, tz) => formatter(tz, { hour: 'numeric', minute: '2-digit' }).format(date);

/* The same time in pieces: { hour: '1', minute: '39', period: 'PM' } */
export const timeParts = (date, tz) => {
  const parts = formatter(tz, { hour: 'numeric', minute: '2-digit' }).formatToParts(date);
  const get = (type) => parts.find((p) => p.type === type)?.value;
  return { hour: get('hour'), minute: get('minute'), period: get('dayPeriod') };
};

/* Offset from UTC in ms, daylight saving included */
export function zoneOffset(tz, at) {
  const whole = Math.floor(at / 60000) * 60000;
  const p = Object.fromEntries(
    formatter(tz, { year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' })
      .formatToParts(whole)
      .map(({ type, value }) => [type, Number(value)]),
  );
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - whole;
}
