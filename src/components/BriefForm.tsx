import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, CheckCircle2, Copy, Mail, RotateCcw } from 'lucide-react';
import { formatPrice } from '../data/products';
import { useCart } from '../lib/cart';
import {
  getConfig,
  isValidEmail,
  mailtoLink,
  submitBrief,
  type BriefPayload,
} from '../lib/config';

interface BriefFormProps {
  kind: 'order' | 'custom';
  onOrderSuccess?: (email: string) => void;
}

interface FormFields {
  name: string;
  email: string;
  business: string;
  website: string;
  projectType: string;
  timeline: string;
  budget: string;
  message: string;
  consent: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  timeline?: string;
  message?: string;
  consent?: string;
}

const INITIAL_FIELDS: FormFields = {
  name: '',
  email: '',
  business: '',
  website: '',
  projectType: '',
  timeline: '',
  budget: '',
  message: '',
  consent: false,
};

const TIMELINE_OPTIONS = [
  'ASAP — next 2–4 weeks',
  'Within 1–2 months',
  'In 3+ months',
  'Just exploring for now',
];

const BUDGET_OPTIONS = [
  'Not sure yet',
  'Under $1,200',
  '$1,200 – $2,500',
  '$2,500 – $5,000',
  '$5,000 – $10,000',
  '$10,000+',
];

const PROJECT_TYPES = [
  'Website',
  'Online store',
  'Web app / MVP',
  'Mobile app',
  'Internal tool or automation',
  'Rescue / rebuild of an existing site',
  'Something else',
];

function validate(fields: FormFields, kind: BriefFormProps['kind']): FormErrors {
  const errors: FormErrors = {};

  if (fields.name.trim().length < 2) errors.name = 'Please tell us your name.';
  if (!isValidEmail(fields.email)) errors.email = 'Please enter a valid email address.';
  if (!fields.timeline) errors.timeline = 'Pick a rough timeline — a best guess is fine.';

  const minMessage = kind === 'order' ? 15 : 20;
  if (fields.message.trim().length < minMessage) {
    errors.message =
      kind === 'order'
        ? 'A sentence or two about your goals helps us prepare. (15+ characters)'
        : 'Tell us a little more about the idea, problem or outcome. (20+ characters)';
  }

  if (!fields.consent) errors.consent = 'Please confirm we can reply by email.';

  return errors;
}

