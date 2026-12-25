import pobboImg from '../assets/projects/pobbo-and-pals.webp';
import whyslyImg from '../assets/projects/whysly.webp';
import fintraxaImg from '../assets/projects/fintraxa.webp';
import psxImg from '../assets/projects/psx-mufap.webp';
import thryvenaImg from '../assets/projects/thryvena.webp';
import pobboLogo from '../assets/logos/pobbo-and-pals.svg';
import whyslyLogo from '../assets/logos/whysly.webp';
import fintraxaLogo from '../assets/logos/fintraxa.webp';
import psxLogo from '../assets/logos/psx-mufap.svg';
import thryvenaLogo from '../assets/logos/thryvena.svg';

// Single source of truth for site content.
// Text wrapped in **double asterisks** renders bold (see components/RichText.jsx).
// Bold only the metric or the single key term.

export const personalInfo = {
  name: 'Muhammad Sohaib Sarwar',
  firstName: 'SOHAIB',
  title: 'Software Engineer',
  headline: 'Software Engineer · AI & Full-Stack (Python · Node.js · React · Django) · DevOps · SQA',
  email: 'msarwar.bese23seecs@seecs.edu.pk',
  linkedin: 'https://www.linkedin.com/in/muhammadsohaibsarwar/',
  github: 'https://github.com/Sohaib-Sarwar',
  githubOrg: 'https://github.com/transfinancial',
  location: 'Islamabad / Rawalpindi, Pakistan',
  availability: 'Open to remote, hybrid, and on-site roles.',
  university: "NUST '27",
  // Resume hosted on Google Drive: `resume` opens the viewer, `resumeDownload` downloads the file
  resume: 'https://drive.google.com/file/d/1DwgG2PXgfY46R5xKqMwTE8Lnv0sw0_iL/view',
  resumeDownload: 'https://drive.google.com/uc?export=download&id=1DwgG2PXgfY46R5xKqMwTE8Lnv0sw0_iL',
  summary:
    'Software Engineer with 1.5+ years at 99 Technologies shipping production software for US clients, owning the full lifecycle (design, full-stack development, QA, deployment, launch) on 2 live platforms serving 9+ US business locations. Builds grounded LLM products in fintech and multilingual speech: Fintraxa and Whysly. Final-year Software Engineering student at NUST SEECS.',
  tagline: 'I ENGINEER AND BUILD SYSTEMS THAT',
  taglineHighlight: 'deliver real impact.',
  philosophy: 'Code you can trust.',
};

export const careerHighlight = '**1.5+ years** shipping production software for US clients.';

export const experience = [
  {
    role: 'Software Engineer',
    company: '99 Technologies',
    location: 'Islamabad',
    type: 'Full-time, Hybrid',
    period: 'Jan 2026 – Present',
    highlights: [
      'Own end-to-end delivery of **2 enterprise platforms** for US clients: requirements, design review, development, deployment, and post-release support.',
      'Lead client meetings and weekly demos across time zones, translating business needs into technical specs, API contracts, and estimates with **zero missed SLAs** on Jira.',
      // TODO: confirm metric (15+ releases)
      'Lead QA across releases (unit, integration, regression, black-box, white-box), shipping **15+ releases** with zero critical defects.',
      'Enforce peer code reviews, Git workflows, .env-based configuration, and planned database migrations.',
    ],
  },
  {
    role: 'Junior Software Engineer',
    company: '99 Technologies',
    location: 'Islamabad',
    type: 'Part-time',
    period: 'Sep 2025 – Dec 2025',
    highlights: [
      'Shipped production REST APIs and microservices in Node.js/Express and Django.',
      // TODO: confirm metric (30%)
      'Cut API response time by **30%** via query optimization, indexing, and connection pooling (MongoDB, PostgreSQL).',
      'Integrated ML inference into live applications through secure REST endpoints with graceful degradation.',
    ],
  },
  {
    role: 'Software Engineering Intern',
    company: '99 Technologies',
    location: 'Islamabad',
    type: 'Internship',
    period: 'Jun 2025 – Aug 2025',
    highlights: [
      // TODO: confirm metric (6 weeks)
      'Shipped responsive React.js interfaces to production within **6 weeks**.',
      // TODO: confirm metric (40%)
      'Authored documentation and tooling that cut intern onboarding ramp by **40%**.',
    ],
  },
];

export const education = {
  degree: 'Bachelor of Engineering in Software Engineering',
  institution: 'NUST SEECS, Islamabad',
  period: '2023 – 2027 (expected)',
  coursework: [
    'Data Structures and Algorithms',
    'OOP',
    'Database Systems',
    'Software Engineering',
    'Operating Systems',
    'Computer Networks',
    'Information Security',
    'Artificial Intelligence',
    'HCI',
  ],
};

