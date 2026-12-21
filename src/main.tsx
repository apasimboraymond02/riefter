import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';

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
import './styles/ready-made.css';
import './styles/forms.css';
import './styles/pages.css';
import './styles/responsive.css';

import { App } from './App';

const container = document.getElementById('root')!;
const isPrerendered = container.hasChildNodes();
const app = (
  <StrictMode>
    <App hydrateCart={isPrerendered} />
  </StrictMode>
);

if (isPrerendered) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
