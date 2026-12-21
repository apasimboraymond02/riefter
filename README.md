# Riefter — storefront

The marketing site and storefront for **Riefter**, an independent software studio building websites, online stores, web apps and mobile apps. Visitors browse fixed-scope builds with starting prices and launch windows, add them to a bag, and send a project brief. There is no payment capture: the bag becomes a structured brief that is emailed or POSTed to a form endpoint.

Live site (Render): <https://riefter.onrender.com> · Source: <https://github.com/apasimboraymond02/riefter>

## Stack

- [Vite](https://vite.dev) + React + TypeScript, statically prerendered to real HTML per route at build time
- React Router for client-side navigation; no server runtime
- Self-hosted fonts via Fontsource (Bricolage Grotesque, Instrument Sans, Instrument Serif)
- Hand-built CSS (no UI framework), custom SVG product artwork
- Cart persisted in `localStorage` (`riefter-bag-v1`)
- SEO: per-route title/description/canonical/Open Graph/Twitter tags and JSON-LD baked into each HTML file, plus generated `sitemap.xml`, `robots.txt`, `404.html` and `og-image.png`

## Local development

Requires Node **22.12+**.

```bash
npm install
npm run dev        # local dev server (client-rendered)
npm run build      # typecheck + client build + SSR build + prerender
npm run preview    # serve the production build locally
npm run typecheck  # TypeScript only
```

`npm run build` runs four steps:

| Script | What it does |
| --- | --- |
| `typecheck` | `tsc --noEmit` |
| `build:client` | `vite build` → `dist/` (hashed JS/CSS/fonts and static `public/` files) |
| `build:ssr` | `vite build --ssr src/entry-server.tsx --outDir dist-ssr` |
| `prerender` | `node scripts/prerender.mjs` → renders every public route into its own `dist/<route>/index.html` with route-specific `<head>` and body, writes `dist/checkout.html`, `dist/404.html`, `dist/sitemap.xml` and `dist/robots.txt` |

The prerender script loads [`public/config.js`](public/config.js) the same way the browser does, so server-rendered HTML (email, social links) matches what hydrates on the client. Pages hydrate with `hydrateRoot`; the checkout shell and dev mode mount with `createRoot`.

## Routes

| Path | Page | Rendering |
| --- | --- | --- |
| `/` | Home (hero, builds, process, FAQ) | Prerendered, indexable |
| `/store` | Catalog, filter chips, comparison table, FAQ | Prerendered, indexable |
| `/store/:id` | Product detail (`launch-site`, `storefront`, `web-app`, `mobile-app`, `care-plan`) | Prerendered, indexable |
| `/process` | How Riefter works | Prerendered, indexable |
| `/about` | About the studio | Prerendered, indexable |
| `/start` | Custom project brief form | Prerendered, indexable |
| `/privacy`, `/terms` | Legal pages | Prerendered, indexable |
| `/checkout` | Order brief flow with bag summary and totals | Client-rendered shell, `noindex` |
| anything else | Not-found page | Prerendered `404.html` (real 404 status) |

## Editing the catalog and prices

Catalog data lives in [`src/data/products.ts`](src/data/products.ts): names, taglines, starting prices, timelines, deliverables and visuals. Copy for the process, FAQs and included items lives in [`src/data/content.ts`](src/data/content.ts).

Product JSON-LD offers are generated from that same data by `buildJsonLd` in [`src/lib/seo.ts`](src/lib/seo.ts) — there is no separate price list to keep in sync.

## Runtime configuration

[`public/config.js`](public/config.js) sets `window.RIEFTER_CONFIG` and is loaded before the app. No code changes or rebuild are needed to edit it on a static host (commit the change and Render redeploys; `/config.js` is served `no-cache`). The prerender script reads the same file at build time for server-rendered values and JSON-LD, so redeploying after editing it keeps the static HTML in sync.

| Key | Purpose |
| --- | --- |
| `orderEmail` | Where briefs are addressed. **Currently the placeholder `hello@riefter.com` — replace with a real inbox.** |
| `formEndpoint` | Optional JSON POST endpoint (Formspree, Basin, custom). When set, briefs are sent there instead of opening an email draft. |
| `bookingUrl` | Optional booking link (Calendly, Cal.com). Blank sends people to the brief form. |
| `socials` | Optional profile links; empty values are hidden. Non-empty links are also emitted as `sameAs` in the Organization JSON-LD. |

### How a brief is delivered

- **No `formEndpoint` (default):** submitting validates the form, builds a plain-text brief and opens a pre-filled email draft to `orderEmail`. The page then shows the prepared brief with an "Open email draft" button, a "Copy brief" button and a preview, in case the mail app did not open. The bag is kept until the brief is actually sent.
- **With `formEndpoint`:** the brief is POSTed as JSON (`kind`, contact fields, `timeline`, `budget`, `message`, `items`, `total`, plus preformatted `text`, `subject`, `_subject`, `source`). On success the bag is cleared and a confirmation is shown; on failure an error banner offers a direct `mailto:` fallback.

## SEO and metadata

All route metadata is defined in one place: [`src/lib/seo.ts`](src/lib/seo.ts).

- `getRouteSeo(pathname)` resolves the route, title, description, robots, canonical and product data.
- `buildHeadModel` / `buildHeadTags` produce the `<title>`, description, robots, canonical, Open Graph and Twitter tags, plus one `<script type="application/ld+json" id="riefter-jsonld">` tag per page.
- `buildJsonLd` emits a single `@graph` with `Organization` + `ProfessionalService`, `WebSite` and the page type (`WebPage`, `CollectionPage` + `ItemList`, `ItemPage` + `Product` + `BreadcrumbList`, `AboutPage`, `ContactPage`, …), plus `FAQPage` nodes on pages that show FAQs. Product offers use USD; Care Plan (and any `/mo` product) adds a monthly `UnitPriceSpecification`.
- `buildSitemap` and `buildRobots` generate `dist/sitemap.xml` (the 12 indexable URLs) and `dist/robots.txt` (`Disallow: /checkout` + sitemap link) at build time. There are no static copies in `public/` to update.
- [`src/components/SeoManager.tsx`](src/components/SeoManager.tsx) keeps the same head tags and JSON-LD in sync during client-side navigation and cleans them up on unknown routes (not-found pages have no canonical or JSON-LD).
- `/checkout` is `noindex, nofollow`, has its own canonical and is excluded from the sitemap. It is an empty-root shell in `dist/checkout.html`; `render.yaml` rewrites `/checkout` and `/checkout/` to it. The bag is read synchronously there. On prerendered pages the cart starts empty during hydration, then loads from `localStorage` in an effect so the stored bag is never overwritten.
- Icons and social assets come from [`public/`](public): `favicon.svg`, `favicon-32x32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `site.webmanifest` and `og-image.png` (1200×630). `public/google4af28523615e2b72.html` is the Google Search Console ownership verification file and `public/BingSiteAuth.xml` is the Bing Webmaster Tools ownership verification file — keep both in place so each property stays verified.
- Reveal animations are gated behind a `.js` class added by an inline script in `index.html`, so content stays visible without JavaScript.
- The base URL is read from `VITE_SITE_URL` at build time. The fallback `https://riefter.onrender.com` lives in `src/lib/seo.ts` (`FALLBACK_SITE_URL`); the static default `<head>` in `index.html` is used for dev and kept in sync with the home page.

## Deploying to Render

[`render.yaml`](render.yaml) is a Render Blueprint for a static site. In Render, choose **New → Blueprint**, connect `apasimboraymond02/riefter`, and Render configures everything from the file:

- Runtime: static
- Build command: `npm ci && npm run build`
- Publish directory: `./dist`
- Rewrites: `/checkout` and `/checkout/` → `/checkout.html` only. There is **no** catch-all rewrite — every public route is a real prerendered file, Render resolves directory indexes (`/store` → `dist/store/index.html`), and unknown paths get `404.html` with a 404 status.
- Headers: long-lived immutable cache for `/assets/*`, `no-cache` for `/config.js`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`
- Env vars: `VITE_SITE_URL`, `NODE_VERSION` (22.12.0)

Manual setup without the Blueprint uses the same values in the static-site form.

> **Migrating an existing Render service:** a Blueprint sync preserves existing routing rules that are no longer in `render.yaml`. If the service previously used the `/*` → `/index.html` catch-all rewrite, open the service's **Redirects/Rewrites** tab and delete that rule manually, otherwise unknown paths will return `index.html` with a 200 instead of the 404 page. Confirm the two `/checkout` rewrites are present.

After the first deploy, confirm the live URL. If it differs from `https://riefter.onrender.com`, update `VITE_SITE_URL` in `render.yaml` and `FALLBACK_SITE_URL` in `src/lib/seo.ts` (plus the default `<head>` in `index.html`) and redeploy. Canonical links, Open Graph URLs, JSON-LD, `sitemap.xml` and `robots.txt` all follow that value.

After deploying, submit `https://riefter.onrender.com/sitemap.xml` in Google Search Console (and Bing Webmaster Tools), and use their URL inspection tools to confirm the home page, store, products, process, about, start and legal pages are indexable while `/checkout` is excluded.

## Before going live

- [ ] Replace the `hello@riefter.com` placeholder in `public/config.js`, the fallback in `src/lib/config.ts`, and the `<noscript>` link in `index.html`, then redeploy (so the Organization JSON-LD email updates too).
- [ ] Optional: connect a form endpoint (`formEndpoint`) so briefs arrive without relying on the visitor's email client.
- [ ] Confirm starting prices, timelines and scope wording in `src/data/products.ts` (JSON-LD offers follow automatically).
- [ ] Have the Privacy Policy and Terms pages reviewed — they are plain-language templates, not legal advice.
- [ ] Add social links in `public/config.js` (GitHub is already filled in).

## Project structure

```
index.html               HTML shell, default <head> block, icons/manifest, runtime config script
public/config.js         Editable runtime configuration
public/                  favicon.svg, PNG icons, og-image.png, site.webmanifest
render.yaml              Render Blueprint (rewrites, headers, env)
scripts/prerender.mjs    Build-time prerenderer + checkout shell + 404 + sitemap/robots
src/
  App.tsx                Routes and app shell (exports AppShell for SSR)
  main.tsx               hydrateRoot for prerendered pages, createRoot otherwise
  entry-server.tsx       SSR entry used by `build:ssr` / prerender
  data/                  Products, process steps, FAQs, included items
  lib/                   Cart state, config/submit helpers, seo.ts (all metadata + JSON-LD)
  components/            Header, Footer, CartDrawer, ProductCard, BriefForm, Reveal, SeoManager, …
  pages/                 Home, Store, ProductDetail, Checkout, Start, Process, About, Legal, NotFound
  styles/                Global, hero, home, store, cart, forms, pages, responsive CSS
```
