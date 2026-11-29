'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Monitor,
  Smartphone,
  Pause,
  Play,
  ArrowRight,
  CheckCircle2,
  Menu,
  X,
  FileText,
  Layers,
  Truck
} from 'lucide-react';
import { COMPANY_INFO, PRODUCT_CATALOG, STARWOOD_TIERS } from '@/lib/neom-data';

const TEMPLATES = [
  {
    id: 'industrial-editorial',
    code: 'Concept A · Default Direction',
    name: 'Industrial Editorial',
    paletteLabel: 'Warm White · Deep Forest · Charcoal',
    swatches: ['#FAF8F4', '#103F2C', '#1D2521', '#B39054'],
    summary:
      'Split editorial hero pairing existing headline and primary action with real factory photography, followed by an early product entry point and alternating photography and narrative.',
    scores: {
      findProduct: '1 click (Early strip + Header)',
      locateSpecs: 'Structured drawer & spec table',
      reachEnquiry: 'Persistent header + hero + section CTAs',
      bestFor: 'Balanced corporate credibility, investor/listing readiness, and immediate B2B product discovery'
    }
  },
  {
    id: 'materials-catalogue',
    code: 'Concept B · Specifier-First',
    name: 'Materials Catalogue',
    paletteLabel: 'Limestone · Mineral Green · Ink',
    swatches: ['#F0ECE4', '#234B3D', '#141A18', '#7D968B'],
    summary:
      'Brings panel categories and material close-ups into view immediately. Built for procurement teams, architects, and furniture makers who want fast visual filtering and side-by-side specifications.',
    scores: {
      findProduct: 'Immediate above-the-fold category grid',
      locateSpecs: 'Side-by-side interactive gallery + spec sheet',
      reachEnquiry: 'Direct per-card & spec-sheet quote bar',
      bestFor: 'Repeat buyers and specifiers comparing edge profiles, grades, and surface finishes'
    }
  },
  {
    id: 'manufacturing-to-dispatch',
    code: 'Concept C · Operations-Led',
    name: 'Manufacturing to Dispatch',
    paletteLabel: 'Warm White · Graphite · Muted Olive',
    swatches: ['#FAF8F2', '#23272A', '#4E5D46', '#9C8D6B'],
    summary:
      'Image-led operational narrative moving from factory hall and hydraulic pressing to finished inventory and warehouse dispatch loading, with a clear product entry point near the top.',
    scores: {
      findProduct: 'Top quick-access product bar + portfolio grid',
      locateSpecs: 'Process-linked specification summary',
      reachEnquiry: 'Visible dispatch & project supply enquiry route',
      bestFor: 'Demonstrating industrial scale, pressing capability, and supply readiness'
    }
  }
];

const DISPATCH_SEQUENCE = [
  {
    step: '01',
    stage: 'Manufacturing Hall',
    caption: 'Organized panel production hall with natural daylight and controlled stacking.',
    src: '/assets/neom-real/neom-facility-overview.jpg'
  },
  {
    step: '02',
    stage: 'Hydraulic Hot-Pressing',
    caption: 'Multi-daylight hydraulic pressing and veneer layup coordination.',
    src: '/assets/neom-real/neom-hot-press-machinery.jpg'
  },
  {
    step: '03',
    stage: 'Warehouse Staging & Stock',
    caption: 'Square-trimmed, calibrated panel bundles staged for batch review.',
    src: '/assets/neom-real/neom-production-stacks.jpg'
  },
  {
    step: '04',
    stage: 'Truck Loading & Dispatch',
    caption: 'Commercial transport loading inside the dispatch bay.',
    src: '/assets/neom-real/neom-dispatch-loading.jpg'
  }
];

