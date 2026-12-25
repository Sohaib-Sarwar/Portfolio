import { useScroll, useTransform } from 'framer-motion';
import * as m from 'framer-motion/m';
import { useEffect, useRef, useState } from 'react';
import { RocketLaunchIcon } from './icons';
import { experience, volunteering, careerHighlight } from '../data/portfolio';
import RichText from './RichText';
import './Experience.css';

// Roles at the same company read as one story, newest first
const places = [
  ...experience.reduce((groups, job) => {
    const current = groups.at(-1);
    if (current?.name === job.company) current.roles.push(job);
    else groups.push({ name: job.company, location: job.location, roles: [job] });
    return groups;
  }, []),
  {
    name: volunteering.organization.split(',')[0],
    location: 'Volunteering',
    roles: [{ ...volunteering, type: null }],
  },
];

const roleId = (role) => `role-${role.period.replace(/\W+/g, '-').toLowerCase()}-${role.role.split(' ')[0].toLowerCase()}`;

function Place({ place }) {
  const rolesRef = useRef(null);
  const [active, setActive] = useState(0);

  // The role crossing the middle of the screen is the one being read
  useEffect(() => {
    const items = [...rolesRef.current.children];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(items.indexOf(e.target))),
      { rootMargin: '-45% 0px -54% 0px' },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: rolesRef, offset: ['start 0.55', 'end 0.55'] });
  const travel = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  const goTo = (e, role) => {
    e.preventDefault();
    document.getElementById(roleId(role))?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="xp">
      <div className="xp__side">
        <div className="xp__sticky">
          <h3 className="xp__company">{place.name}</h3>
          <p className="xp__location">{place.location}</p>
          {place.roles.length > 1 && (
            <ol className="xp__steps" aria-label={`Roles at ${place.name}`}>
              {place.roles.map((role, i) => (
                <li key={role.role}>
                  <a
                    href={`#${roleId(role)}`}
                    className={`xp__step${i === active ? ' xp__step--on' : ''}`}
                    aria-current={i === active ? 'step' : undefined}
                    onClick={(e) => goTo(e, role)}
                  >
                    {role.role}
                  </a>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>

      <div className="xp__track" aria-hidden="true">
        <m.div className="xp__fill" style={{ scaleY: scrollYProgress }} />
        <m.div className="xp__carrier" style={{ y: travel }}>
          <span className="xp__rocket"><RocketLaunchIcon size={16} /></span>
        </m.div>
      </div>

      <ol className="xp__roles" ref={rolesRef}>
        {place.roles.map((role, i) => (
          <li key={role.period + role.role} id={roleId(role)} className={`xp__role${i === active ? ' xp__role--on' : ''}`}>
            <p className="xp__period">
              {role.period}
              {role.type && <span>{role.type}</span>}
            </p>
            <h4 className="xp__title">{role.role}</h4>
            <p className="xp__summary">{role.summary}</p>
            {role.impact.length > 0 && (
              <dl className="xp__impact">
                {role.impact.map(({ value, label }) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="experience" aria-labelledby="experience-title">
      <div className="container">
        <m.header
          className="experience__header"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 id="experience-title" className="experience__title">
            Experience that brings <em>ideas to life</em>
          </h2>
          <p className="experience__highlight"><RichText text={careerHighlight} /></p>
        </m.header>
        {places.map((place) => <Place key={place.name} place={place} />)}
      </div>
    </section>
  );
}
