import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/instrument-sans';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource/anton';
import '@fontsource/instrument-serif/400-italic.css';
import App from './App.tsx';
import './index.css';

// Used by `npm run dev` only. The build prerenders App to plain HTML and drops this script.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
