import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { usePageMeta } from '../lib/seo';

export function NotFound() {
  usePageMeta({
    title: 'Page not found',
    description: 'This page took a wrong turn. Head back to the Riefter store.',
    noIndex: true,
  });

  return (
    <section className="not-found">
      <div className="container not-found-inner">
        <span className="eyebrow">Error 404</span>
        <p className="not-found-code" aria-hidden="true">
          4<span>0</span>4
        </p>
        <h1>
          This page took a <em>wrong turn.</em>
        </h1>
        <p>
          The link may be old, or the page moved. Either way, the good stuff is still one click
          away.
        </p>
        <div className="not-found-actions">
          <Link to="/" className="btn btn-ink btn-lg">
            <ArrowLeft size={18} strokeWidth={2.3} /> Back home
          </Link>
          <Link to="/store" className="btn btn-outline btn-lg">
            Browse the builds <ArrowRight size={18} strokeWidth={2.3} />
          </Link>
        </div>
      </div>
    </section>
  );
}
