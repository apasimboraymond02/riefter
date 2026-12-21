import { SITE_FAQS } from '../data/content';
import { PRODUCTS, getProduct, type Product } from '../data/products';
import { getConfig } from './config';

export const SITE_NAME = 'Riefter';
export const FALLBACK_SITE_URL = 'https://riefter.onrender.com';
export const OG_IMAGE_PATH = '/og-image.png';
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const DEFAULT_DESCRIPTION =
  'Riefter is an independent software studio building sharp websites, online stores, web apps and mobile apps — fixed scope, clear pricing and launches that hold.';
export const DEFAULT_OG_IMAGE_ALT =
  'Riefter — independent software studio. Websites, stores, web apps and mobile apps, built to ship.';

export const INDEX_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
export const NOINDEX_ROBOTS = 'noindex, nofollow';

export type JsonLdNode = Record<string, unknown>;

type RouteKind = 'home' | 'store' | 'product' | 'process' | 'about' | 'start' | 'checkout' | 'legal' | 'notFound';

export interface ResolvedSeo {
  kind: RouteKind;
  /** Canonical, trailing-slash-free path for this page. */
  path: string;
  title: string;
  description: string;
  noIndex?: boolean;
  /** Set to false when there is no meaningful canonical URL (e.g. 404). */
  canonical?: boolean;
  ogType?: 'website' | 'product';
  includeInSitemap?: boolean;
  product?: Product;
}

interface StaticCopy {
  kind: RouteKind;
  title: string;
  description: string;
  noIndex?: boolean;
  includeInSitemap?: boolean;
}

/**
 * Site URL used for canonical links, Open Graph URLs, sitemap and JSON-LD.
 * Read at call time so the prerender script and client always agree.
 */
export function getSiteUrl(): string {
  const viteEnv = (import.meta.env.VITE_SITE_URL as string | undefined)?.trim();
  const nodeEnv = (
    globalThis as { process?: { env?: Record<string, string | undefined> } }
  ).process?.env?.VITE_SITE_URL?.trim();
  const candidate = nodeEnv || viteEnv || FALLBACK_SITE_URL;
  return candidate.replace(/\/+$/, '');
}

function normalizePath(pathname: string): string {
  let path = pathname.split('?')[0].split('#')[0];
  try {
    path = decodeURIComponent(path);
  } catch {
    // Keep the raw path if it is not valid percent-encoding.
  }
  if (!path.startsWith('/')) path = `/${path}`;
  if (path.length > 1) path = path.replace(/\/+$/, '');
  return path || '/';
}

const STATIC_ROUTES: Record<string, StaticCopy> = {
  '/': {
    kind: 'home',
    title: 'Riefter — Websites, Stores, Web Apps & Mobile Apps',
    description: DEFAULT_DESCRIPTION,
    includeInSitemap: true,
  },
  '/store': {
    kind: 'store',
    title: 'Store — Websites, Stores, Web Apps & Care Plans — Riefter',
    description:
      'Fixed-scope builds with clear prices: Launch Site from $1,200, Storefront from $2,500, Web App MVP from $4,800, Mobile App from $6,500 and Care Plan from $150/mo.',
    includeInSitemap: true,
  },
  '/process': {
    kind: 'process',
    title: 'How We Work — Scope, Design, Build & Launch — Riefter',
    description:
      'A calm, clear process: scope, design, build and launch. Weekly demos, fixed scope and no surprise invoices — see exactly how Riefter runs a project.',
    includeInSitemap: true,
  },
  '/about': {
    kind: 'about',
    title: 'About — A Small Studio with Big-Studio Standards — Riefter',
    description:
      'Riefter is an independent software studio building websites, stores, web apps and mobile apps. Direct access to the builder, clear scope and dependable engineering.',
    includeInSitemap: true,
  },
  '/start': {
    kind: 'start',
    title: 'Start a Project — Tell Us What You’re Building — Riefter',
    description:
      'Have a custom website, app or software idea? Send Riefter a short brief and get a reply within one business day with next steps and a fixed quote.',
    includeInSitemap: true,
  },
  '/privacy': {
    kind: 'legal',
    title: 'Privacy Policy — Riefter',
    description:
      'How Riefter collects, uses and protects personal information when you visit the site or send a project brief.',
    includeInSitemap: true,
  },
  '/terms': {
    kind: 'legal',
    title: 'Terms of Use — Riefter',
    description:
      'The terms that apply when you use the Riefter website and work with Riefter on a project.',
    includeInSitemap: true,
  },
  '/checkout': {
    kind: 'checkout',
    title: 'Checkout — Send Your Build Brief — Riefter',
    description:
      'Tell us about your project and we’ll confirm scope, price and your start date.',
    noIndex: true,
    includeInSitemap: false,
  },
};

