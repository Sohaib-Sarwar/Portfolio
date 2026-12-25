import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import Studio from './Studio.jsx';
import '../../src/components/Clock.css';
import './studio.css';

const root = document.getElementById('root');
const app = <StrictMode><Studio /></StrictMode>;
// The built page already holds its HTML, so React only attaches to it
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
