import { useInView } from 'framer-motion';
import * as m from 'framer-motion/m';
import { useRef, useState, useEffect } from 'react';
import { LinkedInIcon, GitHubIcon, SchoolIcon, AccountBalanceIcon, WorkIcon } from './icons';
import Clock from './Clock';
import Globe from './Globe';
import { certifications, personalInfo } from '../data/portfolio';
import { formatDay, formatTime, HOME, PLACES, useDisplayedTime } from '../lib/worldTime';
import { prefersReducedMotion, useVisibleFrame } from '../lib/useVisibleFrame';
import profilePic from '../assets/profile.webp';
import './About.css';
import './Clock.css';

/* Animated particle network behind the first card */
const PARTICLES = 30;
const LINK_DISTANCE = 100;

function ParticleCanvas() {
  const canvasRef = useRef(null);
  const field = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const resize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      const points = field.current?.points ?? Array.from({ length: PARTICLES }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 12,
        vy: (Math.random() - 0.5) * 12,
        r: Math.random() * 1.4 + 0.4,
      }));
      field.current = { ctx: canvas.getContext('2d'), w, h, dpr, points, still: prefersReducedMotion() };
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, []);

  useVisibleFrame(canvasRef, (_, dt) => {
    if (!field.current) return;
    const { ctx, w, h, dpr, points, still } = field.current;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 0.5;
    points.forEach((p, i) => {
      if (!still) {
        p.x = (p.x + p.vx * dt + w) % w;
        p.y = (p.y + p.vy * dt + h) % h;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, 7);
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.fill();
      for (let j = 0; j < i; j++) {
        const q = points[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist > LINK_DISTANCE) continue;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.strokeStyle = `rgba(255,255,255,${(0.09 * (1 - dist / LINK_DISTANCE)).toFixed(3)})`;
        ctx.stroke();
      }
    });
  });

  return <canvas ref={canvasRef} className="about__particle-canvas" aria-hidden="true" />;
}

/* The three cities: choosing one turns the globe and the clock to it */
function CityList({ place, onPick }) {
  const time = useDisplayedTime();
  return (
    <div className="about__cities" role="group" aria-label="Show the time in">
      {PLACES.map((p) => (
        <button
          key={p.code}
          type="button"
          className={`about__city${p === place ? ' about__city--on' : ''}`}
          aria-pressed={p === place}
          onClick={() => onPick(p)}
        >
          <span className="about__city-name">{p.city}</span>
          <span className="about__city-time">{time ? formatTime(time, p.tz) : ''}</span>
        </button>
      ))}
    </div>
  );
}

function LocalDate() {
  const time = useDisplayedTime();
  return <span className="about__br-date">{time ? formatDay(time, HOME.tz) : ''}</span>;
}