const PRODUCT_GALLERY_VIEWS = [
  {
    id: 'edge',
    label: 'Edge Profile & Layers',
    src: '/assets/neom-real/neom-commercial-plywood-stack.jpg',
    caption: 'Precision multi-ply veneer edge profile and smooth top face veneer.'
  },
  {
    id: 'hardwood',
    label: 'Hardwood Surface Tone',
    src: '/assets/neom-real/neom-hardwood-panels.jpg',
    caption: 'Warm hardwood panel stacks showing consistent sheet alignment.'
  },
  {
    id: 'pressing',
    label: 'Production Context',
    src: '/assets/neom-real/neom-hot-press-machinery.jpg',
    caption: 'Hydraulic hot-pressing line supporting controlled bonding and flatness.'
  }
];

function PreviewWordmark({ dark = false, compact = false, accentColor = '#1B4228' }) {
  const iconHeight = compact ? 35 : 42;
  const wordmarkHeight = compact ? 27 : 32;
  const wordmarkWidth = Math.round(wordmarkHeight * (689 / 245) * 10) / 10;

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: compact ? 7 : 8.5 }}>
      <img
        src="/assets/neom-icon-n.png"
        alt=""
        style={{
          height: iconHeight,
          width: 'auto',
          objectFit: 'contain',
          display: 'block'
        }}
      />
      <div
        style={{
          display: 'inline-flex',
          flexDirection: 'column',
          alignItems: 'stretch',
          width: wordmarkWidth,
          gap: compact ? 3 : 4
        }}
      >
        <img
          src={dark ? '/assets/neom-wordmark-dark.png' : '/assets/neom-wordmark-light.png'}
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
            fontSize: compact ? '4.25px' : '5.05px',
            fontWeight: 600,
            letterSpacing: '0.058em',
            textTransform: 'uppercase',
            color: dark ? 'rgba(232,241,236,0.88)' : accentColor,
            lineHeight: 1,
            whiteSpace: 'nowrap'
          }}
        >
          <span>Engineered</span>
          <span>For</span>
          <span>Excellence</span>
        </span>
      </div>
    </div>
  );
}

