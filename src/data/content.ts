import type { AccordionItem } from '../components/Accordion';

export interface ProcessStep {
  number: string;
  title: string;
  timing: string;
  summary: string;
  description: string;
  bullets: string[];
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Scope',
    timing: '1–3 days',
    summary: 'We get clear before we get building.',
    description:
      'A short, focused fit call and a written brief. We agree what version one must do, what it does not need yet, who will be using it and how we will know it worked.',
    bullets: [
      '30-minute fit call — no pitch deck, just useful questions',
      'Goals, pages or features, timeline and non-goals in one short brief',
      'Fixed price, launch window and payment plan in writing',
    ],
  },
  {
    number: '02',
    title: 'Design',
    timing: '3–7 days',
    summary: 'You see it before we build it.',
    description:
      'Structure comes first, then the look. We map the key screens or pages, choose a clear visual direction and design the moments that matter most — before a line of production code.',
    bullets: [
      'Sitemap, wireframes or user flow',
      'Visual direction and key screens for desktop and mobile',
      'Clickable prototype for apps and web apps',
      'One consolidated round of feedback at each stage',
    ],
  },
  {
    number: '03',
    title: 'Build',
    timing: '1–5 weeks',
    summary: 'Working software, every week.',
    description:
      'We build in short weekly increments on a live staging link. You see real progress, react early and watch the launch list shrink — no big reveal at the end that misses the mark.',
    bullets: [
      'Weekly demo and a staging link you can open any time',
      'Design and engineering handled together, so nothing gets lost in translation',
      'Built-in QA on real phones, tablets and browsers',
      'Content, integrations and analytics wired in before launch',
    ],
  },
  {
    number: '04',
    title: 'Launch',
    timing: '2–5 days + 30 days support',
    summary: 'A launch day that actually holds.',
    description:
      'We test the whole thing, connect your domain and hand over the keys with a walkthrough. Then we stay close for 30 days to squash anything that only shows up in the wild.',
    bullets: [
      'Final QA: every form, link, payment and purchase path tested end to end',
      'Domain, hosting, email/forms, analytics and SEO checks',
      'Recorded walkthrough and simple handover notes',
      '30 days of post-launch support included',
    ],
  },
];

export const SITE_FAQS: AccordionItem[] = [
  {
    question: 'How much does a project cost?',
    answer:
      'Fixed-scope builds start at $1,200 for a Launch Site and $2,500 for a Storefront. Web App MVPs start at $4,800 and Mobile Apps at $6,500. Every project gets a written fixed quote after a short scoping conversation, so you know the number before we begin.',
  },
  {
    question: 'How long until launch?',
    answer:
      'Most Launch Sites go live in 2–3 weeks, Storefronts in 3–4 weeks, Web App MVPs in 4–6 weeks and Mobile Apps in 6–8 weeks. The clock starts once the deposit is paid and agreed content and access are ready. You will see the exact launch window in your proposal.',
  },
  {
    question: 'Who actually builds my project?',
    answer:
      'You work directly with the person scoping, designing and building your project. No account-manager relay and no surprise handoff to an outsourced team. You always know who is doing what and how to reach them.',
  },
  {
    question: 'Do you work with businesses outside your city?',
    answer:
      'Yes. Riefter works remotely with clients anywhere. Calls happen over Google Meet or Zoom, day-to-day updates come by email or WhatsApp, and your staging link and files are always available online. We agree a simple communication rhythm at the start.',
  },
  {
    question: 'What if I need something that is not listed?',
    answer:
      'That is what custom builds are for — internal tools, automations, integrations, rebuilds, AI features or a mix of a website and custom software. Send a short brief and we will tell you honestly whether we are the right fit and what it would take.',
  },
  {
    question: 'What happens after launch?',
    answer:
      'Every build includes 30 days of post-launch support for fixes and tweaks. After that you can maintain things yourself with the handover docs, or put your site on a Care Plan for hosting, updates, monitoring and a monthly improvement.',
  },
  {
    question: 'How do payments work?',
    answer:
      'Once the scope is agreed, we send a simple invoice. Typical terms are 50% to reserve your build slot and 50% before launch, paid by bank transfer or payment link. The exact schedule is always stated in your proposal before work begins.',
  },
  {
    question: 'Do I own the website, app and accounts?',
    answer:
      'Yes. Once the final invoice is settled, the deliverables are yours: design files, source code, content and any domain, hosting or third-party accounts we set up for you. We hand everything over cleanly with notes so you are never locked in.',
  },
];

export const EVERY_BUILD_INCLUDES = [
  {
    title: 'A clear plan',
    description: 'Scope, price and launch window in writing before work starts.',
  },
  {
    title: 'Design made for your business',
    description: 'Not a template swap. Every screen is shaped around your goals.',
  },
  {
    title: 'Engineering that holds',
    description: 'Fast, secure, responsive and tested on real devices.',
  },
  {
    title: 'A launch you can own',
    description: 'Handover docs, a walkthrough and 30 days of post-launch support.',
  },
];

export const CUSTOM_BUILDS = [
  'Internal tools & admin dashboards',
  'Automations & workflow fixes',
  'AI features with a real job to do',
  'Integrations & APIs',
  'Rescues & rebuilds of tired sites',
  'Booking, membership & portal products',
];