const PRODUCT_SEO: Record<string, { title: string; description: string }> = {
  'launch-site': {
    title: 'Launch Site — Website Build from $1,200 — Riefter',
    description:
      'A sharp, fast five-page website built to turn visitors into enquiries. Launch Site from $1,200, launched in 2–3 weeks with copy polish, SEO basics and support.',
  },
  storefront: {
    title: 'Storefront — Online Store Build from $2,500 — Riefter',
    description:
      'A complete online store with products, cart, payments and order emails — built to make buying effortless. Storefront from $2,500, launched in 3–4 weeks.',
  },
  'web-app': {
    title: 'Web App MVP — Custom Web App from $4,800 — Riefter',
    description:
      'A custom web app with accounts, secure data and one core workflow — built to replace spreadsheets and busywork. Web App MVP from $4,800 in 4–6 weeks.',
  },
  'mobile-app': {
    title: 'Mobile App — iOS & Android App from $6,500 — Riefter',
    description:
      'A cross-platform iOS and Android app with polished UX, accounts and a connected backend — from empty repo to store-ready. Mobile App from $6,500.',
  },
  'care-plan': {
    title: 'Care Plan — Hosting, Updates & Support at $150/mo — Riefter',
    description:
      'Hosting, updates, backups, monitoring and one meaningful improvement every month — your live site in good hands. Care Plan from $150/mo, cancel anytime.',
  },
};

function notFoundSeo(): ResolvedSeo {
  return {
    kind: 'notFound',
    path: '/404',
    title: `Page Not Found — ${SITE_NAME}`,
    description: 'This page took a wrong turn. Head back to the Riefter home page or browse the store.',
    noIndex: true,
    canonical: false,
    includeInSitemap: false,
  };
}

export function getRouteSeo(pathname: string): ResolvedSeo {
  const clean = normalizePath(pathname);

  if (clean === '/') {
    return { kind: 'home', path: '/', title: STATIC_ROUTES['/'].title, description: STATIC_ROUTES['/'].description, includeInSitemap: true };
  }

  const productMatch = clean.match(/^\/store\/([^/]+)$/);
  if (productMatch) {
    const product = getProduct(productMatch[1]);
    if (product) {
      const copy = PRODUCT_SEO[product.id];
      return {
        kind: 'product',
        path: `/store/${product.id}`,
        title: copy?.title ?? `${product.name} — ${product.tagline} — ${SITE_NAME}`,
        description: copy?.description ?? product.shortDescription,
        ogType: 'product',
        includeInSitemap: true,
        product,
      };
    }
    return notFoundSeo();
  }

  const key = clean.toLowerCase();
  const copy = STATIC_ROUTES[key];
  if (copy) {
    return {
      kind: copy.kind,
      path: key,
      title: copy.title,
      description: copy.description,
      noIndex: copy.noIndex,
      includeInSitemap: copy.includeInSitemap,
    };
  }

  return notFoundSeo();
}

export function absoluteUrl(path: string): string {
  const site = getSiteUrl();
  return path === '/' ? `${site}/` : `${site}${path}`;
}

/* --------------------------------------------------------------------------
   Structured data (schema.org)
   -------------------------------------------------------------------------- */

