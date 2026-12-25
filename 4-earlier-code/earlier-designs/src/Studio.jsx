import { createElement, useState, useSyncExternalStore } from 'react';
import Clock from '../../src/components/Clock';
import { personalInfo as me } from '../../src/data/portfolio';
import { formatTime, HOME, PLACES, useDisplayedTime } from '../../src/lib/worldTime';
import Contact from './Contact';
import Globe from './Globe';
import Hero from './Hero';
import Nav from './Nav';
import { PosterBand, PosterContact, PosterHero, PosterProjects } from './Poster';
import { certs, clients, cover, products, roles, stack } from './content';
import { Facts, Links, Out, Title } from './ui';

const Cover = ({ id }) => <img src={cover(id)} width="1600" height="900" alt="" loading="lazy" />;

const Products = () => (
  <>
    <Title>Selected products</Title>
    <div className="rows">
      {products.map((p) => (
        <article key={p.id}>
          <Out className="cover" href={p.links[0].url} aria-label={`Open ${p.title}`}><Cover id={p.id} /></Out>
          <div><header><img src={p.logo} width="64" height="64" alt="" /><h3>{p.title.replace(' Microservice', '')}</h3></header><p>{p.line}</p><Facts items={p.facts} /><Links links={p.links} /></div>
        </article>
      ))}
    </div>
  </>
);
const Clients = () => (
  <>
    <Title>Platforms for US clients</Title>
    <div className="grid2">
      {clients.map((c) => <article key={c.id}><div className="cover"><Cover id={c.id} /></div><h3>{c.title}</h3><p>{c.line}</p><Facts items={c.facts} /></article>)}
    </div>
  </>
);

const SPAN = [[8, 20], [4, 8], [1, 4]];
const Experience = () => (
  <>
    <Title side={<span className="aside">99 Technologies, Islamabad</span>}>Promoted twice in seven months</Title>
    <ol className="bars">
      {roles.map((r, i) => (
        <li key={r.role}>
          <div className="bars__bar" style={{ '--from': SPAN[i][0], '--to': SPAN[i][1] }}><b>{r.role}</b><span>{r.period.replace('–', 'to')}</span></div>
          <div className="bars__info" style={{ '--from': SPAN[i][0] }}><Facts items={r.impact} /></div>
        </li>
      )).reverse()}
    </ol>
  </>
);

const Quote = () => (
  <blockquote className="quote"><p>{me.philosophy}</p><span className="script">Sohaib</span></blockquote>
);

const Skills = () => (
  <>
    <Title>Skills</Title>
    <ul className="tools">
      {stack.map((t) => <li key={t.name}><img src={t.icon} width="40" height="40" alt="" className={['', 'invert', 'white-logo'][t.invert ?? 0]} />{t.name}</li>)}
    </ul>
  </>
);
const Certs = () => (
  <>
    <Title>Google Cloud certified</Title>
    <div className="badges">
      {certs.map((c) => <Out key={c.badge} href={c.url} aria-label={`${c.title}: verify on Credly`}><span><img src={c.image} width="400" height="400" alt={`Badge: ${c.title}`} /></span><b>{c.name}</b><em>Verify on Credly</em></Out>)}
    </div>
  </>
);
const useCity = () => {
  const [pick, setPick] = useState({ place: HOME, key: 0 });
  return { pick, choose: (place) => setPick((p) => ({ place, key: p.key + 1 })), time: useDisplayedTime() };
};
const Cities = ({ pick, choose, time }) => (
  <div className="cities">
    {PLACES.map((p) => <button key={p.code} type="button" aria-pressed={p === pick.place} onClick={() => choose(p)}><span>{p.city}</span><b>{time ? formatTime(time, p.tz) : ''}</b></button>)}
  </div>
);
const Time = () => {
  const city = useCity();
  return (
    <>
      <Title>Working across time zones</Title>
      <div className="dials"><div className="dial dial--clock"><Clock place={city.pick.place} /></div><div className="dial"><Globe place={city.pick.place} focusKey={city.pick.key} /></div></div>
      <Cities {...city} />
    </>
  );
};
const DESIGNS = {
  poster: ['Poster', [['hero', PosterHero], ['products', PosterProjects], ['experience', PosterBand], ['contact', PosterContact]]],
  tall: ['Name, tall letters', null],
  classic: ['Name, normal letters', null],
};
DESIGNS.tall[1] = DESIGNS.classic[1] = [
  ['hero', Hero], ['products', Products], ['clients', Clients], ['experience', Experience], ['quote', Quote],
  ['skills', Skills], ['certs', Certs], ['time', Time], ['contact', Contact],
];

/* Demo only: remembers which design is being compared */
const KEY = 'redesign-design';
const listeners = new Set();
const store = {
  subscribe: (f) => { listeners.add(f); return () => listeners.delete(f); },
  read: () => { const id = new URLSearchParams(window.location.search).get('design') ?? localStorage.getItem(KEY); return DESIGNS[id] ? id : 'poster'; },
  write: (id) => { localStorage.setItem(KEY, id); window.history.replaceState(null, '', window.location.pathname); listeners.forEach((f) => f()); },
};

export default function Studio() {
  const design = useSyncExternalStore(store.subscribe, store.read, () => 'poster');
  const [open, setOpen] = useState(false);
  const sections = DESIGNS[design][1];
  return (
    <div className={`site site--${design}`} key={design}>
      <Nav sections={sections.map(([id]) => id)} />
      <main>{sections.map(([id, view]) => <section key={id} id={id}>{createElement(view)}</section>)}</main>
      <footer>Muhammad Sohaib Sarwar, Islamabad</footer>
      <div className="options">
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>Options</button>
        {open && <div>{Object.entries(DESIGNS).map(([id, [name]]) => <button key={id} type="button" aria-pressed={design === id} onClick={() => { store.write(id); window.scrollTo({ top: 0, behavior: 'instant' }); }}>{name}</button>)}</div>}
      </div>
    </div>
  );
}
