'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * NEOM Panels Signature "N -> NEOM" Architectural Splash Preloader
 * 1. "N" emblem enters dead-center over deep forest green (#0A1612).
 * 2. "N" glides smoothly left as the full "NEOM" wordmark + brass tagline expands cleanly.
 * 3. Lifts upward automatically (~1.35s) or immediately on first tap/click/key press.
 * Runs once per browser session and respects prefers-reduced-motion.
 */
export default function NeomPreloader() {
  const [stage, setStage] = useState('checking'); // 'checking' | 'emblem' | 'expand' | 'lifting' | 'done'
  const dismissedRef = useRef(false);

  const triggerLift = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    setStage('lifting');
    try {
      sessionStorage.setItem('neom_preloader_seen', '1');
    } catch (_) {
      // ignore
    }
    setTimeout(() => {
      setStage('done');
    }, 520);
  }, []);

  useEffect(() => {
    try {
      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const alreadySeen = sessionStorage.getItem('neom_preloader_seen');

      if (reduced || alreadySeen) {
        setStage('done');
        return;
      }

      setStage('emblem');

      const expandTimer = setTimeout(() => {
        if (!dismissedRef.current) setStage('expand');
      }, 360);

      const liftTimer = setTimeout(() => {
        triggerLift();
      }, 1350);

      const onInteract = () => triggerLift();
      window.addEventListener('keydown', onInteract, { once: true });

      return () => {
        clearTimeout(expandTimer);
        clearTimeout(liftTimer);
        window.removeEventListener('keydown', onInteract);
      };
    } catch (_) {
      setStage('done');
    }
  }, [triggerLift]);

  if (stage === 'done' || stage === 'checking') return null;

  const isExpanded = stage === 'expand' || stage === 'lifting';

  return (
    <div
      className={`neom-splash${isExpanded ? ' is-expanded' : ''}${stage === 'lifting' ? ' is-lifting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading NEOM Panels"
      onClick={triggerLift}
    >
      <div className="neom-splash__glow" aria-hidden="true" />
      <div className="neom-splash__stage">
        <div className="neom-splash__lockup">
          <div className="neom-splash__n" aria-hidden="true">
            <img
              src="/assets/neom-icon-n.png"
              alt=""
              width={64}
              height={80}
            />
          </div>

          <div className="neom-splash__reveal">
            <div className="neom-splash__wordmark-box">
              <img
                src="/assets/neom-wordmark-dark.png"
                alt="NEOM Panels"
                width={186}
                height={66}
                className="neom-splash__wordmark"
              />
              <span className="neom-splash__tagline">
                <span>Engineered</span>
                <span>For</span>
                <span>Excellence</span>
              </span>
            </div>
          </div>
        </div>

        <div className="neom-splash__rule" aria-hidden="true">
          <span className="neom-splash__rule-fill" />
        </div>
      </div>
    </div>
  );
}
