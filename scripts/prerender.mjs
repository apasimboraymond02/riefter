/* --------------------------------------------------------------------------
   Riefter — build-time prerender
   --------------------------------------------------------------------------
   Runs after the client build (dist/) and the SSR build (dist-ssr/).
   Renders every public route to real HTML with its own title, description,
   canonical, Open Graph/Twitter tags and JSON-LD, then writes:
     dist/<route>/index.html   one file per indexable route
     dist/checkout.html        noindex client shell for /checkout
     dist/404.html             noindex not-found page
     dist/sitemap.xml          generated from the route list
     dist/robots.txt           generated with the site URL

   The generated files in dist/ are served directly by Render (directory
   indexes resolve automatically). Unknown paths return a real 404.
   -------------------------------------------------------------------------- */

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

// 1. Load the editable runtime config (public/config.js) the same way the
//    browser does, and expose it to the SSR bundle via globalThis.
function loadRuntimeConfig() {
  const configPath = path.join(root, 'public', 'config.js');
  if (!fs.existsSync(configPath)) return {};
  const code = fs.readFileSync(configPath, 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox, { filename: configPath });
  return sandbox.window.RIEFTER_CONFIG ?? {};
}
globalThis.__RIEFTER_CONFIG__ = loadRuntimeConfig();

// 2. Import the SSR bundle built by `vite build --ssr`.
async function loadServerBundle() {
  const candidates = ['entry-server.js', 'entry-server.mjs', 'entry-server.cjs'];
  const file = candidates.map((name) => path.join(ssrDir, name)).find((candidate) => fs.existsSync(candidate));
  if (!file) {
    throw new Error(`SSR bundle not found in ${ssrDir}. Run "vite build --ssr src/entry-server.tsx --outDir dist-ssr" first.`);
  }
  return import(pathToFileURL(file).href);
}

const {
  render,
  buildHeadTags,
  getRouteSeo,
  getSitemapPaths,
  buildSitemap,
  buildRobots,
  getSiteUrl,
} = await loadServerBundle();

const templatePath = path.join(distDir, 'index.html');
if (!fs.existsSync(templatePath)) {
  throw new Error('dist/index.html not found. Run "vite build" before prerendering.');
}
const template = fs.readFileSync(templatePath, 'utf8');

const SEO_START = '<!--seo-->';
const SEO_END = '<!--/seo-->';
const ROOT_MARKER = '<div id="root"></div>';

function injectHead(html, head) {
  const start = html.indexOf(SEO_START);
  const end = start === -1 ? -1 : html.indexOf(SEO_END, start);
  if (start !== -1 && end !== -1) {
    return html.slice(0, start + SEO_START.length) + '\n    ' + head + '\n    ' + html.slice(end);
  }

  // Fallback if a future Vite version strips the HTML comment markers.
  const cleaned = html
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta\s+name="description"[^>]*>\s*/i, '')
    .replace(/<meta\s+name="robots"[^>]*>\s*/i, '')
    .replace(/<link\s+rel="canonical"[^>]*>\s*/i, '')
    .replace(/<meta\s+property="og:[^"]+"[^>]*>\s*/gi, '')
    .replace(/<meta\s+name="twitter:[^"]+"[^>]*>\s*/gi, '')
    .replace(/<script\s+type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>\s*/gi, '');
  return cleaned.replace(/<\/head>/i, `    ${head}\n  </head>`);
}

function injectBody(html, body) {
  if (!html.includes(ROOT_MARKER)) {
    throw new Error('Could not find <div id="root"></div> in the built index.html template.');
  }
  return html.replace(ROOT_MARKER, `<div id="root">${body}</div>`);
}

function routeOutputPath(routePath) {
  if (routePath === '/') return path.join(distDir, 'index.html');
  return path.join(distDir, routePath.replace(/^\/+/, ''), 'index.html');
}

const written = [];

for (const routePath of getSitemapPaths()) {
  const { html, head } = render(routePath);
  const page = injectBody(injectHead(template, head), html);
  const outputPath = routeOutputPath(routePath);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, page);
  written.push([routePath, path.relative(root, outputPath), Buffer.byteLength(page)]);
}

// /checkout is intentionally not prerendered with content: it is noindex and
// needs the bag synchronously. It gets its own head and an empty root, then
// Render rewrites /checkout -> /checkout.html.
const checkoutHtml = injectHead(template, buildHeadTags(getRouteSeo('/checkout')));
fs.writeFileSync(path.join(distDir, 'checkout.html'), checkoutHtml);
written.push(['/checkout (shell)', 'dist/checkout.html', Buffer.byteLength(checkoutHtml)]);

// Static not-found page for unmatched URLs (served with a 404 status).
const notFound = render('/404');
const notFoundHtml = injectBody(injectHead(template, notFound.head), notFound.html);
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml);
written.push(['404', 'dist/404.html', Buffer.byteLength(notFoundHtml)]);

// Crawl files are generated from the same route list and site URL.
const lastmod = new Date().toISOString().slice(0, 10);
const sitemap = buildSitemap(lastmod);
const robots = buildRobots();
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap);
fs.writeFileSync(path.join(distDir, 'robots.txt'), robots);
written.push(['sitemap.xml', 'dist/sitemap.xml', Buffer.byteLength(sitemap)]);
written.push(['robots.txt', 'dist/robots.txt', Buffer.byteLength(robots)]);

// Fail the build loudly if the canonical URL did not make it into the home page.
const siteUrl = getSiteUrl();
if (!sitemap.includes(`<loc>${siteUrl}/</loc>`)) {
  throw new Error(`Sitemap does not include the site URL ${siteUrl}.`);
}

console.log(`\nPrerendered ${written.length} files for ${siteUrl} (lastmod ${lastmod}):`);
for (const [route, file, bytes] of written) {
  console.log(`  ${route.padEnd(20)} -> ${file} (${bytes} bytes)`);
}
console.log('');