export const skillGroups = [
  {
    label: 'Languages',
    items: ['TypeScript', 'JavaScript (ES6+)', 'Python', 'SQL', 'C/C++', 'Bash', 'HTML5', 'CSS3'],
  },
  {
    label: 'Frontend',
    items: [
      'React 19', 'Next.js', 'React Native (learning via FYP)', 'Context API', 'Zustand',
      'TanStack Query', 'MUI', 'Bootstrap 5', 'PWA / Service Workers', 'three.js', 'Web Workers',
    ],
  },
  {
    label: 'Backend',
    items: [
      'Node.js', 'Express.js', 'Django', 'FastAPI', 'Flask',
      'REST API design', 'Microservices', 'Swagger / OpenAPI',
    ],
  },
  {
    label: 'Databases',
    items: [
      'PostgreSQL', 'MySQL', 'MongoDB', 'Supabase', 'SQLAlchemy / Django ORM',
      'Schema design', 'Indexing', 'Migrations',
    ],
  },
  {
    label: 'DevOps',
    items: [
      'Docker (multi-stage)', 'Nginx', 'Gunicorn', 'GitHub Actions CI/CD',
      'Google Cloud Run', 'Railway', 'Vercel', 'Linux',
    ],
  },
  {
    label: 'QA',
    items: [
      'Unit testing', 'Integration testing', 'Regression testing', 'Black-box and white-box testing',
      'TDD', 'pytest', 'Vitest', 'Playwright', 'Postman', 'Code review',
    ],
  },
  {
    label: 'Security',
    items: [
      'RBAC', 'JWT', 'bcrypt', 'AES / Fernet encryption', 'Row-Level Security',
      'Input validation', 'Least privilege',
    ],
  },
  {
    label: 'AI',
    items: [
      'Google Gemini API', 'RAG over computed facts', 'Structured output (JSON schema)', 'Grounding checks',
      'Multilingual NLP (Urdu, Hindi)', 'Vision extraction', 'On-device speech AI', 'TensorFlow / Keras', 'Agentic workflows (in progress)',
    ],
  },
];

// Flat list rendered by the Skills section pills
export const skillsList = [
  'JavaScript', 'TypeScript', 'React.js', 'Node.js', 'Express.js',
  'Python', 'Flask', 'FastAPI', 'MongoDB', 'MySQL',
  'Docker', 'Google Cloud', 'Git', 'GitHub', 'Vite',
  'Material-UI', 'HTML5', 'CSS3', 'C/C++', 'GraphQL',
  'Linux', 'Nginx', 'Vercel', 'Chart.js', 'three.js',
  'Web Workers', 'Vitest', 'Playwright', 'On-device speech AI',
];

// Project groups, in display order. `layout` picks the card style in Projects.jsx.
export const workGroups = [
  {
    id: 'featured',
    label: 'Featured',
    title: 'Products in production',
    description: 'AI and fintech products I designed, built and shipped end to end.',
    layout: 'feature',
  },
  {
    id: 'client',
    label: 'Client work',
    title: 'Platforms for US clients',
    description: 'Under NDA, built at 99 Technologies. Stack and outcomes only.',
    layout: 'tile',
  },
  {
    id: 'more',
    label: 'More',
    title: 'Other projects',
    description: 'Academic, team and earlier builds.',
    layout: 'row',
  },
];

