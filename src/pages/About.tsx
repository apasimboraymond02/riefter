import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { getConfig } from '../lib/config';
import { usePageMeta } from '../lib/seo';

const PRINCIPLES = [
  {
    number: '01',
    title: 'Clarity is a feature.',
    body: 'If you need a translator to understand your own project plan, we have failed. Scope, price and progress are always written in plain language.',
  },
  {
    number: '02',
    title: 'Ship, then sharpen.',
    body: 'A live product teaches you more in a week than a perfect mockup does in a month. We launch the important version first, then improve with evidence.',
  },
  {
    number: '03',
    title: 'Own the whole outcome.',
    body: 'Strategy, design and engineering sit at the same desk. Nobody passes the buck, and nobody says “that’s the other team’s job.”',
  },
  {
    number: '04',
    title: 'No black boxes.',
    body: 'You see the staging link, the decisions and the code. At handover you get the keys, the accounts and the notes — no hostage situations.',
  },
];

const TOOLKIT_GROUPS = [
  { label: 'Websites & stores', items: ['React', 'Next.js', 'Astro', 'Sanity', 'Shopify', 'Stripe', 'Paystack'] },
  { label: 'Web apps', items: ['TypeScript', 'Node.js', 'Postgres', 'Supabase', 'REST / APIs', 'Tailwind CSS'] },
  { label: 'Mobile apps', items: ['React Native', 'Expo', 'Firebase', 'Push notifications', 'App Store', 'Google Play'] },
  { label: 'Design & delivery', items: ['Figma', 'Framer', 'Vercel', 'Render', 'GitHub', 'Analytics'] },
];

export function About() {
  const config = getConfig();
  usePageMeta({
    title: 'About — A small software studio with big-studio standards',
    description:
      'Riefter is an independent software studio building websites, stores, web apps and mobile apps. Direct access to the builder, clear scope, sharp design and dependable engineering.',
    path: '/about',
  });

  return (
    <>
      <section className="page-hero about-hero">
        <div className="container">
          <div className="about-hero-grid">
            <div>
              <Reveal>
                <span className="eyebrow">About Riefter</span>
              </Reveal>
              <Reveal delay={60}>
                <h1>
                  A small studio with
                  <br />
                  <em>big-studio standards.</em>
                </h1>
              </Reveal>
            </div>
            <Reveal delay={140} className="about-hero-side">
              <p>
                Riefter is an independent software studio for businesses that want real software,
                not a deck and a promise. We design and build websites, online stores, web apps and
                mobile apps — then stick around to make sure they work in the wild.
              </p>
              <Link to="/store" className="btn btn-ink btn-lg">
                See what we build <ArrowRight size={18} strokeWidth={2.3} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section about-story">
        <div className="container about-story-grid">
          <Reveal>
            <span className="eyebrow">Why Riefter exists</span>
            <h2 className="display-lg">
              Good businesses deserve better than <em>“it’s almost ready.”</em>
            </h2>
          </Reveal>
          <Reveal delay={100} className="about-story-copy">
            <p>
              Too many good businesses lose months and money to projects that drift: vague scopes,
              rotating contacts, pretty mockups that never quite become working software, and a
              launch date that keeps sliding.
            </p>
            <p>
              Riefter is the alternative. We keep the studio deliberately small so the person who
              scopes your project is the person designing and building it. You get senior product
              thinking, sharp design and dependable engineering — without the layers that slow
              everything down.
            </p>
            <p>
              We are not trying to be everything to everyone. We are very good at taking a clear
              business problem, shaping it into a focused build and shipping it properly — on time,
              on scope, and ready for real customers.
            </p>
            <div className="about-signature">
              <span>— The builder behind Riefter</span>
              <small>Independent · Remote-friendly · Straight-talking</small>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section principles-section">
        <div className="container">
          <Reveal className="section-head">
            <div>
              <span className="eyebrow">How we think</span>
              <h2>
                Four principles. <em>No posters.</em>
              </h2>
            </div>
            <div className="section-head-side">
              <p>
                These are not wall art. They are the rules we use to make decisions when a project
                gets interesting.
              </p>
            </div>
          </Reveal>

          <div className="principles-grid">
            {PRINCIPLES.map((principle, index) => (
              <Reveal key={principle.number} delay={index * 70}>
                <article className={`principle-card principle-card-${index + 1}`}>
                  <span className="principle-num">{principle.number}</span>
                  <h3>{principle.title}</h3>
                  <p>{principle.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-direct-section">
        <div className="container">
          <Reveal>
            <div className="about-direct">
              <div className="about-direct-copy">
                <span className="eyebrow">Who you’ll work with</span>
                <h2>
                  The person on your kickoff call is <em>the person building it.</em>
                </h2>
                <p>
                  No account managers, no handoff to a mystery team, no ticket queue that swallows
                  your question. Riefter is built around direct access to the maker — so decisions
                  happen in one conversation instead of five forwards.
                </p>
                <ul className="about-direct-list">
                  <li>
                    <Check size={15} strokeWidth={2.7} /> One point of contact from first email to
                    post-launch support
                  </li>
                  <li>
                    <Check size={15} strokeWidth={2.7} /> Honest answers, even when the honest
                    answer is “you don’t need that yet”
                  </li>
                  <li>
                    <Check size={15} strokeWidth={2.7} /> A calm, predictable process you can plan
                    your launch around
                  </li>
                </ul>
                <div className="about-direct-actions">
                  <Link to="/start" className="btn btn-ink btn-lg">
                    Start a conversation <ArrowRight size={18} strokeWidth={2.3} />
                  </Link>
                  <a href={`mailto:${config.orderEmail}`} className="text-link">
                    {config.orderEmail} <ArrowUpRight size={16} strokeWidth={2.3} />
                  </a>
                </div>
              </div>

              <div className="about-direct-card" aria-hidden="true">
                <div className="adc-top">
                  <span className="adc-dot" />
                  <span>Direct line · Online</span>
                  <span className="adc-time">09:41</span>
                </div>
                <div className="adc-message adc-them">
                  <small>You · 09:38</small>
                  <p>Could the checkout be one step shorter?</p>
                </div>
                <div className="adc-message adc-us">
                  <small>Riefter · 09:41</small>
                  <p>Yes — already on staging. Take a look and tell me if it feels right.</p>
                </div>
                <div className="adc-status">
                  <span />
                  Staging updated · 3 min ago
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section toolkit-section">
        <div className="container">
          <Reveal className="section-head">
            <div>
              <span className="eyebrow">The toolkit</span>
              <h2>
                Modern tools, <em>chosen on purpose.</em>
              </h2>
            </div>
            <div className="section-head-side">
              <p>
                We pick proven technology that fits your project and the team who will look after
                it — not whatever is trending on social media this week.
              </p>
            </div>
          </Reveal>

          <div className="toolkit-groups">
            {TOOLKIT_GROUPS.map((group, index) => (
              <Reveal key={group.label} delay={index * 60} className="toolkit-group">
                <h3>{group.label}</h3>
                <div className="toolkit-chips">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
