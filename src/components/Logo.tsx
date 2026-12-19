import { Link } from 'react-router-dom';

interface LogoProps {
  tone?: 'ink' | 'paper';
  onClick?: () => void;
}

export function Logo({ tone = 'ink', onClick }: LogoProps) {
  return (
    <Link to="/" className={`logo logo-${tone}`} aria-label="Riefter — home" onClick={onClick}>
      <svg className="logo-mark" viewBox="0 0 32 32" role="img" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill="currentColor" />
        <path
          d="M10.2 23.2V8.8h6.4c3.1 0 5.1 1.8 5.1 4.6 0 2-1.1 3.5-3 4.2l3.5 5.6h-3.9l-2.7-4.8h-2.2v4.8h-3.2Zm3.2-7.5h2.8c1.5 0 2.4-.8 2.4-2.1 0-1.3-.9-2-2.4-2h-2.8v4.1Z"
          fill="var(--logo-cut, #F3EFE6)"
        />
        <circle cx="23.5" cy="9" r="2.3" fill="var(--logo-dot, #D9FF4A)" />
      </svg>
      <span className="logo-word">Riefter</span>
    </Link>
  );
}
