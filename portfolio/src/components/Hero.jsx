import {
  LocationOnOutlinedIcon,
  LayersOutlinedIcon,
  GitHubIcon,
  LinkedInIcon,
  FileDownloadOutlinedIcon,
} from './icons';
import { personalInfo } from '../data/portfolio';
import './Hero.css';

const ctas = [
  personalInfo.resumeDownload && {
    label: 'Resume',
    href: personalInfo.resumeDownload,
    icon: <FileDownloadOutlinedIcon size={18} />,
    ariaLabel: 'Download resume (PDF)',
  },
  { label: 'GitHub', href: personalInfo.github, icon: <GitHubIcon size={18} />, external: true },
  { label: 'LinkedIn', href: personalInfo.linkedin, icon: <LinkedInIcon size={18} />, external: true },
].filter(Boolean);

// Smooth-scrolls to the About section from the scroll cue
const scrollToAbout = (e) => {
  e.preventDefault();
  document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

export default function Hero() {
  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="hero__content">
        {/* Giant name */}
        <div className="hero__name-wrapper">
          <h1 className="hero__name">
            <span className="sr-only">Muhammad </span>
            {personalInfo.firstName}
            <span className="sr-only"> Sarwar, {personalInfo.headline}</span>
          </h1>
        </div>

        {/* Tagline */}
        <p className="hero__tagline">
          <span className="hero__tagline-dim">{personalInfo.tagline}</span>
          <span className="hero__tagline-italic">{personalInfo.taglineHighlight}</span>
        </p>

        {/* Calls to action */}
        <div className="hero__ctas">
          {ctas.map((cta) => (
            <a
              key={cta.label}
              href={cta.href}
              className="hero__cta"
              aria-label={cta.ariaLabel}
              {...(cta.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {cta.icon}
              <span>{cta.label}</span>
            </a>
          ))}
        </div>

        {/* Bottom badges */}
        <div className="hero__bottom">
          <div className="hero__badge hero__badge--left">
            <LocationOnOutlinedIcon size={20} color="var(--accent)" />
            <div className="hero__badge-text">
              <span className="hero__badge-main">BASED IN ISLAMABAD,</span>
              <span className="hero__badge-sub">PAKISTAN</span>
            </div>
          </div>

          <div className="hero__badge hero__badge--right">
            <LayersOutlinedIcon size={20} color="var(--accent-blue)" />
            <div className="hero__badge-text">
              <span className="hero__badge-main">AI &amp; FULL-STACK,</span>
              <span className="hero__badge-sub">&amp; SOFTWARE ENGINEER</span>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal scroll cue: a line with a travelling dot and a chevron */}
      <a
        href="#about"
        className="hero__scroll"
        aria-label="Scroll down to the About section"
        onClick={scrollToAbout}
      >
        <span className="hero__scroll-line" aria-hidden="true" />
        <svg className="hero__scroll-chevron" width="14" height="8" viewBox="0 0 14 8" fill="none" aria-hidden="true">
          <path d="M1 1l6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </section>
  );
}
