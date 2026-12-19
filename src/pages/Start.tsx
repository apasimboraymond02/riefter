import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Clock, MessageSquare, ShieldCheck } from 'lucide-react';
import { BriefForm } from '../components/BriefForm';
import { Reveal } from '../components/Reveal';
import { getConfig } from '../lib/config';
import { usePageMeta } from '../lib/seo';

const NEXT_STEPS = [
  {
    title: 'You send this brief',
    meta: 'About 2 minutes',
    description: 'Tell us the idea, the problem or the result you want. Rough is fine.',
  },
  {
    title: 'We reply within 1 business day',
    meta: 'Real reply, from a human',
    description: 'Expect a few sharp questions or a link to book a short fit call.',
  },
  {
    title: 'You get a fixed plan & quote',
    meta: 'Usually within 2–3 days',
    description: 'Scope, price, launch window and next steps — all in writing before you commit.',
  },
];

export function Start() {
  const config = getConfig();
  usePageMeta({
    title: 'Start a project — Tell us what you’re building',
    description:
      'Have a custom website, app or software idea? Send Riefter a short brief and get a reply within one business day with next steps and a fixed quote.',
    path: '/start',
  });

  return (
    <>
      <section className="page-hero start-hero">
        <div className="container">
          <div className="start-hero-grid">
            <div>
              <Reveal>
                <span className="eyebrow">Start a project</span>
              </Reveal>
              <Reveal delay={60}>
                <h1>
                  Tell us what
                  <br />
                  you’re <em>building.</em>
                </h1>
              </Reveal>
            </div>
            <Reveal delay={140} className="start-hero-side">
              <p>
                Got an idea that doesn’t fit a box? Good. Give us the rough version — what it is,
                who it’s for and what “done” looks like. We’ll help shape the rest.
              </p>
              <div className="start-hero-meta">
                <span>
                  <Clock size={15} strokeWidth={2.2} /> Reply within 1 business day
                </span>
                <span>
                  <MessageSquare size={15} strokeWidth={2.2} /> No obligation, no hard sell
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section start-section" id="brief">
        <div className="container start-grid">
          <aside className="start-aside">
            <Reveal>
              <div className="start-next">
                <span className="eyebrow">What happens next</span>
                <ol>
                  {NEXT_STEPS.map((step, index) => (
                    <li key={step.title}>
                      <span className="start-step-num">0{index + 1}</span>
                      <div>
                        <h3>{step.title}</h3>
                        <small>{step.meta}</small>
                        <p>{step.description}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className="start-shop-card">
                <div className="start-shop-icon">
                  <ArrowUpRight size={20} strokeWidth={2.2} />
                </div>
                <div>
                  <span className="eyebrow">In a hurry?</span>
                  <h3>Start from a proven build instead.</h3>
                  <p>
                    Websites, stores, web apps, mobile apps and monthly care — with clear starting
                    prices and launch windows.
                  </p>
                  <Link to="/store" className="text-link">
                    Browse the builds <ArrowRight size={15} strokeWidth={2.3} />
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="start-email">
                <span className="eyebrow">Rather just email?</span>
                <p>Write to us directly and we’ll take it from there.</p>
                <a href={`mailto:${config.orderEmail}`} className="text-link">
                  {config.orderEmail} <ArrowUpRight size={15} strokeWidth={2.3} />
                </a>
              </div>
            </Reveal>
          </aside>

          <Reveal delay={80} className="start-form-col">
            <div className="form-card">
              <div className="form-card-head">
                <span className="form-step">01</span>
                <div>
                  <h2>Your project brief</h2>
                  <p>The more context you give, the more useful our first reply will be.</p>
                </div>
              </div>
              <BriefForm kind="custom" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="start-trust">
        <div className="container start-trust-grid">
          <div>
            <ShieldCheck size={20} strokeWidth={2} />
            <strong>Your idea stays yours.</strong>
            <span>Happy to sign an NDA before you share sensitive details — just ask.</span>
          </div>
          <div>
            <MessageSquare size={20} strokeWidth={2} />
            <strong>Straight answers, fast.</strong>
            <span>If we’re not the right fit, we’ll tell you early and point you in a better direction.</span>
          </div>
          <div>
            <Clock size={20} strokeWidth={2} />
            <strong>No pressure, ever.</strong>
            <span>No automated sales sequence. One thoughtful reply from the person who’ll do the work.</span>
          </div>
        </div>
      </section>
    </>
  );
}