export function BriefForm({ kind, onOrderSuccess }: BriefFormProps) {
  const { lines, oneTimeTotal, monthlyTotal, clearCart } = useCart();
  const config = getConfig();

  const [fields, setFields] = useState<FormFields>(INITIAL_FIELDS);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const [prepared, setPrepared] = useState<{ mailto: string; text: string; subject: string } | null>(null);
  const [endpointSuccess, setEndpointSuccess] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const updateField = (key: keyof FormFields, value: string | boolean) => {
    setFields((current) => ({ ...current, [key]: value }));
    if (key in errors) {
      setErrors((current) => ({ ...current, [key]: undefined }));
    }
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const target = event.target;
    if (target instanceof HTMLInputElement && target.type === 'checkbox') {
      updateField(target.name as keyof FormFields, target.checked);
    } else {
      updateField(target.name as keyof FormFields, target.value);
    }
  };

  const monthlyLabel = monthlyTotal > 0 ? `${formatPrice(monthlyTotal)}/mo` : '';
  const oneTimeLabel = oneTimeTotal > 0 ? `${formatPrice(oneTimeTotal)} one-time` : '';
  const totalLabel = [oneTimeLabel, monthlyLabel].filter(Boolean).join(' + ');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError('');

    const nextErrors = validate(fields, kind);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstKey = Object.keys(nextErrors)[0];
      document.getElementById(`brief-${firstKey}`)?.focus();
      return;
    }

    const payload: BriefPayload = {
      kind,
      name: fields.name.trim(),
      email: fields.email.trim(),
      business: fields.business.trim(),
      website: fields.website.trim(),
      timeline: fields.timeline,
      budget: fields.budget,
      message: fields.message.trim(),
      items:
        kind === 'order'
          ? lines.map(({ product, quantity }) => ({
              name: product.name,
              quantity,
              price: `${product.pricePrefix ? `${product.pricePrefix} ` : ''}${formatPrice(product.price)}${product.priceSuffix}`,
            }))
          : [],
      total:
        kind === 'custom'
          ? fields.projectType
            ? `Project type: ${fields.projectType}`
            : 'Custom project enquiry'
          : totalLabel,
    };

    setSubmitting(true);
    const result = await submitBrief(payload);
    setSubmitting(false);

    if (result.mode === 'endpoint') {
      if (!result.ok) {
        setSubmitError(result.error);
        return;
      }

      if (kind === 'order' && onOrderSuccess) {
        onOrderSuccess(fields.email.trim());
        clearCart();
      } else {
        setEndpointSuccess(fields.email.trim());
        if (kind === 'order') clearCart();
      }
      return;
    }

    setPrepared({ mailto: result.mailto, text: result.text, subject: result.subject });
    window.location.href = result.mailto;
  };

  const handleCopy = async () => {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(prepared.text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const reset = () => {
    setPrepared(null);
    setEndpointSuccess(null);
    setSubmitError('');
  };

  if (endpointSuccess) {
    return (
      <div className="brief-success">
        <div className="brief-success-icon">
          <CheckCircle2 size={32} strokeWidth={1.8} />
        </div>
        <span className="eyebrow">Brief received</span>
        <h2>
          Nice one. <em>Talk soon.</em>
        </h2>
        <p>
          We’ve got your details and will reply to <strong>{endpointSuccess}</strong> within one
          business day with next steps, any quick questions and a clear quote.
        </p>
        <div className="brief-success-actions">
          <Link to="/store" className="btn btn-ink">
            Back to the store <ArrowRight size={17} strokeWidth={2.3} />
          </Link>
          <button type="button" className="btn btn-outline" onClick={reset}>
            Send another brief
          </button>
        </div>
      </div>
    );
  }

  if (prepared) {
    const orderSubject = prepared.subject;

    return (
      <div className="brief-prepared">
        <div className="brief-success-icon">
          <Mail size={30} strokeWidth={1.8} />
        </div>
        <span className="eyebrow">One last step</span>
        <h2>
          Your brief is ready. <em>Send it over.</em>
        </h2>
        <p>
          We’ve prepared an email to <strong>{config.orderEmail}</strong>. If your email app didn’t
          open automatically, use the button below — or copy the brief and send it from any inbox.
        </p>

        <div className="brief-prepared-actions">
          <a href={prepared.mailto} className="btn btn-ink btn-lg">
            Open email draft <ArrowUpRight size={18} strokeWidth={2.3} />
          </a>
          <button type="button" className="btn btn-outline btn-lg" onClick={handleCopy}>
            {copied ? (
              <>
                Copied <Check size={17} strokeWidth={2.5} />
              </>
            ) : (
              <>
                Copy brief <Copy size={16} strokeWidth={2.2} />
              </>
            )}
          </button>
        </div>

        <p className="brief-prepared-alt">
          Or email it yourself at{' '}
          <a href={mailtoLink(orderSubject, prepared.text, config.orderEmail)}>{config.orderEmail}</a>
        </p>

        <details className="brief-preview">
          <summary>Preview the brief we prepared</summary>
          <pre>{prepared.text}</pre>
        </details>

        <button type="button" className="brief-reset" onClick={reset}>
          <RotateCcw size={14} strokeWidth={2.2} /> Go back and edit my details
        </button>
      </div>
    );
  }

  return (
    <form className="brief-form" noValidate onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="brief-name">
            Your name <span aria-hidden="true">*</span>
          </label>
          <input
            id="brief-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Ada Lovelace"
            value={fields.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'brief-name-error' : undefined}
          />
          {errors.name && (
            <p className="field-error" id="brief-name-error">
              {errors.name}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="brief-email">
            Email address <span aria-hidden="true">*</span>
          </label>
          <input
            id="brief-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={fields.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'brief-email-error' : undefined}
          />
          {errors.email && (
            <p className="field-error" id="brief-email-error">
              {errors.email}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="brief-business">Business / project name</label>
          <input
            id="brief-business"
            name="business"
            type="text"
            autoComplete="organization"
            placeholder="e.g. Morrow Coffee"
            value={fields.business}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label htmlFor="brief-website">Current website (optional)</label>
          <input
            id="brief-website"
            name="website"
            type="text"
            inputMode="url"
            placeholder="yourbusiness.com"
            value={fields.website}
            onChange={handleChange}
          />
        </div>

        {kind === 'custom' && (
          <div className="field field-full">
            <label htmlFor="brief-projectType">What do you need?</label>
            <select id="brief-projectType" name="projectType" value={fields.projectType} onChange={handleChange}>
              <option value="">Choose the closest fit</option>
              {PROJECT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="field">
          <label htmlFor="brief-timeline">
            When do you want to launch? <span aria-hidden="true">*</span>
          </label>
          <select
            id="brief-timeline"
            name="timeline"
            value={fields.timeline}
            onChange={handleChange}
            aria-invalid={Boolean(errors.timeline)}
            aria-describedby={errors.timeline ? 'brief-timeline-error' : undefined}
          >
            <option value="">Pick a rough timeline</option>
            {TIMELINE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.timeline && (
            <p className="field-error" id="brief-timeline-error">
              {errors.timeline}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="brief-budget">Budget range (optional)</label>
          <select id="brief-budget" name="budget" value={fields.budget} onChange={handleChange}>
            <option value="">Select a range if you have one</option>
            {BUDGET_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="field field-full">
          <label htmlFor="brief-message">
            {kind === 'order' ? 'What are you building?' : 'What do you want to build?'}{' '}
            <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="brief-message"
            name="message"
            rows={kind === 'order' ? 4 : 5}
            placeholder={
              kind === 'order'
                ? 'What does your business do, who is it for, and what should this project achieve? Any links or examples are welcome.'
                : 'What’s the idea or problem? Who is it for? What would a great outcome look like? Rough is fine — that’s what the call is for.'
            }
            value={fields.message}
            onChange={handleChange}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'brief-message-error' : undefined}
          />
          {errors.message && (
            <p className="field-error" id="brief-message-error">
              {errors.message}
            </p>
          )}
        </div>
      </div>

      <div className="field field-check">
        <label htmlFor="brief-consent">
          <input
            id="brief-consent"
            name="consent"
            type="checkbox"
            checked={fields.consent}
            onChange={handleChange}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'brief-consent-error' : undefined}
          />
          <span>I’m happy for Riefter to reply by email about this project. No newsletters, no spam.</span>
        </label>
        {errors.consent && (
          <p className="field-error" id="brief-consent-error">
            {errors.consent}
          </p>
        )}
      </div>

      {submitError && (
        <p className="form-error-banner" role="alert">
          {submitError}{' '}
          <a href={mailtoLink(kind === 'order' ? 'Build brief' : 'Custom project enquiry', fields.message, config.orderEmail)}>
            Email us directly
          </a>
        </p>
      )}

      <div className="form-submit-row">
        <button type="submit" className="btn btn-ink btn-lg btn-submit" disabled={submitting}>
          {submitting ? (
            'Preparing your brief…'
          ) : (
            <>
              {kind === 'order' ? 'Send my build brief' : 'Send my project brief'}
              <ArrowRight size={18} strokeWidth={2.3} />
            </>
          )}
        </button>
        <p>
          No payment is taken now. You’ll hear back within <strong>one business day</strong>.
        </p>
      </div>
    </form>
  );
}
