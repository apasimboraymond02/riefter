import { ArrowUpRight, Clock, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../data/products';
import type { ReadyMade } from '../data/ready-made';
import { ProductVisual } from './ProductVisual';

interface ReadyMadeCardProps {
  item: ReadyMade;
  onAdd: (id: string) => void;
  headingLevel?: 'h2' | 'h3';
}

export function ReadyMadeCard({ item, onAdd, headingLevel = 'h3' }: ReadyMadeCardProps) {
  const Heading = headingLevel;
  const href = `/ready-made/${item.id}`;

  return (
    <article className={`product-card ready-card accent-${item.accent}`}>
      <Link to={href} className="product-card-visual" aria-label={`View ${item.name} details`}>
        <ProductVisual id={item.id} />
        <span className="ready-card-flag">Ready to ship · under 24h</span>
      </Link>

      <div className="product-card-body">
        <div className="product-card-meta">
          <span>{item.categoryLabel}</span>
          <span>{item.code}</span>
        </div>

        <Heading className="product-card-title">
          <Link to={href}>{item.name}</Link>
        </Heading>

        <p className="product-card-tagline">{item.tagline}</p>

        <p className="product-card-meta2">
          <span className="ready-meta-ship">
            <Clock size={14} strokeWidth={2.2} /> Ships in under 24h
          </span>
          <span className="ready-meta-dot">·</span>
          <span className="ready-meta-industry">{item.industry}</span>
        </p>

        <div className="product-card-foot">
          <div className="price-block">
            <span>One-time</span>
            <strong>{formatPrice(item.price)}</strong>
          </div>

          <div className="product-card-actions">
            <Link to={href} className="btn btn-outline btn-sm">
              Details <ArrowUpRight size={14} strokeWidth={2.2} />
            </Link>
            <button
              type="button"
              className="btn btn-ink btn-sm"
              onClick={() => onAdd(item.id)}
              aria-label={`Add ${item.name} to bag`}
            >
              Add to bag <Plus size={14} strokeWidth={2.4} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
