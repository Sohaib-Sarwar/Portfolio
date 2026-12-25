/* Facts come from the live site's data file; only the wording that changes in the redesign is here. */
import { experience, projects, certifications } from '../../src/data/portfolio';

const byGroup = (group) => projects.filter((p) => p.group === group);

/* One line, then the two numbers that matter. Every figure is in the project's own README or live site. */
const words = {
  whysly: ['Writes your meeting notes while you talk.', ['13', 'languages translated live'], ['0', 'servers store your notes']],
  fintraxa: ['Shows where your money is, explained by AI.', ['1,340+', 'stocks and funds tracked'], ['350+', 'tests guard every figure']],
  'pobbo-and-pals': ['3D cartoon friends that listen and talk back.', ['0.77 s', 'to start a reply'], ['76/76', 'hard safety prompts passed']],
  'psx-mufap': ['Pakistan market data for any app.', ['990+', 'stocks and funds served'], ['<50 ms', 'per cached request']],
  thryvena: ['AI speech practice for children, in development.', ['$500+', 'a US session can cost, the price it aims to cut']],
  'ez-oms': ['Order management for EZ on the Earth', ['1,000+', 'orders automated a day'], ['88%', 'more engagement'], ['45%', 'less manual work']],
  greenloop: ['Recycling operations for Lighting Resources Inc.', ['9+', 'US branches on one system'], ['87%', 'higher productivity'], ['55%', 'less admin work']],
};
const KIND = { whysly: 'AI meeting notes', fintraxa: 'Personal finance', 'pobbo-and-pals': 'Talking 3D friends', 'psx-mufap': 'Market data API', thryvena: 'Speech AI in progress', 'ez-oms': 'Order management', greenloop: 'Recycling operations' };
const withWords = (p) => {
  const [line, ...facts] = words[p.id];
  return { ...p, kind: KIND[p.id], line, facts: facts.map(([value, label]) => ({ value, label })) };
};
export const products = byGroup('featured').map(withWords);
export const clients = byGroup('client').map(withWords);
const SHORT = { 'enterprise platforms owned end to end': 'platforms owned end to end', 'less onboarding time for interns': 'faster intern onboarding' };
export const roles = experience.map((r) => ({ ...r, impact: r.impact.map((f) => ({ ...f, label: SHORT[f.label] ?? f.label })) }));

export const proof = [
  { value: '1.5+', label: 'years' },
  { value: '7', label: 'products' },
  { value: '1,000+', label: 'daily orders' },
];

export const posterProof = [
  { value: '1.5+', label: 'Years experience' },
  { value: '7', label: 'Products built' },
  { value: '1,000+', label: 'Daily orders' },
];
export const process = [
  ['search', 'Discover', 'Goals, users and what must work first.'],
  ['pen', 'Plan', 'Data, screens and the simplest design.'],
  ['code', 'Build', 'Clean code, in small steps.'],
  ['check', 'Test', 'Automated checks on what matters.'],
  ['send', 'Release', 'Ship it, watch it, improve it.'],
];

const covers = import.meta.glob('./covers/*.webp', { eager: true, import: 'default' });
export const cover = (id) => covers[`./covers/${id}.webp`];

const logos = import.meta.glob('./logos/*.svg', { eager: true, import: 'default' });
export const stack = [
  ['TypeScript', 'typescript'], ['Python', 'python'], ['React', 'react'], ['Next.js', 'nextjs', 1],
  ['Node.js', 'nodejs'], ['Express', 'express', 1], ['Django', 'django', 2], ['FastAPI', 'fastapi'],
  ['PostgreSQL', 'postgresql'], ['MongoDB', 'mongodb'], ['Supabase', 'supabase'], ['Docker', 'docker'],
  ['Google Cloud', 'googlecloud'], ['three.js', 'threejs', 1], ['TensorFlow', 'tensorflow'], ['Playwright', 'playwright'],
].map(([name, id, invert]) => ({ name, invert, icon: logos[`./logos/${id}.svg`] }));

const badges = import.meta.glob('./badges/*.webp', { eager: true, import: 'default' });
export const certs = [
  { badge: 'run', name: 'Cloud Run' },
  { badge: 'storage', name: 'Cloud Storage' },
  { badge: 'compute', name: 'Compute Engine' },
].map((c, i) => ({ ...c, image: badges[`./badges/${c.badge}.webp`], title: certifications[i].title, url: certifications[i].url }));
