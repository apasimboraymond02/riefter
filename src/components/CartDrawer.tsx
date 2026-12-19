import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatPrice } from '../data/products';
import { useCart } from '../lib/cart';
import { ProductVisual } from './ProductVisual';

export function CartDrawer() {
  const { isOpen, closeCart, lines, count, oneTimeTotal, monthlyTotal, setQuantity, removeItem } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCart();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.classList.add('no-scroll');
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('no-scroll');
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  const hasMonthly = monthlyTotal > 0;
  const hasOneTime = oneTimeTotal > 0;

  return (
    <div className="cart-root">
      <button type="button" className="cart-overlay" aria-label="Close bag" onClick={closeCart} />

      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Your bag">
        <div className="cart-head">
          <div>
            <span className="eyebrow">Your bag</span>
            <h2>
              Ready when you are<span>.</span>
            </h2>
          </div>
          <button type="button" className="icon-button" onClick={closeCart} aria-label="Close bag">
            <X size={20} strokeWidth={2.1} />
          </button>
        </div>

        <p className="cart-note">
          No payment today. Send a brief and we’ll confirm scope, final price and your start date first.
        </p>

        {lines.length === 0 ? (
          <div className="cart-empty">
            <div className="cart-empty-art">
              <ShoppingBag size={32} strokeWidth={1.6} />
            </div>
            <h3>Nothing in the bag. Yet.</h3>
            <p>Start with a proven build, or tell us what you’re dreaming up.</p>
            <Link to="/store" className="btn btn-ink" onClick={closeCart}>
              Browse the builds <ArrowRight size={16} strokeWidth={2.3} />
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-lines">
              {lines.map(({ product, quantity }) => (
                <div className="cart-line" key={product.id}>
                  <Link
                    to={`/store/${product.id}`}
                    className={`cart-thumb accent-${product.accent}`}
                    onClick={closeCart}
                    aria-label={`View ${product.name}`}
                  >
                    <ProductVisual id={product.id} />
                  </Link>

                  <div className="cart-line-main">
                    <div className="cart-line-top">
                      <div>
                        <span className="cart-line-cat">{product.categoryLabel}</span>
                        <h3>
                          <Link to={`/store/${product.id}`} onClick={closeCart}>
                            {product.name}
                          </Link>
                        </h3>
                        <p>{product.timeline}</p>
                      </div>
                      <button
                        type="button"
                        className="cart-remove"
                        onClick={() => removeItem(product.id)}
                        aria-label={`Remove ${product.name} from bag`}
                      >
                        <Trash2 size={15} strokeWidth={2} />
                      </button>
                    </div>

                    <div className="cart-line-bottom">
                      <div className="qty-stepper" aria-label={`Quantity for ${product.name}`}>
                        <button
                          type="button"
                          onClick={() => setQuantity(product.id, quantity - 1)}
                          aria-label={`Decrease ${product.name} quantity`}
                        >
                          <Minus size={13} strokeWidth={2.2} />
                        </button>
                        <span aria-live="polite">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => setQuantity(product.id, quantity + 1)}
                          aria-label={`Increase ${product.name} quantity`}
                        >
                          <Plus size={13} strokeWidth={2.2} />
                        </button>
                      </div>
                      <strong>
                        {formatPrice(product.price * quantity)}
                        {product.priceSuffix && <em>{product.priceSuffix}</em>}
                      </strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-foot">
              <div className="cart-totals">
                {hasOneTime && (
                  <div>
                    <span>One-time builds</span>
                    <b>{formatPrice(oneTimeTotal)}</b>
                  </div>
                )}
                {hasMonthly && (
                  <div>
                    <span>Monthly care</span>
                    <b>
                      {formatPrice(monthlyTotal)}
                      <em>/mo</em>
                    </b>
                  </div>
                )}
              </div>

              <p className="cart-fineprint">
                {count} {count === 1 ? 'item' : 'items'} · Final quote confirmed after a short scoping call.
              </p>

              <Link to="/checkout" className="btn btn-ink btn-lg btn-block" onClick={closeCart}>
                Continue to brief <ArrowRight size={18} strokeWidth={2.3} />
              </Link>
              <button type="button" className="cart-continue" onClick={closeCart}>
                Keep browsing
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