export default function About() {
  const ref = useRef(null);
  const heroRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const heroInView = useInView(heroRef, { once: true, amount: 0.3 });
  const [picked, setPicked] = useState({ place: HOME, key: 0 });
  const pick = (place) => setPicked((prev) => ({ place, key: prev.key + 1 }));

  return (
    <section id="about" className="about" ref={ref}>
      {/* ABOUT ME giant hero with center reveal */}
      <div className="about__hero" ref={heroRef}>
        <m.div
          className="about__reveal-left"
          initial={{ x: 0 }}
          animate={heroInView ? { x: '-100%' } : {}}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
        />
        <m.div
          className="about__reveal-right"
          initial={{ x: 0 }}
          animate={heroInView ? { x: '100%' } : {}}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
        />
        <m.div
          className="about__hero-inner"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={heroInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="about__mega-title">ABOUT ME</h2>
          <div className="about__hero-sub">
            <span className="about__hero-label">GET TO KNOW MORE ABOUT</span>
            <span className="about__hero-italic">who i am.</span>
          </div>
        </m.div>
      </div>

      <div className="container">
        {/* Circular clock layout - 4 cards carve a circle */}
        <div className="about__bento">
          {/* Clock - absolute center */}
          <m.div
            className="about__clock-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <Clock place={picked.place} />
          </m.div>

          {/* Top-left: About — vertical fill layout */}
          <m.div
            className="about__card about__card--tl"
            initial={{ opacity: 0, y: 40, x: -20 }}
            animate={isInView ? { opacity: 1, y: 0, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <ParticleCanvas />
            <div className="about__tl-top">
              <div className="about__bio-label">
                <span className="about__bio-label-dot" />
                ABOUT ME
              </div>
              <p className="about__bio-text">
                <span className="about__bio-highlight">Software Engineer</span> at{' '}
                <span className="about__bio-accent">99 Technologies</span> — building production apps with Python, React, Node &amp; Django, and LLM products on Google Gemini.
              </p>
            </div>
            <div className="about__tl-mid">
              <div className="about__bio-stack">
                {['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'GCP', 'REST APIs', 'CI/CD', 'Docker'].map((t) => (
                  <span key={t} className="about__bio-tag">{t}</span>
                ))}
              </div>
            </div>
            <div className="about__tl-bottom">
              <div className="about__tl-motto">
                <span className="about__tl-motto-text">Clean code • Scalable systems • Ship fast</span>
              </div>
              <div className="about__social-row">
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="about__social-icon" aria-label="LinkedIn profile">
                  <LinkedInIcon size={16} />
                </a>
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="about__social-icon" aria-label="GitHub profile">
                  <GitHubIcon size={16} />
                </a>
              </div>
            </div>
          </m.div>

          {/* Top-right: Profile card */}
          <m.div
            className="about__card about__card--tr"
            initial={{ opacity: 0, y: 40, x: 20 }}
            animate={isInView ? { opacity: 1, y: 0, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div>
              <div className="about__tr-top">
                <div className="about__profile-img-wrap">
                  <img src={profilePic} alt="Muhammad Sohaib Sarwar" className="about__profile-img" />
                  <span className="about__profile-status" />
                </div>
                <div className="about__tr-name-block">
                  <h3 className="about__profile-name">Muhammad Sohaib Sarwar</h3>
                  <div className="about__profile-role">
                    <span className="about__profile-role-dot" />
                    POLYGLOT ENGINEER
                  </div>
                </div>
              </div>
              <div className="about__tr-chips">
                <div className="about__tr-chip">
                  <SchoolIcon size={14} color="var(--text-muted)" />
                  <span>BE Software Eng.</span>
                </div>
                <div className="about__tr-chip">
                  <AccountBalanceIcon size={14} color="var(--text-muted)" />
                  <span>NUST, Islamabad</span>
                </div>
                <div className="about__tr-chip">
                  <WorkIcon size={14} color="var(--text-muted)" />
                  <span>99 Technologies</span>
                </div>
              </div>
            </div>
            <div className="about__tr-now">
              <p>{personalInfo.availability}</p>
              <span>{personalInfo.location}</span>
            </div>
          </m.div>

          {/* Bottom-left: Dotted World Map — available globally */}
          <m.div
            className="about__card about__card--bl"
            initial={{ opacity: 0, y: 40, x: -20 }}
            animate={isInView ? { opacity: 1, y: 0, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            <Globe place={picked.place} focusKey={picked.key} />
            <div className="about__map-header">
              <span className="about__map-label">Available globally</span>
              <h3 className="about__map-title">Adaptable across{' '}<br />time zones</h3>
            </div>
            <CityList place={picked.place} onPick={pick} />
          </m.div>

          {/* Bottom-right: Experience + Stats */}
          <m.div
            className="about__card about__card--br"
            initial={{ opacity: 0, y: 40, x: 20 }}
            animate={isInView ? { opacity: 1, y: 0, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="about__br-header">
              <span className="about__br-label">EXPERIENCE</span>
              <LocalDate />
            </div>
            <div className="about__br-row">
              <div className="about__br-stat">
                <span className="about__br-stat-num">1.5+</span>
                <span className="about__br-stat-label">Years</span>
              </div>
              <div className="about__br-stat">
                <span className="about__br-stat-num">10+</span>
                <span className="about__br-stat-label">Projects</span>
              </div>
              <div className="about__br-stat">
                <span className="about__br-stat-num">{certifications.length}</span>
                <span className="about__br-stat-label">Certs</span>
              </div>
              <div className="about__br-stat">
                <span className="about__br-stat-num">0</span>
                <span className="about__br-stat-label">Missed SLAs</span>
              </div>
            </div>
            <div className="about__br-footer">
              <span className="about__br-quote">"Ship fast, iterate faster."</span>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
