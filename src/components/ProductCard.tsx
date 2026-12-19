import { ArrowUpRight, Clock, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatPrice, type Product } from '../data/products';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  onAdd: (productId: string) => void;
  headingLevel?: 'h2' | 'h3';
}

export function ProductCard({ product, onAdd, headingLevel = 'h3' }: ProductCardProps) {
  const Heading = headingLevel;

  return (
    <article className={`product-card accent-${product.accent}`}>
      <Link
        to={`/store/${product.id}`}
        className="product-card-visual"
        aria-label={`View ${product.name} details`}
      >
        <ProductVisual id={product.id} />
      </Link>

      <div className="product-card-body">
        <div className="product-card-meta">
          <span>{product.categoryLabel}</span>
          <span>{product.code}</span>
        </div>

        <Heading className="product-card-title">
          <Link to={`/store/${product.id}`}>{product.name}</Link>
        </Heading>

        <p className="product-card-tagline">{product.tagline}</p>

        <p className="product-card-meta2">
          <Clock size={14} strokeWidth={2.2} /> {product.timeline}
          <span>·</span> {product.bestFor}
        </p>

        <div className="product-card-foot">
          <div className="price-block">
            <span>{product.pricePrefix ? 'Starting at' : 'Billed monthly'}</span>
            <strong>
              {formatPrice(product.price)}
              {product.priceSuffix && <em>{product.priceSuffix}</em>}
            </strong>
          </div>

          <div className="product-card-actions">
            <Link to={`/store/${product.id}`} className="btn btn-outline btn-sm">
              Details <ArrowUpRight size={14} strokeWidth={2.2} />
            </Link>
            <button
              type="button"
              className="btn btn-ink btn-sm"
              onClick={() => onAdd(product.id)}
              aria-label={`Add ${product.name} to bag`}
            >
              Add to bag <Plus size={14} strokeWidth={2.4} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
