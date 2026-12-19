import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Self-hosted fonts (bundled by Vite — no third-party font requests at runtime)
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/instrument-sans';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource/instrument-serif/400.css';

import './styles/global.css';
import './styles/hero.css';
import './styles/home.css';
import './styles/cart.css';
import './styles/store.css';
import './styles/forms.css';
import './styles/pages.css';
import './styles/responsive.css';

import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