function organizationNode(): JsonLdNode {
  const site = getSiteUrl();
  const config = getConfig();
  const sameAs = [
    config.socials.instagram,
    config.socials.x,
    config.socials.linkedin,
    config.socials.github,
  ]
    .map((value) => value.trim())
    .filter(Boolean);

  return {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${site}/#organization`,
    name: SITE_NAME,
    url: `${site}/`,
    logo: {
      '@type': 'ImageObject',
      '@id': `${site}/#logo`,
      url: `${site}/icon-512.png`,
      width: 512,
      height: 512,
      caption: SITE_NAME,
    },
    image: {
      '@type': 'ImageObject',
      url: `${site}${OG_IMAGE_PATH}`,
      width: OG_IMAGE_WIDTH,
      height: OG_IMAGE_HEIGHT,
    },
    description:
      'Independent software studio designing and building websites, online stores, web applications and mobile apps.',
    email: config.orderEmail,
    priceRange: 'From $1,200',
    areaServed: 'Worldwide',
    knowsAbout: [
      'Website design',
      'Web development',
      'E-commerce',
      'Web applications',
      'Mobile applications',
      'Product strategy',
    ],
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

function websiteNode(): JsonLdNode {
  const site = getSiteUrl();
  return {
    '@type': 'WebSite',
    '@id': `${site}/#website`,
    url: `${site}/`,
    name: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    inLanguage: 'en',
    publisher: { '@id': `${site}/#organization` },
  };
}

const PAGE_TYPES: Record<RouteKind, string> = {
  home: 'WebPage',
  store: 'CollectionPage',
  product: 'ItemPage',
  process: 'WebPage',
  about: 'AboutPage',
  start: 'ContactPage',
  checkout: 'WebPage',
  legal: 'WebPage',
  notFound: 'WebPage',
};

function webPageNode(seo: ResolvedSeo): JsonLdNode {
  const site = getSiteUrl();
  const url = absoluteUrl(seo.path);
  return {
    '@type': PAGE_TYPES[seo.kind],
    '@id': `${url}#webpage`,
    url,
    name: seo.title,
    description: seo.description,
    isPartOf: { '@id': `${site}/#website` },
    about: { '@id': `${site}/#organization` },
    inLanguage: 'en',
  };
}

function faqPageNode(url: string, anchor: string, items: { question: string; answer: string }[]): JsonLdNode {
  return {
    '@type': 'FAQPage',
    '@id': `${url}#${anchor}`,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

function itemListElement(product: Product, index: number): JsonLdNode {
  return {
    '@type': 'ListItem',
    position: index + 1,
    url: absoluteUrl(`/store/${product.id}`),
    name: product.name,
  };
}

function productNode(product: Product, seo: ResolvedSeo): JsonLdNode {
  const site = getSiteUrl();
  const url = absoluteUrl(seo.path);
  const monthly = product.priceSuffix === '/mo';
  return {
    '@type': 'Product',
    '@id': `${url}#product`,
    name: product.name,
    sku: product.code.replace(/[^\w-]+/g, '-'),
    description: product.shortDescription,
    category: product.categoryLabel,
    brand: { '@id': `${site}/#organization` },
    image: [`${site}${OG_IMAGE_PATH}`],
    offers: {
      '@type': 'Offer',
      '@id': `${url}#offer`,
      url,
      price: product.price,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@id': `${site}/#organization` },
      ...(monthly
        ? {
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: product.price,
              priceCurrency: 'USD',
              unitCode: 'MON',
              unitText: 'month',
            },
          }
        : {}),
    },
  };
}

function breadcrumbNode(product: Product, seo: ResolvedSeo): JsonLdNode {
  const site = getSiteUrl();
  const url = absoluteUrl(seo.path);
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Store', item: `${site}/store` },
      { '@type': 'ListItem', position: 2, name: product.name, item: url },
    ],
  };
}

export function buildJsonLd(seo: ResolvedSeo): JsonLdNode {
  const url = absoluteUrl(seo.path);
  const graph: JsonLdNode[] = [organizationNode(), websiteNode(), webPageNode(seo)];

  switch (seo.kind) {
    case 'home':
      graph.push(faqPageNode(url, 'faq', SITE_FAQS.slice(0, 6)));
      break;
    case 'store':
      graph.push(
        {
          '@type': 'ItemList',
          '@id': `${url}#builds`,
          name: 'Riefter builds',
          numberOfItems: PRODUCTS.length,
          itemListElement: PRODUCTS.map(itemListElement),
        },
        faqPageNode(url, 'faq', SITE_FAQS.slice(0, 5)),
      );
      break;
    case 'process':
      graph.push(faqPageNode(url, 'faq', SITE_FAQS.slice(0, 5)));
      break;
    case 'product':
      if (seo.product) {
        graph.push(
          productNode(seo.product, seo),
          breadcrumbNode(seo.product, seo),
          faqPageNode(url, 'faq', seo.product.faqs),
        );
      }
      break;
    default:
      break;
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

/* --------------------------------------------------------------------------
   Head tags (shared by the build-time prerenderer and the client SeoManager)
   -------------------------------------------------------------------------- */

export interface MetaEntry {
  attribute: 'name' | 'property';
  key: string;
  content: string;
}

export interface HeadModel {
  title: string;
  description: string;
  robots: string;
  canonical: string | null;
  socialMeta: MetaEntry[];
  jsonLd: string | null;
}

export function buildHeadModel(seo: ResolvedSeo): HeadModel {
  const site = getSiteUrl();
  const url = absoluteUrl(seo.path);
  const canonical = seo.canonical === false ? null : url;
  const ogImage = `${site}${OG_IMAGE_PATH}`;
  const robots = seo.noIndex ? NOINDEX_ROBOTS : INDEX_ROBOTS;

  const socialMeta: MetaEntry[] = [
    { attribute: 'property', key: 'og:type', content: seo.ogType ?? 'website' },
    { attribute: 'property', key: 'og:site_name', content: SITE_NAME },
    { attribute: 'property', key: 'og:locale', content: 'en_US' },
    { attribute: 'property', key: 'og:title', content: seo.title },
    { attribute: 'property', key: 'og:description', content: seo.description },
    ...(canonical ? [{ attribute: 'property' as const, key: 'og:url', content: canonical }] : []),
    { attribute: 'property', key: 'og:image', content: ogImage },
    { attribute: 'property', key: 'og:image:type', content: 'image/png' },
    { attribute: 'property', key: 'og:image:width', content: String(OG_IMAGE_WIDTH) },
    { attribute: 'property', key: 'og:image:height', content: String(OG_IMAGE_HEIGHT) },
    { attribute: 'property', key: 'og:image:alt', content: DEFAULT_OG_IMAGE_ALT },
    { attribute: 'name', key: 'twitter:card', content: 'summary_large_image' },
    { attribute: 'name', key: 'twitter:title', content: seo.title },
    { attribute: 'name', key: 'twitter:description', content: seo.description },
    { attribute: 'name', key: 'twitter:image', content: ogImage },
    { attribute: 'name', key: 'twitter:image:alt', content: DEFAULT_OG_IMAGE_ALT },
  ];

  return {
    title: seo.title,
    description: seo.description,
    robots,
    canonical,
    socialMeta,
    jsonLd: seo.kind === 'notFound' ? null : serializeJsonLd(buildJsonLd(seo)),
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildHeadTags(seo: ResolvedSeo): string {
  const model = buildHeadModel(seo);
  const lines: string[] = [`<title>${escapeHtml(model.title)}</title>`];
  lines.push(`<meta name="description" content="${escapeHtml(model.description)}" />`);
  lines.push(`<meta name="robots" content="${escapeHtml(model.robots)}" />`);
  if (model.canonical) lines.push(`<link rel="canonical" href="${escapeHtml(model.canonical)}" />`);
  for (const entry of model.socialMeta) {
    lines.push(`<meta ${entry.attribute}="${entry.key}" content="${escapeHtml(entry.content)}" />`);
  }
  if (model.jsonLd) {
    lines.push(`<script type="application/ld+json" id="riefter-jsonld">${model.jsonLd}</script>`);
  }
  return lines.join('\n    ');
}

/* --------------------------------------------------------------------------
   Crawl files generated at build time
   -------------------------------------------------------------------------- */

/** Indexable, public routes that belong in the sitemap, in priority order. */
export function getSitemapPaths(): string[] {
  return [
    '/',
    '/store',
    ...PRODUCTS.map((product) => `/store/${product.id}`),
    '/process',
    '/about',
    '/start',
    '/privacy',
    '/terms',
  ];
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function buildSitemap(lastmod: string): string {
  const urls = getSitemapPaths()
    .map(
      (path) =>
        `  <url>\n    <loc>${escapeXml(absoluteUrl(path))}</loc>\n    <lastmod>${escapeXml(lastmod)}</lastmod>\n  </url>`,
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function buildRobots(): string {
  const site = getSiteUrl();
  return `User-agent: *\nAllow: /\n\nDisallow: /checkout\n\nSitemap: ${site}/sitemap.xml\n`;
}
