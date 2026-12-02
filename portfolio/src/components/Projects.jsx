import { motion } from 'framer-motion';
import GitHubIcon from '@mui/icons-material/GitHub';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { projects, workGroups, personalInfo } from '../data/portfolio';
import { techIcons, invertedIcons } from '../data/techIcons';
import './Projects.css';

const EASE = [0.16, 1, 0.3, 1];

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '0px 0px -8% 0px' },
  transition: { duration: 0.7, ease: EASE },
};

const LINK_ICON = {
  repo: <GitHubIcon sx={{ fontSize: 16 }} />,
  demo: <PlayArrowRoundedIcon sx={{ fontSize: 18 }} />,
  live: <ArrowOutwardIcon sx={{ fontSize: 16 }} />,
};

// "https://github.com/a/b" -> "github.com/a/b", so the URL itself is readable on the card
const prettyUrl = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

function Links({ title, links, showUrl = false }) {
  if (!links?.length) return null;
  return (
    <div className="pj-links">
      {links.map((link) => (
        <a
          key={link.url}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`pj-link pj-link--${link.type}`}
          aria-label={`${title}: ${link.label} (opens in a new tab)`}
          title={link.url}
        >
          {LINK_ICON[link.type] ?? LINK_ICON.live}
          <span>{showUrl && link.type !== 'demo' ? prettyUrl(link.url) : link.label}</span>
        </a>
      ))}
    </div>
  );
}

function Metrics({ metrics }) {
  if (!metrics?.length) return null;
  return (
    <dl className="pj-metrics">
      {metrics.map((m) => (
        <div key={m.label} className="pj-metric">
          <dd className="pj-metric__value">{m.value}</dd>
          <dt className="pj-metric__label">{m.label}</dt>
        </div>
      ))}
    </dl>
  );
}

function Status({ project }) {
  const live = project.status?.startsWith('Live');
  return (
    <div className="pj-badges">
      {project.nda && (
        <span className="pj-badge">
          <LockOutlinedIcon sx={{ fontSize: 12 }} />
          NDA
        </span>
      )}
      {project.status && (
        <span className={`pj-badge${live ? ' pj-badge--live' : ''}`}>
          {live && <span className="pj-badge__dot" aria-hidden="true" />}
          {project.status}
        </span>
      )}
    </div>
  );
}

/* Product logo (or a monogram for NDA client work) beside the title */
function Brand({ project }) {
  return (
    <div className="pj-brand">
      {project.logo ? (
        <img className="pj-brand__logo" src={project.logo} alt={`${project.title} logo`} width="56" height="56" loading="lazy" />
      ) : (
        project.monogram && <span className="pj-brand__mono" aria-hidden="true">{project.monogram}</span>
      )}
      <div>
        <h4 className="pj-title">{project.title}</h4>
        <p className="pj-tagline">{project.tagline}</p>
      </div>
    </div>
  );
}

/* Tech chips with logos, as on the original cards */
function Stack({ stack }) {
  return (
    <ul className="work-card__tech pj-tech" aria-label="Tech stack">
      {stack.map((name) => {
        const src = techIcons[name];
        return (
          <li key={name} className="work-tag">
            {src && (
              <img
                src={src}
                alt=""
                width="14"
                height="14"
                loading="lazy"
                decoding="async"
                className={`work-tag__icon${invertedIcons.has(name) ? ' work-tag__icon--invert' : ''}`}
              />
            )}
            {name}
          </li>
        );
      })}
    </ul>
  );
}

/* Large tile: product screenshot beside the copy, alternating sides */
function FeatureCard({ project, flip }) {
  return (
    <motion.article className={`pj-feature${flip ? ' pj-feature--flip' : ''}`} {...reveal}>
      <a
        className="pj-feature__media"
        href={project.links[0]?.url}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
      >
        <img src={project.image} alt={project.imageAlt} width="1200" height="750" loading="lazy" decoding="async" />
      </a>
      <div className="pj-feature__body">
        <Status project={project} />
        <Brand project={project} />
        <p className="pj-summary">{project.summary}</p>
        <Metrics metrics={project.metrics} />
        <Stack stack={project.stack} />
        <Links title={project.title} links={project.links} showUrl />
      </div>
    </motion.article>
  );
}

/* Medium tile for NDA client work: no screenshots, outcomes first */
function TileCard({ project }) {
  const { client } = project;
  return (
    <motion.article className="pj-tile" {...reveal}>
      <Status project={project} />
      <Brand project={project} />
      {client && (
        <p className="pj-client">
          {client.url ? (
            <a href={client.url} target="_blank" rel="noopener noreferrer">{client.name}</a>
          ) : (
            client.name
          )}
        </p>
      )}
      <Metrics metrics={project.metrics} />
      <p className="pj-summary">{project.summary}</p>
      <Stack stack={project.stack} />
      <Links title={project.title} links={project.links} showUrl />
    </motion.article>
  );
}

/* One line per project */
function RowItem({ project }) {
  return (
    <li className="pj-row">
      <div className="pj-row__main">
        <h4 className="pj-row__title">{project.title}</h4>
        <p className="pj-row__desc">{project.tagline}</p>
      </div>
      <p className="pj-row__stack">{project.stack.join(' · ')}</p>
      <div className="pj-row__links">
        {project.links.length ? <Links title={project.title} links={project.links} /> : <span className="pj-row__private">Private</span>}
      </div>
    </li>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="projects" aria-labelledby="projects-title">
      {/* Soft colour fields behind the glass, so the blur has something to refract */}
      <div className="pj-ambient" aria-hidden="true">
        <span className="pj-ambient__orb pj-ambient__orb--blue" />
        <span className="pj-ambient__orb pj-ambient__orb--violet" />
        <span className="pj-ambient__orb pj-ambient__orb--teal" />
      </div>
      <div className="container">
        <motion.header className="pj-head" {...reveal}>
          <h2 id="projects-title" className="pj-head__title">MY WORK</h2>
          <span className="pj-head__label">SHIPPED FOR CLIENTS &middot; BUILT IN THE OPEN</span>
          <span className="pj-head__italic">selected work.</span>
        </motion.header>

        {workGroups.map((group) => {
          const items = projects.filter((p) => p.group === group.id);
          if (items.length === 0) return null;
          return (
            <div key={group.id} className={`pj-group pj-group--${group.layout}`}>
              <div className="pj-group__head">
                <h3 className="pj-group__title">{group.title}</h3>
                <p className="pj-group__desc">{group.description}</p>
              </div>

              {group.layout === 'feature' && (
                <div className="pj-features">
                  {items.map((p, i) => <FeatureCard key={p.id} project={p} flip={i % 2 === 1} />)}
                </div>
              )}
              {group.layout === 'tile' && (
                <div className="pj-tiles">
                  {items.map((p) => <TileCard key={p.id} project={p} />)}
                </div>
              )}
              {group.layout === 'row' && (
                <motion.ul className="pj-rows" {...reveal}>
                  {items.map((p) => <RowItem key={p.id} project={p} />)}
                </motion.ul>
              )}
            </div>
          );
        })}

        <div className="pj-more">
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="pj-more__link">
            <GitHubIcon sx={{ fontSize: 18 }} />
            github.com/Sohaib-Sarwar
            <ArrowOutwardIcon sx={{ fontSize: 16 }} />
          </a>
        </div>
      </div>
    </section>
  );
}