// Copy rules: one tagline, one summary sentence, three metrics, a short stack.
// Detail lives in the README behind each Source link.
export const projects = [
  {
    id: 'pobbo-and-pals',
    logo: pobboLogo,
    group: 'featured',
    title: 'Pobbo & Pals',
    tagline: 'Talking 3D cartoon friends for children',
    status: 'Live',
    image: pobboImg,
    imageAlt: 'Pobbo & Pals home screen: Ziggy, Pobbo and Snoozle above the Story, Talk and Copy me buttons',
    summary:
      'An open-source LLM becomes three original characters that listen, answer out loud with moving lips and feelings, and have every sentence safety-checked before it is spoken.',
    metrics: [
      { value: '76/76', label: 'Hard safety prompts passed' },
      { value: '0.77 s', label: 'Median to first sentence' },
      { value: '207', label: 'Unit tests' },
    ],
    stack: ['Next.js', 'TypeScript', 'three.js', 'Qwen 3.8', 'Web Workers'],
    links: [
      { type: 'live', label: 'Live app', url: 'https://pobbo-and-pals.vercel.app' },
      { type: 'demo', label: 'Demo video', url: 'https://pobbo-and-pals.vercel.app/film' },
      { type: 'repo', label: 'Source', url: 'https://github.com/Sohaib-Sarwar/pobbo-and-pals' },
    ],
  },
  {
    id: 'whysly',
    logo: whyslyLogo,
    group: 'featured',
    title: 'Whysly',
    tagline: 'AI meeting assistant for Windows',
    status: 'Live · v1.0',
    image: whyslyImg,
    imageAlt: 'Whysly beside a video call, translating a German question and suggesting a reply',
    summary:
      'Transcribes and translates calls live in 13 languages, suggests replies grounded in a brief, and writes notes with sensitive data masked on the device.',
    metrics: [
      { value: '13', label: 'Languages, incl. Urdu' },
      { value: '3', label: 'Model fallback tiers' },
      { value: '0', label: 'Servers. Notes stay local' },
    ],
    stack: ['Electron', 'Node.js', 'Google Gemini', 'Next.js', 'GitHub Actions'],
    links: [
      { type: 'live', label: 'Website', url: 'https://whysly.vercel.app' },
      { type: 'demo', label: 'Demo video', url: 'https://whysly.vercel.app/demo/whysly-demo.mp4' },
      { type: 'repo', label: 'Source', url: 'https://github.com/Sohaib-Sarwar/whysly-2.0' },
    ],
  },
  {
    id: 'fintraxa',
    logo: fintraxaLogo,
    group: 'featured',
    title: 'Fintraxa',
    tagline: "AI money copilot for Pakistan's retail investors",
    status: 'Live',
    image: fintraxaImg,
    imageAlt: 'Fintraxa home screen with net worth, holdings chart and allocation by fund manager',
    summary:
      'PSX shares, mutual funds, dividends, tax and spending in one ledger. Engines compute every figure exactly; the AI explains them and is rejected if it invents a number.',
    metrics: [
      { value: '760', label: 'PSX instruments' },
      { value: '580+', label: 'Mutual funds' },
      { value: '350+', label: 'Automated tests' },
    ],
    stack: ['React 19', 'Supabase', 'Google Gemini', 'Expo', 'Vercel'],
    links: [
      { type: 'live', label: 'Live app', url: 'https://fintraxa.vercel.app' },
      { type: 'repo', label: 'Source', url: 'https://github.com/Sohaib-Sarwar/Fintraxa' },
    ],
  },
  {
    id: 'psx-mufap',
    logo: psxLogo,
    group: 'featured',
    title: 'PSX–MUFAP Microservice',
    tagline: 'Pakistan Finance Data API',
    status: 'Live',
    image: psxImg,
    imageAlt: 'PK Finance market data dashboard: 760 instruments, 582 mutual funds and the KSE-100',
    summary:
      'Open-source API that scrapes Pakistan mutual fund (MUFAP) and stock exchange (PSX) data and serves it through documented REST endpoints.',
    metrics: [
      { value: '990+', label: 'Instruments' },
      { value: '<50ms', label: 'Cached reads' },
      { value: '20+', label: 'Endpoints' },
    ],
    stack: ['Python 3.12', 'FastAPI', 'BeautifulSoup4', 'Pandas', 'Docker', 'Nginx'],
    links: [
      { type: 'live', label: 'Docs', url: 'https://sohaib-sarwar.github.io/PSX-MUFAP-MicroService/' },
      { type: 'repo', label: 'Source', url: 'https://github.com/transfinancial/PK-Finance-Microservices' },
    ],
  },
  {
    id: 'thryvena',
    logo: thryvenaLogo,
    group: 'featured',
    title: 'Thryvena',
    tagline: 'Final Year Project · AI-enabled autism support',
    status: 'In progress',
    image: thryvenaImg,
    imageAlt: 'Thryvena product site: guided speech practice for children',
    summary:
      'Affordable, subscription-based AI therapy companion for the US market. Supervised by 99 Technologies and NUST; research paper with Prof. Ayesha Kanwal.',
    metrics: [
      { value: '$500+', label: 'Cost of one US session' },
      { value: 'Next.js', label: 'Product site, live' },
      { value: 'ASD', label: 'Research paper' },
    ],
    stack: ['Next.js', 'React'],
    links: [{ type: 'live', label: 'Product site', url: 'https://qa.thryvena.com/' }],
  },
  {
    id: 'ez-oms',
    monogram: 'EZ',
    group: 'client',
    title: 'EZ OMS',
    tagline: 'Order management and CRM',
    nda: true,
    status: 'Live',
    client: { name: 'EZ on the Earth (US)' },
    summary: 'Full order lifecycle, from receiving to fulfillment, with NetSuite integration and RBAC across 8 roles.',
    metrics: [
      { value: '88%', label: 'Engagement lift' },
      { value: '45%', label: 'Less manual effort' },
      { value: '23', label: 'Database models' },
    ],
    stack: ['Django', 'PostgreSQL', 'MySQL', 'Nginx', 'NetSuite API'],
    links: [{ type: 'live', label: 'Client portal', url: 'https://portal.ezontheearth.com/' }],
  },
  {
    id: 'greenloop',
    monogram: 'GL',
    group: 'client',
    title: 'Greenloop',
    tagline: 'Recycling operations and invoicing',
    nda: true,
    status: 'Live',
    client: { name: 'Lighting Resources Inc. (US)', url: 'https://www.lightingresourcesinc.com/' },
    summary:
      'Invoice tracking, @mention complaints and branch messaging across 9+ US branches. Now adding agentic-AI billing with human approval.',
    metrics: [
      { value: '87%', label: 'Productivity boost' },
      { value: '55%', label: 'Less admin effort' },
      { value: '9+', label: 'US branches' },
    ],
    stack: ['Django', 'PostgreSQL', 'Bootstrap 5', 'DataTables.js'],
    links: [{ type: 'live', label: 'Live site', url: 'https://greenloop.ezontheearth.com/' }],
  },
  {
    id: 'life-dashboard',
    group: 'more',
    title: 'Life Dashboard',
    tagline: 'Tech Lead, team of 3. Six productivity modules with an AES-encrypted journal.',
    stack: ['React', 'Flask', 'MySQL', 'JWT'],
    links: [{ type: 'repo', label: 'Source', url: 'https://github.com/Sohaib-Sarwar/Life-Dashboard' }],
  },
  {
    id: 'snake-ai',
    group: 'more',
    title: 'Snake AI',
    tagline: 'Supervised learning vs. Deep Q-Network on the same neural network, compared.',
    stack: ['Python', 'TensorFlow / Keras'],
    links: [{ type: 'repo', label: 'Source', url: 'https://github.com/Sohaib-Sarwar/sanke-ai-keras' }],
  },
  {
    id: 'shipnest',
    group: 'more',
    title: 'ShipNest',
    tagline: 'Logistics platform: shipments, carriers, tracking and role-based access.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    links: [],
  },
  {
    id: 'secure-qr-vault',
    group: 'more',
    title: 'Secure QR Vault',
    tagline: 'AES-256 encrypted QR codes for wallet seed phrases, keys derived with PBKDF2.',
    stack: ['Python', 'Cryptography'],
    links: [],
  },
  {
    id: 'search-engine',
    group: 'more',
    title: 'Custom Search Engine',
    tagline: 'Crawler, inverted index and TF-IDF ranking behind a React search UI.',
    stack: ['Python', 'React'],
    links: [],
  },
];

