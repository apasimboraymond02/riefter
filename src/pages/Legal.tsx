import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getConfig } from '../lib/config';
import { usePageMeta } from '../lib/seo';

interface LegalSection {
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

const LAST_UPDATED = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    title: '1. Who we are',
    paragraphs: [
      'Riefter is an independent software studio that designs and builds websites, online stores, web applications and mobile apps. This Privacy Policy explains how we handle personal information when you visit this website, send a project brief or contact us.',
      'For the purposes of applicable data-protection laws, Riefter is the controller of the personal information described here.',
    ],
  },
  {
    title: '2. What we collect',
    paragraphs: ['We only collect what we need to reply to you and run our business:'],
    bullets: [
      'Information you give us — your name, email address, business or project name, website, timeline, budget range and the details of your project or message.',
      'Correspondence — emails, messages and files you send us before, during or after a project.',
      'Technical information — basic information that our hosting provider or analytics may record, such as IP address, browser type, device type, referring page and pages visited.',
      'Project delivery information — where we work together, the access, content and account details needed to deliver and support your project.',
    ],
  },
  {
    title: '3. How we use your information',
    paragraphs: ['We use personal information to:'],
    bullets: [
      'Respond to your enquiry, prepare a proposal and discuss your project.',
      'Deliver, support and improve the services we provide to you.',
      'Keep records of projects, invoices and business communications.',
      'Protect our website and services, prevent abuse and meet legal or accounting obligations.',
      'Understand how the website is used so we can improve it.',
    ],
  },
  {
    title: '4. What we do not do',
    paragraphs: [
      'We do not sell your personal information. We do not add you to a marketing list or send you promotional emails without your consent. This website does not process card payments directly; if you choose to pay by payment link, card details are handled by the payment provider, not by us.',
    ],
  },
  {
    title: '5. Sharing with service providers',
    paragraphs: [
      'We share information only where necessary to run our business, with providers such as our website host, email provider, form or payment providers, analytics tools and professional advisers. They are only given what they need to perform their service for us and are expected to protect it.',
      'We may also disclose information if required by law, or to protect our rights, safety or property.',
    ],
  },
  {
    title: '6. Storage, cookies and retention',
    paragraphs: [
      'Your bag is stored in your own browser (localStorage) so it is still there if you come back later. It is not sent to us until you submit a brief. We may use essential browser storage and, where enabled, privacy-friendly analytics to understand site usage. You can clear browser storage at any time in your browser settings.',
      'We keep enquiries and project records only for as long as we need them to respond, deliver services, resolve disputes and meet legal or accounting requirements.',
    ],
  },
  {
    title: '7. Your rights',
    paragraphs: [
      'Depending on where you live, you may have the right to ask for a copy of the personal information we hold about you, to correct it, to delete it, to restrict or object to certain processing, or to withdraw consent. You can also complain to your local data-protection authority.',
      'To exercise any of these rights, email us using the address below. We may need to verify your identity before acting on a request.',
    ],
  },
  {
    title: '8. Third-party links and changes',
    paragraphs: [
      'This website may link to third-party sites or tools. We are not responsible for their privacy practices. We may update this policy from time to time; the “last updated” date above will always show the latest version.',
    ],
  },
];

