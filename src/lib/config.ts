export interface RiefterConfig {
  orderEmail: string;
  formEndpoint: string;
  bookingUrl: string;
  socials: {
    instagram: string;
    x: string;
    linkedin: string;
    github: string;
  };
}

declare global {
  interface Window {
    RIEFTER_CONFIG?: Partial<RiefterConfig> & { socials?: Partial<RiefterConfig['socials']> };
  }
}

const fallback: RiefterConfig = {
  orderEmail: 'hello@riefter.com',
  formEndpoint: '',
  bookingUrl: '',
  socials: {
    instagram: '',
    x: '',
    linkedin: '',
    github: '',
  },
};

export function getConfig(): RiefterConfig {
  // The prerender script loads public/config.js and exposes the same values on
  // globalThis so server-rendered HTML matches the browser after hydration.
  const buildTime = (
    globalThis as {
      __RIEFTER_CONFIG__?: Partial<RiefterConfig> & { socials?: Partial<RiefterConfig['socials']> };
    }
  ).__RIEFTER_CONFIG__;
  const runtime = typeof window !== 'undefined' ? window.RIEFTER_CONFIG : buildTime;

  return {
    orderEmail: runtime?.orderEmail?.trim() || fallback.orderEmail,
    formEndpoint: runtime?.formEndpoint?.trim() || fallback.formEndpoint,
    bookingUrl: runtime?.bookingUrl?.trim() || fallback.bookingUrl,
    socials: {
      ...fallback.socials,
      ...(runtime?.socials ?? {}),
    },
  };
}

export function mailtoLink(subject: string, body: string, email = getConfig().orderEmail): string {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export interface BriefPayload {
  kind: 'order' | 'custom';
  name: string;
  email: string;
  business: string;
  website: string;
  timeline: string;
  budget: string;
  message: string;
  items: { name: string; quantity: number; price: string }[];
  total: string;
}

export function briefToText(payload: BriefPayload): string {
  const lines: string[] = [];
  lines.push(payload.kind === 'order' ? 'NEW BUILD BRIEF — RIEFTER' : 'CUSTOM PROJECT ENQUIRY — RIEFTER');
  lines.push('--------------------------------------');
  lines.push(`Name: ${payload.name}`);
  lines.push(`Email: ${payload.email}`);
  if (payload.business) lines.push(`Business / project: ${payload.business}`);
  if (payload.website) lines.push(`Website: ${payload.website}`);
  if (payload.kind === 'custom' && payload.total.startsWith('Project type:')) {
    lines.push(payload.total);
  }
  if (payload.timeline) lines.push(`Timeline: ${payload.timeline}`);
  if (payload.budget) lines.push(`Budget: ${payload.budget}`);

  if (payload.items.length > 0) {
    lines.push('');
    lines.push('SELECTED BUILDS');
    for (const item of payload.items) {
      lines.push(`- ${item.name} × ${item.quantity} (${item.price})`);
    }
    lines.push(`Estimated total: ${payload.total}`);
  }

  lines.push('');
  lines.push(payload.kind === 'order' ? 'ABOUT THE PROJECT' : 'WHAT I WANT TO BUILD');
  lines.push(payload.message);
  lines.push('');
  lines.push('--------------------------------------');
  lines.push('Sent from riefter.com');
  return lines.join('\n');
}

export function briefSubject(payload: BriefPayload): string {
  if (payload.kind === 'order') {
    const names = payload.items.map((item) => item.name).join(', ');
    return `Build brief: ${names || 'New project'}${payload.business ? ` — ${payload.business}` : ''}`;
  }
  return `Custom project enquiry${payload.business ? ` — ${payload.business}` : ''}`;
}

type SubmitResult =
  | { mode: 'endpoint'; ok: true }
  | { mode: 'endpoint'; ok: false; error: string }
  | { mode: 'email'; mailto: string; text: string; subject: string };

export async function submitBrief(payload: BriefPayload): Promise<SubmitResult> {
  const config = getConfig();
  const text = briefToText(payload);
  const subject = briefSubject(payload);

  if (config.formEndpoint) {
    try {
      const response = await fetch(config.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...payload,
          text,
          subject,
          _subject: subject,
          source: 'riefter-storefront',
        }),
      });

      if (!response.ok) {
        return {
          mode: 'endpoint',
          ok: false,
          error: 'We could not send your brief just now. Please try again or email us directly.',
        };
      }

      return { mode: 'endpoint', ok: true };
    } catch {
      return {
        mode: 'endpoint',
        ok: false,
        error: 'We could not reach the form service. Please try again or email us directly.',
      };
    }
  }

  return {
    mode: 'email',
    mailto: mailtoLink(subject, text, config.orderEmail),
    text,
    subject,
  };
}
