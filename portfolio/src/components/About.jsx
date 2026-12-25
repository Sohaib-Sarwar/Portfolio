import { useInView } from 'framer-motion';
import * as m from 'framer-motion/m';
import { useRef, useState } from 'react';
import { LinkedInIcon, GitHubIcon } from './icons';
import Clock from './Clock';
import Globe from './Globe';
import { personalInfo } from '../data/portfolio';
import { formatTime, HOME, PLACES, useDisplayedTime, zoneOffset } from '../lib/worldTime';
import profilePic from '../assets/profile.webp';
import './About.css';
import './Clock.css';

const facts = [
  { label: 'Degree', value: 'BE Software Engineering, NUST' },
  { label: 'Based in', value: 'Islamabad, Pakistan' },
  { label: 'Open to', value: 'Remote, hybrid, and on-site roles' },
];

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '0px 0px -10% 0px' },
  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
};

const fromHome = (place, time) => {
  if (place === HOME) return 'Home';
  const hours = (zoneOffset(HOME.tz, time.getTime()) - zoneOffset(place.tz, time.getTime())) / 3600000;
  return `${hours} hours behind`;
};

/* The three cities: choosing one turns the globe and the clock to it */
function CityList({ place, onPick }) {
  const time = useDisplayedTime();
  return (
    <div className="about__cities" role="group" aria-label="Show the time in">
      {PLACES.map((p) => (
        <button
          key={p.code}
          type="button"
          className="about__city"
          aria-pressed={p === place}
          onClick={() => onPick(p)}
        >
          <span className="about__city-name">{p.city}</span>
          <span className="about__city-gap">{time && fromHome(p, time)}</span>
          <span className="about__city-time">{time && formatTime(time, p.tz)}</span>
        </button>
      ))}
    </div>
  );
}

export default function About() {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true, amount: 0.3 });
  const [picked, setPicked] = useState({ place: HOME, key: 0 });
  const pick = (place) => setPicked((prev) => ({ place, key: prev.key + 1 }));

  return (
    <section id="about" className="about">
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

      <div className="container about__body">
        <m.div className="about__intro" {...reveal}>
          <div>
            <div className="about__person">
              <img src={profilePic} alt="" width="64" height="64" loading="lazy" decoding="async" />
              <div>
                <h3>{personalInfo.name}</h3>
                <p>Software Engineer, 99 Technologies</p>
              </div>
            </div>
            <p className="about__statement">
              I take software from client requirements to production, and build AI products that are
              accurate, tested, and safe to ship.
            </p>
          </div>

          <dl className="about__facts">
            {facts.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
            <div>
              <dt>Find me on</dt>
              <dd className="about__social">
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
                  <LinkedInIcon size={18} /> LinkedIn
                </a>
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">
                  <GitHubIcon size={18} /> GitHub
                </a>
              </dd>
            </div>
          </dl>
        </m.div>

        <m.div className="about__time" {...reveal}>
          <div className="about__clock">
            <Clock place={picked.place} />
          </div>
          <div className="about__world">
            <h3 className="about__world-title">Adaptable across time zones</h3>
            <Globe place={picked.place} focusKey={picked.key} />
            <CityList place={picked.place} onPick={pick} />
          </div>
        </m.div>
      </div>
    </section>
  );
}