export default function TemplatePreviewsClient() {
  const [activeTemplate, setActiveTemplate] = useState('industrial-editorial');
  const [pageView, setPageView] = useState('home'); // 'home' | 'product'
  const [viewport, setViewport] = useState('desktop'); // 'desktop' | 'mobile'
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Motion states
  const [heroPaused, setHeroPaused] = useState(false);
  const [seqIndex, setSeqIndex] = useState(0);
  const [seqPaused, setSeqPaused] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const isMobile = viewport === 'mobile';
  const sampleProduct = PRODUCT_CATALOG[1]; // Commercial Plywood

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [activeTemplate, pageView, viewport]);

  useEffect(() => {
    if (activeTemplate !== 'manufacturing-to-dispatch' || seqPaused || isMobile) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;
    const id = setInterval(() => {
      setSeqIndex((prev) => (prev + 1) % DISPATCH_SEQUENCE.length);
    }, 3600);
    return () => clearInterval(id);
  }, [activeTemplate, seqPaused, isMobile]);

  const themeMap = {
    'industrial-editorial': {
      bg: '#FAF8F4',
      surface: '#FFFFFF',
      primary: '#103F2C',
      ink: '#1D2521',
      muted: '#525E57',
      accent: '#B39054',
      border: '#E4DDD0',
      navDark: false
    },
    'materials-catalogue': {
      bg: '#F0ECE4',
      surface: '#FFFFFF',
      primary: '#234B3D',
      ink: '#141A18',
      muted: '#4D5954',
      accent: '#234B3D',
      border: '#DCD5C8',
      navDark: false
    },
    'manufacturing-to-dispatch': {
      bg: '#FAF8F2',
      surface: '#FFFFFF',
      primary: '#23272A',
      ink: '#1E2225',
      muted: '#575E63',
      accent: '#4E5D46',
      border: '#E1DDD2',
      navDark: true
    }
  };

  const t = themeMap[activeTemplate];
  const currentMeta = TEMPLATES.find((item) => item.id === activeTemplate);

  return (
    <div>
      {/* Template Selector Cards */}
      <div className="grid-3" style={{ marginBottom: '2rem' }}>
        {TEMPLATES.map((tpl) => {
          const selected = tpl.id === activeTemplate;
          return (
            <button
              key={tpl.id}
              type="button"
              onClick={() => setActiveTemplate(tpl.id)}
              className="arch-card"
              style={{
                textAlign: 'left',
                cursor: 'pointer',
                borderColor: selected ? 'var(--forest-900)' : 'var(--ivory-200)',
                borderTop: `3px solid ${selected ? 'var(--gold-500)' : 'transparent'}`,
                boxShadow: selected ? 'var(--shadow-hover)' : 'none'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  marginBottom: '0.6rem'
                }}
              >
                <span className="mono-label" style={{ color: 'var(--gold-600)', fontSize: '0.68rem' }}>
                  {tpl.code}
                </span>
                <div style={{ display: 'flex', gap: 4 }}>
                  {tpl.swatches.map((hex) => (
                    <span
                      key={hex}
                      style={{
                        width: 14,
                        height: 14,
                        borderRadius: '2px',
                        backgroundColor: hex,
                        border: '1px solid rgba(0,0,0,0.14)'
                      }}
                    />
                  ))}
                </div>
              </div>
              <h2 className="font-serif" style={{ fontSize: '1.45rem', marginBottom: '0.35rem' }}>
                {tpl.name}
              </h2>
              <p
                className="mono-label"
                style={{ fontSize: '0.68rem', color: 'var(--forest-900)', margin: '0 0 0.65rem' }}
              >
                {tpl.paletteLabel}
              </p>
              <p className="body-muted" style={{ margin: 0, fontSize: '0.86rem' }}>
                {tpl.summary}
              </p>
            </button>
          );
        })}
      </div>

      {/* Interactive Toolbar: Page View + Desktop/Mobile Toggle */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          padding: '1rem 1.25rem',
          backgroundColor: 'var(--white)',
          border: '1px solid var(--ivory-200)',
          marginBottom: '1.5rem'
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
          <span className="mono-label" style={{ color: 'var(--charcoal-600)', marginRight: '0.4rem' }}>
            Preview Page:
          </span>
          <button
            type="button"
            className={`chip-filter${pageView === 'home' ? ' active' : ''}`}
            onClick={() => setPageView('home')}
          >
            Homepage
          </button>
          <button
            type="button"
            className={`chip-filter${pageView === 'product' ? ' active' : ''}`}
            onClick={() => setPageView('product')}
          >
            Product Page (Commercial Plywood)
          </button>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <span className="mono-label" style={{ color: 'var(--charcoal-600)', marginRight: '0.4rem' }}>
            Viewport:
          </span>
          <button
            type="button"
            className={`chip-filter${viewport === 'desktop' ? ' active' : ''}`}
            onClick={() => setViewport('desktop')}
            style={{ gap: '0.4rem' }}
          >
            <Monitor size={14} /> Desktop
          </button>
          <button
            type="button"
            className={`chip-filter${viewport === 'mobile' ? ' active' : ''}`}
            onClick={() => setViewport('mobile')}
            style={{ gap: '0.4rem' }}
          >
            <Smartphone size={14} /> Mobile (390px)
          </button>
        </div>
      </div>

      {/* Live Preview Canvas */}
      <div
        style={{
          backgroundColor: '#E5E0D6',
          padding: isMobile ? '2rem 1rem' : '1.25rem',
          border: '1px solid var(--ivory-300)',
          display: 'flex',
          justifyContent: 'center',
          marginBottom: '3rem'
        }}
      >
        <div
          style={{
            width: isMobile ? '390px' : '100%',
            maxWidth: '100%',
            backgroundColor: t.bg,
            color: t.ink,
            border: isMobile ? '10px solid #1C201E' : `1px solid ${t.border}`,
            borderRadius: isMobile ? '24px' : '4px',
            overflow: 'hidden',
            boxShadow: '0 24px 64px rgba(17,23,20,0.16)',
            transition: 'width 320ms cubic-bezier(0.22, 1, 0.36, 1)'
          }}
        >
          {/* Preview Header */}
          <div
            style={{
              backgroundColor: t.navDark ? t.primary : t.surface,
              borderBottom: `1px solid ${t.navDark ? 'rgba(255,255,255,0.12)' : t.border}`,
              padding: isMobile ? '0.85rem 1rem' : '0.95rem 1.75rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem'
            }}
          >
            <PreviewWordmark
              dark={t.navDark}
              compact={isMobile}
              accentColor={t.navDark ? '#C7A86F' : t.accent}
            />

            {!isMobile ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.1rem', fontSize: '0.78rem' }}>
                {['Home', 'About', 'Products', 'Industries', 'Materials Intelligence', 'Partnerships'].map(
                  (label, i) => (
                    <span
                      key={label}
                      style={{
                        color: t.navDark
                          ? i === (pageView === 'home' ? 0 : 2)
                            ? '#FFFFFF'
                            : 'rgba(255,255,255,0.72)'
                          : i === (pageView === 'home' ? 0 : 2)
                            ? t.primary
                            : t.muted,
                        fontWeight: i === (pageView === 'home' ? 0 : 2) ? 700 : 500,
                        borderBottom:
                          i === (pageView === 'home' ? 0 : 2) ? `2px solid ${t.accent}` : 'none',
                        paddingBottom: 2
                      }}
                    >
                      {label}
                    </span>
                  )
                )}
                <span
                  style={{
                    padding: '0.45rem 0.9rem',
                    backgroundColor: t.navDark ? t.accent : t.primary,
                    color: '#FFFFFF',
                    fontWeight: 600,
                    borderRadius: '2px'
                  }}
                >
                  Contact
                </span>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Toggle mobile preview menu"
                style={{
                  width: 40,
                  height: 40,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'transparent',
                  border: `1px solid ${t.navDark ? 'rgba(255,255,255,0.25)' : t.border}`,
                  color: t.navDark ? '#FFFFFF' : t.primary,
                  cursor: 'pointer'
                }}
              >
                {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            )}
          </div>

          {/* Mobile Tap Menu Drawer inside preview */}
          {isMobile && mobileMenuOpen && (
            <div
              style={{
                backgroundColor: t.surface,
                borderBottom: `1px solid ${t.border}`,
                padding: '0.85rem 1rem',
                display: 'grid',
                gap: '0.35rem'
              }}
            >
              {['Home', 'About NEOM Panels', 'Products & Panel Solutions', 'Industries & Applications', 'Materials Intelligence', 'Partnerships & Growth', 'Contact'].map(
                (item, idx) => (
                  <div
                    key={item}
                    style={{
                      padding: '0.65rem 0.5rem',
                      borderBottom: `1px solid ${t.border}`,
                      fontSize: '0.88rem',
                      fontWeight: idx === (pageView === 'home' ? 0 : 2) ? 700 : 500,
                      color: idx === (pageView === 'home' ? 0 : 2) ? t.primary : t.ink
                    }}
                  >
                    {item}
                  </div>
                )
              )}
            </div>
          )}

          {/* ===============================================================
              HOMEPAGE PREVIEW BODY
              =============================================================== */}
          {pageView === 'home' && (
            <div>
              {/* CONCEPT A: INDUSTRIAL EDITORIAL */}
              {activeTemplate === 'industrial-editorial' && (
                <div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: isMobile ? '1fr' : '1.05fr 0.95fr',
                      gap: isMobile ? '1.5rem' : '2.5rem',
                      padding: isMobile ? '1.5rem 1rem' : '3rem 2.25rem',
                      alignItems: 'center',
                      backgroundColor: t.bg,
                      borderBottom: `1px solid ${t.border}`
                    }}
                  >
                    <div>
                      <div className="mono-label" style={{ color: '#8D6D36', fontSize: '0.68rem', marginBottom: '0.6rem' }}>
                        {COMPANY_INFO.heroSubline}
                      </div>
                      <h3
                        className="font-serif"
                        style={{
                          fontSize: isMobile ? '1.75rem' : '2.55rem',
                          lineHeight: 1.1,
                          color: '#082016',
                          marginBottom: '0.9rem'
                        }}
                      >
                        {COMPANY_INFO.heroHeadline}
                      </h3>
                      <p style={{ fontSize: '0.9rem', color: t.muted, marginBottom: '1.25rem', lineHeight: 1.65 }}>
                        NEOM Panels brings together engineered wood panel expertise, product
                        development, manufacturing capabilities and market-oriented solutions across
                        diverse panel applications and grades.
                      </p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                        <span style={{ padding: '0.65rem 1.15rem', background: '#103F2C', color: '#FFF', fontSize: '0.8rem', fontWeight: 600 }}>
                          Explore Our Panel Solutions →
                        </span>
                        <span style={{ padding: '0.65rem 1.15rem', border: '1px solid #103F2C', color: '#103F2C', fontSize: '0.8rem', fontWeight: 600 }}>
                          Discover NEOM Panels
                        </span>
                      </div>
                    </div>

                    <div style={{ position: 'relative', overflow: 'hidden', border: `1px solid ${t.border}` }}>
                      <div style={{ aspectRatio: '16 / 10', overflow: 'hidden' }}>
                        <img
                          src="/assets/neom-real/neom-facility-overview.jpg"
                          alt="NEOM Panels manufacturing hall"
                          className={!heroPaused && !isMobile ? 'split-hero-img is-panning' : 'split-hero-img'}
                        />
                      </div>
                      {!isMobile && (
                        <button
                          type="button"
                          onClick={() => setHeroPaused((p) => !p)}
                          style={{
                            position: 'absolute',
                            right: 10,
                            bottom: 10,
                            background: 'rgba(8,32,22,0.82)',
                            color: '#FFF',
                            border: '1px solid rgba(199,168,111,0.45)',
                            padding: '0.32rem 0.6rem',
                            fontSize: '0.7rem',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 4,
                            cursor: 'pointer'
                          }}
                        >
                          {heroPaused ? <Play size={11} /> : <Pause size={11} />}
                          {heroPaused ? 'Play' : 'Pause'}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Early Product Entry Strip */}
                  <div style={{ padding: isMobile ? '1.25rem 1rem' : '1.75rem 2.25rem', backgroundColor: '#FFFFFF', borderBottom: `1px solid ${t.border}` }}>
                    <div className="mono-label" style={{ color: '#8D6D36', fontSize: '0.66rem', marginBottom: '0.85rem' }}>
                      Direct Product Entry · Materials, Construction, Application
                    </div>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(4, 1fr)',
                        gap: '0.85rem'
                      }}
                    >
                      {PRODUCT_CATALOG.map((p) => (
                        <div key={p.id} style={{ border: `1px solid ${t.border}`, padding: '0.75rem', background: '#FAF8F4' }}>
                          <div style={{ aspectRatio: '16 / 10', overflow: 'hidden', marginBottom: '0.55rem' }}>
                            <img src={p.image} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          </div>
                          <div style={{ fontFamily: 'var(--font-serif)', fontSize: '0.95rem', color: '#103F2C', fontWeight: 600 }}>
                            {p.name}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* CONCEPT B: MATERIALS CATALOGUE */}
              {activeTemplate === 'materials-catalogue' && (
                <div style={{ padding: isMobile ? '1.25rem 1rem' : '2.25rem' }}>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      alignItems: 'flex-end',
                      gap: '1rem',
                      paddingBottom: '1.25rem',
                      borderBottom: `1px solid ${t.border}`,
                      marginBottom: '1.5rem'
                    }}
                  >
                    <div style={{ maxWidth: 620 }}>
                      <div className="mono-label" style={{ color: '#234B3D', fontSize: '0.66rem', marginBottom: '0.4rem' }}>
                        MATERIALS CATALOGUE · {COMPANY_INFO.heroSubline}
                      </div>
                      <h3 className="font-serif" style={{ fontSize: isMobile ? '1.65rem' : '2.2rem', color: '#141A18', marginBottom: '0.5rem' }}>
                        {COMPANY_INFO.heroHeadline}
                      </h3>
                      <p style={{ margin: 0, fontSize: '0.88rem', color: t.muted }}>
                        Direct visual access to verified panel categories, edge profiles, and
                        STARWOOD tiers for buyers and specifiers.
                      </p>
                    </div>
                    <span style={{ padding: '0.6rem 1.1rem', background: '#234B3D', color: '#FFF', fontSize: '0.8rem', fontWeight: 600 }}>
                      Request Specification Sheet →
                    </span>
                  </div>

                  {/* Interactive Material Close-Up Grid */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
                      gap: '1rem'
                    }}
                  >
                    {[
                      { title: 'Commercial Plywood', tag: 'Edge Profile · Available', img: '/assets/neom-real/neom-commercial-plywood-stack.jpg' },
                      { title: 'Hardwood Panels', tag: 'Dense Core · Available', img: '/assets/neom-real/neom-hardwood-panels.jpg' },
                      { title: 'NEOM Packing Grade Plywood', tag: 'Industrial Crating · Available', img: '/assets/neom-real/neom-packing-plywood-production.jpg' }
                    ].map((card) => (
                      <div key={card.title} style={{ background: '#FFFFFF', border: `1px solid ${t.border}` }}>
                        <div style={{ aspectRatio: '4 / 3', overflow: 'hidden' }}>
                          <img src={card.img} alt={card.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <div style={{ padding: '1rem' }}>
                          <div className="mono-label" style={{ fontSize: '0.64rem', color: '#234B3D', marginBottom: 4 }}>
                            {card.tag}
                          </div>
                          <div className="font-serif" style={{ fontSize: '1.15rem', marginBottom: 6 }}>
                            {card.title}
                          </div>
                          <div style={{ fontSize: '0.78rem', color: '#234B3D', fontWeight: 600 }}>
                            View Specs &amp; Enquire →
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* CONCEPT C: MANUFACTURING TO DISPATCH */}
              {activeTemplate === 'manufacturing-to-dispatch' && (
                <div>
                  <div
                    style={{
                      backgroundColor: '#23272A',
                      color: '#FAF8F2',
                      padding: isMobile ? '1.5rem 1rem' : '2.5rem 2.25rem'
                    }}
                  >
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: isMobile ? '1fr' : '0.95fr 1.05fr',
                        gap: '1.75rem',
                        alignItems: 'center'
                      }}
                    >
                      <div>
                        <div className="mono-label" style={{ color: '#A9BA9F', fontSize: '0.66rem', marginBottom: '0.5rem' }}>
                          MANUFACTURING TO DISPATCH · STAGE {DISPATCH_SEQUENCE[seqIndex].step} / 04
                        </div>
                        <h3 className="font-serif" style={{ fontSize: isMobile ? '1.7rem' : '2.35rem', color: '#FFFFFF', marginBottom: '0.8rem' }}>
                          {COMPANY_INFO.heroHeadline}
                        </h3>
                        <p style={{ fontSize: '0.88rem', color: 'rgba(250,248,242,0.78)', marginBottom: '1.25rem' }}>
                          {DISPATCH_SEQUENCE[seqIndex].caption}
                        </p>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                          <span style={{ padding: '0.6rem 1.1rem', background: '#4E5D46', color: '#FFF', fontSize: '0.8rem', fontWeight: 600 }}>
                            Explore Panel Solutions →
                          </span>
                          <span style={{ padding: '0.6rem 1.1rem', border: '1px solid rgba(255,255,255,0.3)', color: '#FFF', fontSize: '0.8rem' }}>
                            Enquire for Supply
                          </span>
                        </div>
                      </div>

                      <div>
                        <div style={{ position: 'relative', aspectRatio: '16 / 10', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.16)' }}>
                          <img
                            src={DISPATCH_SEQUENCE[seqIndex].src}
                            alt={DISPATCH_SEQUENCE[seqIndex].stage}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                          {!isMobile && (
                            <button
                              type="button"
                              onClick={() => setSeqPaused((p) => !p)}
                              style={{
                                position: 'absolute',
                                right: 10,
                                bottom: 10,
                                background: 'rgba(20,24,27,0.84)',
                                color: '#FFF',
                                border: '1px solid rgba(255,255,255,0.28)',
                                padding: '0.32rem 0.65rem',
                                fontSize: '0.7rem',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 4,
                                cursor: 'pointer'
                              }}
                            >
                              {seqPaused ? <Play size={11} /> : <Pause size={11} />}
                              {seqPaused ? 'Play Sequence' : 'Pause Sequence'}
                            </button>
                          )}
                        </div>

                        {/* Step Controls */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6, marginTop: 8 }}>
                          {DISPATCH_SEQUENCE.map((s, idx) => (
                            <button
                              key={s.step}
                              type="button"
                              onClick={() => setSeqIndex(idx)}
                              style={{
                                padding: '0.45rem 0.4rem',
                                background: idx === seqIndex ? '#4E5D46' : 'rgba(255,255,255,0.06)',
                                border: '1px solid rgba(255,255,255,0.14)',
                                color: '#FFFFFF',
                                fontSize: '0.66rem',
                                textAlign: 'left',
                                cursor: 'pointer'
                              }}
                            >
                              <div style={{ fontFamily: 'var(--font-mono)', opacity: 0.7 }}>{s.step}</div>
                              <div style={{ fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                {s.stage}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Shared Sustainability & Responsible Materials Bar */}
              <div
                style={{
                  padding: isMobile ? '1.1rem 1rem' : '1.25rem 2.25rem',
                  backgroundColor: t.surface,
                  borderTop: `1px solid ${t.border}`,
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.75rem',
                  fontSize: '0.82rem',
                  color: t.muted
                }}
              >
                <span>
                  <strong style={{ color: t.primary }}>Responsible Material Direction:</strong>{' '}
                  Supplier origin review · Yield discipline · Accurate grade guidance
                </span>
                <span style={{ fontWeight: 600, color: t.primary }}>
                  Contact: {COMPANY_INFO.phoneDisplay}
                </span>
              </div>
            </div>
          )}

          {/* ===============================================================
              PRODUCT PAGE PREVIEW BODY
              =============================================================== */}
          {pageView === 'product' && (
            <div style={{ padding: isMobile ? '1.25rem 1rem' : '2.25rem' }}>
              <div className="mono-label" style={{ fontSize: '0.66rem', color: t.muted, marginBottom: '0.75rem' }}>
                HOME / PRODUCTS &amp; PANEL SOLUTIONS / COMMERCIAL PLYWOOD
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                  gap: '1.75rem',
                  alignItems: 'start'
                }}
              >
                {/* Interactive Multi-View Product Gallery */}
                <div>
                  <div style={{ aspectRatio: '16 / 11', overflow: 'hidden', border: `1px solid ${t.border}`, background: t.surface }}>
                    <img
                      src={PRODUCT_GALLERY_VIEWS[galleryIndex].src}
                      alt={PRODUCT_GALLERY_VIEWS[galleryIndex].label}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem', marginTop: '0.6rem' }}>
                    {PRODUCT_GALLERY_VIEWS.map((v, idx) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setGalleryIndex(idx)}
                        style={{
                          padding: '0.45rem',
                          background: idx === galleryIndex ? t.primary : t.surface,
                          color: idx === galleryIndex ? '#FFFFFF' : t.ink,
                          border: `1px solid ${idx === galleryIndex ? t.primary : t.border}`,
                          fontSize: '0.72rem',
                          fontWeight: 600,
                          cursor: 'pointer'
                        }}
                      >
                        {v.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Specifications & Downloads / Enquiry */}
                <div style={{ background: t.surface, border: `1px solid ${t.border}`, padding: '1.35rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span className="mono-label" style={{ fontSize: '0.66rem', color: t.accent }}>
                      {sampleProduct.brand}
                    </span>
                    <span className="status-badge status-available">{sampleProduct.status}</span>
                  </div>
                  <h3 className="font-serif" style={{ fontSize: '1.65rem', marginBottom: '0.5rem', color: t.ink }}>
                    {sampleProduct.name}
                  </h3>
                  <p style={{ fontSize: '0.86rem', color: t.muted, marginBottom: '1rem' }}>
                    {sampleProduct.description}
                  </p>

                  <table className="spec-table" style={{ fontSize: '0.8rem', marginBottom: '1rem' }}>
                    <tbody>
                      <tr>
                        <th>Construction</th>
                        <td>{sampleProduct.specs.construction}</td>
                      </tr>
                      <tr>
                        <th>Grade</th>
                        <td>{sampleProduct.specs.grade}</td>
                      </tr>
                      <tr>
                        <th>Face &amp; Back</th>
                        <td>{sampleProduct.specs.faceBack}</td>
                      </tr>
                      <tr>
                        <th>Bonding</th>
                        <td>{sampleProduct.specs.bonding}</td>
                      </tr>
                    </tbody>
                  </table>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                    <span style={{ padding: '0.55rem 1rem', background: t.primary, color: '#FFF', fontSize: '0.78rem', fontWeight: 600 }}>
                      Request Specification &amp; Quote →
                    </span>
                    <span style={{ padding: '0.55rem 1rem', border: `1px solid ${t.primary}`, color: t.primary, fontSize: '0.78rem', fontWeight: 600 }}>
                      <FileText size={12} style={{ display: 'inline', marginRight: 4 }} />
                      Request Datasheet
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Comparison Matrix */}
      <div className="arch-card">
        <span className="eyebrow">Concept Evaluation Matrix</span>
        <h2 className="display-md" style={{ marginBottom: '1rem' }}>
          Why Industrial Editorial Is Selected as the Default Direction
        </h2>
        <p className="body-muted" style={{ marginBottom: '1.5rem', maxWidth: '72ch' }}>
          All three concepts preserve 100% of NEOM Panels&apos; existing copy, routes, and enquiry
          workflows. <strong>Industrial Editorial</strong> achieves the strongest balance between
          immediate product discovery, specification clarity, authentic factory credibility, and the
          editorial maturity required for NEOM Panels&apos; long-term institutional and listing
          ambition.
        </p>

        <div style={{ overflowX: 'auto' }}>
          <table className="spec-table">
            <thead>
              <tr>
                <th>Evaluation Criterion</th>
                <th>A. Industrial Editorial (Default)</th>
                <th>B. Materials Catalogue</th>
                <th>C. Manufacturing to Dispatch</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>Colour System</th>
                <td>Warm White, Deep Forest, Charcoal</td>
                <td>Limestone, Mineral Green, Ink</td>
                <td>Warm White, Graphite, Muted Olive</td>
              </tr>
              <tr>
                <th>Lead Visual</th>
                <td>Split factory hero with subtle motion + pause</td>
                <td>Interactive material close-up grid</td>
                <td>4-stage Manufacturing → Dispatch sequence</td>
              </tr>
              <tr>
                <th>Product Discovery</th>
                <td>{TEMPLATES[0].scores.findProduct}</td>
                <td>{TEMPLATES[1].scores.findProduct}</td>
                <td>{TEMPLATES[2].scores.findProduct}</td>
              </tr>
              <tr>
                <th>Technical Evidence</th>
                <td>{TEMPLATES[0].scores.locateSpecs}</td>
                <td>{TEMPLATES[1].scores.locateSpecs}</td>
                <td>{TEMPLATES[2].scores.locateSpecs}</td>
              </tr>
              <tr>
                <th>Enquiry Reachability</th>
                <td>{TEMPLATES[0].scores.reachEnquiry}</td>
                <td>{TEMPLATES[1].scores.reachEnquiry}</td>
                <td>{TEMPLATES[2].scores.reachEnquiry}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style={{ marginTop: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
          <Link href="/" className="btn btn-primary btn-sm">
            View Full Implemented Site (Industrial Editorial)
            <ArrowRight size={15} />
          </Link>
          <Link href="/products" className="btn btn-outline btn-sm">
            Explore Products &amp; Interactive Gallery
          </Link>
        </div>
      </div>
    </div>
  );
}
