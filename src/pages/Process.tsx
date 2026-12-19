import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, HeartHandshake, MessageCircle, ShieldCheck } from 'lucide-react';
import { Accordion } from '../components/Accordion';
import { Reveal } from '../components/Reveal';
import { PROCESS_STEPS, SITE_FAQS } from '../data/content';
import { usePageMeta } from '../lib/seo';

const NEED_FROM_YOU = [
  {
    title: 'One decision-maker',
    description:
      'One person who can say “yes, that’s right” at each review. You can still gather feedback from your team — consolidate it into one list before sending.',
  },
  {
    title: 'Feedback within 2 business days',
    description:
      'We plan around quick, consolidated feedback. It is the single biggest thing that keeps a launch date honest.',
  },
  {
    title: 'Content and access when due',
    description:
      'Copy, photos, logins and brand assets by the agreed date. If something is missing, tell us early — we can usually work around it or help.',
  },
  {
    title: 'A real problem to solve',
    description:
      'Come with the outcome you need, not a 40-page feature list. We will pressure-test the idea with you and cut what does not earn its place in version one.',
  },
];

const CALM_RULES = [
  'Weekly demo on a live staging link — you never wait weeks to see progress.',
  'One shared project hub for files, decisions and the launch checklist.',
  'Fixed scope for version one. New ideas are parked, scoped and priced in writing.',
  'No surprise invoices. You approve every additional cost before it happens.',
];

const PROCESS_FAQS = SITE_FAQS.slice(0, 5);

export function Process() {
  usePageMeta({
    title: 'How we work — From first call to launch day',
    description:
      'A calm, clear process: scope, design, build and launch. Weekly demos, fixed scope and no surprise invoices — see exactly how Riefter runs a project.',
    path: '/process',
  });

  return (
    <>
      <section className="page-hero process-hero">
        <div className="container">
          <div className="process-hero-grid">
            <div>
              <Reveal>
                <span className="eyebrow">How we work</span>
              </Reveal>
              <Reveal delay={60}>
                <h1>
                  From first call
                  <br />
                  to <em>launch day.</em>
                </h1>
              </Reveal>
            </div>
            <Reveal delay={140} className="process-hero-side">
              <p>
                Great projects are not magic — they are well-run. Here is exactly how a Riefter
                build moves from a rough idea to a live product, and what you can expect from us
                at every stage.
              </p>
              <div className="process-hero-pills">
                <span>Scope · Days 1–3</span>
                <span>Design · Week 1</span>
                <span>Build · Weeks 2–6</span>
                <span>Launch · +30 days care</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section process-timeline-section">
        <div className="container">
          <div className="process-timeline">
            {PROCESS_STEPS.map((step, index) => (
              <Reveal key={step.number} delay={index * 60}>
                <article className="timeline-row">
                  <div className="timeline-left">
                    <span className="timeline-num">{step.number}</span>
                    <span className="timeline-time">{step.timing}</span>
                  </div>
                  <div className="timeline-main">
                    <h2>{step.title}</h2>
                    <p className="timeline-summary">{step.summary}</p>
                    <p className="timeline-desc">{step.description}</p>
                    <ul className="timeline-bullets">
                      {step.bullets.map((bullet) => (
                        <li key={bullet}>
                          <Check size={14} strokeWidth={2.7} /> {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section process-rules-section">
        <div className="container process-rules-grid">
          <Reveal>
            <div className="rules-card rules-card-lime">
              <span className="eyebrow">How we keep it calm</span>
              <h2>
                Four rules we <em>don’t break.</em>
              </h2>
              <ul className="rules-list">
                {CALM_RULES.map((rule, index) => (
                  <li key={rule}>
                    <span>0{index + 1}</span>
                    {rule}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <div className="rules-card rules-card-ink">
              <span className="eyebrow eyebrow-light">How we stay aligned</span>
              <h2>
                What we need <em>from you.</em>
              </h2>
              <div className="need-list">
                {NEED_FROM_YOU.map((item) => (
                  <div key={item.title} className="need-item">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section after-launch-section">
        <div className="container">
          <Reveal>
            <div className="after-launch">
              <div className="after-launch-copy">
                <span className="eyebrow">After launch day</span>
                <h2>
                  We don’t disappear <em>when the site goes live.</em>
                </h2>
                <p>
                  Every build includes 30 days of post-launch support for fixes and small tweaks.
                  After that, you can take the keys and run with our handover docs — or keep us in
                  your corner with a Care Plan for hosting, updates, monitoring and one meaningful
                  improvement every month.
                </p>
                <div className="after-launch-actions">
                  <Link to="/store/care-plan" className="btn btn-ink btn-lg">
                    See the Care Plan <ArrowRight size={18} strokeWidth={2.3} />
                  </Link>
                  <Link to="/start" className="btn btn-outline btn-lg">
                    Start a project
                  </Link>
                </div>
              </div>
              <div className="after-launch-points">
                <div>
                  <HeartHandshake size={22} strokeWidth={1.9} />
                  <strong>30 days included</strong>
                  <span>Fixes, tweaks and real-world wobbles handled.</span>
                </div>
                <div>
                  <ShieldCheck size={22} strokeWidth={1.9} />
                  <strong>You own it all</strong>
                  <span>Code, design files, accounts and handover notes.</span>
                </div>
                <div>
                  <MessageCircle size={22} strokeWidth={1.9} />
                  <strong>Ongoing, if you want</strong>
                  <span>Care Plan from $150/mo. Cancel with 30 days’ notice.</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section faq-section">
        <div className="container faq-grid">
          <Reveal className="faq-intro">
            <span className="eyebrow">Good to know</span>
            <h2>
              Working together, <em>explained.</em>
            </h2>
            <p>
              A few practical questions people usually ask before kickoff. Anything else, just{' '}
              <Link to="/start" className="inline-link">
                ask directly
              </Link>
              .
            </p>
            <Link to="/start" className="text-link">
              Send a project brief <ArrowUpRight size={16} strokeWidth={2.3} />
            </Link>
          </Reveal>
          <Reveal delay={90}>
            <Accordion items={PROCESS_FAQS} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
