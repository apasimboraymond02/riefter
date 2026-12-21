import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../lib/cart';
import { Logo } from './Logo';

const NAV_LINKS = [
  { to: '/store', label: 'Store' },
  { to: '/ready-made', label: 'Ready-made' },
  { to: '/process', label: 'Process' },
  { to: '/about', label: 'About' },
];

export function Header() {
  const { count, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.classList.add('no-scroll');
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('no-scroll');
    };
  }, [menuOpen]);

  return (
    <header className={`site-header ${menuOpen ? 'menu-is-open' : ''}`}>
      <div className="container header-inner">
        <Logo onClick={() => setMenuOpen(false)} />

        <nav className="desktop-nav" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} className={({ isActive }) => (isActive ? 'is-active' : '')}>
              {link.label}
            </NavLink>
          ))}
          <Link to="/#faq">FAQ</Link>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="bag-button"
            onClick={openCart}
            aria-label={`Open your bag, ${count} ${count === 1 ? 'item' : 'items'}`}
          >
            <ShoppingBag size={17} strokeWidth={2} />
            <span className="bag-button-label">Bag</span>
            {count > 0 && <span className="bag-count">{count}</span>}
          </button>

          <Link to="/start" className="btn btn-ink btn-sm header-cta">
            Start a project <ArrowUpRight size={15} strokeWidth={2.3} />
          </Link>

          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X size={21} strokeWidth={2.1} /> : <Menu size={21} strokeWidth={2.1} />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`mobile-menu ${menuOpen ? 'is-open' : ''}`} hidden={!menuOpen}>
        <nav className="container mobile-nav" aria-label="Mobile">
          <NavLink to="/" end onClick={() => setMenuOpen(false)}>
            <span>01</span> Home
          </NavLink>
          {NAV_LINKS.map((link, index) => (
            <NavLink key={link.to} to={link.to} onClick={() => setMenuOpen(false)}>
              <span>{String(index + 2).padStart(2, '0')}</span> {link.label}
            </NavLink>
          ))}
          <Link to="/start" onClick={() => setMenuOpen(false)}>
            <span>{String(NAV_LINKS.length + 2).padStart(2, '0')}</span> Start a project
          </Link>
        </nav>
        <div className="container mobile-menu-foot">
          <Link to="/start" className="btn btn-ink btn-lg btn-block" onClick={() => setMenuOpen(false)}>
            Tell us what you’re building <ArrowUpRight size={18} strokeWidth={2.3} />
          </Link>
          <p>Fixed scope. Clear pricing. Launches that hold.</p>
        </div>
      </div>
    </header>
  );
}
