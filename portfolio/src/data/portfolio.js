import fintraxaLogo from '../assets/products/fintraxa.webp';
import nirkhLogo from '../assets/products/nirkh.svg';
import pobboLogo from '../assets/products/pobbo-and-pals.svg';
import thryvenaLogo from '../assets/products/thryvena.svg';
import vornexLogo from '../assets/products/vornex.webp';
import whyslyLogo from '../assets/products/whysly.webp';

// Single source of truth for the site's text. Every figure comes from the CV, the project's README or its live site.

export const personalInfo = {
  email: 'msarwar.bese23seecs@seecs.edu.pk',
  linkedin: 'https://www.linkedin.com/in/muhammadsohaibsarwar/',
  github: 'https://github.com/Sohaib-Sarwar',
  resume: 'https://drive.google.com/file/d/1DwgG2PXgfY46R5xKqMwTE8Lnv0sw0_iL/view',
  philosophy: 'Code you can trust.',
};

export const heroProof = [
  { value: '1.5+', label: 'Years experience' },
  { value: '8', label: 'Products built' },
  { value: '1,000+', label: 'Daily orders' },
];

const covers = import.meta.glob('../assets/covers/*.webp', { eager: true, import: 'default' });
export const cover = (id) => covers[`../assets/covers/${id}.webp`];

// line: what it is. about: what it does, in two sentences. facts: the numbers that matter.
export const products = [
  {
    id: 'whysly',
    title: 'Whysly',
    logo: whyslyLogo,
    line: 'AI meeting assistant for Windows',
    about: 'Transcribes and translates live calls, suggests replies based on your brief, and writes the meeting notes. Sensitive data is masked on the device.',
    facts: [
      { value: '13', label: 'languages translated live' },
      { value: '0', label: 'servers store your notes' },
    ],
    links: [
      { label: 'Website', url: 'https://whysly.vercel.app' },
      { label: 'Demo video', url: 'https://whysly.vercel.app/demo/whysly-demo.mp4' },
      { label: 'Source', url: 'https://github.com/Sohaib-Sarwar/whysly-2.0' },
    ],
  },
  {
    id: 'fintraxa',
    title: 'Fintraxa',
    logo: fintraxaLogo,
    line: 'AI money copilot for investors in Pakistan',
    about: 'Brings shares, mutual funds, dividends, tax and spending into one ledger. Every figure is calculated exactly, then explained by AI.',
    facts: [
      { value: '1,350+', label: 'stocks and funds tracked' },
      { value: '350+', label: 'tests guard every figure' },
    ],
    links: [
      { label: 'Live app', url: 'https://fintraxa.vercel.app' },
      { label: 'Source', url: 'https://github.com/Sohaib-Sarwar/Fintraxa' },
    ],
  },
  {
    id: 'pobbo-and-pals',
    title: 'Pobbo & Pals',
    logo: pobboLogo,
    line: 'Talking 3D cartoon friends for children',
    about: 'Three original characters listen and answer aloud with moving lips, powered by an open-source language model. Every sentence is safety-checked before it is spoken.',
    facts: [
      { value: '0.77 s', label: 'to start a reply' },
      { value: '76/76', label: 'hard safety prompts passed' },
    ],
    links: [
      { label: 'Live app', url: 'https://pobbo-and-pals.vercel.app' },
      { label: 'Demo video', url: 'https://pobbo-and-pals.vercel.app/film' },
      { label: 'Source', url: 'https://github.com/Sohaib-Sarwar/pobbo-and-pals' },
    ],
  },
  {
    id: 'vornex',
    title: 'Vornex',
    logo: vornexLogo,
    line: 'Self-custody crypto wallet for sending money home',
    about: 'Brings Bitcoin, Ethereum, Tron, Solana, Base and BNB Chain into one Android wallet, with a Solidity escrow contract and Uniswap swaps. Designed and built solo, on public test networks.',
    facts: [
      { value: '6', label: 'blockchains in one wallet' },
      { value: '<3 s', label: 'to unlock, down from 15 s' },
    ],
    links: [
      { label: 'Website', url: 'https://vornex-wallet.vercel.app' },
      { label: 'Demo video', url: 'https://vornex-wallet.vercel.app/#demo' },
      { label: 'Android app', url: 'https://vornex-wallet.vercel.app/download' },
      { label: 'Source', url: 'https://github.com/Sohaib-Sarwar/vornex' },
    ],
  },
  {
    id: 'nirkh',
    title: 'Nirkh',
    logo: nirkhLogo,
    line: "Pakistan's market prices, open to all",
    about: 'Closing prices for every listing on the stock exchange and daily prices for mutual funds, on a fast website and a free JSON API. It also powers Fintraxa.',
    facts: [
      { value: '1,350+', label: 'stocks and funds covered' },
      { value: 'Free', label: 'API, no key or sign-up' },
    ],
    links: [
      { label: 'Website', url: 'https://nirkh.vercel.app' },
      { label: 'API', url: 'https://nirkh.vercel.app/#/api' },
      { label: 'Source', url: 'https://github.com/Sohaib-Sarwar/Nirkh' },
    ],
  },
  {
    id: 'thryvena',
    title: 'Thryvena',
    logo: thryvenaLogo,
    line: 'AI speech practice for children, in development',
    about: 'A guided companion for families in the US, planned as a subscription to make regular practice affordable. The product site is live.',
    facts: [{ value: '$500+', label: 'a US session can cost, the price it aims to cut' }],
    links: [{ label: 'Product site', url: 'https://qa.thryvena.com/' }],
  },
];

