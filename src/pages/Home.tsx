import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { HeroShowcase } from '../components/HeroShowcase';
import { ProductCard } from '../components/ProductCard';
import { ReadyMadeCard } from '../components/ReadyMadeCard';
import { Accordion } from '../components/Accordion';
import { Reveal } from '../components/Reveal';
import { CUSTOM_BUILDS, PROCESS_STEPS, SITE_FAQS } from '../data/content';
import { PRODUCTS } from '../data/products';
import { READY_MADE } from '../data/ready-made';
import { useCart } from '../lib/cart';
import { getConfig } from '../lib/config';

const TICKER_ITEMS = [
  'Websites',
  'Online stores',
  'Web apps',
  'Mobile apps',
  'Dashboards',
  'Automations',
  'Ready-made builds',
  'MVPs',
  'Care plans',
];

const TOOLKIT = ['React', 'TypeScript', 'Next.js', 'Node.js', 'Postgres', 'Stripe', 'Paystack', 'React Native', 'Expo', 'Figma', 'Tailwind', 'Sanity'];

export function Home() {
  const { addItem } = useCart();
  const config = getConfig();

  const featured = PRODUCTS.filter((product) => product.featured);
  const featuredReadyMade = READY_MADE.filter((item) => item.featured).slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <Reveal>
              <p className="hero-kicker">
                <span className="pulse-dot" />
                Independent software studio · Booking new builds
              </p>
            </Reveal>

            <Reveal delay={70}>
              <h1>
                Software, built
                <br />
                to <em>ship.</em>
              </h1>
            </Reveal>

            <Reveal delay={140}>
              <p className="hero-lede">
                Riefter designs and builds websites, online stores, web apps and mobile apps
                for businesses that would rather move than wait.
              </p>
            </Reveal>

            <Reveal delay={210}>
              <div className="hero-actions">
                <Link to="/store" className="btn btn-ink btn-lg">
                  Shop the builds <ArrowRight size={18} strokeWidth={2.3} />
                </Link>
                <Link to="/start" className="btn btn-outline btn-lg">
                  Start a custom project
                </Link>
              </div>
            </Reveal>

            <Reveal delay={280}>
              <ul className="hero-proof">
                <li>
                  <Check size={15} strokeWidth={2.6} /> Fixed scope &amp; price
                </li>
                <li>
                  <Check size={15} strokeWidth={2.6} /> 2–8 week builds
                </li>
                <li>
                  <Check size={15} strokeWidth={2.6} /> Direct to the builder
                </li>
              </ul>
            </Reveal>
          </div>

          <Reveal delay={160} className="hero-art-wrap">
            <HeroShowcase />
          </Reveal>
        </div>
      </section>

      {/* Ticker */}
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((copy) => (
            <div className="ticker-group" key={copy}>
              {TICKER_ITEMS.map((item) => (
                <span key={`${copy}-${item}`}>
                  {item} <i>✳</i>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Intro */}
      <section className="section intro-section">
        <div className="container">
          <Reveal>
            <span className="eyebrow">01 — The point</span>
          </Reveal>
          <div className="intro-grid">
            <Reveal delay={60}>
              <h2 className="display-lg">
                Good software shouldn’t feel like <em>a gamble.</em>
              </h2>
            </Reveal>
            <Reveal delay={140} className="intro-side">
              <p>
                Too many digital projects start with a big invoice and a foggy plan. Riefter flips
                that: a tight scope, a fixed price and working software in front of you every week
                until launch.
              </p>
              <p>
                You get senior product thinking, sharp design and dependable engineering — without
                the account layers, endless change orders or six-month wait.
              </p>
              <div className="intro-facts">
                <div>
                  <strong>2–8</strong>
                  <span>weeks from kickoff to launch</span>
                </div>
                <div>
                  <strong>$0</strong>
                  <span>surprise invoices. New scope gets quoted first.</span>
                </div>
                <div>
                  <strong>1</strong>
                  <span>direct line to the person building it</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Store preview */}
      <section className="section store-section" id="builds">
        <div className="container">
          <div className="section-head">
            <Reveal>
              <span className="eyebrow">02 — The builds</span>
              <h2>
                Pick a start.
                <br />
                <em>Make it yours.</em>
              </h2>
            </Reveal>
            <Reveal delay={100} className="section-head-side">
              <p>
                Clear scopes, honest starting prices and launch windows we put in writing. Add what
                fits to your bag — or mix and match.
              </p>
              <Link to="/store" className="text-link">
                Compare all builds <ArrowRight size={16} strokeWidth={2.3} />
              </Link>
            </Reveal>
          </div>

          <div className="product-grid product-grid-home">
            {featured.map((product, index) => (
              <Reveal key={product.id} delay={index * 70}>
                <ProductCard product={product} onAdd={(id) => addItem(id)} />
              </Reveal>
            ))}
          </div>

          <p className="store-footnote">
            All prices in USD. Final scope and quote are confirmed before any payment — no surprises.
          </p>
        </div>
      </section>

      {/* Ready-made */}
      <section className="section ready-home-section" id="ready-made">
        <div className="container">
          <div className="section-head">
            <Reveal>
              <span className="eyebrow">Already built · For sale now</span>
              <h2>
                Ready-made.
                <br />
                <em>Yours in under 24 hours.</em>
              </h2>
            </Reveal>
            <Reveal delay={100} className="section-head-side">
              <p>
                Apps, automation tools, storefronts and industry websites that are already built and
                tested. We brand them, customise them and ship in under a day — and every listing
                explains how you can make money with it.
              </p>
              <Link to="/ready-made" className="text-link">
                Browse all ready-made <ArrowRight size={16} strokeWidth={2.3} />
              </Link>
            </Reveal>
          </div>

          <div className="product-grid product-grid-home">
            {featuredReadyMade.map((item, index) => (
              <Reveal key={item.id} delay={index * 70}>
                <ReadyMadeCard item={item} onAdd={(id) => addItem(id)} />
              </Reveal>
            ))}
          </div>

          <p className="store-footnote">
            One-time price. Customisation and shipping included — delivered in under 24 hours.
          </p>
        </div>
      </section>

      {/* Custom builds */}
      <section className="section custom-section">
        <div className="container">
          <Reveal>
            <div className="custom-card">
              <div className="custom-copy">
                <span className="eyebrow">Something else in mind?</span>
                <h2>
                  Custom builds,
                  <br />
                  <em>scoped with care.</em>
                </h2>
                <p>
                  If it doesn’t fit a box, good. We scope internal tools, automations, AI features,
                  integrations and rescues the same way: small enough to launch, solid enough to grow.
                </p>
                <ul className="custom-list">
                  {CUSTOM_BUILDS.map((item) => (
                    <li key={item}>
                      <span>+</span> {item}
                    </li>
                  ))}
                </ul>
                <Link to="/start" className="btn btn-ink btn-lg">
                  Tell us what you’re building <ArrowUpRight size={18} strokeWidth={2.3} />
                </Link>
              </div>

              <div className="orbit" aria-hidden="true">
                <svg viewBox="0 0 420 420" className="orbit-svg">
                  <defs>
                    <path
                      id="orbit-path"
                      d="M210,210 m-166,0 a166,166 0 1,1 332,0 a166,166 0 1,1 -332,0"
                    />
                  </defs>
                  <g className="orbit-rotor">
                    <text className="orbit-text">
                      <textPath href="#orbit-path" startOffset="0" textLength="1026" lengthAdjust="spacing">
                        FIXED SCOPE ✦ CLEAR PRICE ✦ WEEKLY DEMOS ✦ REAL LAUNCH ✦ FIXED SCOPE ✦
                        CLEAR PRICE ✦ WEEKLY DEMOS ✦ REAL LAUNCH ✦
                      </textPath>
                    </text>
                  </g>
                  <circle cx="210" cy="210" r="118" fill="#F3EFE6" />
                  <path
                    d="M210 134c5 44 24 63 68 68-44 5-63 24-68 68-5-44-24-63-68-68 44-5 63-24 68-68Z"
                    fill="#D9FF4A"
                  />
                  <text x="210" y="206" textAnchor="middle" className="orbit-small">
                    BIG IDEA?
                  </text>
                  <text x="210" y="232" textAnchor="middle" className="orbit-big">
                    Let’s scope it.
                  </text>
                  <text x="210" y="251" textAnchor="middle" className="orbit-tiny">
                    Reply in 1 business day
                  </text>
                </svg>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="section process-section">
        <div className="container">
          <div className="section-head section-head-light">
            <Reveal>
              <span className="eyebrow eyebrow-light">03 — How it works</span>
              <h2>
                Four steps.
                <br />
                <em>Zero mystery.</em>
              </h2>
            </Reveal>
            <Reveal delay={100} className="section-head-side">
              <p>
                You always know what’s happening this week, what comes next and what it costs.
                No black boxes, no radio silence.
              </p>
              <Link to="/process" className="text-link text-link-light">
                See the full process <ArrowRight size={16} strokeWidth={2.3} />
              </Link>
            </Reveal>
          </div>

          <div className="process-grid">
            {PROCESS_STEPS.map((step, index) => (
              <Reveal key={step.number} delay={index * 80}>
                <article className="process-step">
                  <div className="process-top">
                    <span className="process-num">{step.number}</span>
                    <span className="process-time">{step.timing}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p className="process-summary">{step.summary}</p>
                  <p className="process-desc">{step.description}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="process-foot">
            <Link to="/start" className="btn btn-lime btn-lg">
              Start with a short brief <ArrowRight size={18} strokeWidth={2.3} />
            </Link>
            <span>No commitment. We’ll tell you if we’re not the right fit.</span>
          </Reveal>
        </div>
      </section>

      {/* Why Riefter / bento */}
      <section className="section different-section">
        <div className="container">
          <div className="section-head">
            <Reveal>
              <span className="eyebrow">04 — Why Riefter</span>
              <h2>
                Senior craft,
                <br />
                <em>without the agency layers.</em>
              </h2>
            </Reveal>
            <Reveal delay={100} className="section-head-side">
              <p>
                Big-agency polish, small-studio pace. You get the person doing the work, a plan you
                can read in two minutes and code you can build on.
              </p>
            </Reveal>
          </div>

          <div className="bento">
            <Reveal className="bento-cell bento-cell-direct">
              <article className="bento-card bento-direct">
                <span className="bento-kicker">01 — Direct</span>
                <h3>
                  Talk to the person
                  <br />
                  <em>writing the code.</em>
                </h3>
                <p>
                  No account managers and no game of telephone. The person who scopes your project
                  designs and builds it — so decisions are fast and nothing gets lost in translation.
                </p>
                <div className="chat-demo" aria-hidden="true">
                  <div className="chat-bubble chat-them">Can we tighten the hero?</div>
                  <div className="chat-bubble chat-us">
                    Already on staging <span>→</span>
                  </div>
                  <div className="chat-meta">
                    <span className="pulse-dot pulse-dot-light" /> Staging updated · just now
                  </div>
                </div>
              </article>
            </Reveal>

            <Reveal delay={80} className="bento-cell bento-cell-fixed">
              <article className="bento-card bento-fixed">
                <span className="bento-kicker">02 — Fixed</span>
                <h3>
                  Scope, price, date.
                  <br />
                  <em>In writing.</em>
                </h3>
                <p>
                  You approve a clear scope and fixed quote before we start. New ideas are welcome —
                  they get priced first, never quietly added to the bill.
                </p>
                <div className="receipt" aria-hidden="true">
                  <div>
                    <span>Scope</span>
                    <b>Agreed</b>
                  </div>
                  <div>
                    <span>Price</span>
                    <b>Fixed</b>
                  </div>
                  <div>
                    <span>Launch window</span>
                    <b>Booked</b>
                  </div>
                  <div className="receipt-total">
                    <span>Surprise invoices</span>
                    <b>$0</b>
                  </div>
                </div>
              </article>
            </Reveal>

            <Reveal className="bento-cell bento-cell-built">
              <article className="bento-card bento-built">
                <span className="bento-kicker">03 — Built to last</span>
                <h3>
                  Not just pretty.
                  <br />
                  <em>Properly engineered.</em>
                </h3>
                <p>
                  Fast pages, clean code, secure foundations and a handover you can actually use.
                  Your team gets the keys, the docs and the accounts.
                </p>
                <ul className="toolkit" aria-label="Tools we work with">
                  {TOOLKIT.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </article>
            </Reveal>

            <Reveal delay={80} className="bento-cell bento-cell-care">
              <article className="bento-card bento-care">
                <span className="bento-kicker">04 — In your corner</span>
                <h3>
                  Launch day is the start,
                  <br />
                  <em>not the finish.</em>
                </h3>
                <p>
                  Every build includes 30 days of post-launch support. Keep us close with a Care
                  Plan for hosting, updates and one meaningful improvement every month.
                </p>
                <Link to="/store/care-plan" className="text-link">
                  Explore the Care Plan <ArrowRight size={16} strokeWidth={2.3} />
                </Link>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section faq-section" id="faq">
        <div className="container faq-grid">
          <Reveal className="faq-intro">
            <span className="eyebrow">05 — Straight answers</span>
            <h2>
              Questions?
              <br />
              <em>Good.</em>
            </h2>
            <p>
              If yours isn’t here, ask directly. You’ll get a plain answer from a human, not a sales
              dance.
            </p>
            <a href={`mailto:${config.orderEmail}`} className="text-link">
              {config.orderEmail} <ArrowUpRight size={16} strokeWidth={2.3} />
            </a>
          </Reveal>

          <Reveal delay={100}>
            <Accordion items={SITE_FAQS.slice(0, 6)} />
            <p className="faq-more">
              More questions?{' '}
              <Link to="/process" className="inline-link">
                See how we work
              </Link>{' '}
              or{' '}
              <Link to="/start" className="inline-link">
                just ask us
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section final-cta">
        <div className="container final-cta-inner">
          <Reveal>
            <span className="eyebrow">Ready when you are</span>
            <h2>
              Let’s build something
              <br />
              <em>worth clicking.</em>
            </h2>
            <p>
              Pick a build from the store, or send a two-minute brief. You’ll hear back within one
              business day.
            </p>
            <div className="final-actions">
              <Link to="/store" className="btn btn-ink btn-lg">
                Browse the builds <ArrowRight size={18} strokeWidth={2.3} />
              </Link>
              <Link to="/start" className="btn btn-outline btn-lg">
                Start a project
              </Link>
            </div>
          </Reveal>
          <div className="final-star" aria-hidden="true">
            <svg viewBox="0 0 200 200">
              <path
                d="M100 12c6 52 30 76 88 88-58 12-82 36-88 88-6-52-30-76-88-88 58-12 82-36 88-88Z"
                fill="currentColor"
              />
            </svg>
          </div>
        </div>
      </section>
    </>
  );
}
