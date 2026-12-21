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
import { ProductVisual } from '../components/ProductVisual';
import { ReadyMadeCard } from '../components/ReadyMadeCard';
import { Reveal } from '../components/Reveal';
import { formatPrice } from '../data/products';
import { READY_MADE, getReadyMade } from '../data/ready-made';
import { useCart } from '../lib/cart';
import { NotFound } from './NotFound';

export function ReadyMadeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem, closeCart } = useCart();
  const item = getReadyMade(id);

  if (!item) return <NotFound />;

  const related = READY_MADE.filter(
    (entry) => entry.id !== item.id && entry.category === item.category,
  )
    .concat(READY_MADE.filter((entry) => entry.id !== item.id && entry.featured))
    .filter((entry, index, list) => list.findIndex((other) => other.id === entry.id) === index)
    .slice(0, 3);

  const handleBuyNow = () => {
    addItem(item.id);
    closeCart();
    navigate('/checkout');
  };

  return (
    <>
      <section className={`pdp-hero accent-${item.accent}`}>
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/ready-made">
              <ArrowLeft size={14} strokeWidth={2.2} /> Ready-made
            </Link>
            <span>/</span>
            <span>{item.categoryLabel}</span>
            <span>/</span>
            <span aria-current="page">{item.name}</span>
          </nav>

          <div className="pdp-hero-grid">
            <div className="pdp-copy">
              <Reveal>
                <div className="pdp-meta">
                  <span className="pdp-code">{item.code}</span>
                  <span>{item.categoryLabel}</span>
                  <span className="pdp-available">
                    <i /> Ready to ship
                  </span>
                </div>
              </Reveal>

              <Reveal delay={60}>
                <h1>{item.name}</h1>
              </Reveal>

              <Reveal delay={110}>
                <p className="pdp-tagline">{item.tagline}</p>
              </Reveal>

              <Reveal delay={160}>
                <p className="pdp-price-line">
                  <strong>{formatPrice(item.price)}</strong>
                  <span>
                    <Clock size={15} strokeWidth={2.2} /> {item.shipping}
                  </span>
                </p>
              </Reveal>

              <Reveal delay={210}>
                <div className="pdp-actions">
                  <button type="button" className="btn btn-ink btn-lg" onClick={() => addItem(item.id)}>
                    Add to bag <span className="btn-plus">+</span>
                  </button>
                  <button type="button" className="btn btn-outline btn-lg" onClick={handleBuyNow}>
                    Buy &amp; customise <ArrowRight size={18} strokeWidth={2.3} />
                  </button>
                </div>
              </Reveal>

              <Reveal delay={260}>
                <ul className="pdp-assurances">
                  <li>
                    <Check size={15} strokeWidth={2.6} /> Customised &amp; shipped in under 24 hours
                  </li>
                  <li>
                    <Check size={15} strokeWidth={2.6} /> One round of refinements included
                  </li>
                  <li>
                    <Check size={15} strokeWidth={2.6} /> You own the code and accounts
                  </li>
                </ul>
              </Reveal>
            </div>

            <Reveal delay={140} className="pdp-visual-wrap">
              <div className={`pdp-visual accent-${item.accent}`}>
                <ProductVisual id={item.id} />
                <span className="pdp-visual-sticker">
                  <Clock size={13} strokeWidth={2.2} /> Ships in under 24h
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
                <span>One-time price</span>
                <strong>{formatPrice(item.price)}</strong>
              </div>
            </Reveal>
            <Reveal delay={70} className="pdp-fact">
              <Clock size={20} strokeWidth={1.9} />
              <div>
                <span>Customisation &amp; shipping</span>
                <strong>Under 24 hours</strong>
              </div>
            </Reveal>
            <Reveal delay={140} className="pdp-fact">
              <ShieldCheck size={20} strokeWidth={1.9} />
              <div>
                <span>Built for</span>
                <strong>{item.industry}</strong>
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
            {item.overview.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
            <ul className="ready-stack" aria-label="Built with">
              {item.builtWith.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={100}>
            <div className="deliverables-card">
              <span className="eyebrow eyebrow-light">What you get</span>
              <h3>Included in the build</h3>
              <ul>
                {item.included.map((entry) => (
                  <li key={entry}>
                    <span>
                      <Check size={13} strokeWidth={2.8} />
                    </span>
                    {entry}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section ready-money-detail">
        <div className="container">
          <Reveal className="section-head">
            <div>
              <span className="eyebrow">How you make money</span>
              <h2>
                Buy it. Ship it. <em>Earn from it.</em>
              </h2>
            </div>
            <div className="section-head-side">
              <p>
                This is the part most product pages skip. Here is exactly how owners turn{' '}
                {item.name} into revenue — with realistic starting numbers, not hype.
              </p>
            </div>
          </Reveal>

          <div className="money-play-grid">
            {item.monetization.map((play, index) => (
              <Reveal key={play.title} delay={index * 70}>
                <article className="money-play">
                  <div className="money-play-top">
                    <span className="money-model">{play.model}</span>
                    <span className="money-play-num">0{index + 1}</span>
                  </div>
                  <h3>{play.title}</h3>
                  <p>{play.description}</p>
                  <div className="money-potential">
                    <span>Starting point</span>
                    <strong>{play.potential}</strong>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="money-note">
            <Wallet size={20} strokeWidth={1.9} />
            <p>{item.moneyNote}</p>
          </Reveal>
        </div>
      </section>

      <section className="section pdp-included">
        <div className="container">
          <Reveal className="section-head">
            <div>
              <span className="eyebrow">Make it yours</span>
              <h2>
                Customised and shipped <em>in under a day.</em>
              </h2>
            </div>
            <div className="section-head-side">
              <p>
                The build is already done. We apply your brand, load your content and connect your
                accounts — then test and deploy. Send complete assets and most products go live the
                same working day.
              </p>
            </div>
          </Reveal>

          <div className="included-cards">
            {item.customization.map((entry, index) => (
              <Reveal key={entry.title} delay={index * 55}>
                <article className="included-card">
                  <span className="included-num">0{index + 1}</span>
                  <h3>{entry.title}</h3>
                  <p>{entry.description}</p>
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
                  {item.idealBuyer.map((entry) => (
                    <li key={entry}>
                      <span className="fit-icon">
                        <Check size={14} strokeWidth={2.8} />
                      </span>
                      {entry}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className="fit-card fit-no">
                <span className="eyebrow">Probably not</span>
                <h2>
                  Look elsewhere <em>if…</em>
                </h2>
                <ul>
                  {item.notFitFor.map((entry) => (
                    <li key={entry}>
                      <span className="fit-icon">
                        <Minus size={14} strokeWidth={2.6} />
                      </span>
                      {entry}
                    </li>
                  ))}
                </ul>
                <div className="fit-no-foot">
                  <span>Sounds like you?</span>
                  <Link to="/start" className="text-link">
                    Ask about a custom build <ArrowUpRight size={15} strokeWidth={2.3} />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section pdp-faq">
        <div className="container faq-grid">
          <Reveal className="faq-intro">
            <span className="eyebrow">The details</span>
            <h2>
              {item.name} <em>FAQs.</em>
            </h2>
            <p>
              Still have a question that is not covered? Ask directly — you will get a straight
              answer within one business day.
            </p>
            <Link to="/start" className="text-link">
              Ask about {item.name} <ArrowUpRight size={16} strokeWidth={2.3} />
            </Link>
          </Reveal>

          <Reveal delay={90}>
            <Accordion items={item.faqs} />
          </Reveal>
        </div>
      </section>

      <section className="section pdp-related">
        <div className="container">
          <Reveal className="section-head">
            <div>
              <span className="eyebrow">Also ready to ship</span>
              <h2>
                Explore <em>another build.</em>
              </h2>
            </div>
            <div className="section-head-side">
              <Link to="/ready-made" className="text-link">
                View all ready-made <ArrowRight size={16} strokeWidth={2.3} />
              </Link>
            </div>
          </Reveal>

          <div className="product-grid product-grid-related">
            {related.map((entry, index) => (
              <Reveal key={entry.id} delay={index * 65}>
                <ReadyMadeCard item={entry} onAdd={(productId) => addItem(productId)} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="pdp-sticky">
        <div>
          <span>{item.name}</span>
          <strong>{formatPrice(item.price)}</strong>
        </div>
        <button type="button" className="btn btn-ink" onClick={() => addItem(item.id)}>
          Add to bag <span className="btn-plus">+</span>
        </button>
      </div>

      <section className="section ready-guarantee">
        <div className="container ready-guarantee-inner">
          <Sparkles size={22} strokeWidth={1.8} />
          <p>
            <strong>Under 24 hours, or we tell you why.</strong> If your assets are complete and
            something outside our control delays launch, you get a clear update and a new time —
            not silence.
          </p>
        </div>
      </section>
    </>
  );
}
