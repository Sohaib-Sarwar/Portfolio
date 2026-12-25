import { useRef } from 'react';
import { personalInfo as me } from '../../src/data/portfolio';
import { Form, Rows } from './Contact';
import Portrait from './Portrait';
import Word from './Word';
import { certs, clients, cover, posterProof, products, process, roles, stack } from './content';
import laptop from './laptop.webp';
import { Icon, Out, Ring } from './ui';
import { useBacklight } from './useBacklight';

/* The poster design: letters behind him, his name over them, then the same blocks in the same order as the inspiration */
export function PosterHero() {
  const ref = useBacklight();
  return (
    <div className="hero poster" ref={ref}>
      <div className="poster__top"><p><b>AI products</b>Business platforms</p><p className="poster__open">Remote or hybrid<Icon name="laptop" size={22} /></p></div>
      <Word text="ENGINEER" ratio={0.42} />
      <Portrait />
      <div className="poster__name">
        <p className="script">Hello, I’m</p>
        <h1>Sohaib</h1>
        <p className="poster__role">AI &amp; full‑stack <br />engineer</p>
        <p className="poster__bio">I design, build and release AI products, and the platforms companies run on. <span>From first idea to live release, I own it all.</span></p>
        <p className="poster__world"><Icon name="globe" size={20} />Available worldwide</p>
      </div>
      <div className="poster__motto"><Ring name="code" /><p>Turning ideas<br />into working<br />AI products.</p></div>
      <dl className="poster__proof">{posterProof.map((m) => <div key={m.label}><dd>{m.value}</dd><dt>{m.label}</dt></div>)}</dl>
    </div>
  );
}

const Head = ({ children, side }) => <div className="phead"><h2>{children}</h2><i />{side}</div>;

const all = [...products, ...clients];
export const PosterProjects = () => (
  <>
    <Head side={<Out href={me.github}>GitHub<Icon name="arrow" /></Out>}>Selected projects</Head>
    <div className="pcards">
      {all.map((p, i) => {
        const link = p.links[0]?.url;
        const Tag = link ? Out : 'div';
        return (
          <Tag key={p.id} className="pcard" {...(link && { href: link })}>
            <span className="cover"><img src={cover(p.id)} width="1600" height="900" alt="" loading="lazy" /></span>
            <span className="pcard__foot"><b>{String(i + 1).padStart(2, '0')}</b>{p.logo && <img src={p.logo} width="36" height="36" alt="" loading="lazy" />}<span><strong>{p.title.replace(' Microservice', '')}</strong><em>{p.kind}</em></span>{link && <Icon name="arrow" size={24} />}</span>
          </Tag>
        );
      })}
    </div>
  </>
);

export const PosterBand = () => (
  <div className="band">
    <div className="band__about">
      <Head>Experience &amp; skills</Head>
      <h3>Experience</h3>
      {roles.map((r) => <div className="pline" key={r.role}><p><b>{r.role}</b>99 Technologies</p><span>{r.period.replace('–', 'to')}</span></div>)}
      <div className="pline"><p><b>Google Cloud certified</b>{certs.map((c) => <Out key={c.badge} href={c.url} aria-label={`${c.title}: verify on Credly`}>{c.name}</Out>)}</p><span>3 badges</span></div>
      <h3>Skills</h3>
      <ul className="chips">{stack.map((t) => <li key={t.name}><img src={t.icon} width="18" height="18" alt="" loading="lazy" className={['', 'invert', 'white-logo'][t.invert ?? 0]} />{t.name}</li>)}</ul>
    </div>
    <div className="band__process">
      <Head>Work process</Head>
      <ol>{process.map(([icon, name, line], i) => <li key={name}><b>0{i + 1}</b><Ring name={icon} /><p><strong>{name}</strong>{line}</p></li>)}</ol>
    </div>
    <blockquote className="band__quote">
      <svg width="46" height="36" viewBox="0 0 46 36" fill="currentColor" aria-hidden="true"><path d="M0 36V20C0 8 6 1 18 0v8c-5 1-8 4-8 9h8v19zM26 36V20C26 8 32 1 44 0v8c-5 1-8 4-8 9h8v19z" /></svg>
      <p>{me.philosophy}</p>
      <span className="script">Sohaib</span>
      <a href="#contact">Let’s build something<br />great together.</a>
    </blockquote>
  </div>
);

export function PosterContact() {
  const ref = useRef(null);
  return (
    <div className="pend">
      <div>
        <h2>Let’s work<br />together</h2>
        <p>Open to new roles and projects. Tell me what you need built.</p>
        <button type="button" className="pend__write" onClick={() => ref.current.showModal()}><Ring name="arrow" />Write me a message</button>
      </div>
      <Rows />
      <img className="pend__laptop" src={laptop} width="1100" height="720" alt="" loading="lazy" />
      <dialog ref={ref} className="write" aria-label="Write me a message">
        <button type="button" className="menu-btn" onClick={() => ref.current.close()}>Close<i /></button>
        <h2>Write me a message</h2>
        <Form />
      </dialog>
    </div>
  );
}
