import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Minus,
  ShieldCheck,
  Sparkles,
  Wallet,
} from 'lucide-react';
import { Accordion } from '../components/Accordion';
import { ProductCard } from '../components/ProductCard';
import { ProductVisual } from '../components/ProductVisual';
import { Reveal } from '../components/Reveal';
import { PROCESS_STEPS } from '../data/content';
import { PRODUCTS, formatPrice, getProduct } from '../data/products';
import { useCart } from '../lib/cart';
import { usePageMeta } from '../lib/seo';
import { NotFound } from './NotFound';

export function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem, closeCart } = useCart();
  const product = getProduct(id);

  usePageMeta({
    title: product ? `${product.name} — ${product.tagline}` : 'Build not found',
    description: product
      ? `${product.shortDescription} ${product.pricePrefix ? `${product.pricePrefix} ` : ''}${formatPrice(product.price)}${product.priceSuffix}. ${product.timeline} launch window.`
      : undefined,
    path: `/store/${id ?? ''}`,
    noIndex: !product,
  });

  if (!product) return <NotFound />;

  const related = PRODUCTS.filter((item) => item.id !== product.id && item.featured).slice(0, 3);

  const handleBuyNow = () => {
    addItem(product.id);
    closeCart();
    navigate('/checkout');
  };

  return (
    <>
      <section className={`pdp-hero accent-${product.accent}`}>
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/store">
              <ArrowLeft size={14} strokeWidth={2.2} /> Store
            </Link>
            <span>/</span>
            <span>{product.categoryLabel}</span>
            <span>/</span>
            <span aria-current="page">{product.name}</span>
          </nav>

          <div className="pdp-hero-grid">
            <div className="pdp-copy">
              <Reveal>
                <div className="pdp-meta">
                  <span className="pdp-code">{product.code}</span>
                  <span>{product.categoryLabel}</span>
                  <span className="pdp-available">
                    <i /> Available to book
                  </span>
                </div>
              </Reveal>

              <Reveal delay={60}>
                <h1>{product.name}</h1>
              </Reveal>

              <Reveal delay={110}>
                <p className="pdp-tagline">{product.tagline}</p>
              </Reveal>

              <Reveal delay={160}>
                <p className="pdp-price-line">
                  <strong>
                    {product.pricePrefix ? `${product.pricePrefix} ` : ''}
                    {formatPrice(product.price)}
                    {product.priceSuffix && <em>{product.priceSuffix}</em>}
                  </strong>
                  <span>
                    <Clock size={15} strokeWidth={2.2} /> {product.timeline}
                  </span>
                </p>
              </Reveal>

              <Reveal delay={210}>
                <div className="pdp-actions">
                  <button type="button" className="btn btn-ink btn-lg" onClick={() => addItem(product.id)}>
                    Add to bag <span className="btn-plus">+</span>
                  </button>
                  <button type="button" className="btn btn-outline btn-lg" onClick={handleBuyNow}>
                    Start with this build <ArrowRight size={18} strokeWidth={2.3} />
                  </button>
                </div>
              </Reveal>

              <Reveal delay={260}>
                <ul className="pdp-assurances">
                  <li>
                    <Check size={15} strokeWidth={2.6} /> Fixed quote before work starts
                  </li>
                  <li>
                    <Check size={15} strokeWidth={2.6} /> 30 days of post-launch support
                  </li>
                  <li>
                    <Check size={15} strokeWidth={2.6} /> You own everything at handover
                  </li>
                </ul>
              </Reveal>
            </div>

            <Reveal delay={140} className="pdp-visual-wrap">
              <div className={`pdp-visual accent-${product.accent}`}>
                <ProductVisual id={product.id} />
                <span className="pdp-visual-sticker">
                  <Sparkles size={13} strokeWidth={2.2} /> Launch window · {product.timeline}
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="pdp-facts">
        <div className="container">
          <div className="pdp-facts-grid">
            <Reveal className="pdp-fact">
              <Wallet size={20} strokeWidth={1.9} />
              <div>
                <span>Investment</span>
                <strong>
                  {product.pricePrefix ? `${product.pricePrefix} ` : ''}
                  {formatPrice(product.price)}
                  {product.priceSuffix}
                </strong>
              </div>
            </Reveal>
            <Reveal delay={70} className="pdp-fact">
              <Clock size={20} strokeWidth={1.9} />
              <div>
                <span>Typical timeline</span>
                <strong>{product.timeline}</strong>
              </div>
            </Reveal>
            <Reveal delay={140} className="pdp-fact">
              <ShieldCheck size={20} strokeWidth={1.9} />
              <div>
                <span>Built for</span>
                <strong>{product.bestFor}</strong>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section pdp-overview">
        <div className="container pdp-overview-grid">
          <Reveal className="pdp-overview-copy">
            <span className="eyebrow">The short version</span>
            <h2>
              What it is. <em>Why it works.</em>
            </h2>
            {product.overview.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </Reveal>

          <Reveal delay={100}>
            <div className="deliverables-card">
              <span className="eyebrow eyebrow-light">What you get</span>
              <h3>Deliverables</h3>
              <ul>
                {product.deliverables.map((item) => (
                  <li key={item}>
                    <span>
                      <Check size={13} strokeWidth={2.8} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section pdp-included">
        <div className="container">
          <Reveal className="section-head">
            <div>
              <span className="eyebrow">Inside the box</span>
              <h2>
                Everything included, <em>nothing hidden.</em>
              </h2>
            </div>
            <div className="section-head-side">
              <p>
                Every line item below is part of the build. If something you need isn’t here, we’ll
                scope it before the project starts — not surprise you halfway through.
              </p>
            </div>
          </Reveal>

          <div className="included-cards">
            {product.included.map((item, index) => (
              <Reveal key={item.title} delay={index * 55}>
                <article className="included-card">
                  <span className="included-num">0{index + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section pdp-fit">
        <div className="container">
          <div className="fit-grid">
            <Reveal>
              <div className="fit-card fit-yes">
                <span className="eyebrow">Good fit</span>
                <h2>
                  This is for you <em>if…</em>
                </h2>
                <ul>
                  {product.fitFor.map((item) => (
                    <li key={item}>
                      <span className="fit-icon">
                        <Check size={14} strokeWidth={2.8} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className="fit-card fit-no">
                <span className="eyebrow">Probably not</span>
                <h2>
                  Hold off <em>if…</em>
                </h2>
                <ul>
                  {product.notFitFor.map((item) => (
                    <li key={item}>
                      <span className="fit-icon">
                        <Minus size={14} strokeWidth={2.6} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="fit-no-foot">
                  <span>Sounds like you?</span>
                  <Link to="/start" className="text-link">
                    Tell us what you need <ArrowUpRight size={15} strokeWidth={2.3} />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section pdp-process">
        <div className="container">
          <Reveal className="section-head section-head-light">
            <div>
              <span className="eyebrow eyebrow-light">How it runs</span>
              <h2>
                From kickoff to launch, <em>you’re in the loop.</em>
              </h2>
            </div>
            <div className="section-head-side">
              <p>Four clear stages. Weekly demos. No silence, no surprise invoices.</p>
              <Link to="/process" className="text-link text-link-light">
                The full process <ArrowRight size={16} strokeWidth={2.3} />
              </Link>
            </div>
          </Reveal>

          <div className="process-grid process-grid-compact">
            {PROCESS_STEPS.map((step, index) => (
              <Reveal key={step.number} delay={index * 70}>
                <article className="process-step">
                  <div className="process-top">
                    <span className="process-num">{step.number}</span>
                    <span className="process-time">{step.timing}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p className="process-summary">{step.summary}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section pdp-faq">
        <div className="container faq-grid">
          <Reveal className="faq-intro">
            <span className="eyebrow">The details</span>
            <h2>
              {product.name} <em>FAQs.</em>
            </h2>
            <p>
              Still have a question that isn’t covered? Ask directly — you’ll get a straight answer
              within one business day.
            </p>
            <Link to="/start" className="text-link">
              Ask about {product.name} <ArrowUpRight size={16} strokeWidth={2.3} />
            </Link>
          </Reveal>

          <Reveal delay={90}>
            <Accordion items={product.faqs} />
          </Reveal>
        </div>
      </section>

      <section className="section pdp-related">
        <div className="container">
          <Reveal className="section-head">
            <div>
              <span className="eyebrow">Pairs well with</span>
              <h2>
                Or explore <em>another build.</em>
              </h2>
            </div>
            <div className="section-head-side">
              <Link to="/store" className="text-link">
                View all builds <ArrowRight size={16} strokeWidth={2.3} />
              </Link>
            </div>
          </Reveal>

          <div className="product-grid product-grid-related">
            {related.map((item, index) => (
              <Reveal key={item.id} delay={index * 65}>
                <ProductCard product={item} onAdd={(productId) => addItem(productId)} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="pdp-sticky">
        <div>
          <span>{product.name}</span>
          <strong>
            {product.pricePrefix ? `${product.pricePrefix} ` : ''}
            {formatPrice(product.price)}
            {product.priceSuffix}
          </strong>
        </div>
        <button type="button" className="btn btn-ink" onClick={() => addItem(product.id)}>
          Add to bag <span className="btn-plus">+</span>
        </button>
      </div>
    </>
  );
}
