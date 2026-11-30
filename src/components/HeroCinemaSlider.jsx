'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

const HERO_SLIDES = [
  {
    id: 'facility-overview',
    index: '01',
    label: 'Manufacturing Hall',
    eyebrow: 'Research. Development. Product Engineering. Manufacturing.',
    titleLead: 'Engineering the ',
    titleAccent: 'next generation',
    titleTail: ' of wood panels.',
    description:
      'NEOM Panels brings together engineered wood panel expertise, product development, manufacturing capabilities and market-oriented solutions across furniture, interior architecture and industrial packaging.',
    image: '/assets/neom-real/neom-facility-overview.jpg',
    alt: 'NEOM Panels manufacturing hall with architectural rows of stacked engineered wood panels in warm daylight',
    primaryCta: { label: 'Explore Panel Solutions', href: '/products' },
    secondaryCta: { label: 'Discuss a Project', href: '/contact?category=Project+Supply' }
  },
  {
    id: 'commercial-plywood',
    index: '02',
    label: 'Multi-Ply Precision',
    eyebrow: 'Calibrated Cores · Balanced Multi-Ply Construction',
    titleLead: 'Precision timber ',
    titleAccent: 'architecture',
    titleTail: ' in every layer.',
    description:
      'Sanded face veneers and cross-laminated hardwood cores engineered for clean CNC machining, dependable screw holding and lasting dimensional flatness across cabinetry and furniture.',
    image: '/assets/neom-real/neom-commercial-plywood-stack.jpg',
    alt: 'Close-up of commercial plywood stack revealing uniform multi-ply edge layers and smooth sanded top veneer',
    primaryCta: { label: 'Inspect Commercial Plywood', href: '/products/commercial-plywood' },
    secondaryCta: { label: 'View All Products', href: '/products' }
  },
  {
    id: 'hardwood-starwood',
    index: '03',
    label: 'Hardwood & STARWOOD',
    eyebrow: 'Hardwood Panels · STARWOOD Collection',
    titleLead: 'Dense hardwood panels for ',
    titleAccent: 'enduring',
    titleTail: ' interiors.',
    description:
      'Structured across STARWOOD SELECT, SIGNATURE and SUPREME tiers to bring transparent material clarity to furniture manufacturers, interior architects and institutional buyers.',
    image: '/assets/neom-real/neom-hardwood-panels.jpg',
    alt: 'Modern architectural timber hall displaying neatly staged stacks of dense hardwood panels under linear lighting',
    primaryCta: { label: 'Explore STARWOOD Tiers', href: '/products#starwood' },
    secondaryCta: { label: 'Hardwood Specifications', href: '/products/hardwood-panels' }
  },
  {
    id: 'dispatch-readiness',
    index: '04',
    label: 'Pressing & Dispatch',
    eyebrow: 'Hydraulic Hot-Pressing · Phased Dispatch',
    titleLead: 'Disciplined supply from ',
    titleAccent: 'press line',
    titleTail: ' to dispatch.',
    description:
      'Controlled platen curing, square-trimmed bundle staging and protected vehicle dispatch coordinated for workshops, trade dealers and industrial packing lines across India.',
    image: '/assets/neom-real/neom-dispatch-loading.jpg',
    alt: 'Clean modern plywood dispatch hall with trimmed light and dark panel bundles and flatbed vehicle loading bay',
    primaryCta: { label: 'Manufacturing Approach', href: '/about#manufacturing' },
    secondaryCta: { label: 'Partner With NEOM', href: '/partnerships' }
  }
];

const SLIDE_DURATION = 6500;

export default function HeroCinemaSlider({ compact = false }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(null);

  const nextSlide = useCallback(() => {
    setActive((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActive((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(nextSlide, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [paused, nextSlide]);

  const current = HERO_SLIDES[active];

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) nextSlide();
      else prevSlide();
    }
  };

  return (
    <section
      className={`cinema-hero${compact ? ' cinema-hero--band' : ''}`}
      aria-labelledby={compact ? 'facility-showcase-heading' : 'home-hero-heading'}
      aria-roledescription="carousel"
      aria-label="NEOM Panels Featured Showcase"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Full-Bleed Architectural Slide Layers */}
      <div className="cinema-hero__media">
        {HERO_SLIDES.map((slide, idx) => {
          const isCurrent = idx === active;
          return (
            <div
              key={slide.id}
              className={`cinema-slide${isCurrent ? ' is-active' : ''}`}
              aria-hidden={!isCurrent}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                width={1376}
                height={768}
                fetchPriority={idx === 0 ? 'high' : 'auto'}
                loading={idx === 0 ? 'eager' : 'lazy'}
                className="cinema-hero__img"
              />
            </div>
          );
        })}
        {/* Directional Architectural Scrim: Crisp left/top/bottom legibility while retaining bright right-side timber clarity */}
        <div className="cinema-hero__vignette" aria-hidden="true" />
      </div>

      {/* Foreground Editorial Content */}
      <div className="cinema-hero__content">
        <div className="container">
          <div className="cinema-hero__copy" key={current.id}>
            <span className="cinema-hero__eyebrow">{current.eyebrow}</span>

            {compact ? (
              <h2 id="facility-showcase-heading" className="cinema-hero__title">
                {current.titleLead}
                <em>{current.titleAccent}</em>
                {current.titleTail}
              </h2>
            ) : (
              <h1 id="home-hero-heading" className="cinema-hero__title">
                {current.titleLead}
                <em>{current.titleAccent}</em>
                {current.titleTail}
              </h1>
            )}
          </div>

          <div className="cinema-hero__bottom">
            <p className="cinema-hero__lead">{current.description}</p>

            <div className="btn-group">
              <Link href={current.primaryCta.href} className="btn btn-light">
                {current.primaryCta.label}
                <ArrowRight size={15} />
              </Link>
              <Link href={current.secondaryCta.href} className="btn btn-outline-light">
                {current.secondaryCta.label}
              </Link>
            </div>
          </div>

          {/* Minimalist Architectural Slider Rail */}
          <div className="cinema-slider-bar" role="group" aria-label="Slide controls">
            <div className="cinema-slider-tabs" role="tablist" aria-label="Select showcase slide">
              {HERO_SLIDES.map((slide, idx) => {
                const isCurrent = idx === active;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={`Slide ${slide.index}: ${slide.label}`}
                    onClick={() => setActive(idx)}
                    className={`cinema-slider-tab${isCurrent ? ' is-active' : ''}`}
                  >
                    <span className="cinema-slider-tab__head">
                      <span className="cinema-slider-tab__num">{slide.index}</span>
                      <span className="cinema-slider-tab__label">{slide.label}</span>
                    </span>
                    <span className="cinema-slider-tab__track" aria-hidden="true">
                      <span
                        className={`cinema-slider-tab__fill${isCurrent && !paused ? ' is-running' : ''}${isCurrent && paused ? ' is-paused' : ''}`}
                        style={{ animationDuration: `${SLIDE_DURATION}ms` }}
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="cinema-slider-arrows">
              <button
                type="button"
                className="cinema-slider-btn"
                onClick={prevSlide}
                aria-label="Previous slide"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                className="cinema-slider-btn"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'}
              >
                {paused ? <Play size={13} /> : <Pause size={13} />}
              </button>
              <button
                type="button"
                className="cinema-slider-btn"
                onClick={nextSlide}
                aria-label="Next slide"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
