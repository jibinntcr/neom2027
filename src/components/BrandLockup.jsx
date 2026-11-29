import Link from 'next/link';
import { COMPANY_INFO } from '@/lib/neom-data';

/**
 * NEOM Panels Brand Lockup with approved tagline:
 * "Engineered for Excellence" set on its own line beneath the wordmark.
 * Supports light (on ivory/white), dark (on deep forest/charcoal), and compact (mobile) variants.
 */
export default function BrandLockup({
  variant = 'light',
  compact = false,
  asLink = true,
  href = '/'
}) {
  const isDark = variant === 'dark';

  const content = (
    <span
      className={`brand-lockup brand-lockup-${variant}${compact ? ' brand-lockup-compact' : ''}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: compact ? '0.55rem' : '0.75rem',
        lineHeight: 1
      }}
    >
      <img
        src={COMPANY_INFO.logoMark}
        alt=""
        aria-hidden="true"
        width={compact ? 30 : 36}
        height={compact ? 30 : 36}
        style={{
          height: compact ? 30 : 36,
          width: 'auto',
          objectFit: 'contain',
          flexShrink: 0,
          filter: isDark ? 'brightness(0) invert(1)' : 'none'
        }}
      />
      <span style={{ display: 'flex', flexDirection: 'column', gap: compact ? '0.18rem' : '0.24rem' }}>
        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontWeight: 700,
            fontSize: compact ? '0.96rem' : '1.12rem',
            letterSpacing: '0.16em',
            color: isDark ? '#FFFFFF' : '#103F2C',
            textTransform: 'uppercase',
            lineHeight: 1
          }}
        >
          NEOM PANELS
        </span>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontWeight: 500,
            fontSize: compact ? '0.58rem' : '0.65rem',
            letterSpacing: '0.13em',
            color: isDark ? '#C7A86F' : '#8D6D36',
            textTransform: 'uppercase',
            lineHeight: 1.1
          }}
        >
          Engineered for Excellence
        </span>
      </span>
    </span>
  );

  if (!asLink) return content;

  return (
    <Link href={href} className="nav-brand" aria-label="NEOM Panels — Engineered for Excellence">
      {content}
    </Link>
  );
}
