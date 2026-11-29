import Link from 'next/link';

/**
 * Official NEOM Panels Brand Lockup:
 * - Left: Standalone multi-tone 'N' emblem (`neom-icon-n.png`), spanning the full vertical height.
 * - Right stack:
 *     1. Official `NEOM — P A N E L S —` wordmark (`neom-wordmark-light.png` / `neom-wordmark-dark.png`)
 *     2. "ENGINEERED FOR EXCELLENCE" directly beneath `— P A N E L S —` (never under the N icon),
 *        matching the clean geometric sans-serif aesthetic and width of the wordmark.
 */
export default function BrandLockup({
  variant = 'light',
  compact = false,
  asLink = true,
  href = '/'
}) {
  const isDark = variant === 'dark';
  const wordmarkSrc = isDark
    ? '/assets/neom-wordmark-dark.png'
    : '/assets/neom-wordmark-light.png';

  // Exact aspect ratio of cropped `neom-wordmark-*.png` (689 x 245)
  const iconHeight = compact ? 39 : 47;
  const wordmarkHeight = compact ? 30 : 36;
  const wordmarkWidth = Math.round(wordmarkHeight * (689 / 245) * 10) / 10;

  const content = (
    <span
      className={`neom-brand-lockup${compact ? ' is-compact' : ''}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: compact ? '7.5px' : '9px',
        lineHeight: 1,
        flexShrink: 0
      }}
    >
      {/* Standalone N Mark */}
      <img
        src="/assets/neom-icon-n.png"
        alt=""
        aria-hidden="true"
        style={{
          height: iconHeight,
          width: 'auto',
          objectFit: 'contain',
          display: 'block',
          flexShrink: 0
        }}
      />

      {/* Stacked Right Column: Wordmark + Flush-Aligned Tagline directly beneath */}
      <span
        style={{
          display: 'inline-flex',
          flexDirection: 'column',
          alignItems: 'stretch',
          justifyContent: 'center',
          width: wordmarkWidth,
          gap: compact ? '3.5px' : '4.5px'
        }}
      >
        <img
          src={wordmarkSrc}
          alt="NEOM Panels"
          style={{
            width: '100%',
            height: wordmarkHeight,
            objectFit: 'contain',
            display: 'block'
          }}
        />
        <span
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
            fontFamily: 'var(--font-sans)',
            fontSize: compact ? '4.7px' : '5.65px',
            fontWeight: 600,
            letterSpacing: '0.058em',
            textTransform: 'uppercase',
            color: isDark ? 'rgba(232, 241, 236, 0.88)' : '#1B4228',
            whiteSpace: 'nowrap',
            lineHeight: 1
          }}
        >
          <span>Engineered</span>
          <span>For</span>
          <span>Excellence</span>
        </span>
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