export const certifications = [
  {
    title: 'Develop Serverless Applications on Cloud Run',
    issuer: 'Google Cloud Skills Boost',
    url: 'https://www.credly.com/badges/8a927cac-5cf0-4b83-8a37-a022872bd5ff/linked_in_profile',
  },
  {
    // Title taken from the Credly badge itself. Context.md listed this badge as
    // "Get Started with Cloud Storage". TODO: confirm which title is correct.
    title: 'Implement Cloud Storage and Data Protection Solutions',
    issuer: 'Google Cloud Skills Boost',
    url: 'https://www.credly.com/badges/4068a7c7-0a3d-4c46-86db-a76fb6929186/linked_in_profile',
  },
  {
    title: 'The Basics of Google Cloud Compute',
    issuer: 'Google Cloud Skills Boost',
    url: 'https://www.credly.com/badges/456c6380-4071-46e8-8b4c-3d5ff0cf3acf/linked_in_profile',
  },
];

export const volunteering = {
  role: 'Social Worker (Internship, Hybrid)',
  organization: 'Al Khidmat Foundation Lahore, Islamabad',
  period: 'Jun 2025 – Aug 2025',
  highlights: [
    'Organized community welfare events: food drives, health camps, and educational outreach programs',
    'Led social media marketing campaigns; coordinated event management, logistics, and volunteer teams',
    'Developed skills in public relations, fundraising, and non-profit operations',
  ],
};

export const hobbies = [
  'Open-source contribution on GitHub',
  'Competitive programming & DSA',
  'AI/ML and cloud computing exploration',
  'Tech meetups, hackathons & communities',
  'Reading: system design & architecture',
  'Sports: cricket, badminton, fitness',
];

export const languages = [
  { name: 'Urdu', level: 'Native' },
  { name: 'English', level: 'Professional Proficiency' },
  { name: 'Punjabi', level: 'Conversational' },
];

export const marqueeWords = [
  'SCALABLE', 'SECURE', 'TESTED', 'DOCUMENTED',
  'PERFORMANT', 'RELIABLE', 'ACCESSIBLE', 'MAINTAINABLE',
];
