import type { Accent, ProductFaq } from './products';

export type ReadyMadeCategoryId = 'websites' | 'storefronts' | 'apps' | 'automation';

export interface MoneyPlay {
  /** Short model label, e.g. "Sell it once". */
  model: string;
  title: string;
  description: string;
  /** Realistic starting point, not a promise. */
  potential: string;
}

export interface ReadyMade {
  id: string;
  code: string;
  name: string;
  category: ReadyMadeCategoryId;
  categoryLabel: string;
  industry: string;
  tagline: string;
  shortDescription: string;
  price: number;
  /** Always under 24 hours — shown on every card and profile. */
  shipping: string;
  accent: Accent;
  featured: boolean;
  builtWith: string[];
  bestFor: string;
  overview: string[];
  included: string[];
  /** How the buyer turns the build into revenue. */
  monetization: MoneyPlay[];
  moneyNote: string;
  idealBuyer: string[];
  notFitFor: string[];
  customization: { title: string; description: string }[];
  faqs: ProductFaq[];
}

export const READY_MADE_CATEGORIES: { id: 'all' | ReadyMadeCategoryId; label: string }[] = [
  { id: 'all', label: 'All ready-made' },
  { id: 'websites', label: 'Industry websites' },
  { id: 'storefronts', label: 'Storefronts' },
  { id: 'apps', label: 'Apps' },
  { id: 'automation', label: 'Automation tools' },
];

const SHIPPING = 'Customised & shipped in under 24 hours';

