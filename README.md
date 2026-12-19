# Riefter — storefront

The marketing site and storefront for **Riefter**, an independent software studio building websites, online stores, web apps and mobile apps. Visitors browse fixed-scope builds with starting prices and launch windows, add them to a bag, and send a project brief. There is no payment capture: the bag becomes a structured brief that is emailed or POSTed to a form endpoint.

Live site (Render): <https://riefter.onrender.com> · Source: <https://github.com/apasimboraymond02/riefter>

## Stack

- [Vite](https://vite.dev) + React + TypeScript single-page app
- React Router for routes, no server runtime
- Self-hosted fonts via Fontsource (Bricolage Grotesque, Instrument Sans, Instrument Serif)
- Hand-built CSS (no UI framework), custom SVG product artwork
- Cart persisted in `localStorage` (`riefter-bag-v1`)

## Local development

Requires Node **22.12+**.

```bash
npm install
npm run dev        # local dev server
npm run build      # typecheck + production build to dist/
npm run preview    # serve the production build
npm run typecheck  # TypeScript only
```

## Routes

| Path | Page |
| --- | --- |
| `/` | Home (hero, builds, process, FAQ) |
| `/store` | Catalog, filter chips, comparison table, FAQ |
| `/store/:id` | Product detail (`launch-site`, `storefront`, `web-app`, `mobile-app`, `care-plan`) |
| `/process` | How Riefter works |
| `/about` | About the studio |
| `/start` | Custom project brief form |
| `/checkout` | Order brief flow with bag summary and totals |
| `/privacy`, `/terms` | Legal pages |
| anything else | Not-found page |

## Editing the catalog and prices

Catalog data lives in [`src/data/products.ts`](src/data/products.ts): names, taglines, starting prices, timelines, deliverables and visuals. Copy for the process, FAQs and included items lives in [`src/data/content.ts`](src/data/content.ts). Prices in the JSON-LD offer list in [`index.html`](index.html) should be updated alongside any price change.

## Runtime configuration

[`public/config.js`](public/config.js) sets `window.RIEFTER_CONFIG` and is loaded before the app. No code changes or rebuild are needed to edit it on a static host (commit the change and Render redeploys).

| Key | Purpose |
| --- | --- |
| `orderEmail` | Where briefs are addressed. **Currently the placeholder `hello@riefter.com` — replace with a real inbox.** |
| `formEndpoint` | Optional JSON POST endpoint (Formspree, Basin, custom). When set, briefs are sent there instead of opening an email draft. |
| `bookingUrl` | Optional booking link (Calendly, Cal.com). Blank sends people to the brief form. |
| `socials` | Optional profile links; empty values are hidden. |

### How a brief is delivered

- **No `formEndpoint` (default):** submitting validates the form, builds a plain-text brief and opens a pre-filled email draft to `orderEmail`. The page then shows the prepared brief with an "Open email draft" button, a "Copy brief" button and a preview, in case the mail app did not open. The bag is kept until the brief is actually sent.
- **With `formEndpoint`:** the brief is POSTed as JSON (`kind`, contact fields, `timeline`, `budget`, `message`, `items`, `total`, plus preformatted `text`, `subject`, `_subject`, `source`). On success the bag is cleared and a confirmation is shown; on failure an error banner offers a direct `mailto:` fallback.

## Deploying to Render

[`render.yaml`](render.yaml) is a Render Blueprint for a static site. In Render, choose **New → Blueprint**, connect `apasimboraymond02/riefter`, and Render configures everything from the file:

- Runtime: static
- Build command: `npm ci && npm run build`
- Publish directory: `./dist`
- Rewrite `/*` → `/index.html` so deep links work
- Long-lived cache for `/assets/*`, `no-cache` for `/config.js`
- Env vars: `VITE_SITE_URL` (used for canonical/OG URLs), `NODE_VERSION`

Manual setup without the Blueprint uses the same values in the static-site form.

After the first deploy, confirm the live URL. If it differs from `https://riefter.onrender.com`, update it in `render.yaml` (`VITE_SITE_URL`), `index.html` (canonical and JSON-LD `url`), `public/robots.txt` and `public/sitemap.xml`.

## Before going live

- [ ] Replace the `hello@riefter.com` placeholder in `public/config.js` (and in `index.html` JSON-LD/noscript and the fallback in `src/lib/config.ts`).
- [ ] Optional: connect a form endpoint (`formEndpoint`) so briefs arrive without relying on the visitor's email client.
- [ ] Confirm starting prices, timelines and scope wording in `src/data/products.ts`.
- [ ] Have the Privacy Policy and Terms pages reviewed — they are plain-language templates, not legal advice.
- [ ] Add social links in `public/config.js` (GitHub is already filled in).

## Project structure

```
index.html               HTML shell, meta, JSON-LD, runtime config script
public/config.js         Editable runtime configuration
public/robots.txt        robots.txt
public/sitemap.xml       Sitemap
render.yaml              Render Blueprint
src/
  App.tsx                Routes and app shell
  data/                  Products, process steps, FAQs, included items
  lib/                   Cart state, config/submit helpers, SEO meta
  components/            Header, Footer, CartDrawer, ProductCard, BriefForm, …
  pages/                 Home, Store, ProductDetail, Checkout, Start, Process, About, Legal, NotFound
  styles/                Global, hero, home, store, cart, forms, pages, responsive CSS
```
