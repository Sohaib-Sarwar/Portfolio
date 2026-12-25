import { useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import * as m from 'framer-motion/m';
import { MenuIcon, CloseIcon, GitHubIcon, LinkedInIcon, EmailOutlinedIcon } from './icons';
import { personalInfo } from '../data/portfolio';
import { useLiquidGlass } from '../lib/useLiquidGlass';
import profilePic from '../assets/profile.webp';
import './Navbar.css';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [active, setActive] = useState(null);
  const [hovered, setHovered] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const barRef = useRef(null);
  const mapRef = useRef(null);
  const linksRef = useRef(null);
  const dropRef = useRef(null);
  useLiquidGlass(barRef, mapRef);

  // The section crossing the middle of the screen is the current one
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        const href = `#${e.target.id}`;
        if (e.isIntersecting) setActive(href);
        else setActive((prev) => (prev === href ? null : prev));
      }),
      { rootMargin: '-45% 0px -54% 0px' },
    );
    navLinks.forEach(({ href }) => {
      const section = document.querySelector(href);
      if (section) io.observe(section);
    });
    return () => io.disconnect();
  }, []);

  // One drop of glass slides between the links instead of each lighting up on its own
  useEffect(() => {
    const drop = dropRef.current;
    const place = () => {
      const link = linksRef.current.querySelector(`[href="${hovered ?? active}"]`);
      drop.style.opacity = link ? 1 : 0;
      if (!link) return;
      drop.style.width = `${link.offsetWidth}px`;
      drop.style.transform = `translateX(${link.offsetLeft}px)`;
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(linksRef.current);
    return () => ro.disconnect();
  }, [active, hovered]);

  // The highlight on the glass follows the pointer
  const onPointerMove = (e) => {
    const box = barRef.current.getBoundingClientRect();
    barRef.current.style.setProperty('--light-x', `${e.clientX - box.left}px`);
  };

  // Lock page scroll and allow Escape to close while the drawer is open
  useEffect(() => {
    if (!mobileOpen) return undefined;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  // Close the drawer if the viewport grows past the mobile breakpoint
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1025px)');
    const onChange = (e) => e.matches && setMobileOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const handleNavClick = useCallback((e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', href);
    }
    setMobileOpen(false);
  }, []);

  return (
    <>
      <svg className="navbar__filter" width="0" height="0" aria-hidden="true">
        <filter id="glass-lens" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feImage ref={mapRef} x="0" y="0" result="lens" preserveAspectRatio="none" />
          <feDisplacementMap in="SourceGraphic" in2="lens" scale="56" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      <header className="navbar">
        <nav className="navbar__bar glass" aria-label="Primary" ref={barRef} onPointerMove={onPointerMove}>
          <a href="#home" className="navbar__logo" onClick={(e) => handleNavClick(e, '#home')} aria-label="Back to top">
            <img src={profilePic} alt="" width="36" height="36" decoding="async" />
            <span className="navbar__descriptor">
              <span>Software Engineer</span>
              <span>AI &amp; Full-Stack</span>
            </span>
          </a>

          <div className="navbar__links" ref={linksRef} onPointerLeave={() => setHovered(null)}>
            <span className="navbar__drop" ref={dropRef} aria-hidden="true" />
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`navbar__link${active === link.href ? ' navbar__link--on' : ''}`}
                aria-current={active === link.href ? 'true' : undefined}
                onPointerEnter={() => setHovered(link.href)}
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.label}
              </a>
            ))}
          </div>

          <a href="#contact" className="navbar__cta" onClick={(e) => handleNavClick(e, '#contact')}>
            Get in touch
          </a>

          <button
            type="button"
            className="navbar__toggle"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <m.div
            key="scrim"
            className="mobile-scrim"
            onClick={() => setMobileOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />
        )}
        {mobileOpen && (
          <m.div
            key="menu"
            id="mobile-menu"
            className="mobile-menu glass"
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav className="mobile-menu__links" aria-label="Mobile">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="mobile-menu__link"
                  aria-current={active === link.href ? 'true' : undefined}
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mobile-menu__social">
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
                <GitHubIcon size={20} />
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
                <LinkedInIcon size={20} />
              </a>
              <a href={`mailto:${personalInfo.email}`} aria-label="Send an email">
                <EmailOutlinedIcon size={20} />
              </a>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
