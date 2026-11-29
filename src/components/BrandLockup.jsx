import Link from 'next/link';

/**
 * Official NEOM Panels Logo Lockup:
 * Uses the actual horizontal logo graphic (`logo-horizontal.png` on light surfaces,
 * `logo-horizontal-dark.png` on dark surfaces) with ONLY the approved tagline
 * "Engineered for Excellence" aligned cleanly underneath — zero duplicate HTML brand text.
 */
export default function BrandLockup({
  variant = 'light',
  compact = false,
  asLink = true,
  href = '/'
}) {
  const isDark = variant === 'dark';
  const imgSrc = isDark ? '/assets/logo-horizontal-dark.png' : '/assets/logo-horizontal.png';

  const content = (
    <span
      className={`neom-brand-lockup${compact ? ' is-compact' : ''}`}
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: compact ? '3px' : '4px',
        lineHeight: 1,
        flexShrink: 0
      }}
    >
      <img
        src={imgSrc}
        alt="NEOM Panels"
        width={compact ? 124 : 148}
        height={compact ? 38 : 46}
        style={{
          height: compact ? 34 : 40,
          width: 'auto',
          objectFit: 'contain',
          display: 'block'
        }}
      />
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: compact ? '0.53rem' : '0.58rem',
          fontWeight: 500,
          letterSpacing: '0.135em',
          textTransform: 'uppercase',
          color: isDark ? '#C7A86F' : '#6E5529',
          paddingLeft: '2px',
          whiteSpace: 'nowrap'
        }}
      >
        Engineered for Excellence
      </span>
    </span>
  );

  if (!asLink) return content;

  return (
    <Link
      href={href}
      className="nav-brand-link"
      aria-label="NEOM Panels — Engineered for Excellence"
      style={{ display: 'inline-flex', alignItems: 'center', flexShrink: 0 }}
    >
      {content}
    </Link>
  );
}
