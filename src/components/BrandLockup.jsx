import Link from 'next/link';

/**
 * Official NEOM Panels Master Brand Lockup (Brand Guide Section 02):
 * - Left: Full-height standalone 'N' emblem (`neom-icon-n.png`)
 * - Right column:
 *     1. `NEOM — P A N E L S —` wordmark (`neom-wordmark-light.png` / `neom-wordmark-dark.png`)
 *     2. `ENGINEERED FOR EXCELLENCE` flush-aligned beneath `NEOM — P A N E L S —` in Source Sans 3 600.
 * - Minimum optical width with tagline: >= 160px digital (46px icon height).
 *   When `compact` is used in narrow spaces (< 160px), `hideTaglineBelowMin` omits the tiny tagline cleanly
 *   or renders at the tested 160px optical floor on mobile headers.
 */
export default function BrandLockup({
  variant = 'light',
  compact = false,
  omitTagline = false,
  asLink = true,
  href = '/'
}) {
  const isDark = variant === 'dark';
  const wordmarkSrc = isDark
    ? '/assets/neom-wordmark-dark.png'
    : '/assets/neom-wordmark-light.png';

  const iconHeight = compact ? 48 : 54;
  const wordmarkHeight = compact ? 37 : 41.5;
  const wordmarkWidth = Math.round(wordmarkHeight * (689 / 245) * 10) / 10;

  const content = (
    <span
      className={`neom-brand-lockup${compact ? ' is-compact' : ''}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: compact ? '9px' : '10px',
        lineHeight: 1,
        flexShrink: 0
      }}
    >
      <img
        className="neom-brand-lockup__icon"
        src="/assets/neom-icon-n.png"
        alt=""
        width={Math.round(iconHeight * (222 / 276))}
        height={iconHeight}
        aria-hidden="true"
        style={{
          height: iconHeight,
          width: 'auto',
          objectFit: 'contain',
          display: 'block',
          flexShrink: 0
        }}
      />

      {omitTagline ? (
        <img
          src={wordmarkSrc}
          alt="NEOM Panels"
          width={Math.round(iconHeight * 0.85 * (689 / 245))}
          height={Math.round(iconHeight * 0.85)}
          style={{
            height: Math.round(iconHeight * 0.85),
            width: 'auto',
            objectFit: 'contain',
            display: 'block'
          }}
        />
      ) : (
        <span
          className="neom-brand-lockup__textcol"
          style={{
            display: 'inline-flex',
            flexDirection: 'column',
            alignItems: 'stretch',
            justifyContent: 'center',
            width: wordmarkWidth,
            gap: compact ? '4px' : '5px'
          }}
        >
          <img
            className="neom-brand-lockup__wordmark"
            src={wordmarkSrc}
            alt="NEOM Panels"
            width={Math.round(wordmarkWidth)}
            height={Math.round(wordmarkHeight)}
            style={{
              width: '100%',
              height: wordmarkHeight,
              objectFit: 'contain',
              display: 'block'
            }}
          />
          <span
            className="neom-brand-lockup__tagline"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              width: '100%',
              fontFamily: 'var(--neom-font-sans)',
              fontSize: compact ? '6.55px' : '7.35px',
              fontWeight: 700,
              letterSpacing: '0.02em',
              textTransform: 'uppercase',
              color: isDark ? '#F5F2EB' : '#10372B',
              whiteSpace: 'nowrap',
              lineHeight: 1
            }}
          >
            <span>Engineered</span>
            <span>For</span>
            <span>Excellence</span>
          </span>
        </span>
      )}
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