const TERMS_SECTIONS: LegalSection[] = [
  {
    title: '1. Using this website',
    paragraphs: [
      'By accessing or using this website, you agree to these Terms of Use. If you do not agree, please do not use the site.',
      'Riefter is an independent software studio that designs and builds websites, online stores, web applications and mobile apps. Nothing on this site is legal, financial, tax or investment advice.',
    ],
  },
  {
    title: '2. Builds, prices and proposals',
    paragraphs: [
      'The packages, starting prices, timelines and descriptions shown in the store are for information only. They are not a binding offer and may change before a project is agreed.',
      'Every project is confirmed in a written proposal that sets out the scope, deliverables, fees, payment schedule, launch window and any assumptions. If there is a conflict between this website and a signed or accepted proposal, the proposal wins.',
    ],
  },
  {
    title: '3. Payments',
    paragraphs: [
      'Typical payment terms are 50% to reserve your build slot and 50% before launch, unless your proposal says otherwise. Invoices are payable by the date stated on them. Work may pause if an invoice is overdue.',
      'Payments may be made by bank transfer or through a third-party payment provider. That provider’s own terms and fees apply. Monthly Care Plan fees are billed in advance and may be cancelled with 30 days’ written notice.',
    ],
  },
  {
    title: '4. Your responsibilities',
    paragraphs: ['To keep a project moving, you agree to:'],
    bullets: [
      'Provide accurate information, content, assets and access when reasonably requested.',
      'Give feedback and approvals within the timescales agreed in the proposal.',
      'Nominate one decision-maker who can approve work on your behalf.',
      'Make sure anything you send us (text, images, logos, data) is yours to use or properly licensed.',
    ],
  },
  {
    title: '5. Revisions and changes',
    paragraphs: [
      'Each stage includes the revision rounds stated in your proposal. Extra requests or changes to agreed scope are welcome, but we will scope and price them in writing before doing the work. Delays in feedback or content may move the launch window, and we will tell you as soon as we know.',
    ],
  },
  {
    title: '6. Intellectual property',
    paragraphs: [
      'The Riefter name, logo, website design, text and other content on this site belong to Riefter and may not be copied or reused without permission.',
      'When you have paid for a project in full, ownership of the final deliverables created for you passes to you, as described in your proposal. Third-party software, fonts, plugins, themes and services remain subject to their own licences. Until full payment, Riefter retains ownership of the work.',
      'Unless you ask us not to, we may showcase the finished work and your business name in our portfolio and marketing.',
    ],
  },
  {
    title: '7. Third-party services',
    paragraphs: [
      'Projects often rely on third-party providers such as hosting, domains, payment gateways, app stores, email and analytics. We set them up with care, but we do not control them and are not responsible for their outages, price changes, policies or decisions. Accounts created in your name remain your responsibility.',
    ],
  },
  {
    title: '8. Disclaimers and liability',
    paragraphs: [
      'This website is provided “as is” and we aim to keep it accurate and available, but we do not guarantee uninterrupted access or that it is free from errors. Results from any project depend on many factors outside our control, and we do not guarantee specific sales, traffic or revenue.',
      'To the fullest extent permitted by law, Riefter is not liable for indirect or consequential losses, and our total liability for any claim relating to a project is limited to the fees you paid us for that project in the three months before the claim arose. Nothing in these terms excludes liability that cannot lawfully be excluded.',
    ],
  },
  {
    title: '9. Termination and governing law',
    paragraphs: [
      'Either party may end a project in writing as set out in the proposal. If a project ends early, you remain responsible for paying for work completed up to that point.',
      'These terms are governed by the laws applicable in the jurisdiction where Riefter operates, without affecting any mandatory consumer protections available to you where you live. If any part of these terms is found unenforceable, the rest remains in effect.',
    ],
  },
];

interface LegalProps {
  kind: 'privacy' | 'terms';
}

export function Legal({ kind }: LegalProps) {
  const config = getConfig();
  const isPrivacy = kind === 'privacy';
  const sections = isPrivacy ? PRIVACY_SECTIONS : TERMS_SECTIONS;

  usePageMeta({
    title: isPrivacy ? 'Privacy Policy' : 'Terms of Use',
    description: isPrivacy
      ? 'How Riefter collects, uses and protects personal information when you visit the site or send a project brief.'
      : 'The terms that apply when you use the Riefter website and work with Riefter on a project.',
    path: isPrivacy ? '/privacy' : '/terms',
  });

  return (
    <>
      <section className="page-hero legal-hero">
        <div className="container">
          <Link to="/" className="breadcrumbs back-link">
            <ArrowLeft size={14} strokeWidth={2.2} /> Back home
          </Link>
          <span className="eyebrow">The fine print, in plain English</span>
          <h1>
            {isPrivacy ? (
              <>
                Privacy <em>Policy.</em>
              </>
            ) : (
              <>
                Terms of <em>Use.</em>
              </>
            )}
          </h1>
          <p className="legal-updated">Last updated: {LAST_UPDATED}</p>
        </div>
      </section>

      <section className="section legal-section">
        <div className="container legal-grid">
          <aside className="legal-aside">
            <span className="eyebrow">On this page</span>
            <nav aria-label="On this page">
              {sections.map((section) => (
                <a key={section.title} href={`#${slugify(section.title)}`}>
                  {section.title.replace(/^\d+\.\s*/, '')}
                </a>
              ))}
            </nav>
            <div className="legal-switch">
              <Link to="/privacy" className={isPrivacy ? 'is-active' : ''}>
                Privacy Policy
              </Link>
              <Link to="/terms" className={!isPrivacy ? 'is-active' : ''}>
                Terms of Use
              </Link>
            </div>
          </aside>

          <div className="legal-content">
            {sections.map((section) => (
              <section key={section.title} id={slugify(section.title)}>
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
                {section.bullets && (
                  <ul>
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <section id="contact">
              <h2>{isPrivacy ? `${sections.length + 1}. Contact` : `${sections.length + 1}. Questions?`}</h2>
              <p>
                {isPrivacy
                  ? 'To ask a privacy question or exercise your rights, email '
                  : 'If anything here is unclear or you have a question about a project, email '}
                <a href={`mailto:${config.orderEmail}`}>{config.orderEmail}</a>. We will do our best to
                reply promptly.
              </p>
            </section>

            <p className="legal-note">
              This page is provided for general information and should be reviewed by a qualified
              professional in your jurisdiction before relying on it.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