// Client work is under NDA: outcomes only
export const clients = [
  {
    id: 'ez-oms',
    title: 'EZ OMS',
    line: 'Order management for EZ on the Earth',
    about: 'Runs the full order lifecycle, from receiving to fulfillment, with NetSuite integration and access control for 8 roles.',
    facts: [
      { value: '1,000+', label: 'orders automated a day' },
      { value: '88%', label: 'more engagement' },
      { value: '45%', label: 'less manual work' },
    ],
  },
  {
    id: 'greenloop',
    title: 'Greenloop',
    line: 'Recycling operations for Lighting Resources Inc.',
    about: 'Brings invoice tracking, complaints and branch messaging into one system. AI-assisted billing with human approval is being added.',
    facts: [
      { value: '9+', label: 'US branches on one system' },
      { value: '87%', label: 'higher productivity' },
      { value: '55%', label: 'less admin work' },
    ],
  },
];

export const roles = [
  {
    role: 'Software Engineer',
    period: 'Jan 2026 to Present',
    impact: [
      { value: '2', label: 'platforms owned end to end' },
      // TODO: confirm metric (15+ releases)
      { value: '15+', label: 'production releases led' },
      { value: '1,000+', label: 'daily orders automated' },
    ],
  },
  {
    role: 'Junior Software Engineer',
    period: 'Sep 2025 to Dec 2025',
    // TODO: confirm metric (30%)
    impact: [{ value: '30%', label: 'cut from API response time' }],
  },
  {
    role: 'Software Engineering Intern',
    period: 'Jun 2025 to Aug 2025',
    // TODO: confirm metrics (6 weeks, 40%)
    impact: [
      { value: '6 weeks', label: 'to ship React to production' },
      { value: '40%', label: 'faster intern onboarding' },
    ],
  },
];

const icons = import.meta.glob('../assets/skills/*.svg', { eager: true, import: 'default' });
// The third value makes a dark logo readable on black: 1 inverts it, 2 turns it white
export const stack = [
  ['TypeScript', 'typescript'], ['Python', 'python'], ['React', 'react'], ['Next.js', 'nextjs', 1],
  ['Node.js', 'nodejs'], ['Express', 'express', 1], ['Django', 'django', 2], ['FastAPI', 'fastapi'],
  ['PostgreSQL', 'postgresql'], ['MongoDB', 'mongodb'], ['Supabase', 'supabase'], ['Docker', 'docker'],
  ['Google Cloud', 'googlecloud'], ['three.js', 'threejs', 1], ['TensorFlow', 'tensorflow'], ['Playwright', 'playwright'],
].map(([name, id, invert]) => ({ name, invert, icon: icons[`../assets/skills/${id}.svg`] }));

const badges = import.meta.glob('../assets/badges/*.webp', { eager: true, import: 'default' });
export const certs = [
  {
    badge: 'run',
    name: 'Cloud Run',
    title: 'Develop Serverless Applications on Cloud Run',
    url: 'https://www.credly.com/badges/8a927cac-5cf0-4b83-8a37-a022872bd5ff/linked_in_profile',
  },
  {
    badge: 'storage',
    name: 'Cloud Storage',
    title: 'Implement Cloud Storage and Data Protection Solutions',
    url: 'https://www.credly.com/badges/4068a7c7-0a3d-4c46-86db-a76fb6929186/linked_in_profile',
  },
  {
    badge: 'compute',
    name: 'Compute Engine',
    title: 'The Basics of Google Cloud Compute',
    url: 'https://www.credly.com/badges/456c6380-4071-46e8-8b4c-3d5ff0cf3acf/linked_in_profile',
  },
].map((c) => ({ ...c, image: badges[`../assets/badges/${c.badge}.webp`] }));
