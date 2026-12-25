import { useEffect, useRef, useState } from 'react';
import { personalInfo as me } from '../../src/data/portfolio';
import { Out } from './ui';

const LINKS = [['Home', '#top', ['hero']], ['Work', '#products', ['products', 'clients']], ['Experience', '#experience', ['experience', 'quote']], ['Skills', '#skills', ['skills', 'certs', 'time']], ['Contact', '#contact', ['contact']]];

const useCurrent = () => {
  const [here, setHere] = useState('hero');
  useEffect(() => {
    const seen = () => {
      const line = window.innerHeight * 0.45;
      const all = [...document.querySelectorAll('main > section:not(#hero)')];
      setHere(all.findLast((s) => s.getBoundingClientRect().top <= line)?.id ?? 'hero');
    };
    seen();
    window.addEventListener('scroll', seen, { passive: true });
    return () => window.removeEventListener('scroll', seen);
  }, []);
  return here;
};

/* Links with one marker that slides to the current section */
const Links = ({ links, current, className }) => {
  const ref = useRef(null);
  useEffect(() => {
    const place = () => {
      const a = ref.current.children[current + 1];
      ref.current.style.setProperty('--at', `${a.offsetLeft}px`);
      ref.current.style.setProperty('--size', `${a.offsetWidth}px`);
    };
    place();
    document.fonts.ready.then(() => ref.current && place());
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [current, links.length]);
  return (
    <nav aria-label="Main" className={className} ref={ref}>
      <i />
      {links.map(([label, href], i) => <a key={href} href={href} aria-current={i === current ? 'true' : undefined}>{label}</a>)}
    </nav>
  );
};

const Menu = ({ links, current }) => {
  const ref = useRef(null);
  const close = () => ref.current.close();
  return (
    <>
      <button type="button" className="menu-btn" onClick={() => ref.current.showModal()}>Menu<i /></button>
      <dialog ref={ref} className="menu" aria-label="Menu">
        <button type="button" className="menu-btn" onClick={close}>Close<i /></button>
        <nav aria-label="Menu">{links.map(([label, href], i) => <a key={href} href={href} onClick={close} aria-current={i === current ? 'true' : undefined} style={{ '--i': i }}>{label}</a>)}</nav>
        <div><a href={`mailto:${me.email}`}>Email</a><Out href={me.linkedin}>LinkedIn</Out><Out href={me.github}>GitHub</Out><Out href={me.resume}>Résumé</Out></div>
      </dialog>
    </>
  );
};

export default function Nav({ sections }) {
  const here = useCurrent();
  const links = LINKS.filter(([, href]) => href === '#top' || sections.includes(href.slice(1)));
  const current = Math.max(0, links.findIndex(([, , ids]) => ids.includes(here)));
  return <header className="nav"><Links links={links} current={current} className="pill" /><Menu links={links} current={current} /></header>;
}
