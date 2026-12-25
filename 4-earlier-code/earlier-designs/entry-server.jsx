import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import Studio from './src/Studio.jsx';

export const render = () => renderToString(<StrictMode><Studio /></StrictMode>);
