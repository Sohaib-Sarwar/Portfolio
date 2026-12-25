import { clients, cover, products } from '../data/portfolio';
import { Facts, Links, Out, Title } from './ui';

const Cover = ({ id }) => <img src={cover(id)} width="1600" height="900" alt="" loading="lazy" />;

export const Products = () => (
  <>
    <Title>Selected products</Title>
    <div className="rows">
      {products.map((p) => (
        <article key={p.id}>
          <Out className="cover" href={p.links[0].url} aria-label={`Open ${p.title}`}><Cover id={p.id} /></Out>
          <div><header><img src={p.logo} width="64" height="64" alt="" /><h3>{p.title}</h3></header><p className="line">{p.line}</p><p className="about">{p.about}</p><Facts items={p.facts} /><Links links={p.links} /></div>
        </article>
      ))}
    </div>
  </>
);

export const Clients = () => (
  <>
    <Title>Platforms for US clients</Title>
    <div className="grid2">
      {clients.map((c) => <article key={c.id}><div className="cover"><Cover id={c.id} /></div><h3>{c.title}</h3><p className="line">{c.line}</p><p className="about">{c.about}</p><Facts items={c.facts} /></article>)}
    </div>
  </>
);
