'use client';

import { useState, useEffect } from 'react';

/**
 * International Architectural Brand Preloader
 * Assembles the 4 layered geometric planes of the NEOM 'N' emblem over Obsidian Forest (#0A1612),
 * advances a hairline progress bar (00 -> 100), and lifts upward like an architectural curtain.
 * Runs once per browser session and respects prefers-reduced-motion.
 */
export default function NeomPreloader() {
  const [phase, setPhase] = useState('checking'); // 'checking' | 'active' | 'lifting' | 'done'
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    try {
      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const alreadySeen = sessionStorage.getItem('neom_preloader_seen');

      if (reduced || alreadySeen) {
        setPhase('done');
        return;
      }

      setPhase('active');
      const start = performance.now();
      const duration = 950;
      let rafId = 0;

      const tick = (now) => {
        const elapsed = Math.max(0, now - start);
        const progress = Math.min(1, elapsed / duration);
        // Smooth ease-out cubic counter
        const eased = 1 - Math.pow(1 - progress, 3);
        setPercent(Math.max(0, Math.min(100, Math.round(eased * 100))));

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setPhase('lifting');
          sessionStorage.setItem('neom_preloader_seen', '1');
          setTimeout(() => {
            setPhase('done');
          }, 600);
        }
      };

      rafId = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(rafId);
    } catch (_) {
      setPhase('done');
    }
  }, []);

  if (phase === 'done' || phase === 'checking') return null;

  return (
    <div
      className={`neom-preloader${phase === 'lifting' ? ' is-lifting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading NEOM Panels"
    >
      <div className="neom-preloader__inner">
        {/* Official NEOM Panels 'N' Emblem */}
        <div className="neom-preloader__mark" aria-hidden="true">
          <img
            src="/assets/neom-icon-n.png"
            alt=""
            width={66}
            height={82}
            className="neom-preloader__layer neom-preloader__layer--1"
          />
        </div>

        {/* Official Reverse Wordmark + Flush Tagline */}
        <div className="neom-preloader__wordmark-wrap">
          <img
            src="/assets/neom-wordmark-dark.png"
            alt="NEOM Panels"
            width={184}
            height={65}
            className="neom-preloader__wordmark"
          />
          <span className="neom-preloader__tagline">
            <span>Engineered</span>
            <span>For</span>
            <span>Excellence</span>
          </span>
        </div>

        {/* Minimal Architectural Hairline Progress */}
        <div className="neom-preloader__progress-wrap">
          <div className="neom-preloader__track">
            <div
              className="neom-preloader__bar"
              style={{ width: `${percent}%` }}
            />
          </div>
          <div className="neom-preloader__meta">
            <span>Engineered Wood &amp; Panel Materials · India</span>
            <span style={{ fontVariantNumeric: 'tabular-nums' }}>
              {String(percent).padStart(2, '0')}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
