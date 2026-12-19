import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Mail, ShieldCheck, ShoppingBag } from 'lucide-react';
import { BriefForm } from '../components/BriefForm';
import { ProductVisual } from '../components/ProductVisual';
import { formatPrice } from '../data/products';
import { useCart } from '../lib/cart';
import { getConfig } from '../lib/config';
import { usePageMeta } from '../lib/seo';

const NEXT_STEPS = [
  'Send this brief — no payment today',
  'We reply with questions or a quick fit call',
  'You get a fixed quote, scope and start date',
  'We build, you review weekly, we launch',
];

export function Checkout() {
  const { lines, count, oneTimeTotal, monthlyTotal, clearCart } = useCart();
  const [orderSent, setOrderSent] = useState<string | null>(null);
  const config = getConfig();

  usePageMeta({
    title: 'Checkout — Send your build brief',
    description: 'Tell us about your project and we’ll confirm scope, price and your start date.',
    path: '/checkout',
    noIndex: true,
  });

  const handleOrderSuccess = (email: string) => {
    setOrderSent(email);
    clearCart();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (orderSent) {
    return (
      <section className="checkout-success">
        <div className="container checkout-success-inner">
          <div className="brief-success-icon">
            <CheckCircle2 size={34} strokeWidth={1.8} />
          </div>
          <span className="eyebrow">Brief received</span>
          <h1>
            Nice one. <em>Talk soon.</em>
          </h1>
          <p>
            Your brief is in. We’ll reply to <strong>{orderSent}</strong> within one business day
            with any quick questions, a fixed quote and the next available start date.
          </p>
          <div className="checkout-success-next">
            <h2>What happens now</h2>
            <ol>
              <li>
                <span>01</span> We read your brief properly — no auto-reply loop.
              </li>
              <li>
                <span>02</span> You get a reply within one business day with next steps or a short
                fit call.
              </li>
              <li>
                <span>03</span> Once scope and price are agreed, we send a simple proposal and
                invoice to reserve your build slot.
              </li>
            </ol>
          </div>
          <div className="checkout-success-actions">
            <Link to="/" className="btn btn-ink btn-lg">
              Back to home <ArrowRight size={18} strokeWidth={2.3} />
            </Link>
            <Link to="/store" className="btn btn-outline btn-lg">
              Keep browsing builds
            </Link>
          </div>
        </div>
      </section>
    );
  }

  if (lines.length === 0) {
    return (
      <section className="checkout-empty">
        <div className="container checkout-empty-inner">
          <div className="cart-empty-art">
            <ShoppingBag size={32} strokeWidth={1.6} />
          </div>
          <span className="eyebrow">Checkout</span>
          <h1>
            Your bag is <em>empty.</em>
          </h1>
          <p>
            Pick a build from the store first — or skip the bag and send a custom project brief.
            Either way, we’ll take it from there.
          </p>
          <div className="checkout-empty-actions">
            <Link to="/store" className="btn btn-ink btn-lg">
              Browse the builds <ArrowRight size={18} strokeWidth={2.3} />
            </Link>
            <Link to="/start" className="btn btn-outline btn-lg">
              Start a custom project
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="page-hero checkout-hero">
        <div className="container">
          <span className="eyebrow">Checkout — step 2 of 2</span>
          <h1>
            Tell us where
            <br />
            you’re <em>headed.</em>
          </h1>
          <p className="checkout-lede">
            A few details so we can confirm the right scope, a fixed quote and your start date.
            It takes about two minutes, and no payment is taken today.
          </p>
        </div>
      </section>

      <section className="section checkout-section">
        <div className="container checkout-grid">
          <div className="checkout-form-col">
            <div className="form-card">
              <div className="form-card-head">
                <span className="form-step">01</span>
                <div>
                  <h2>Your project brief</h2>
                  <p>Fields marked * are required. Rough answers are completely fine.</p>
                </div>
              </div>
              <BriefForm kind="order" onOrderSuccess={handleOrderSuccess} />
            </div>
          </div>

          <aside className="checkout-aside" aria-label="Order summary">
            <div className="order-summary">
              <div className="order-summary-head">
                <span className="eyebrow">Your bag</span>
                <span className="order-count">
                  {count} {count === 1 ? 'item' : 'items'}
                </span>
              </div>

              <ul className="order-lines">
                {lines.map(({ product, quantity }) => (
                  <li key={product.id} className="order-line">
                    <Link
                      to={`/store/${product.id}`}
                      className={`order-thumb accent-${product.accent}`}
                      aria-label={`View ${product.name}`}
                    >
                      <ProductVisual id={product.id} />
                    </Link>
                    <div className="order-line-copy">
                      <Link to={`/store/${product.id}`}>{product.name}</Link>
                      <span>
                        {product.timeline} · Qty {quantity}
                      </span>
                    </div>
                    <strong>
                      {formatPrice(product.price * quantity)}
                      {product.priceSuffix && <em>{product.priceSuffix}</em>}
                    </strong>
                  </li>
                ))}
              </ul>

              <div className="order-totals">
                {oneTimeTotal > 0 && (
                  <div>
                    <span>One-time builds</span>
                    <b>{formatPrice(oneTimeTotal)}</b>
                  </div>
                )}
                {monthlyTotal > 0 && (
                  <div>
                    <span>Monthly care</span>
                    <b>
                      {formatPrice(monthlyTotal)}
                      <em>/mo</em>
                    </b>
                  </div>
                )}
                <div className="order-due">
                  <span>Due today</span>
                  <b>$0</b>
                </div>
              </div>

              <p className="order-fineprint">
                This is an estimate. We confirm final scope and a fixed quote before any invoice is
                sent, so there are no surprises.
              </p>
            </div>

            <div className="checkout-next-card">
              <span className="eyebrow eyebrow-light">What happens next</span>
              <ol>
                {NEXT_STEPS.map((step, index) => (
                  <li key={step}>
                    <span>0{index + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            <div className="checkout-help">
              <ShieldCheck size={20} strokeWidth={1.9} />
              <div>
                <strong>Prefer to just email?</strong>
                <p>
                  Send your brief to{' '}
                  <a href={`mailto:${config.orderEmail}`}>
                    <Mail size={13} strokeWidth={2.2} /> {config.orderEmail}
                  </a>
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
