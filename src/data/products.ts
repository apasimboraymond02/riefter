export type CategoryId = 'websites' | 'web-apps' | 'mobile' | 'care';

export type Accent = 'cobalt' | 'lime' | 'coral' | 'lilac' | 'ink';

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  code: string;
  name: string;
  category: CategoryId;
  categoryLabel: string;
  tagline: string;
  shortDescription: string;
  price: number;
  pricePrefix: 'From' | '';
  priceSuffix: string;
  timeline: string;
  bestFor: string;
  accent: Accent;
  featured: boolean;
  overview: string[];
  deliverables: string[];
  included: { title: string; description: string }[];
  fitFor: string[];
  notFitFor: string[];
  faqs: ProductFaq[];
}

export const CATEGORIES: { id: 'all' | CategoryId; label: string }[] = [
  { id: 'all', label: 'All builds' },
  { id: 'websites', label: 'Websites' },
  { id: 'web-apps', label: 'Web apps' },
  { id: 'mobile', label: 'Mobile apps' },
  { id: 'care', label: 'Care plans' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'launch-site',
    code: 'RFT–01',
    name: 'Launch Site',
    category: 'websites',
    categoryLabel: 'Website',
    tagline: 'A sharp, fast website that makes your business impossible to ignore.',
    shortDescription:
      'Five focused pages designed to turn visitors into enquiries — launched in weeks, not months.',
    price: 1200,
    pricePrefix: 'From',
    priceSuffix: '',
    timeline: '2–3 weeks',
    bestFor: 'Service businesses & personal brands',
    accent: 'cobalt',
    featured: true,
    overview: [
      'Your website is the first impression your business makes. Launch Site gives you a polished, fast, mobile-first site that explains what you do, earns trust and makes the next step obvious.',
      'We start with your goals and your customers, shape the message and design around them, then build it clean — so it loads fast, ranks well and stays easy to update without calling a developer for every sentence.',
    ],
    deliverables: [
      'Up to 5 custom pages (Home, About, Services, Work, Contact)',
      'Page structure and copy polish',
      'Responsive design for phone, tablet and desktop',
      'Contact form and booking link setup',
      'Basic SEO, sitemap and analytics',
      'Editable content setup so you can update the site yourself',
      'Performance and accessibility pass',
      '30 days of post-launch support',
    ],
    included: [
      {
        title: 'Strategy & sitemap',
        description: 'A short discovery session to map your goals, audience and the pages you actually need.',
      },
      {
        title: 'Copy polish',
        description: 'We tighten your existing words (or shape rough notes) into clear, persuasive page copy.',
      },
      {
        title: 'Custom design',
        description: 'A design built around your brand — never a recycled template with a new logo.',
      },
      {
        title: 'Clean build',
        description: 'Fast, accessible, search-friendly code with analytics wired in from day one.',
      },
      {
        title: 'Easy editing',
        description: 'The pages you will want to change are set up so you can edit them without touching code.',
      },
      {
        title: 'Launch support',
        description: 'We connect your domain, test every form and stay close for 30 days after go-live.',
      },
    ],
    fitFor: [
      'You have a clear offer and need a site that finally matches the quality of your work.',
      'You want to launch in weeks and be able to update your own content.',
      'You run a service business, consultancy, clinic, restaurant or personal brand.',
    ],
    notFitFor: [
      'You need a full online shop — pick Storefront instead.',
      'You have 20+ pages or complex interactive features.',
      'You need brand naming and visual identity built from zero. We can refer you or add it to scope.',
    ],
    faqs: [
      {
        question: 'Do I need to have my copy and photos ready?',
        answer:
          'It helps, but it is not a dealbreaker. We can start with rough notes and a shared folder; part of the project includes polishing your copy. If you need a photographer or full copywriter, we will flag it during scoping.',
      },
      {
        question: 'What platform will my site be built on?',
        answer:
          'We choose the simplest tool that fits your needs — often a modern framework like Astro or Next.js with a headless CMS, or a well-chosen site builder when editing speed matters more than custom functionality. You will know the platform and the reasoning before we start.',
      },
      {
        question: 'What do you need from me to launch?',
        answer:
          'A domain (or access to your registrar), brand assets if you have them, and feedback within two business days at each review. We handle hosting, deployment, forms, analytics and the technical setup.',
      },
    ],
  },
  {
    id: 'storefront',
    code: 'RFT–02',
    name: 'Storefront',
    category: 'websites',
    categoryLabel: 'Online shop',
    tagline: 'A shop that sells while you sleep. Actually.',
    shortDescription:
      'A complete online store — products, cart, payments and order notifications — built to make buying effortless.',
    price: 2500,
    pricePrefix: 'From',
    priceSuffix: '',
    timeline: '3–4 weeks',
    bestFor: 'Product brands & retailers',
    accent: 'coral',
    featured: true,
    overview: [
      'A storefront has one job: make it easy for the right person to find something they want and pay for it without thinking twice. Storefront gives you a complete, mobile-first shop with a checkout flow that feels effortless.',
      'We set up your catalog, payments, shipping and order emails, then test the full buying journey before a single customer sees it. You get the keys, a walkthrough and a shop ready to grow.',
    ],
    deliverables: [
      'Up to 25 products configured with variants and images',
      'Collections, categories and search',
      'Cart and one-page checkout setup',
      'Payment gateway integration (Stripe, Paystack, Flutterwave or similar)',
      'Shipping, tax and discount settings',
      'Branded order confirmation emails',
      'Abandoned-cart and analytics foundations where supported',
      'Owner walkthrough and 30 days of post-launch support',
    ],
    included: [
      {
        title: 'Store strategy',
        description: 'We map your range, pricing and delivery rules so the shop works the way your business does.',
      },
      {
        title: 'Storefront design',
        description: 'A custom look for your home, collection and product pages — designed to sell on a phone first.',
      },
      {
        title: 'Product setup',
        description: 'We load and organise your launch range with clean images, variants and descriptions.',
      },
      {
        title: 'Payments & delivery',
        description: 'Checkout, payment provider, shipping and tax rules configured and tested end to end.',
      },
      {
        title: 'Customer emails',
        description: 'Order confirmations and updates that sound like your brand and keep customers informed.',
      },
      {
        title: 'Handover',
        description: 'A recorded walkthrough and a simple guide to adding products, fulfilling orders and issuing refunds.',
      },
    ],
    fitFor: [
      'You sell physical or digital products and want a store that looks as good as your range.',
      'You are moving off social-media DMs or a clunky template that is costing you sales.',
      'You want to manage products and orders yourself without a developer.',
    ],
    notFitFor: [
      'You have 500+ SKUs with complex ERP or warehouse integrations — we can scope that as a custom build.',
      'You are selling services and mainly need enquiries — Launch Site is a better fit.',
      'You need multi-vendor marketplace functionality on day one.',
    ],
    faqs: [
      {
        question: 'Which payment providers can you set up?',
        answer:
          'Stripe is our default for international cards and subscriptions. For Nigeria and large parts of Africa we regularly work with Paystack and Flutterwave. We will recommend the best mix for your customers during scoping; payment processing fees are paid directly to the provider.',
      },
      {
        question: 'Can I add more products later?',
        answer:
          'Yes. We set the shop up so you can add products, change prices and create collections yourself. The build includes a walkthrough and written notes for your team.',
      },
      {
        question: 'Do you write product descriptions and take photos?',
        answer:
          'We can polish product descriptions as part of setup. Product photography is not included by default, but we will give you a simple shot list and can work with your photographer or add content production to the quote.',
      },
    ],
  },
  {
    id: 'web-app',
    code: 'RFT–03',
    name: 'Web App MVP',
    category: 'web-apps',
    categoryLabel: 'Web application',
    tagline: 'Your workflow, turned into software that fits.',
    shortDescription:
      'A custom web application with accounts, data and one core workflow — built to replace spreadsheets and busywork.',
    price: 4800,
    pricePrefix: 'From',
    priceSuffix: '',
    timeline: '4–6 weeks',
    bestFor: 'Operations teams & founders',
    accent: 'lime',
    featured: true,
    overview: [
      'When a spreadsheet stops keeping up, you need software shaped around how your business actually works. Web App MVP turns one important workflow into a focused, secure web application your team or customers can use every day.',
      'We keep the first version deliberately tight: the essential screens, solid foundations and a clear path to add more once real people are using it. No 80-page specification that takes six months to see.',
    ],
    deliverables: [
      'Discovery workshop and clickable user-flow map',
      'Up to 4 core screens or modules',
      'Authentication, user roles and permissions',
      'Database design and secure API',
      'Custom dashboard and your core workflow',
      'Admin view for managing users and records',
      'Staging environment, QA and bug fixes',
      'Production deployment, handover notes and 30 days of support',
    ],
    included: [
      {
        title: 'Product shaping',
        description: 'We turn your process into a short, prioritised build plan and screen flow before any code is written.',
      },
      {
        title: 'Interface design',
        description: 'Clean, practical screens designed for the people who will use them every day — not just for the pitch deck.',
      },
      {
        title: 'Secure foundation',
        description: 'Accounts, roles, data validation and backups built in from the start, not bolted on later.',
      },
      {
        title: 'Core workflow',
        description: 'The one process that saves you the most time, built end to end and tested with realistic data.',
      },
      {
        title: 'Weekly demos',
        description: 'You see working software every week and steer priorities before the next sprint begins.',
      },
      {
        title: 'Handover',
        description: 'A walkthrough, admin guide and architecture notes so you are never locked in or left guessing.',
      },
    ],
    fitFor: [
      'You are running a key process on spreadsheets, WhatsApp, paper and memory.',
      'You need a working MVP to test with real users before investing further.',
      'You want clean code and a foundation that can grow with your business.',
    ],
    notFitFor: [
      'You need a 30-module enterprise platform on day one — we would phase it.',
      'You have not decided what workflow or outcome matters most yet.',
      'You need a regulated fintech or medical device system with formal certification.',
    ],
    faqs: [
      {
        question: 'What counts as one core workflow?',
        answer:
          'Think of it as one clear job your users need to complete — for example, submitting and approving requests, managing bookings, tracking inventory or onboarding clients. During discovery we map the steps and agree exactly what is in version one.',
      },
      {
        question: 'What happens after the MVP is live?',
        answer:
          'You can run it yourself with our handover docs, or keep us on a monthly improvement plan to add features, fix issues and support users. The code and accounts belong to you either way.',
      },
      {
        question: 'How do you keep the project on time?',
        answer:
          'Fixed scope for version one, weekly demos, and one decision-maker on your side. If something new is needed, we park it for phase two so the core launch date holds.',
      },
    ],
  },
  {
    id: 'mobile-app',
    code: 'RFT–04',
    name: 'Mobile App',
    category: 'mobile',
    categoryLabel: 'iOS & Android',
    tagline: 'Your product, in your customers’ pockets.',
    shortDescription:
      'A cross-platform iOS and Android app with polished UX, accounts and a connected backend — from empty repo to store-ready.',
    price: 6500,
    pricePrefix: 'From',
    priceSuffix: '',
    timeline: '6–8 weeks',
    bestFor: 'Product founders & growing brands',
    accent: 'lilac',
    featured: true,
    overview: [
      'A great mobile app feels simple because someone made a hundred careful decisions underneath. We design and build a focused cross-platform app with the screens, accounts and backend your first users need — for both iOS and Android from one codebase.',
      'We take it from first flow to store-ready builds, prepare your listing assets and guide you through submission. You leave with a real product in real hands, plus the documentation to keep improving it.',
    ],
    deliverables: [
      'Up to 6 polished app screens',
      'UX flows, wireframes and high-fidelity UI design',
      'Authentication, onboarding and user profiles',
      'API, database and backend services',
      'Push notification foundation',
      'iOS and Android builds through React Native / Expo',
      'App Store and Google Play listing assets and submission support',
      'Handover documentation and 30 days of post-launch care',
    ],
    included: [
      {
        title: 'Product definition',
        description: 'A tight scope for version one: who it is for, the job it does and how success will be measured.',
      },
      {
        title: 'UX & UI design',
        description: 'Flows and screens designed for real thumbs, small screens and patchy connections.',
      },
      {
        title: 'App development',
        description: 'One well-structured codebase shipping native-quality apps for both iOS and Android.',
      },
      {
        title: 'Backend & accounts',
        description: 'Secure sign-in, data storage and APIs that keep the app fast and your data safe.',
      },
      {
        title: 'Store launch',
        description: 'We prepare screenshots, descriptions and builds, then support you through store review.',
      },
      {
        title: 'Post-launch care',
        description: '30 days of support after release, with a clear path to ongoing improvements.',
      },
    ],
    fitFor: [
      'Your audience lives on their phones and needs a proper app, not a cramped website.',
      'You want one codebase for iOS and Android without maintaining two teams.',
      'You have a validated idea or an existing service you want to extend into mobile.',
    ],
    notFitFor: [
      'You are building a graphics-heavy game or hardware-dependent app.',
      'You need a full social network with dozens of features on day one.',
      'You do not yet have a clear first job for the app to do.',
    ],
    faqs: [
      {
        question: 'Do you build native or cross-platform apps?',
        answer:
          'We build cross-platform apps with React Native and Expo. That gives you genuine iOS and Android apps from one codebase, faster iteration and lower ongoing cost. If your product truly needs native Swift or Kotlin modules, we will tell you during scoping.',
      },
      {
        question: 'Do you handle App Store and Play Store submission?',
        answer:
          'We prepare the builds, listings and required assets and guide you through submission under your developer accounts. Apple and Google review times are outside our control, so we plan a buffer and fix any review feedback that is within scope.',
      },
      {
        question: 'What does the app cost to run each month?',
        answer:
          'Typical running costs are small at launch — app store fees, hosting/database and any third-party services such as email or push notifications. We will list the expected monthly services and costs before you commit so there are no surprises.',
      },
    ],
  },
  {
    id: 'care-plan',
    code: 'RFT–05',
    name: 'Care Plan',
    category: 'care',
    categoryLabel: 'Monthly care',
    tagline: 'You launched it. We keep it fast, safe and improving.',
    shortDescription:
      'Hosting, updates, backups, monitoring and one meaningful improvement every month — your site in good hands.',
    price: 150,
    pricePrefix: '',
    priceSuffix: '/mo',
    timeline: 'Ongoing',
    bestFor: 'Live websites & apps',
    accent: 'ink',
    featured: false,
    overview: [
      'A website is not a statue. Software needs updates, backups, monitoring and the occasional thoughtful improvement. Care Plan is a simple monthly retainer that keeps your site secure, fast and moving forward without you thinking about it.',
      'Each month we handle the technical housekeeping, make a small batch of content changes, and ship one meaningful improvement — a faster page, a clearer section, a better conversion path. You get a short report, not a pile of jargon.',
    ],
    deliverables: [
      'Managed cloud hosting and SSL certificate',
      'Software updates and security patching',
      'Daily backups with restore checks',
      'Uptime and performance monitoring',
      'Up to 2 hours of content edits and small fixes each month',
      'One meaningful improvement shipped each month',
      'Monthly performance and activity report',
      'Priority email support with a 1-business-day response',
    ],
    included: [
      {
        title: 'Hosting & security',
        description: 'Fast managed hosting, SSL, firewall basics and timely updates — handled for you.',
      },
      {
        title: 'Backups & monitoring',
        description: 'Daily backups and uptime checks, so a bad update or a broken link is never a crisis.',
      },
      {
        title: 'Edits & fixes',
        description: 'Text changes, image swaps and small fixes included each month — just send a list.',
      },
      {
        title: 'Monthly improvement',
        description: 'One focused enhancement each month, chosen together from a simple priority list.',
      },
      {
        title: 'Clear reporting',
        description: 'A short monthly note showing what changed, what we fixed and what it means.',
      },
      {
        title: 'Flexible terms',
        description: 'Month to month after the first 90 days. Cancel with 30 days’ notice whenever you need.',
      },
    ],
    fitFor: [
      'Your website or app is already live and you want it looked after properly.',
      'You would rather book improvements than log into dashboards.',
      'You want a dependable person to call when something looks off.',
    ],
    notFitFor: [
      'Your site has not launched yet — start with a build first.',
      'You need 24/7 emergency response or an SLA (we can quote separately).',
      'You need large new features every month; we can scope a separate build plan.',
    ],
    faqs: [
      {
        question: 'Can I put my existing website on a Care Plan?',
        answer:
          'Often, yes. We first do a quick audit to make sure the site is stable, secure and built on something we can responsibly maintain. If it needs rescue work first, we will quote that as a one-off project before care begins.',
      },
      {
        question: 'What counts as a monthly improvement?',
        answer:
          'Something meaningful that fits within about half a day of work — a new section, a speed pass, a clearer call to action, a small integration or an SEO fix. Larger ideas go on the roadmap and get quoted separately.',
      },
      {
        question: 'Is hosting included?',
        answer:
          'Yes. Standard managed hosting on our preferred platform is included for typical brochure and small business sites. High-traffic apps or platforms with significant server costs are quoted separately after a quick usage check.',
      },
    ],
  },
];

export function getProduct(id: string | undefined): Product | undefined {
  return PRODUCTS.find((product) => product.id === id);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price);
}

export function fullPrice(product: Product): string {
  const prefix = product.pricePrefix ? `${product.pricePrefix} ` : '';
  return `${prefix}${formatPrice(product.price)}${product.priceSuffix}`;
}
