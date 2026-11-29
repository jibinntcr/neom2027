'use client';

import { useState, useEffect } from 'react';
import { Pause, Play } from 'lucide-react';

/**
 * Editorial Split-Hero Visual with subtle desktop camera motion (Ken Burns),
 * visible pause/play control, mobile static default, and prefers-reduced-motion respect.
 */
export default function EditorialHeroVisual({
  src = '/assets/neom-real/neom-facility-overview.jpg',
  alt = 'NEOM Panels engineered wood panel manufacturing hall with organized plywood stacks',
  caption = 'NEOM Panels · Manufacturing Hall & Finished Panel Stacks',
  badge = 'APPROVED FACILITY PHOTOGRAPHY'
}) {
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) setPaused(true);
    };
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const isAnimating = !paused && !reducedMotion;

  return (
    <div className="split-hero-visual">
      <div className="split-hero-frame">
        <img
          src={src}
          alt={alt}
          className={`split-hero-img${isAnimating ? ' is-panning' : ''}`}
        />
        <div className="split-hero-overlay" />

        <div className="split-hero-controls">
          <span className="mono-label" style={{ fontSize: '0.66rem', color: 'rgba(250,248,244,0.88)' }}>
            {caption}
          </span>
          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="hero-motion-btn"
              aria-pressed={paused}
              aria-label={paused ? 'Play subtle hero image motion' : 'Pause subtle hero image motion'}
            >
              {paused ? <Play size={13} /> : <Pause size={13} />}
              <span>{paused ? 'Play' : 'Pause'}</span>
            </button>
          )}
        </div>
      </div>

      <div className="split-hero-meta">
        <span className="mono-label" style={{ fontSize: '0.66rem', color: 'var(--gold-600)' }}>
          {badge}
        </span>
        <span style={{ fontSize: '0.78rem', color: 'var(--charcoal-600)' }}>
          Research · Product Engineering · Manufacturing · Supply
        </span>
      </div>
    </div>
  );
}
