import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppShell } from './App';
import { buildHeadTags, getRouteSeo } from './lib/seo';

/**
 * Render one route to static HTML. Used by scripts/prerender.mjs at build time.
 */
export function render(url: string) {
  const seo = getRouteSeo(url);
  const html = renderToString(
    <StaticRouter location={url}>
      <AppShell />
    </StaticRouter>,
  );
  return { html, head: buildHeadTags(seo) };
}

export {
  buildHeadTags,
  buildRobots,
  buildSitemap,
  getRouteSeo,
  getSiteUrl,
  getSitemapPaths,
} from './lib/seo';
