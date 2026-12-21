import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Clock, ShieldCheck, Sparkles, Wallet } from 'lucide-react';
import { Accordion } from '../components/Accordion';
import { ReadyMadeCard } from '../components/ReadyMadeCard';
import { Reveal } from '../components/Reveal';
import {
  READY_MADE,
  READY_MADE_CATEGORIES,
  READY_MADE_FAQ,
  type ReadyMadeCategoryId,
} from '../data/ready-made';
import { useCart } from '../lib/cart';

type FilterId = 'all' | ReadyMadeCategoryId;

const MONEY_MODELS = [
  {
    title: 'Run it as your own business',
    description:
      'Brand it as yours and keep what it earns — direct bookings, online orders, appointments or memberships. Most builds pay for themselves with a handful of customers.',
  },
  {
    title: 'Sell it as a service',
    description:
      'Deploy the same build for local businesses and charge a setup fee plus a monthly retainer for hosting, updates and support. One build, several clients.',
  },
  {
    title: 'Resell or license it',
    description:
      'Use it as the base for client work, or productise it for a niche under a commercial licence. You own the code, so there is no per-sale fee to us.',
  },
];

const SHIP_STEPS = [
  {
    number: '01',
    title: 'Pick your build',
    description:
      'Choose a product and send your logo, content, photos and account details. No discovery phase, no blank page.',
  },
  {
    number: '02',
    title: 'We customise it',
    description:
      'Your brand, content, payments and integrations are applied by the person who built the product.',
  },
  {
    number: '03',
    title: 'Live in under 24 hours',
    description:
      'We test, deploy and hand over with a walkthrough and documentation. The code and accounts are yours.',
  },
];

export function ReadyMade() {
  const { addItem } = useCart();
  const [filter, setFilter] = useState<FilterId>('all');

  const filtered = useMemo(
    () => (filter === 'all' ? READY_MADE : READY_MADE.filter((item) => item.category === filter)),
    [filter],
  );

  const countFor = (id: FilterId) =>
    id === 'all' ? READY_MADE.length : READY_MADE.filter((item) => item.category === id).length;

  return (
    <>
      <section className="page-hero ready-hero">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Ready-made — for sale now</span>
          </Reveal>
          <div className="store-hero-grid">
            <Reveal delay={60}>
              <h1>
                Already built.
                <br />
                <em>Live by tomorrow.</em>
              </h1>
            </Reveal>
            <Reveal delay={140} className="store-hero-side">
              <p>
                These are not templates sitting in a folder. Each one is a finished product — apps,
                automation tools, storefronts and industry websites — that we rebrand, customise and
                ship in under 24 hours.
              </p>
              <p>
                Every listing shows the price, what is included and exactly how the buyer can make
                money with it. Pick one, or ask us which fits.
              </p>
              <div className="store-stamps" aria-hidden="true">
                <span>
                  <Check size={13} strokeWidth={2.8} /> Ships in under 24h
                </span>
                <span>
                  <Check size={13} strokeWidth={2.8} /> Fixed price
                </span>
                <span>
                  <Check size={13} strokeWidth={2.8} /> You own the code
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section store-catalog ready-catalog">
        <div className="container">
          <div className="filter-bar" role="group" aria-label="Filter ready-made products by category">
            <div className="filter-chips">
              {READY_MADE_CATEGORIES.map((category) => (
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
              Showing {filtered.length} of {READY_MADE.length} ready-made products
            </p>
          </div>

          <div className="product-grid store-grid" key={filter}>
            {filtered.map((item, index) => (
              <Reveal key={item.id} delay={index * 50}>
                <ReadyMadeCard item={item} onAdd={(id) => addItem(id)} headingLevel="h2" />
              </Reveal>
            ))}
          </div>

          <p className="store-footnote">
            All prices in USD, one-time. Customisation and shipping are included — no payment is
            taken on this site until we confirm the details with you.
          </p>
        </div>
      </section>

      <section className="section ready-money-section">
        <div className="container">
          <div className="section-head">
            <Reveal>
              <span className="eyebrow">The point</span>
              <h2>
                A build is only useful <em>if it earns.</em>
              </h2>
            </Reveal>
            <Reveal delay={100} className="section-head-side">
              <p>
                Every product page includes a “How you make money” plan with realistic numbers. Here
                are the three models buyers use most.
              </p>
              <Link to="/start" className="text-link">
                Ask which model fits you <ArrowRight size={16} strokeWidth={2.3} />
              </Link>
            </Reveal>
          </div>

          <div className="money-grid">
            {MONEY_MODELS.map((model, index) => (
              <Reveal key={model.title} delay={index * 70}>
                <article className="money-card">
                  <span className="money-num">0{index + 1}</span>
                  <Wallet size={20} strokeWidth={1.8} />
                  <h3>{model.title}</h3>
                  <p>{model.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section ready-ship-section">
        <div className="container">
          <div className="ship-card">
            <Reveal className="ship-copy">
              <span className="eyebrow eyebrow-light">From pick to live</span>
              <h2>
                Customised and shipped
                <br />
                <em>in under 24 hours.</em>
              </h2>
              <p>
                The build is done. What is left is your brand, your content and your accounts — a
                focused handover, not a project. Send complete assets and most products go live the
                same working day.
              </p>
              <div className="ship-badges">
                <span>
                  <Clock size={15} strokeWidth={2.3} /> Under 24h turnaround
                </span>
                <span>
                  <ShieldCheck size={15} strokeWidth={2.3} /> Tested before handover
                </span>
                <span>
                  <Sparkles size={15} strokeWidth={2.3} /> One round of refinements
                </span>
              </div>
            </Reveal>

            <div className="ship-steps">
              {SHIP_STEPS.map((step, index) => (
                <Reveal key={step.number} delay={index * 80}>
                  <article className="ship-step">
                    <span className="ship-step-num">{step.number}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section faq-section faq-section-store">
        <div className="container faq-grid">
          <Reveal className="faq-intro">
            <span className="eyebrow">Before you buy</span>
            <h2>
              Ready-made,
              <br />
              <em>plain answers.</em>
            </h2>
            <p>
              Still unsure whether a ready-made product or a custom build fits? Send two lines about
              what you need and we will point you in the right direction.
            </p>
            <Link to="/start" className="text-link">
              Ask us directly <ArrowUpRight size={16} strokeWidth={2.3} />
            </Link>
          </Reveal>
          <Reveal delay={100}>
            <Accordion items={READY_MADE_FAQ} />
          </Reveal>
        </div>
      </section>

      <section className="section ready-cta-section">
        <div className="container ready-cta-inner">
          <Reveal>
            <span className="eyebrow">Nothing quite right?</span>
            <h2>
              Start from a build,
              <br />
              <em>or start from scratch.</em>
            </h2>
            <p>
              Ready-made products are the fastest route to something real. If your idea needs
              something custom, the fixed-scope store is one click away.
            </p>
            <div className="final-actions">
              <Link to="/store" className="btn btn-ink btn-lg">
                Browse custom builds <ArrowRight size={18} strokeWidth={2.3} />
              </Link>
              <Link to="/start" className="btn btn-outline btn-lg">
                Send a brief
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