export const READY_MADE: ReadyMade[] = [
  /* ------------------------------------------------------------------ */
  /* Industry websites                                                   */
  /* ------------------------------------------------------------------ */
  {
    id: 'hotel-website',
    code: 'RM–01',
    name: 'Check-in',
    category: 'websites',
    categoryLabel: 'Hotel website',
    industry: 'Hotels, guest houses & short-lets',
    tagline: 'A hotel site that takes direct bookings instead of handing commission to portals.',
    shortDescription:
      'A complete hotel and short-let website with rooms, rates, photo galleries and a direct booking request flow — branded and live in under a day.',
    price: 1900,
    shipping: SHIPPING,
    accent: 'cobalt',
    featured: true,
    builtWith: ['React', 'TypeScript', 'Vite', 'Booking form + email', 'Google Analytics'],
    bestFor: 'Independent hotels, guest houses and short-let owners',
    overview: [
      'Most small hotels lose 15–25% of every booking to travel portals. Check-in gives you a polished direct-booking site where guests can see rooms, check availability and send a booking request straight to your inbox or WhatsApp.',
      'The design is already built and tested. We swap in your name, colours, photography and room types, connect your booking notifications and ship it — usually the same working day you send your assets.',
    ],
    included: [
      'Home, rooms, gallery, amenities, location and contact pages',
      'Room cards with rates, capacity and photo galleries',
      'Direct booking request form with email and WhatsApp delivery',
      'Seasonal offer and last-minute availability sections',
      'Google Maps, reviews and local-area guide blocks',
      'Mobile-first design tested on real phones',
      'Basic on-page SEO, sitemap and analytics',
      'Domain connection, launch checklist and a short handover call',
    ],
    monetization: [
      {
        model: 'Direct bookings',
        title: 'Keep the commission you are paying portals',
        description:
          'Every booking that comes through your own site instead of a portal keeps the 15–25% commission in your pocket. The site pays for itself on the first few direct reservations.',
        potential: 'One $600 stay that skips a 20% portal fee saves $120',
      },
      {
        model: 'Upsells',
        title: 'Sell extras before guests arrive',
        description:
          'Add airport pickup, breakfast, late checkout or tours as paid add-ons on the booking form. These are high-margin extras you already offer but rarely promote.',
        potential: '$15–$60 extra per booking',
      },
      {
        model: 'Repeat & referral',
        title: 'Build a list you actually own',
        description:
          'The newsletter and offer blocks collect guest emails so you can fill low season with direct offers instead of paying for ads every time.',
        potential: 'One low-season email can fill 5–15 rooms',
      },
    ],
    moneyNote:
      'You are not buying a brochure. You are buying a booking channel that keeps the margin portals take.',
    idealBuyer: [
      'You run an independent hotel, guest house, lodge or short-let and rely on Booking.com or Airbnb.',
      'You want a professional site that matches the property but cannot wait weeks for an agency.',
      'You are comfortable sending booking requests to email or WhatsApp rather than running a full PMS.',
    ],
    notFitFor: [
      'You need real-time room inventory synced with a property management system — we can quote that separately.',
      'You have no photography and no plan to get any; the design leans on good room photos.',
    ],
    customization: [
      {
        title: 'Brand swap',
        description: 'Your name, logo, colours and type direction applied across every page.',
      },
      {
        title: 'Content load',
        description: 'We load your rooms, rates, amenities, photos and contact details for you.',
      },
      {
        title: 'Booking routing',
        description: 'Requests go to your inbox, WhatsApp or both, with a copy stored in a simple sheet.',
      },
    ],
    faqs: [
      {
        question: 'Can guests pay online?',
        answer:
          'The standard build takes booking requests, which suits most independent properties and avoids chargeback risk. If you want card payments or deposits, we can connect Stripe or Paystack during the 24-hour customisation for a small add-on.',
      },
      {
        question: 'Can I update rooms and rates myself?',
        answer:
          'Yes. Rates and room details live in a simple content file with clear notes, and we show you how to edit them on the handover call. For frequent seasonal changes we can add a lightweight admin panel.',
      },
      {
        question: 'What do you need from me to ship in under a day?',
        answer:
          'Your logo if you have one, room names and rates, 8–20 good photos and your contact details. If something is missing we ship with clean placeholders and swap it in later at no extra cost.',
      },
    ],
  },
  {
    id: 'real-estate-website',
    code: 'RM–02',
    name: 'Blue Door',
    category: 'websites',
    categoryLabel: 'Real estate website',
    industry: 'Estate agents, realtors & property managers',
    tagline: 'A listings site that makes buyers enquire before they scroll past.',
    shortDescription:
      'A property website with searchable listings, neighbourhood pages and viewing-request forms — ready for your first instruction this week.',
    price: 2300,
    shipping: SHIPPING,
    accent: 'lime',
    featured: true,
    builtWith: ['React', 'TypeScript', 'Vite', 'Listing data', 'Viewing form + email'],
    bestFor: 'Estate agencies, independent realtors and property managers',
    overview: [
      'Property buyers shortlist with their eyes. Blue Door gives every listing a clean card, a full detail page with gallery, map and key facts, and a viewing-request form that lands in your inbox with the property attached.',
      'It ships with a small demo portfolio so you can see exactly how it feels, then we replace it with your real listings and branding. Most agencies go live the same day.',
    ],
    included: [
      'Home, listings, listing detail, about, sell-with-us and contact pages',
      'Searchable listing grid filtered by type, price and location',
      'Listing detail pages with gallery, map and key facts',
      'Viewing-request form with property reference in the email',
      'Neighbourhood and local-guide content blocks',
      'Agent profile and testimonial-ready sections',
      'Mobile-first design, basic SEO, sitemap and analytics',
      'Domain connection, launch checklist and handover call',
    ],
    monetization: [
      {
        model: 'Seller instructions',
        title: 'Win listings by looking established',
        description:
          'Sellers judge an agent by their website. A sharp, fast listings site makes a one-person agency look like the safe choice and helps you win the instruction.',
        potential: 'One extra instruction can be worth 1–3% of the sale price',
      },
      {
        model: 'Buyer leads',
        title: 'Capture viewing requests you can convert',
        description:
          'Every listing has a direct viewing-request form, so interest becomes a named lead with a property reference instead of an anonymous page view.',
        potential: '5–20 qualified leads a month from modest local traffic',
      },
      {
        model: 'Property management',
        title: 'Sell management and lettings as a retainer',
        description:
          'Add a landlords page and use the site to sell ongoing management, tenant finding and maintenance packages — recurring income that does not depend on completions.',
        potential: '$80–$200 per managed property each month',
      },
    ],
    moneyNote:
      'A listings site is a lead machine. The money comes from instructions and management retainers, not from the website itself.',
    idealBuyer: [
      'You are an estate agent, realtor or property manager with a growing portfolio.',
      'You currently send PDFs or WhatsApp links instead of a proper listings page.',
      'You want to look credible to sellers as well as buyers.',
    ],
    notFitFor: [
      'You need a full MLS/IDX feed with live third-party sync — that is a custom integration.',
      'You have no listings yet and no demo content to start from.',
    ],
    customization: [
      {
        title: 'Listings import',
        description: 'Send a spreadsheet or export and we load your properties, photos and prices.',
      },
      {
        title: 'Brand & area',
        description: 'Your agency identity plus the neighbourhoods and property types you actually sell.',
      },
      {
        title: 'Lead routing',
        description: 'Viewing requests go to the right inbox or WhatsApp, with the property reference included.',
      },
    ],
    faqs: [
      {
        question: 'Can the listings come from my existing CRM?',
        answer:
          'The standard build reads from a simple listings file, which is enough for most independent agencies. If your CRM exposes an API or a feed, we can connect it as a scoped add-on after handover.',
      },
      {
        question: 'Can I add sold and let-agreed badges?',
        answer:
          'Yes. Each listing has a status field, so you can mark it available, under offer, sold or let agreed and the card updates automatically.',
      },
      {
        question: 'How fast can this be live?',
        answer:
          'Send your logo, listings and contact details and we customise, test and deploy in under 24 hours. If you need a custom CRM integration, we will quote that separately and keep the site live in the meantime.',
      },
    ],
  },
  {
    id: 'event-planner-website',
    code: 'RM–03',
    name: 'Confetti',
    category: 'websites',
    categoryLabel: 'Event planner website',
    industry: 'Wedding & event planners, venues',
    tagline: 'A planner site that sells the feeling — and books the consultation.',
    shortDescription:
      'A portfolio-led website for event planners and venues with packages, galleries and an enquiry form that qualifies each lead.',
    price: 1700,
    shipping: SHIPPING,
    accent: 'coral',
    featured: true,
    builtWith: ['React', 'TypeScript', 'Vite', 'Enquiry form + email', 'Gallery'],
    bestFor: 'Wedding planners, event stylists and small venues',
    overview: [
      'Event clients buy on trust and taste. Confetti leads with real work, clear packages and a short enquiry form that asks the questions you would ask anyway — date, guest count, budget band and event type.',
      'We replace the demo gallery with your events, set your packages and brand, and ship. You get a site that feels considered without a three-month design project.',
    ],
    included: [
      'Home, portfolio, services, packages, about and contact pages',
      'Filterable event gallery with full-screen image views',
      'Package cards with starting prices and what is included',
      'Qualifying enquiry form (date, guests, budget, event type)',
      'Testimonial-ready and press-ready content blocks',
      'Instagram and social links wired in',
      'Mobile-first design, basic SEO, sitemap and analytics',
      'Domain connection, launch checklist and handover call',
    ],
    monetization: [
      {
        model: 'Consultations',
        title: 'Turn enquiries into paid planning calls',
        description:
          'The form qualifies budget and date before you reply, so you spend time on clients who can actually book. Add a paid consultation as your first package.',
        potential: '$75–$250 per consultation, credited to the full plan',
      },
      {
        model: 'Packages',
        title: 'Sell three clear tiers instead of quoting from scratch',
        description:
          'Package cards anchor the conversation. Most clients pick the middle tier, and you stop writing custom quotes for every enquiry.',
        potential: '$1,500–$8,000 per event depending on your market',
      },
      {
        model: 'Venue & vendor referrals',
        title: 'Earn referral fees from trusted partners',
        description:
          'A vendors section lets you recommend photographers, florists and venues — often with a referral arrangement that adds income without extra events.',
        potential: '5–15% referral fee per booked vendor',
      },
    ],
    moneyNote:
      'The site does the qualifying so you can spend your week planning events, not filtering tyre-kickers.',
    idealBuyer: [
      'You plan weddings, parties or corporate events and book clients through Instagram DMs.',
      'You want to show a real portfolio and stop explaining your packages in every message.',
      'You are a venue that wants enquiries for viewings and private hire.',
    ],
    notFitFor: [
      'You have no photos of past events; this build depends on real work to convince.',
      'You need a full event management or seating-plan tool — that is a custom app.',
    ],
    customization: [
      {
        title: 'Portfolio load',
        description: 'We place your best events, with captions and credits, into the gallery.',
      },
      {
        title: 'Packages & pricing',
        description: 'Your tiers, inclusions and starting prices written into clean cards.',
      },
      {
        title: 'Enquiry logic',
        description: 'The form asks the questions that matter to you and routes leads to the right inbox.',
      },
    ],
    faqs: [
      {
        question: 'Can I take deposits online?',
        answer:
          'Yes. The standard build sends enquiries, and we can add a Stripe or Paystack deposit link for a booking fee during customisation. Most planners prefer to talk first, so the default keeps it human.',
      },
      {
        question: 'Will it work with my Instagram?',
        answer:
          'The site links to your Instagram and can embed a live feed. We usually recommend a curated gallery instead, because it loads faster and shows your best work rather than your latest post.',
      },
      {
        question: 'Can I change packages later?',
        answer:
          'Yes. Packages are plain content, so you can edit names, prices and inclusions yourself. We include a short guide on the handover call.',
      },
    ],
  },
  {
    id: 'restaurant-website',
    code: 'RM–04',
    name: 'Table 12',
    category: 'websites',
    categoryLabel: 'Restaurant website',
    industry: 'Restaurants, cafés & bars',
    tagline: 'Menus, reservations and a reason to choose you over the delivery app.',
    shortDescription:
      'A restaurant website with a live menu, reservation requests, opening hours and location — designed to turn hungry searches into tables.',
    price: 1600,
    shipping: SHIPPING,
    accent: 'ink',
    featured: false,
    builtWith: ['React', 'TypeScript', 'Vite', 'Reservation form', 'Menu data'],
    bestFor: 'Independent restaurants, cafés and bars',
    overview: [
      'When someone searches for a place to eat, they decide in seconds. Table 12 gives them the menu, the photos, the hours and a reservation button without fighting a third-party listing.',
      'It is built for quick updates: change a dish or a price in one file and the menu updates everywhere. We brand it, load your menu and ship it in under a day.',
    ],
    included: [
      'Home, menu, reservations, about and contact pages',
      'Structured menu with sections, descriptions and prices',
      'Reservation request form with date, time and party size',
      'Opening hours, location map and parking notes',
      'Photo-led hero and gallery sections',
      'Delivery and takeaway links where you use them',
      'Mobile-first design, basic SEO, sitemap and analytics',
      'Domain connection, launch checklist and handover call',
    ],
    monetization: [
      {
        model: 'Direct reservations',
        title: 'Fill covers without paying per head',
        description:
          'Reservation platforms charge per cover or a monthly fee. Your own form sends requests straight to your team and keeps that money in the business.',
        potential: 'Saving $1–$4 per cover adds up quickly',
      },
      {
        model: 'Higher-margin orders',
        title: 'Promote takeaway and private hire',
        description:
          'Feature your own takeaway line, set menus and private-hire offer so customers order from you rather than a marketplace that takes 20–30%.',
        potential: '20–30% margin recovered on direct orders',
      },
      {
        model: 'Events & functions',
        title: 'Sell the room, not just the table',
        description:
          'A functions block lets you take birthday, corporate and private-dining enquiries that are worth far more than a standard table.',
        potential: '$500–$3,000 per private event',
      },
    ],
    moneyNote:
      'The site is not decoration. It moves reservations and orders from commission-heavy platforms back to your own till.',
    idealBuyer: [
      'You run an independent restaurant, café or bar with a menu that changes.',
      'You rely on delivery apps and want more direct orders and bookings.',
      'You have good food photos or are willing to get a few taken.',
    ],
    notFitFor: [
      'You need full table management, POS sync and waitlist software — that is a custom integration.',
      'You have no menu or photos and no way to supply them.',
    ],
    customization: [
      {
        title: 'Menu load',
        description: 'We structure your dishes, descriptions and prices into a clean, editable menu.',
      },
      {
        title: 'Brand & atmosphere',
        description: 'Your colours, type and photography set the tone across the site.',
      },
      {
        title: 'Reservation routing',
        description: 'Requests go to your inbox or WhatsApp with party size and time clearly formatted.',
      },
    ],
    faqs: [
      {
        question: 'Can I show sold-out dishes?',
        answer:
          'Yes. Each menu item has a visibility flag, so you can hide a dish without deleting it and bring it back when it returns.',
      },
      {
        question: 'Do you integrate with OpenTable or Resy?',
        answer:
          'The default build uses your own reservation form. If you already use a booking platform, we can link to it instead or embed their widget during customisation.',
      },
      {
        question: 'How often can I change the menu?',
        answer:
          'As often as you like. Menu content is plain data with a short guide, and we can add a simple admin screen if you would rather edit in a browser.',
      },
    ],
  },
  {
    id: 'clinic-website',
    code: 'RM–05',
    name: 'Wellroom',
    category: 'websites',
    categoryLabel: 'Clinic website',
    industry: 'Clinics, dentists & wellness practices',
    tagline: 'A calm, credible clinic site that turns searches into appointments.',
    shortDescription:
      'A clinic and wellness website with services, practitioner profiles, appointment requests and clear patient information — ready to launch tomorrow.',
    price: 1800,
    shipping: SHIPPING,
    accent: 'lilac',
    featured: false,
    builtWith: ['React', 'TypeScript', 'Vite', 'Appointment form', 'Accessible design'],
    bestFor: 'Dentists, physios, therapists and wellness studios',
    overview: [
      'Patients choose clinics on trust. Wellroom presents your services, team, prices and safety information in a calm layout that works on a phone in a waiting room or at 11pm.',
      'It is built with accessibility in mind: readable type, strong contrast, clear focus states and forms that work without a mouse. We load your services and ship in under a day.',
    ],
    included: [
      'Home, services, team, pricing, FAQ and contact pages',
      'Service pages with what to expect and who it is for',
      'Practitioner profiles with qualifications and specialisms',
      'Appointment request form with service and preferred time',
      'Patient information, insurance and cancellation notes',
      'Accessible design with keyboard and screen-reader support',
      'Mobile-first layout, basic SEO, sitemap and analytics',
      'Domain connection, launch checklist and handover call',
    ],
    monetization: [
      {
        model: 'New patients',
        title: 'Convert local searches into booked appointments',
        description:
          'Most patients search before they call. A clear services and pricing page removes doubt and sends appointment requests straight to your front desk.',
        potential: 'A handful of new patients a month can cover the build',
      },
      {
        model: 'Higher-value services',
        title: 'Guide patients to the right treatment',
        description:
          'Service pages explain premium treatments and who they suit, so patients arrive already interested instead of defaulting to the cheapest option.',
        potential: 'One upgraded treatment can be worth the whole site',
      },
      {
        model: 'Retention',
        title: 'Reduce no-shows and repeat questions',
        description:
          'Clear preparation, cancellation and insurance information cuts the admin calls that eat reception time and cause missed appointments.',
        potential: 'Fewer no-shows and hours of admin saved weekly',
      },
    ],
    moneyNote:
      'Trust is the conversion. The site earns by making it easy for the right patient to book the right service.',
    idealBuyer: [
      'You run a clinic, dental practice, physio or wellness studio.',
      'Your current site is outdated, hard to read on a phone or missing prices.',
      'You want appointment requests without buying a heavy practice-management suite.',
    ],
    notFitFor: [
      'You need full EHR or practice-management integration — that is a scoped custom build.',
      'You need regulated medical claims or content that requires clinical review beyond your own sign-off.',
    ],
    customization: [
      {
        title: 'Services & pricing',
        description: 'We load your treatments, durations, prices and who each service is for.',
      },
      {
        title: 'Team profiles',
        description: 'Practitioner photos, qualifications and specialisms in a consistent layout.',
      },
      {
        title: 'Patient routing',
        description: 'Appointment requests include the service and preferred time, sent to reception.',
      },
    ],
    faqs: [
      {
        question: 'Is the site accessible?',
        answer:
          'Yes. The build targets WCAG AA basics: semantic headings, strong contrast, visible focus states, labelled forms and keyboard navigation. We test with a screen reader before handover.',
      },
      {
        question: 'Can patients book specific practitioners?',
        answer:
          'The form lets patients choose a service and preferred practitioner. It sends a request rather than confirming a slot, so your team stays in control of the diary.',
      },
      {
        question: 'Can I add a patient portal later?',
        answer:
          'Yes. The site is a clean foundation, and we can scope a secure portal for records, forms or reminders as a separate build when you are ready.',
      },
    ],
  },
  {
    id: 'fitness-website',
    code: 'RM–06',
    name: 'Studio',
    category: 'websites',
    categoryLabel: 'Fitness website',
    industry: 'Gyms, studios & personal trainers',
    tagline: 'A fitness site that fills classes and sells memberships while you coach.',
    shortDescription:
      'A gym and studio website with timetables, class booking requests, trainer profiles and membership tiers — branded and live in under a day.',
    price: 1500,
    shipping: SHIPPING,
    accent: 'lime',
    featured: false,
    builtWith: ['React', 'TypeScript', 'Vite', 'Timetable data', 'Booking form'],
    bestFor: 'Gyms, yoga studios, CrossFit boxes and personal trainers',
    overview: [
      'Fitness businesses live on trial sign-ups and retention. Studio gives you a weekly timetable, class descriptions, trainer profiles and a simple trial or class booking form that works on a phone between sets.',
      'We load your schedule and memberships, apply your brand and ship. No app download, no clunky member portal — just a fast site that turns interest into a first session.',
    ],
    included: [
      'Home, timetable, classes, trainers, memberships and contact pages',
      'Weekly timetable with class type, level and duration',
      'Class and trial booking request form',
      'Membership tiers with prices and inclusions',
      'Trainer profiles and transformation-ready blocks',
      'Location, parking and first-visit information',
      'Mobile-first design, basic SEO, sitemap and analytics',
      'Domain connection, launch checklist and handover call',
    ],
    monetization: [
      {
        model: 'Trials',
        title: 'Turn local searches into first sessions',
        description:
          'A clear trial offer and timetable remove the friction between “I should try that gym” and actually booking. Most members start with a trial.',
        potential: 'Each new member can be worth $600–$2,000 a year',
      },
      {
        model: 'Memberships',
        title: 'Sell tiers, not just drop-ins',
        description:
          'Membership cards anchor value and make the upgrade path obvious — unlimited, off-peak or class packs — without a sales conversation every time.',
        potential: 'Higher average revenue per member',
      },
      {
        model: 'PT & programmes',
        title: 'Promote personal training and challenges',
        description:
          'Trainer profiles and challenge blocks sell high-margin one-to-one sessions and short programmes to members who are already in the room.',
        potential: '$40–$100 per PT session',
      },
    ],
    moneyNote:
      'The site fills the front of the funnel. Retention still comes from great coaching — this makes the first step easy.',
    idealBuyer: [
      'You run a gym, studio or personal training business with a weekly timetable.',
      'You want trial bookings without paying for a heavy membership platform on day one.',
      'You are launching a new studio and need a credible site fast.',
    ],
    notFitFor: [
      'You need full membership billing, access control and class check-in — that is a custom platform.',
      'You have no timetable or pricing decided yet.',
    ],
    customization: [
      {
        title: 'Timetable load',
        description: 'Your classes, levels, durations and weekly schedule loaded and checked.',
      },
      {
        title: 'Brand energy',
        description: 'Your colours, photography and tone applied to a bold, mobile-first layout.',
      },
      {
        title: 'Booking routing',
        description: 'Trial and class requests sent to the right inbox or WhatsApp with class details.',
      },
    ],
    faqs: [
      {
        question: 'Can members pay for classes online?',
        answer:
          'The default build takes booking requests. We can connect Stripe or Paystack for class packs and memberships during customisation, or link to your existing booking platform.',
      },
      {
        question: 'Can I change the timetable weekly?',
        answer:
          'Yes. The timetable is plain data with a short guide, so you can update classes yourself. We can also add a simple admin screen if you prefer.',
      },
      {
        question: 'Does it work for online coaching?',
        answer:
          'Yes. You can present online programmes and use the form for applications. Payments and video delivery would be a small add-on.',
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* Storefronts                                                         */
  /* ------------------------------------------------------------------ */
  {
    id: 'boutique-storefront',
    code: 'RM–07',
    name: 'Atelier',
    category: 'storefronts',
    categoryLabel: 'Boutique storefront',
    industry: 'Fashion, jewellery & lifestyle brands',
    tagline: 'A boutique shop that looks like your brand, not a rented template.',
    shortDescription:
      'A complete fashion and lifestyle storefront with collections, variants, cart and card checkout — branded and selling in under a day.',
    price: 2200,
    shipping: SHIPPING,
    accent: 'coral',
    featured: true,
    builtWith: ['React', 'TypeScript', 'Vite', 'Stripe', 'Paystack', 'Product data'],
    bestFor: 'Clothing, jewellery and lifestyle brands selling 10–200 products',
    overview: [
      'Atelier is a finished boutique storefront: collection pages, product pages with size and colour variants, a fast cart and a checkout that accepts cards. The design is editorial enough for fashion and simple enough to run yourself.',
      'We load your launch range, connect your payment provider and shipping rules, and ship. You get a shop that feels custom without a custom timeline.',
    ],
    included: [
      'Home, shop, collection, product, about and contact pages',
      'Up to 100 products with images, variants and inventory flags',
      'Collections, search and related-product blocks',
      'Cart, checkout and card payments via Stripe or Paystack',
      'Shipping zones, rates and discount codes',
      'Branded order confirmation emails',
      'Mobile-first design, basic SEO, sitemap and analytics',
      'Owner walkthrough and 14 days of post-launch support',
    ],
    monetization: [
      {
        model: 'Direct sales',
        title: 'Sell without marketplace commission',
        description:
          'Every order through your own store keeps the margin that Etsy, Instagram shops or marketplaces take. The store pays for itself quickly at typical boutique order values.',
        potential: '10–20% more margin on every order',
      },
      {
        model: 'Bundles & upsells',
        title: 'Raise order value at checkout',
        description:
          'Related products, bundles and free-shipping thresholds are built in, so a single-item buyer is nudged toward a larger basket.',
        potential: '10–25% higher average order value',
      },
      {
        model: 'Drops & pre-orders',
        title: 'Launch limited ranges without a developer',
        description:
          'Create a collection, hide it until launch day and switch it on. Pre-order flags let you test demand before you hold stock.',
        potential: 'Sell out a small drop before it lands',
      },
    ],
    moneyNote:
      'A storefront is a sales channel you own. The margin you keep is the return on the build.',
    idealBuyer: [
      'You sell fashion, jewellery or lifestyle products through Instagram DMs or a marketplace.',
      'You want a store that looks like your brand and lets you keep more margin.',
      'You can supply product photos and a launch range.',
    ],
    notFitFor: [
      'You have 500+ SKUs or complex warehouse/ERP needs — that is a custom build.',
      'You need multi-vendor marketplace functionality.',
    ],
    customization: [
      {
        title: 'Range load',
        description: 'We load your products, variants, prices and photos into a clean catalogue.',
      },
      {
        title: 'Brand & editorial',
        description: 'Your palette, typography and lookbook imagery applied across the store.',
      },
      {
        title: 'Payments & shipping',
        description: 'Stripe or Paystack connected, shipping zones and taxes configured and tested.',
      },
    ],
    faqs: [
      {
        question: 'Which payment providers are supported?',
        answer:
          'Stripe for international cards and Paystack or Flutterwave for Nigeria and much of Africa. You pay processing fees directly to the provider; we do not take a cut of sales.',
      },
      {
        question: 'Can I manage products myself?',
        answer:
          'Yes. Products live in a structured catalogue with a short guide, and we include a walkthrough. If you would rather edit in a browser, we can add a lightweight admin screen.',
      },
      {
        question: 'Is inventory tracked?',
        answer:
          'The build supports stock flags and sold-out states. Full multi-location inventory or ERP sync is a scoped add-on.',
      },
    ],
  },
  {
    id: 'food-storefront',
    code: 'RM–08',
    name: 'Pantry',
    category: 'storefronts',
    categoryLabel: 'Food storefront',
    industry: 'Food producers, bakeries & local delivery',
    tagline: 'Take local food orders directly, with delivery slots that make sense.',
    shortDescription:
      'A food and drink storefront with delivery slots, order minimums and card checkout — built for bakeries, meal prep and local producers.',
    price: 2600,
    shipping: SHIPPING,
    accent: 'coral',
    featured: false,
    builtWith: ['React', 'TypeScript', 'Vite', 'Stripe', 'Paystack', 'Delivery slots'],
    bestFor: 'Bakeries, meal-prep kitchens, delis and local food producers',
    overview: [
      'Food ordering has different rules: delivery windows, order cut-offs, minimum baskets and products that sell out. Pantry handles all of it in a clean storefront that works on a phone in a queue.',
      'We load your menu, set your delivery zones and cut-off times, connect payments and ship. Customers order directly from you instead of a marketplace that takes a big slice.',
    ],
    included: [
      'Home, shop, product, delivery, about and contact pages',
      'Up to 80 products with variants, add-ons and sold-out states',
      'Delivery slots, postcodes/zones and order cut-off times',
      'Minimum order value and free-delivery threshold',
      'Cart, checkout and card payments via Stripe or Paystack',
      'Order confirmation and collection/delivery instructions',
      'Mobile-first design, basic SEO, sitemap and analytics',
      'Owner walkthrough and 14 days of post-launch support',
    ],
    monetization: [
      {
        model: 'Direct orders',
        title: 'Escape 25–30% marketplace commission',
        description:
          'Delivery marketplaces take a large cut of every order. Moving regulars to your own store keeps that margin and gives you their contact details.',
        potential: '25–30% more margin per order',
      },
      {
        model: 'Basket building',
        title: 'Use minimums and add-ons to raise order value',
        description:
          'Order minimums, extras and bundles are built in, so a small order becomes a proper basket without awkward upselling.',
        potential: '15–30% higher average basket',
      },
      {
        model: 'Pre-orders & subscriptions',
        title: 'Sell weekly boxes and seasonal specials',
        description:
          'Pre-order flags and recurring collection slots let you sell meal prep, festive boxes and weekly bakes before you make them.',
        potential: 'Predictable weekly revenue and less waste',
      },
    ],
    moneyNote:
      'Food margins are thin. Keeping orders direct and baskets fuller is where the profit lives.',
    idealBuyer: [
      'You run a bakery, meal-prep kitchen, deli or local food brand.',
      'You take orders through WhatsApp and want something customers can use without messaging you.',
      'You offer delivery or collection and need slots and cut-offs handled properly.',
    ],
    notFitFor: [
      'You need live courier dispatch integration — that is a scoped add-on.',
      'You sell only in person and have no delivery or collection process.',
    ],
    customization: [
      {
        title: 'Menu & allergens',
        description: 'Products, variants, add-ons and allergen notes loaded and checked.',
      },
      {
        title: 'Delivery rules',
        description: 'Zones, fees, cut-off times and collection instructions configured.',
      },
      {
        title: 'Payments & branding',
        description: 'Card payments connected and your packaging/brand look applied to the store.',
      },
    ],
    faqs: [
      {
        question: 'Can I limit how many orders I accept per day?',
        answer:
          'Yes. Each delivery slot can have a capacity, and you can pause a slot when it fills. This is important for kitchens with fixed production capacity.',
      },
      {
        question: 'Can customers choose collection instead of delivery?',
        answer:
          'Yes. Checkout offers collection or delivery, with different instructions and fees for each.',
      },
      {
        question: 'Do you handle allergen labelling?',
        answer:
          'We build the fields and display them clearly, but the accuracy of allergen information remains your responsibility. We can add a review step before launch.',
      },
    ],
  },
  {
    id: 'digital-storefront',
    code: 'RM–09',
    name: 'Vault',
    category: 'storefronts',
    categoryLabel: 'Digital products storefront',
    industry: 'Creators, educators & template sellers',
    tagline: 'Sell downloads, templates and courses without a monthly platform fee.',
    shortDescription:
      'A digital-products storefront with instant delivery, licence options and checkout — for templates, ebooks, presets and mini-courses.',
    price: 1800,
    shipping: SHIPPING,
    accent: 'cobalt',
    featured: false,
    builtWith: ['React', 'TypeScript', 'Vite', 'Stripe', 'Signed downloads'],
    bestFor: 'Designers, educators, photographers and template sellers',
    overview: [
      'Digital products have no shipping and no stock — so the store should be simple, fast and built around instant delivery. Vault gives each product a page, a licence choice and a secure download link after payment.',
      'We load your files, connect payments and set up delivery emails. You can be selling the same day, without paying a marketplace or platform a monthly fee.',
    ],
    included: [
      'Home, shop, product, licence, FAQ and contact pages',
      'Unlimited digital products with preview images and file details',
      'Personal and commercial licence options',
      'Card checkout via Stripe or Paystack',
      'Secure, expiring download links after payment',
      'Delivery email with receipt and download instructions',
      'Mobile-first design, basic SEO, sitemap and analytics',
      'Owner walkthrough and 14 days of post-launch support',
    ],
    monetization: [
      {
        model: 'Product sales',
        title: 'Keep the platform fee on every download',
        description:
          'Marketplaces and course platforms take a cut or a monthly fee. Selling directly means the same product earns more and your customer list stays yours.',
        potential: '10–30% more per sale',
      },
      {
        model: 'Bundles',
        title: 'Package products into higher-value kits',
        description:
          'Bundles turn three $19 templates into a $49 kit. The store supports bundle pages and licence upgrades without extra setup.',
        potential: '2–3× average order value',
      },
      {
        model: 'Commercial licences',
        title: 'Charge more for business use',
        description:
          'A commercial licence option lets agencies and teams pay a higher price for the same file — pure margin with no extra production.',
        potential: '2–5× the personal licence price',
      },
    ],
    moneyNote:
      'Digital products scale because delivery costs nothing. The store is the difference between a file and a business.',
    idealBuyer: [
      'You sell templates, presets, ebooks, spreadsheets or mini-courses.',
      'You want instant delivery and your own customer list.',
      'You are tired of platform fees and payout delays.',
    ],
    notFitFor: [
      'You need a full LMS with cohorts, quizzes and progress tracking — that is a custom app.',
      'You sell physical products; use Atelier or Pantry instead.',
    ],
    customization: [
      {
        title: 'Product load',
        description: 'Your files, previews, descriptions and prices loaded and tested.',
      },
      {
        title: 'Licence setup',
        description: 'Personal and commercial terms written clearly and attached to the right products.',
      },
      {
        title: 'Delivery & payments',
        description: 'Secure download links, receipt emails and card payments connected end to end.',
      },
    ],
    faqs: [
      {
        question: 'How are files protected?',
        answer:
          'Downloads use expiring signed links tied to the order, so files are not sitting at a guessable public URL. No system can stop a determined buyer from re-uploading, but casual sharing is discouraged.',
      },
      {
        question: 'Can I offer refunds?',
        answer:
          'You set the policy. Most digital sellers offer no refunds after download, with a clear statement at checkout. We can also support a goodwill refund process.',
      },
      {
        question: 'Can I sell in multiple currencies?',
        answer:
          'Stripe handles multi-currency pricing and Paystack covers local currencies. We will configure the mix that fits your audience.',
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* Apps                                                                */
  /* ------------------------------------------------------------------ */
  {
    id: 'booking-app',
    code: 'RM–10',
    name: 'Slotwise',
    category: 'apps',
    categoryLabel: 'Booking app',
    industry: 'Salons, clinics, tutors & studios',
    tagline: 'A booking app your customers can use without calling you.',
    shortDescription:
      'A branded booking app with services, staff, availability and reminders — for salons, clinics, tutors and studios that book by phone.',
    price: 2400,
    shipping: SHIPPING,
    accent: 'lilac',
    featured: true,
    builtWith: ['React Native', 'Expo', 'Node.js', 'Postgres', 'Push notifications'],
    bestFor: 'Salons, clinics, tutors and appointment-based studios',
    overview: [
      'Phone-based booking wastes hours and loses bookings after hours. Slotwise gives your customers a branded app where they pick a service, choose a time and get a confirmation — while your calendar stays in sync.',
      'The app is already built for iOS and Android. We apply your brand, load your services and staff, connect notifications and ship the builds. You can be taking bookings tomorrow.',
    ],
    included: [
      'iOS and Android app from one codebase',
      'Service catalogue with duration, price and staff',
      'Availability rules, buffers and blocked dates',
      'Booking, reschedule and cancellation flows',
      'Push and email reminders',
      'Simple admin view for services and bookings',
      'App Store and Play Store listing assets',
      'Branding, content load, build and handover',
    ],
    monetization: [
      {
        model: 'Saved admin time',
        title: 'Stop booking by phone and DM',
        description:
          'Every booking taken in the app is a call your team does not have to answer. For a busy salon that is hours of reception time back each week.',
        potential: '5–15 hours of admin saved weekly',
      },
      {
        model: 'Fewer no-shows',
        title: 'Reminders protect your calendar',
        description:
          'Automatic reminders cut no-shows and late cancellations, which are pure lost revenue for appointment businesses.',
        potential: 'Recover 5–15% of lost appointment revenue',
      },
      {
        model: 'After-hours bookings',
        title: 'Capture demand while you are closed',
        description:
          'Most booking decisions happen outside business hours. The app keeps taking bookings at 10pm without a staff member on the phone.',
        potential: '10–30% more bookings from outside opening hours',
      },
    ],
    moneyNote:
      'The app does not replace great service. It removes the friction that stops customers from booking at all.',
    idealBuyer: [
      'You take appointments by phone, WhatsApp or DMs and lose track.',
      'You have repeat customers who would install a branded app.',
      'You want iOS and Android without hiring an app team.',
    ],
    notFitFor: [
      'You need complex multi-location resource scheduling or payroll — that is a custom platform.',
      'Your customers are one-off walk-ins who will not install an app.',
    ],
    customization: [
      {
        title: 'Brand & services',
        description: 'Your identity, services, durations and prices loaded into the app.',
      },
      {
        title: 'Availability rules',
        description: 'Opening hours, buffers, staff calendars and blocked dates configured.',
      },
      {
        title: 'Store submission',
        description: 'Builds, screenshots and listing copy prepared for both app stores.',
      },
    ],
    faqs: [
      {
        question: 'Do I need developer accounts?',
        answer:
          'Yes. Apple and Google require the app to be published under your accounts. We prepare everything and guide you through submission; the account fees are paid directly to the stores.',
      },
      {
        question: 'Can customers pay in the app?',
        answer:
          'The standard build confirms bookings without payment. We can add deposits or full prepayment via Stripe or Paystack during customisation.',
      },
      {
        question: 'What happens to the app after handover?',
        answer:
          'You own the code and accounts. We include documentation and 14 days of support. Ongoing updates can be handled by us on a care plan or by your own developer.',
      },
    ],
  },
  {
    id: 'loyalty-app',
    code: 'RM–11',
    name: 'Repeat',
    category: 'apps',
    categoryLabel: 'Loyalty app',
    industry: 'Cafés, restaurants & local retail',
    tagline: 'A loyalty app that brings customers back without paper cards.',
    shortDescription:
      'A branded loyalty and rewards app with points, tiers and push offers — for cafés, restaurants and local retailers with regulars.',
    price: 2900,
    shipping: SHIPPING,
    accent: 'lime',
    featured: false,
    builtWith: ['React Native', 'Expo', 'Node.js', 'Postgres', 'Push notifications'],
    bestFor: 'Cafés, restaurants, barbers and local retail with repeat customers',
    overview: [
      'Regulars are the most profitable customers you have, but most businesses have no way to recognise them. Repeat gives every customer a digital card, points for purchases and a reason to come back.',
      'We brand the app, set your reward rules and load your first campaign. Staff scan or tap to add points; customers see progress and offers on their phone.',
    ],
    included: [
      'iOS and Android app from one codebase',
      'Digital loyalty card with points or stamp progress',
      'Reward catalogue and redemption flow',
      'Staff scan/tap screen for adding points',
      'Push notification campaigns and segments',
      'Customer list with visit history',
      'Branding, reward rules and content load',
      'App Store and Play Store listing assets and handover',
    ],
    monetization: [
      {
        model: 'Repeat visits',
        title: 'Turn occasional buyers into regulars',
        description:
          'A visible reward close to completion is one of the simplest ways to increase visit frequency. The app keeps your business top of mind between visits.',
        potential: '10–25% more visits from enrolled customers',
      },
      {
        model: 'Push offers',
        title: 'Fill quiet hours on demand',
        description:
          'Send a targeted offer on a slow Tuesday afternoon instead of discounting all week. Push campaigns are free to send and immediate.',
        potential: 'Recover quiet-day revenue at near-zero cost',
      },
      {
        model: 'Data & segmentation',
        title: 'Know who your best customers are',
        description:
          'Visit history lets you reward your top 20% and win back lapsed regulars with a specific message instead of guessing.',
        potential: 'Higher retention with less blanket discounting',
      },
    ],
    moneyNote:
      'Loyalty is not a gimmick. Keeping an existing customer is far cheaper than buying a new one.',
    idealBuyer: [
      'You have regulars but no way to recognise or reward them.',
      'You want push offers without paying a marketing platform.',
      'You can train staff to add points at the counter.',
    ],
    notFitFor: [
      'You have very few repeat customers or a purely online business.',
      'You need full POS integration on day one — that is a scoped add-on.',
    ],
    customization: [
      {
        title: 'Reward design',
        description: 'Points per spend, reward thresholds and tiers set around your margins.',
      },
      {
        title: 'Brand & onboarding',
        description: 'Your look, welcome screens and first-campaign copy built in.',
      },
      {
        title: 'Staff flow',
        description: 'A simple scan/tap screen and a short training guide for counter staff.',
      },
    ],
    faqs: [
      {
        question: 'Do customers need to download an app?',
        answer:
          'Yes, this is a branded app rather than a web card. That is deliberate: installed apps can send push notifications, which is where most of the retention value comes from.',
      },
      {
        question: 'Can it work without a POS?',
        answer:
          'Yes. Staff add points manually on a phone or tablet at the counter. If your POS has an API, we can scope automatic points as an add-on.',
      },
      {
        question: 'How do customers join?',
        answer:
          'They download the app and sign up with an email or phone number. You can also add a QR code at the counter that opens the store listing.',
      },
    ],
  },
  {
    id: 'field-app',
    code: 'RM–12',
    name: 'Routebook',
    category: 'apps',
    categoryLabel: 'Field service app',
    industry: 'Cleaning, repairs & maintenance teams',
    tagline: 'A field app that replaces the paper job sheet and the group chat.',
    shortDescription:
      'A field service app with jobs, schedules, photo proof and customer updates — for cleaning, repair and maintenance teams on the move.',
    price: 3400,
    shipping: SHIPPING,
    accent: 'ink',
    featured: false,
    builtWith: ['React Native', 'Expo', 'Node.js', 'Postgres', 'Offline storage'],
    bestFor: 'Cleaning companies, trades and maintenance teams',
    overview: [
      'Field teams run on screenshots, paper and a group chat. Routebook gives each job a home: address, time, assigned staff, checklist, photos and a customer update when it is done.',
      'It works offline and syncs when signal returns, which matters in basements and rural jobs. We brand it, load your job types and team, and ship the builds.',
    ],
    included: [
      'iOS and Android app from one codebase',
      'Job list, schedule and assignment per staff member',
      'Job detail with address, notes, checklist and photos',
      'Offline-first storage with sync when back online',
      'Before/after photo proof and completion notes',
      'Customer update template on job completion',
      'Admin view for jobs, staff and job types',
      'Branding, content load, builds and handover',
    ],
    monetization: [
      {
        model: 'More jobs per day',
        title: 'Cut the admin between jobs',
        description:
          'When job details and proof live in one place, teams stop calling the office and start the next job sooner. That is extra capacity without hiring.',
        potential: 'One extra job per team per day',
      },
      {
        model: 'Proof & disputes',
        title: 'Protect revenue with photo evidence',
        description:
          'Timestamped before/after photos settle “it was not done” disputes quickly, so you stop writing off completed work.',
        potential: 'Recover written-off jobs and reduce callbacks',
      },
      {
        model: 'Professional image',
        title: 'Win bigger contracts',
        description:
          'A branded app with photo reporting and customer updates makes a small team look like an operation that can handle commercial contracts.',
        potential: 'Access to larger recurring contracts',
      },
    ],
    moneyNote:
      'Field service margins come from utilisation and proof. The app improves both without adding headcount.',
    idealBuyer: [
      'You run a cleaning, repair, landscaping or maintenance team.',
      'Your jobs live in WhatsApp and paper checklists.',
      'You need photo proof and customer updates without an enterprise platform.',
    ],
    notFitFor: [
      'You need route optimisation, fleet tracking or payroll — that is a larger custom build.',
      'Your team all works from one location and does not need mobile job sheets.',
    ],
    customization: [
      {
        title: 'Job types & checklists',
        description: 'Your services, standard checklists and completion fields loaded.',
      },
      {
        title: 'Team & branding',
        description: 'Staff accounts, roles and your brand applied across the app.',
      },
      {
        title: 'Customer updates',
        description: 'Completion message templates and photo proof configured to your tone.',
      },
    ],
    faqs: [
      {
        question: 'Does it really work offline?',
        answer:
          'Yes. Jobs and checklists are stored on the device, and photos and status changes sync when a connection returns. Conflict handling is built in for the common cases.',
      },
      {
        question: 'Can the office see progress live?',
        answer:
          'Yes. The admin view shows job status, assigned staff and completion photos as soon as devices sync.',
      },
      {
        question: 'Can customers track the job?',
        answer:
          'The standard build sends a completion update. Live tracking with a customer link is a scoped add-on.',
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* Automation tools                                                    */
  /* ------------------------------------------------------------------ */
  {
    id: 'lead-automation',
    code: 'RM–13',
    name: 'Leadflow',
    category: 'automation',
    categoryLabel: 'Lead automation',
    industry: 'Agencies, consultants & service businesses',
    tagline: 'Every enquiry captured, qualified and followed up — automatically.',
    shortDescription:
      'An automation that takes enquiries from forms, email and DMs into one pipeline, then follows up until someone replies.',
    price: 1600,
    shipping: SHIPPING,
    accent: 'cobalt',
    featured: true,
    builtWith: ['Node.js', 'Webhooks', 'Email/WhatsApp APIs', 'Airtable or Postgres'],
    bestFor: 'Service businesses losing leads between inboxes',
    overview: [
      'Most small businesses do not have a lead problem; they have a follow-up problem. Enquiries arrive by form, email, Instagram and WhatsApp, then sit in different places until someone remembers.',
      'Leadflow routes every enquiry into one pipeline, scores it against your fit rules, sends an instant reply and nudges you or the prospect until there is a real conversation. We connect your channels and ship it in under a day.',
    ],
    included: [
      'One pipeline fed by form, email and messaging webhooks',
      'Instant acknowledgement to every new enquiry',
      'Fit scoring based on budget, service and timing',
      'Follow-up sequence with stop-on-reply logic',
      'Daily digest of new and stale leads',
      'Owner notifications by email or WhatsApp',
      'Simple dashboard or sheet view of all leads',
      'Connection, testing, documentation and handover',
    ],
    monetization: [
      {
        model: 'Recovered leads',
        title: 'Stop losing enquiries to slow replies',
        description:
          'Speed to reply is one of the strongest predictors of whether a lead converts. Automated acknowledgement and follow-up recovers enquiries that currently go cold.',
        potential: 'Recover 10–30% of otherwise lost enquiries',
      },
      {
        model: 'Capacity',
        title: 'Handle more enquiries without more admin',
        description:
          'The pipeline does the chasing, so you spend time on qualified conversations instead of copying details between apps.',
        potential: 'Hours of admin saved every week',
      },
      {
        model: 'Resale',
        title: 'Run it for clients as a service',
        description:
          'Agencies and consultants can deploy the same automation for clients and charge a setup fee plus a monthly retainer.',
        potential: '$500–$1,500 setup plus $100–$300/mo per client',
      },
    ],
    moneyNote:
      'The return is measured in enquiries that stop disappearing, not in software features.',
    idealBuyer: [
      'You get enquiries from several channels and lose track of them.',
      'You know you should follow up more than once but never have time.',
      'You run an agency and want a repeatable automation to resell.',
    ],
    notFitFor: [
      'You have no steady flow of enquiries yet.',
      'You need a full CRM with quotes, invoices and pipelines — we can scope that separately.',
    ],
    customization: [
      {
        title: 'Channel connection',
        description: 'Your form, inbox and messaging channels wired into one pipeline.',
      },
      {
        title: 'Fit rules',
        description: 'Scoring and routing based on the services and budgets you actually want.',
      },
      {
        title: 'Message sequence',
        description: 'Acknowledgement and follow-up copy written in your voice, with stop-on-reply.',
      },
    ],
    faqs: [
      {
        question: 'Which tools does it connect to?',
        answer:
          'Forms, Gmail/Outlook, WhatsApp Business, Instagram messaging and most CRMs expose webhooks or APIs. We confirm the exact stack during the 24-hour setup and use a simple database or sheet as the source of truth.',
      },
      {
        question: 'Will it send spammy messages?',
        answer:
          'No. Messages are plain, useful follow-ups to people who contacted you first, with clear opt-out language. We keep volume low and relevant.',
      },
      {
        question: 'Who owns the automation?',
        answer:
          'You do. It runs on your accounts and infrastructure, with documentation so another developer can maintain it.',
      },
    ],
  },
  {
    id: 'invoice-automation',
    code: 'RM–14',
    name: 'Paperless',
    category: 'automation',
    categoryLabel: 'Invoice automation',
    industry: 'Freelancers, studios & service firms',
    tagline: 'Invoices sent, reminders chased, books reconciled — without you.',
    shortDescription:
      'An automation that turns completed work into invoices, sends polite reminders and keeps a clean record of what is paid.',
    price: 1900,
    shipping: SHIPPING,
    accent: 'lilac',
    featured: false,
    builtWith: ['Node.js', 'Stripe/Paystack', 'Email', 'Sheets or Postgres'],
    bestFor: 'Freelancers, studios and small service firms',
    overview: [
      'Late payments are rarely malicious — they are usually forgetfulness. Paperless turns a completed job into a branded invoice, sends it, follows up on a sensible schedule and marks it paid when the money lands.',
      'It connects to your payment provider and keeps a single ledger of invoices, reminders and payments. We configure your templates and schedule and ship in under a day.',
    ],
    included: [
      'Branded invoice templates with your payment details',
      'Invoice creation from a simple form or sheet row',
      'Scheduled reminders before and after due dates',
      'Payment links via Stripe or Paystack',
      'Automatic paid status when payment succeeds',
      'Overdue dashboard and weekly summary',
      'Receipt emails to clients',
      'Connection, testing, documentation and handover',
    ],
    monetization: [
      {
        model: 'Faster cash',
        title: 'Get paid sooner without awkward calls',
        description:
          'Consistent, polite reminders shorten the gap between invoice and payment. That is cash in the bank earlier, every month.',
        potential: 'Cut average payment time by 5–20 days',
      },
      {
        model: 'Less admin',
        title: 'Remove the monthly invoicing slog',
        description:
          'Recurring invoices and automatic reminders replace hours of copying numbers into documents and chasing by hand.',
        potential: '3–8 hours saved per month',
      },
      {
        model: 'Resale',
        title: 'Offer it to clients as a back-office service',
        description:
          'Bookkeepers and studios can run Paperless for clients and charge a monthly admin fee on top of the software.',
        potential: '$100–$400/mo per client',
      },
    ],
    moneyNote:
      'Cash flow is the quiet killer of small businesses. This fixes the follow-up, not the accounting.',
    idealBuyer: [
      'You invoice manually and chase payment by memory.',
      'You have recurring clients and repeat invoice formats.',
      'You want payment links and automatic paid status.',
    ],
    notFitFor: [
      'You need full double-entry bookkeeping or tax filing — use an accountant and a proper ledger.',
      'You invoice once a quarter with no follow-up issues.',
    ],
    customization: [
      {
        title: 'Invoice templates',
        description: 'Your branding, line items, tax and payment details set up correctly.',
      },
      {
        title: 'Reminder schedule',
        description: 'Friendly reminders before, on and after due dates, with escalation rules.',
      },
      {
        title: 'Payments & ledger',
        description: 'Stripe or Paystack connected, with a clean record of every invoice and payment.',
      },
    ],
    faqs: [
      {
        question: 'Does it replace my accountant?',
        answer:
          'No. It handles invoicing, reminders and payment status. Your accountant still handles reconciliation, tax and statutory filing. We can export clean records for them.',
      },
      {
        question: 'Can it handle recurring invoices?',
        answer:
          'Yes. Retainers can be generated on a schedule, with reminders and payment links handled automatically.',
      },
      {
        question: 'What if a client pays by bank transfer?',
        answer:
          'You can mark the invoice paid manually, or we can match incoming transfers if your bank or provider exposes a feed.',
      },
    ],
  },
  {
    id: 'content-automation',
    code: 'RM–15',
    name: 'Broadcast',
    category: 'automation',
    categoryLabel: 'Content automation',
    industry: 'Founders, consultants & small marketing teams',
    tagline: 'One idea in. A week of on-brand posts out.',
    shortDescription:
      'An automation that turns a single article, call recording or note into a week of scheduled social posts in your voice.',
    price: 1400,
    shipping: SHIPPING,
    accent: 'coral',
    featured: false,
    builtWith: ['Node.js', 'OpenAI API', 'Scheduling APIs', 'Notion or Sheets'],
    bestFor: 'Founders and small teams who cannot keep posting',
    overview: [
      'Consistent content works, but most founders run out of time by week two. Broadcast takes one substantial input — an article, a client call transcript or a rough note — and produces a week of drafts for LinkedIn, X and Instagram.',
      'You review and approve in a simple queue, and the automation schedules the approved posts. Your voice is set once in a brand brief, and every draft follows it.',
    ],
    included: [
      'Brand voice and topic brief setup',
      'One-input-to-many-drafts pipeline',
      'Platform-specific formatting for LinkedIn, X and Instagram',
      'Human approval queue before anything publishes',
      'Scheduling to your accounts',
      'Weekly content calendar view',
      'Performance log for what was posted',
      'Connection, testing, documentation and handover',
    ],
    monetization: [
      {
        model: 'Visibility',
        title: 'Stay visible without hiring a content team',
        description:
          'Consistent posting compounds into inbound enquiries. The automation keeps the cadence without taking your week.',
        potential: 'A steady inbound trickle instead of feast or famine',
      },
      {
        model: 'Resale',
        title: 'Run content for clients',
        description:
          'Consultants and small agencies can use Broadcast to service content clients at a fraction of the usual production time.',
        potential: '$300–$1,500/mo per content client',
      },
      {
        model: 'Repurposing',
        title: 'Get more from work you already did',
        description:
          'Calls, articles and proposals already contain your best thinking. Turning them into posts costs almost nothing extra.',
        potential: '10–20 posts from one long-form asset',
      },
    ],
    moneyNote:
      'The value is consistency. The automation does not replace judgement — it removes the blank page.',
    idealBuyer: [
      'You have expertise but no consistent posting habit.',
      'You already produce calls, articles or notes worth repurposing.',
      'You want approval control, not fully automatic posting.',
    ],
    notFitFor: [
      'You have no source material and no point of view to draw from.',
      'You want fully autonomous posting with no human review.',
    ],
    customization: [
      {
        title: 'Voice setup',
        description: 'A short brand brief so drafts sound like you, not like generic AI output.',
      },
      {
        title: 'Channel connection',
        description: 'Your social accounts connected and formatting tuned per platform.',
      },
      {
        title: 'Approval flow',
        description: 'A simple review queue and publishing schedule that fits your week.',
      },
    ],
    faqs: [
      {
        question: 'Will the posts sound like me?',
        answer:
          'The voice brief and your existing writing are used as the reference. Drafts still go through your approval, so nothing publishes without your sign-off.',
      },
      {
        question: 'Which platforms are supported?',
        answer:
          'LinkedIn, X and Instagram are the default set. We can add others where the platform exposes a usable API or scheduling integration.',
      },
      {
        question: 'Do I need an OpenAI account?',
        answer:
          'Yes, or an equivalent provider. Usage costs are small at typical volumes and are billed directly to you. We will estimate them before setup.',
      },
    ],
  },
];

export function getReadyMade(id: string | undefined): ReadyMade | undefined {
  return READY_MADE.find((item) => item.id === id);
}

export const READY_MADE_FAQ = [
  {
    question: 'What does “ready-made” actually mean?',
    answer:
      'These are products that are already designed, built and tested. You are buying the existing build plus a branding and content pass — not commissioning a new product from scratch. That is why the price is fixed and the turnaround is under a day.',
  },
  {
    question: 'How can customisation and shipping take less than 24 hours?',
    answer:
      'The hard work is already done. We apply your name, colours, logo, content and account connections, run the launch checklist and deploy. If you send complete assets, most builds go live the same working day; the 24-hour window covers the rest.',
  },
  {
    question: 'Do I own the product after purchase?',
    answer:
      'Yes. Once the final invoice is settled, you own the code, content and the accounts we set up for you. There is no licence fee and no lock-in. We hand over documentation and a short walkthrough.',
  },
  {
    question: 'Can I resell it or use it for clients?',
    answer:
      'You can use it for your own business or deploy it for a client as part of your service. You cannot resell the unchanged template as a competing ready-made product. If you want to productise it for multiple clients, ask us about a commercial licence.',
  },
  {
    question: 'What if I need something that is not included?',
    answer:
      'We quote additions separately before touching the build, so the fixed price stays fixed. Common add-ons are online payments, CRM integrations, extra pages and ongoing care plans.',
  },
  {
    question: 'How do payments work?',
    answer:
      'You pay the fixed price to reserve the build. We start once payment clears, customise and ship within 24 hours of receiving your assets. No payment is taken on this website — we confirm the details with you first.',
  },
];
