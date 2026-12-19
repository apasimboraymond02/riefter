import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Minus } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { Accordion } from '../components/Accordion';
import { Reveal } from '../components/Reveal';
import { CATEGORIES, PRODUCTS, formatPrice, type CategoryId } from '../data/products';
import { EVERY_BUILD_INCLUDES, SITE_FAQS } from '../data/content';
import { useCart } from '../lib/cart';
import { usePageMeta } from '../lib/seo';

type FilterId = 'all' | CategoryId;

interface CompareRow {
  label: string;
  values: (string | boolean)[]; // aligned with PRODUCTS order
}

const COMPARE_ROWS: CompareRow[] = [
  { label: 'Starting price', values: ['From $1,200', 'From $2,500', 'From $4,800', 'From $6,500', '$150/mo'] },
  { label: 'Launch window', values: ['2–3 weeks', '3–4 weeks', '4–6 weeks', '6–8 weeks', 'Ongoing'] },
  { label: 'Best for', values: ['Service businesses', 'Product brands', 'Ops teams & founders', 'Product founders', 'Live sites & apps'] },
  { label: 'Custom design', values: [true, true, true, true, false] },
  { label: 'Editable content', values: [true, true, true, true, false] },
  { label: 'Payments ready', values: ['Booking links', 'Checkout & payments', 'Add-on', 'Add-on', false] },
  { label: 'Post-launch support', values: ['30 days', '30 days', '30 days', '30 days', 'Ongoing care'] },
];

const STORE_FAQS = SITE_FAQS.slice(0, 5);

export function Store() {
  const { addItem } = useCart();
  const [filter, setFilter] = useState<FilterId>('all');
  usePageMeta({
    title: 'Store — Websites, stores, apps & care plans',
    description:
      'Browse Riefter’s fixed-scope builds: Launch Site from $1,200, Storefront from $2,500, Web App MVP from $4,800, Mobile App from $6,500 and Care Plan from $150/mo.',
    path: '/store',
  });

  const filtered = useMemo(
    () => (filter === 'all' ? PRODUCTS : PRODUCTS.filter((product) => product.category === filter)),
    [filter],
  );

  const countFor = (id: FilterId) =>
    id === 'all' ? PRODUCTS.length : PRODUCTS.filter((product) => product.category === id).length;

  return (
    <>
      <section className="page-hero store-hero">
        <div className="container">
          <Reveal>
            <span className="eyebrow">The store — fixed-scope builds</span>
          </Reveal>
          <div className="store-hero-grid">
            <Reveal delay={60}>
              <h1>
                Big results.
                <br />
                <em>Clear prices.</em>
              </h1>
            </Reveal>
            <Reveal delay={140} className="store-hero-side">
              <p>
                Start with a proven build instead of a blank page. Every package below has a clear
                scope, a starting price and a launch window — then we shape the details around your
                business.
              </p>
              <div className="store-stamps" aria-hidden="true">
                <span>
                  <Check size={13} strokeWidth={2.8} /> Fixed scope
                </span>
                <span>
                  <Check size={13} strokeWidth={2.8} /> Fixed quote
                </span>
                <span>
                  <Check size={13} strokeWidth={2.8} /> Launch date
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section store-catalog">
        <div className="container">
          <div className="filter-bar" role="group" aria-label="Filter builds by category">
            <div className="filter-chips">
              {CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  className={`filter-chip ${filter === category.id ? 'is-active' : ''}`}
                  aria-pressed={filter === category.id}
                  onClick={() => setFilter(category.id)}
                >
                  {category.label}
                  <span>{countFor(category.id)}</span>
                </button>
              ))}
            </div>
            <p className="filter-count" aria-live="polite">
              Showing {filtered.length} of {PRODUCTS.length} builds
            </p>
          </div>

          <div className="product-grid store-grid" key={filter}>
            {filtered.map((product, index) => (
              <Reveal key={product.id} delay={index * 60}>
                <ProductCard product={product} onAdd={(id) => addItem(id)} headingLevel="h2" />
              </Reveal>
            ))}

            {filter === 'all' && (
              <Reveal delay={filtered.length * 60} className="store-custom-cell">
                <article className="store-custom-card">
                  <div>
                    <span className="eyebrow">Not sure which fits?</span>
                    <h2>
                      Build a custom scope
                      <br />
                      <em>from the ground up.</em>
                    </h2>
                    <p>
                      Internal tools, AI features, integrations, automations or a rescue mission.
                      Send the rough idea — we’ll shape it into a clear plan and a fixed quote.
                    </p>
                  </div>
                  <Link to="/start" className="btn btn-lime btn-lg">
                    Scope a custom build <ArrowUpRight size={18} strokeWidth={2.3} />
                  </Link>
                </article>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      <section className="section included-section">
        <div className="container">
          <Reveal>
            <span className="eyebrow">In every box</span>
            <h2 className="section-title">
              What every Riefter build <em>includes.</em>
            </h2>
          </Reveal>
          <div className="included-grid">
            {EVERY_BUILD_INCLUDES.map((item, index) => (
              <Reveal key={item.title} delay={index * 70} className="included-item">
                <span>0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section compare-section">
        <div className="container">
          <div className="section-head">
            <Reveal>
              <span className="eyebrow">Side by side</span>
              <h2>
                Compare the <em>builds.</em>
              </h2>
            </Reveal>
            <Reveal delay={100} className="section-head-side">
              <p>
                Not sure where to start? Find the row that sounds most like you, then add the build
                to your bag. You can change your mind before any payment.
              </p>
            </Reveal>
          </div>

          <Reveal className="compare-scroll">
            <table className="compare-table">
              <caption className="sr-only">Comparison of Riefter builds and care plan</caption>
              <thead>
                <tr>
                  <th scope="col">The details</th>
                  {PRODUCTS.map((product) => (
                    <th scope="col" key={product.id}>
                      <span>{product.code}</span>
                      <Link to={`/store/${product.id}`}>{product.name}</Link>
                      <small>
                        {product.pricePrefix ? `${product.pricePrefix} ` : ''}
                        {formatPrice(product.price)}
                        {product.priceSuffix}
                      </small>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    {row.values.map((value, index) => (
                      <td key={PRODUCTS[index].id}>
                        {value === true ? (
                          <span className="compare-yes">
                            <Check size={16} strokeWidth={2.6} />
                            <span className="sr-only">Included</span>
                          </span>
                        ) : value === false ? (
                          <span className="compare-no">
                            <Minus size={16} strokeWidth={2.2} />
                            <span className="sr-only">Not included</span>
                          </span>
                        ) : (
                          value
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
          <p className="compare-hint">Swipe the table sideways on smaller screens →</p>
        </div>
      </section>

      <section className="section faq-section faq-section-store">
        <div className="container faq-grid">
          <Reveal className="faq-intro">
            <span className="eyebrow">Before you buy</span>
            <h2>
              Good questions,
              <br />
              <em>plain answers.</em>
            </h2>
            <p>
              Still unsure which build fits? Send a two-line description of your project and we’ll
              point you in the right direction — even if that means a smaller package.
            </p>
            <Link to="/start" className="text-link">
              Ask us directly <ArrowRight size={16} strokeWidth={2.3} />
            </Link>
          </Reveal>
          <Reveal delay={100}>
            <Accordion items={STORE_FAQS} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
