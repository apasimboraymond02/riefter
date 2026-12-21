import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { getConfig } from '../lib/config';

export function Footer() {
  const config = getConfig();
  const year = new Date().getFullYear();
  const socials = [
    { label: 'Instagram', href: config.socials.instagram },
    { label: 'X / Twitter', href: config.socials.x },
    { label: 'LinkedIn', href: config.socials.linkedin },
    { label: 'GitHub', href: config.socials.github },
  ].filter((social) => Boolean(social.href));

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-pitch">
            <span className="eyebrow eyebrow-light">Next step</span>
            <h2>
              Have a project in mind?
              <br />
              <em>Let’s make it real.</em>
            </h2>
            <Link to="/start" className="btn btn-lime btn-lg">
              Start a project <ArrowRight size={18} strokeWidth={2.3} />
            </Link>
          </div>

          <div className="footer-cols">
            <div className="footer-col">
              <h3>Explore</h3>
              <Link to="/store">Store</Link>
              <Link to="/ready-made">Ready-made builds</Link>
              <Link to="/process">How we work</Link>
              <Link to="/about">About Riefter</Link>
              <Link to="/start">Start a project</Link>
              <Link to="/#faq">FAQ</Link>
            </div>

            <div className="footer-col">
              <h3>Builds</h3>
              {PRODUCTS.map((product) => (
                <Link key={product.id} to={`/store/${product.id}`}>
                  {product.name}
                </Link>
              ))}
            </div>

            <div className="footer-col">
              <h3>Say hello</h3>
              <a href={`mailto:${config.orderEmail}`}>{config.orderEmail}</a>
              {socials.map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noreferrer noopener">
                  {social.label} ↗
                </a>
              ))}
              <span className="footer-status">
                <i /> Booking new projects
              </span>
            </div>
          </div>
        </div>

        <div className="footer-giant" aria-hidden="true">
          Riefter<span>®</span>
        </div>

        <div className="footer-bottom">
          <p>© {year} Riefter. Independent software studio.</p>
          <div className="footer-legal">
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
          </div>
          <p className="footer-credit">Built by Riefter, obviously.</p>
        </div>
      </div>
    </footer>
  );
}
