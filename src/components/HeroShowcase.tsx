import { ArrowUpRight, Coffee, Laptop, Rocket, TrendingUp } from 'lucide-react';

const CHART_BARS = [38, 58, 46, 72, 62, 88, 70, 100, 84, 74, 92, 66];

export function HeroShowcase() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="hero-ring hero-ring-a" />
      <div className="hero-ring hero-ring-b" />
      <span className="hero-art-dot dot-1" />
      <span className="hero-art-dot dot-2" />

      <div className="hero-browser">
        <div className="hb-bar">
          <div className="hb-dots">
            <i />
            <i />
            <i />
          </div>
          <div className="hb-url">morrow.coffee</div>
          <span className="hb-live">
            <i /> Live
          </span>
        </div>

        <div className="morrow">
          <div className="morrow-nav">
            <span className="morrow-logo">
              morrow<span>.</span>
            </span>
            <div className="morrow-links">
              <span>Shop</span>
              <span>Our story</span>
              <span>Journal</span>
            </div>
            <span className="morrow-bag">
              Bag <b>2</b>
            </span>
          </div>

          <div className="morrow-hero">
            <div className="morrow-copy">
              <span className="morrow-kicker">Small-batch · Roasted weekly</span>
              <h3>
                Slow mornings,
                <br />
                <em>strong coffee.</em>
              </h3>
              <p>Seasonal beans, roasted in small batches and delivered before they peak.</p>
              <span className="morrow-btn">
                Shop the roast <ArrowUpRight size={12} strokeWidth={2.4} />
              </span>
            </div>

            <div className="morrow-art">
              <div className="coffee-bag">
                <div className="bag-fold" />
                <div className="bag-label">
                  <span className="bag-brand">MORROW</span>
                  <b>
                    House
                    <br />
                    Blend
                  </b>
                  <i>Roasted · 250g</i>
                </div>
              </div>
              <span className="bean bean-1" />
              <span className="bean bean-2" />
              <span className="bean bean-3" />
              <span className="morrow-stamp">Roasted weekly</span>
            </div>
          </div>

          <div className="morrow-strip">
            <span>
              <i className="dot dot-coral" /> Ethiopia · Bright
            </span>
            <span>
              <i className="dot dot-lime" /> Colombia · Balanced
            </span>
            <span>
              <i className="dot dot-blue" /> House · Bold
            </span>
          </div>
        </div>
      </div>

      <div className="hero-phone">
        <div className="hp-screen">
          <div className="hp-status">
            <span>9:41</span>
            <span className="hp-sensors">
              <i />
              <i />
              <i />
            </span>
          </div>

          <div className="hp-app">
            <div className="tally-brand">
              <span className="tally-mark">t</span>
              <span>tally.</span>
            </div>
            <span className="hp-avatar">A</span>
          </div>

          <p className="hp-greeting">Good morning, Ada</p>
          <h4>
            Everything
            <br />
            adds up.
          </h4>

          <div className="hp-balance">
            <span>Total balance</span>
            <b>
              $4,820<span>.00</span>
            </b>
            <em>
              <TrendingUp size={9} strokeWidth={2.4} /> +12.4% this month
            </em>
          </div>

          <div className="hp-chart">
            {CHART_BARS.map((height, index) => (
              <i
                key={index}
                className={index === 7 ? 'is-peak' : index === 3 ? 'is-alt' : ''}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>

          <div className="hp-tx">
            <div className="hp-tx-icon hp-tx-coral">
              <Coffee size={11} strokeWidth={2.2} />
            </div>
            <div className="hp-tx-copy">
              <b>Morrow Coffee</b>
              <span>Today · 08:12</span>
            </div>
            <strong>−$14.50</strong>
          </div>

          <div className="hp-tx">
            <div className="hp-tx-icon hp-tx-blue">
              <Laptop size={11} strokeWidth={2.2} />
            </div>
            <div className="hp-tx-copy">
              <b>Acme Studio</b>
              <span>Yesterday</span>
            </div>
            <strong className="is-plus">+$1,250</strong>
          </div>

          <div className="hp-nav">
            <i className="is-active" />
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>

      <div className="hero-float hf-shipped">
        <span className="hf-icon">
          <Rocket size={15} strokeWidth={2.2} />
        </span>
        <div>
          <small>Latest launch</small>
          <b>Shipped in 14 days</b>
        </div>
      </div>

      <div className="hero-float hf-order">
        <span className="hf-dot" />
        <span>New order</span>
        <b>+$84.00</b>
      </div>

      <div className="hero-float hf-score">
        <div className="hf-gauge">
          <span>98</span>
        </div>
        <div>
          <small>Performance</small>
          <b>Lighthouse</b>
        </div>
      </div>

      <span className="hero-tag">Websites · Apps · Software</span>
    </div>
  );
}
