import { certs, stack } from '../data/portfolio';
import { Out, Title } from './ui';

export const Skills = () => (
  <>
    <Title>Skills</Title>
    <ul className="tools">
      {stack.map((t) => <li key={t.name}><img src={t.icon} width="40" height="40" alt="" className={['', 'invert', 'white-logo'][t.invert ?? 0]} />{t.name}</li>)}
    </ul>
  </>
);
export const Certs = () => (
  <>
    <Title>Google Cloud certified</Title>
    <div className="badges">
      {certs.map((c) => <Out key={c.badge} href={c.url} aria-label={`${c.title}: verify on Credly`}><span><img src={c.image} width="400" height="400" alt={`Badge: ${c.title}`} /></span><b>{c.name}</b><em>Verify on Credly</em></Out>)}
    </div>
  </>
);
