'use client';

import { useState, useEffect } from 'react';
import { Pause, Play } from 'lucide-react';

const HERO_SLIDES = [
  {
    id: 'hall',
    num: '01',
    label: 'Facility Hall',
    caption: 'NEOM Panels · Manufacturing Hall & Organized Panel Inventory',
    src: '/assets/neom-real/neom-facility-overview.jpg',
    alt: 'NEOM Panels engineered wood panel manufacturing hall with organized plywood stacks'
  },
  {
    id: 'stack',
    num: '02',
    label: 'Multi-Ply Core',
    caption: 'Precision Cross-Laminated Veneer Layers & Calibrated Edges',
    src: '/assets/neom-real/neom-commercial-plywood-stack.jpg',
    alt: 'Close-up of precision multi-ply commercial plywood stack'
  },
  {
    id: 'press',
    num: '03',
    label: 'Hot-Pressing',
    caption: 'Multi-Daylight Hydraulic Hot-Pressing & Layup Coordination',
    src: '/assets/neom-real/neom-hot-press-machinery.jpg',
    alt: 'Hydraulic hot-pressing line inside engineered wood panel facility'
  },
  {
    id: 'dispatch',
    num: '04',
    label: 'Dispatch Bay',
    caption: 'Palletised Panel Staging & Commercial Transport Readiness',
    src: '/assets/neom-real/neom-dispatch-loading.jpg',
    alt: 'Palletised wood panel bundles staged for commercial transport loading'
  }
];

export default function EditorialHeroVisual() {
  const [activeIdx, setActiveIdx] = useState(0);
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

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused, reducedMotion]);

  const current = HERO_SLIDES[activeIdx];
  const isAnimating = !paused && !reducedMotion;

  return (
    <div className="bento-hero-media">
      <img
        key={current.id}
        src={current.src}
        alt={current.alt}
        className={`bento-hero-img${isAnimating ? ' is-panning' : ''}`}
      />
      <div className="bento-hero-scrim" />

      <div className="bento-hero-hud">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem'
          }}
        >
          <span
            className="mono-label"
            style={{ fontSize: '0.67rem', color: 'rgba(249,248,245,0.9)' }}
          >
            {current.caption}
          </span>

          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="hero-motion-btn"
              aria-pressed={paused}
              aria-label={paused ? 'Play hero sequence' : 'Pause hero sequence'}
            >
              {paused ? <Play size={12} /> : <Pause size={12} />}
              <span>{paused ? 'Play' : 'Pause'}</span>
            </button>
          )}
        </div>

        <div className="bento-hero-tabs" role="tablist" aria-label="Manufacturing and Material Views">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIdx}
              onClick={() => setActiveIdx(idx)}
              className={`bento-hero-tab${idx === activeIdx ? ' active' : ''}`}
            >
              <span
                className="mono-label"
                style={{
                  display: 'block',
                  fontSize: '0.6rem',
                  color: idx === activeIdx ? '#CAA96E' : 'rgba(255,255,255,0.6)',
                  marginBottom: 2
                }}
              >
                {slide.num}
              </span>
              <span style={{ fontSize: '0.76rem', fontWeight: 600, display: 'block' }}>
                {slide.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
