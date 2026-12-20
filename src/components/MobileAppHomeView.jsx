'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  Droplets,
  Layers,
  Building2,
  Home,
  Ruler,
  Leaf,
  Award,
  BookOpen,
  Sparkles,
  Search
} from 'lucide-react';
import { getWhatsAppHref } from '@/lib/neom-data';
import { WhatsAppIcon } from '@/components/BrandIcons';

const HERO_MATERIALS = [
  {
    id: 'marine',
    tab: 'IS 710 Marine',
    cert: 'IS 710 – BWP CERTIFIED',
    name: 'ZEN WOOD ULTRA Marine Plywood',
    specLine: '100% Boiling Water Proof · Undiluted PF Resin',
    image: '/assets/neom-products/zen-wood-ultra-marine-plywood.jpg',
    href: '/products/zen-wood-ultra-marine-plywood'
  },
  {
    id: 'prelam',
    tab: 'Pre-Lam Board',
    cert: 'FACTORY MELAMINE FINISH',
    name: 'NEOM Pre-Laminated Particle Board',
    specLine: 'Ready Decorative Surface · Precision CNC Core',
    image: '/assets/neom-products/neom-pre-laminated-particle-board.jpg',
    href: '/products/pre-laminated-particle-board'
  },
  {
    id: 'shuttering',
    tab: 'PF Shuttering',
    cert: '12 · 16 · 18 MM PHENOLIC FILM',
    name: 'NEOM Film Face Shuttering Plywood',
    specLine: 'Mirror-Smooth Concrete Finish · Multi-Repeat Core',
    image: '/assets/neom-products/neom-film-face-shuttering-plywood.jpg',
    href: '/products/film-face-shuttering-plywood'
  },
  {
    id: 'core',
    tab: 'Calibrated Core',
    cert: '±0.3 MM CALIBRATED 6-PLY',
    name: 'Commercial & Hardwood Panels',
    specLine: 'Cross-Laminated Veneers · High Screw Retention',
    image: '/assets/neom-brand/face-edge-commercial.jpg',
    href: '/products/commercial-plywood'
  }
];

const PANEL_FINDER_CASES = [
  {
    id: 'kitchen',
    label: 'Kitchen & Bath',
    cue: 'Wet zones & sinks',
    Icon: Droplets,
    cert: 'IS 710 – BWP CERTIFIED',
    pick: 'ZEN WOOD ULTRA Marine Plywood',
    summary:
      'Engineered with undiluted Phenol Formaldehyde (PF) resin to withstand boiling water, steam, sink moisture and coastal humidity without delamination.',
    highlights: ['72-Hr Boil Proof', 'High Screw Grip', 'Kitchen & Marine'],
    image: '/assets/neom-products/zen-wood-ultra-marine-plywood.jpg',
    href: '/products/zen-wood-ultra-marine-plywood',
    waMsg: 'Hello NEOM Panels, I need ZEN WOOD ULTRA (IS 710 BWP) Marine Plywood for a kitchen / wet-zone project.'
  },
  {
    id: 'wardrobe',
    label: 'Wardrobes',
    cue: 'Modular & office',
    Icon: Layers,
    cert: 'FACTORY LAMINATED',
    pick: 'NEOM Pre-Laminated Particle Board',
    summary:
      'Factory-pressed decorative laminate finish over a uniform 3-layer core — ready for rapid CNC sizing, clean edge-banding and modular installation.',
    highlights: ['Ready Decorative Face', 'Zero Extra Pressing', 'Wardrobes & Desks'],
    image: '/assets/neom-products/neom-pre-laminated-particle-board.jpg',
    href: '/products/pre-laminated-particle-board',
    waMsg: 'Hello NEOM Panels, I need Pre-Laminated Particle Board for modular wardrobes / office furniture.'
  },
  {
    id: 'formwork',
    label: 'Site Formwork',
    cue: 'Slabs & columns',
    Icon: Building2,
    cert: '12 · 16 · 18 MM PF FILM',
    pick: 'NEOM Film Face Shuttering Plywood',
    summary:
      'High-compression hardwood core sealed with protective Phenolic Film (PF) for smooth architectural concrete finishes across repeated pour cycles.',
    highlights: ['12 / 16 / 18 mm', 'Alkali & Water Shield', 'Repeated Pours'],
    image: '/assets/neom-products/neom-film-face-shuttering-plywood.jpg',
    href: '/products/film-face-shuttering-plywood',
    waMsg: 'Hello NEOM Panels, I need Film Face Shuttering Plywood (12/16/18 mm) for site concrete formwork.'
  },
  {
    id: 'living',
    label: 'Beds & Living',
    cue: 'Interior carpentry',
    Icon: Home,
    cert: 'CALIBRATED MULTI-PLY',
    pick: 'Commercial & Hardwood Plywood',
    summary:
      'Balanced 0°/90° cross-laminated sheets with rotary-sanded faces for warp-free beds, TV consoles, wall panelling and everyday architectural joinery.',
    highlights: ['±0.3 mm Tolerance', 'Sanded Smooth Face', 'Warp-Free Stability'],
    image: '/assets/neom-brand/face-edge-commercial.jpg',
    href: '/products/commercial-plywood',
    waMsg: 'Hello NEOM Panels, I need Commercial / Hardwood Plywood for interior home furniture.'
  }
];

const PORTFOLIO_FILTERS = [
  { id: 'all', label: 'All Panels' },
  { id: 'marine', label: 'Marine BWP' },
  { id: 'prelam', label: 'Pre-Laminated' },
  { id: 'formwork', label: 'Shuttering' },
  { id: 'interior', label: 'Interior & Core' }
];

const PORTFOLIO_PANELS = [
  {
    slug: 'zen-wood-ultra-marine-plywood',
    group: 'marine',
    featured: true,
    category: 'Marine Grade Plywood',
    cert: 'IS 710 – BWP',
    name: 'ZEN WOOD ULTRA Marine Plywood',
    desc: 'Boiling-water-proof marine plywood built for superior structural strength and lasting moisture defence in kitchens, bathrooms and marine interiors.',
    specA: ['Grade Standard', 'IS 710 – BWP (PF Bond)'],
    specB: ['Primary Use', 'Modular Kitchens & Wet Zones'],
    benefits: ['100% Waterproof', 'Gap-Free Core', 'High Screw Grip'],
    image: '/assets/neom-products/zen-wood-ultra-marine-plywood.jpg',
    waMsg: 'Hello NEOM Panels, please share specifications & pricing for ZEN WOOD ULTRA Marine Plywood.'
  },
  {
    slug: 'pre-laminated-particle-board',
    group: 'prelam',
    featured: true,
    category: 'Engineered Decorative Board',
    cert: 'FACTORY LAMINATE',
    name: 'NEOM Pre-Laminated Particle Board',
    desc: 'Engineered wood board with a factory-applied decorative melamine surface for clean, cost-effective modular wardrobes, workstations and shelving.',
    specA: ['Surface Finish', 'Factory Decorative Laminate'],
    specB: ['Primary Use', 'Wardrobes, Offices & Cabinets'],
    benefits: ['Uniform Density', 'Clean CNC Cut', 'Ready to Assemble'],
    image: '/assets/neom-products/neom-pre-laminated-particle-board.jpg',
    waMsg: 'Hello NEOM Panels, please share shade options & pricing for NEOM Pre-Laminated Particle Board.'
  },
  {
    slug: 'film-face-shuttering-plywood',
    group: 'formwork',
    featured: true,
    category: 'Structural Formwork Plywood',
    cert: '12 · 16 · 18 MM PF',
    name: 'NEOM Film Face Shuttering Plywood',
    desc: 'High-strength densified plywood coated with protective Phenolic Film (PF) for smooth concrete slab, beam, column and wall shuttering.',
    specA: ['Thickness Range', '12 mm · 16 mm · 18 mm'],
    specB: ['Primary Use', 'Slabs, Columns & Civil Formwork'],
    benefits: ['Phenolic Film Face', 'Moisture Sealed', 'Multi-Cycle Reuse'],
    image: '/assets/neom-products/neom-film-face-shuttering-plywood.jpg',
    waMsg: 'Hello NEOM Panels, please share pricing for 12/16/18 mm Film Face Shuttering Plywood.'
  },
  {
    slug: 'commercial-plywood',
    group: 'interior',
    featured: true,
    category: 'Interior Joinery Plywood',
    cert: 'CALIBRATED CORE',
    name: 'Commercial Plywood',
    desc: 'Calibrated multi-ply interior sheets with smooth rotary-sanded faces prepared for laminate pressing, veneer overlay and dry-zone cabinetry.',
    specA: ['Core Anatomy', '0°/90° Balanced Multi-Ply'],
    specB: ['Primary Use', 'Beds, Partitions & Cabinetry'],
    benefits: ['±0.3 mm Calibrated', 'Smooth Veneer Face', 'Clean Carpentry'],
    image: '/assets/neom-brand/face-edge-commercial.jpg',
    waMsg: 'Hello NEOM Panels, please share details & pricing for Commercial Plywood.'
  },
  {
    slug: 'hardwood-panels',
    group: 'interior',
    featured: false,
    category: 'Structural Interior Panel',
    cert: 'HIGH-DENSITY CORE',
    name: 'Hardwood Panels',
    desc: 'Selected dense hardwood core veneers delivering high load capacity, screw retention and edge machining stability for demanding fit-outs.',
    specA: ['Core Density', 'Selected Hardwood Veneers'],
    specB: ['Primary Use', 'Heavy Joinery & Commercial OEM'],
    benefits: ['High Load Bearing', 'Superior Fastening', 'Batch Verified'],
    image: '/assets/neom-real/neom-hardwood-panels.jpg',
    waMsg: 'Hello NEOM Panels, please share details & pricing for Hardwood Panels.'
  },
  {
    slug: 'neom-packing-grade-plywood',
    group: 'formwork',
    featured: false,
    category: 'Industrial Packaging Panel',
    cert: 'LOGISTICS GRADE',
    name: 'NEOM Packing Grade Plywood',
    desc: 'Dependable cross-laminated utility sheets engineered for high nail and staple retention across export crates, machinery boxes and pallet decks.',
    specA: ['Fastening Grip', 'High Nail & Staple Hold'],
    specB: ['Primary Use', 'Export Crates, Skids & Boxes'],
    benefits: ['Impact Resistant', 'Dimensional Hold', 'Bulk Dispatch'],
    image: '/assets/neom-brand/face-edge-packing.jpg',
    waMsg: 'Hello NEOM Panels, please share bulk supply pricing for NEOM Packing Grade Plywood.'
  }
];

const MATERIAL_STORIES = [
  {
    step: '01 · EDGE PRECISION',
    title: 'Cross-Laminated Multi-Ply Anatomy',
    desc: 'Alternating 0°/90° grain veneers balance internal stress and keep sheets flat to ±0.3 mm tolerance.',
    image: '/assets/neom-brand/detail-edge-commercial.jpg',
    href: '/manufacturing'
  },
  {
    step: '02 · RESIN & FILM SHIELD',
    title: 'Boiling-Water & Phenolic Protection',
    desc: 'Undiluted PF bonding and mirror-smooth phenolic film protect cores in wet kitchens and concrete pours.',
    image: '/assets/neom-brand/face-edge-hardwood.jpg',
    href: '/products/zen-wood-ultra-marine-plywood'
  },
  {
    step: '03 · REAL APPLICATIONS',
    title: 'Engineered for Clean CNC & Joinery',
    desc: 'Sanded faces and uniform core density deliver crisp edge-banding, laminate pressing and screw grip.',
    image: '/assets/industry-modular-interiors.jpg',
    href: '/industries'
  },
  {
    step: '04 · RESPONSIBLE YIELD',
    title: '5-Stage Sustainable Timber Craft',
    desc: 'Calibrated hot-press curing and responsible fibre utilisation aligned with SDG 12, 9 & 15.',
    image: '/assets/neom-real/neom-hot-press-machinery.jpg',
    href: '/sustainability'
  }
];

export default function MobileAppHomeView() {
  const [heroIdx, setHeroIdx] = useState(0);
  const [finderId, setFinderId] = useState('kitchen');
  const [filterId, setFilterId] = useState('all');
  const [showAllPanels, setShowAllPanels] = useState(false);

  const activeHero = HERO_MATERIALS[heroIdx] || HERO_MATERIALS[0];
  const activeCase =
    PANEL_FINDER_CASES.find((c) => c.id === finderId) || PANEL_FINDER_CASES[0];

  const filteredPanels =
    filterId === 'all'
      ? showAllPanels
        ? PORTFOLIO_PANELS
        : PORTFOLIO_PANELS.filter((p) => p.featured)
      : PORTFOLIO_PANELS.filter((p) => p.group === filterId);

  const openSearch = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('neom:open-search'));
    }
  };

  return (
    <div className="mapp-home" aria-label="NEOM Panels Mobile Experience">
      {/* ====================================================================
          01 · IMMERSIVE FULL-WIDTH MATERIAL HERO
          ==================================================================== */}
      <section className="mapp-immersive-hero">
        <div className="mapp-immersive-hero__inner">
          <div className="mapp-origin-row">
            <span className="mapp-origin-pill">
              <span className="aq-live-dot" aria-hidden="true" />
              <span>INDIA ORIGIN · ENGINEERED WOOD</span>
            </span>
          </div>

          <h1 className="mapp-hero-h1">
            Precision Wood Panels{' '}
            <span className="mapp-hero-h1__accent">Built for Lasting Spaces.</span>
          </h1>

          <p className="mapp-hero-lead">
            IS 710 marine BWP plywood, pre-laminated boards and phenolic shuttering
            engineered for dimensional stability, clean joinery and sustainable yield.
          </p>

          <div className="mapp-hero-ctas">
            <Link href="/products" className="mapp-cta-primary">
              <span>Explore Panel Range</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <a href="#mobile-panel-finder" className="mapp-cta-secondary">
              <Sparkles size={16} aria-hidden="true" />
              <span>Panel Finder</span>
            </a>
          </div>

          {/* Full-Width Immersive Material Showcase Visual */}
          <div className="mapp-hero-stage">
            <Link
              key={activeHero.id}
              href={activeHero.href}
              className="mapp-hero-plate"
              aria-label={`Inspect ${activeHero.name}`}
            >
              <img
                src={activeHero.image}
                alt={activeHero.name}
                width={900}
                height={675}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="mapp-hero-plate__img"
              />
              <span className="mapp-hero-plate__scrim" aria-hidden="true" />

              <div className="mapp-hero-plate__top">
                <span className="mapp-cert-pill">
                  <ShieldCheck size={13} aria-hidden="true" />
                  <span>{activeHero.cert}</span>
                </span>
              </div>

              <div className="mapp-hero-plate__bottom">
                <div className="mapp-hero-plate__copy">
                  <strong>{activeHero.name}</strong>
                  <span>{activeHero.specLine}</span>
                </div>
                <span className="mapp-hero-plate__arrow" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </Link>

            {/* 44px+ Tactile Material Switcher Tabs */}
            <div
              className="mapp-hero-tabs"
              role="tablist"
              aria-label="Preview NEOM signature panel materials"
            >
              {HERO_MATERIALS.map((mat, idx) => {
                const active = idx === heroIdx;
                return (
                  <button
                    key={mat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setHeroIdx(idx)}
                    className={`mapp-hero-tab${active ? ' is-active' : ''}`}
                  >
                    {mat.tab}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Technical Trust & Certification Telemetry Bar */}
          <div className="mapp-trust-bar" aria-label="Material engineering benchmarks">
            <div className="mapp-trust-item">
              <ShieldCheck size={16} aria-hidden="true" />
              <div>
                <strong>IS 710 BWP</strong>
                <span>Marine Standard</span>
              </div>
            </div>
            <div className="mapp-trust-item">
              <Ruler size={16} aria-hidden="true" />
              <div>
                <strong>±0.3 mm</strong>
                <span>Calibrated Core</span>
              </div>
            </div>
            <div className="mapp-trust-item">
              <Leaf size={16} aria-hidden="true" />
              <div>
                <strong>SDG 12·9·15</strong>
                <span>Responsible Yield</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          02 · INTERACTIVE PANEL FINDER (VISUAL CHIPS + ANIMATED MATCH)
          ==================================================================== */}
      <section
        id="mobile-panel-finder"
        className="mapp-finder-sec"
        aria-labelledby="mapp-finder-h2"
      >
        <div className="mapp-sec-header">
          <span className="mapp-eyebrow mapp-eyebrow--mint">
            APPLICATION MATCHMAKER
          </span>
          <h2 id="mapp-finder-h2" className="mapp-sec-h2 mapp-sec-h2--light">
            Interactive Panel Finder
          </h2>
          <p className="mapp-sec-lead mapp-sec-lead--light">
            Select your project zone to match the recommended grade, core construction
            and bonding standard.
          </p>
        </div>

        {/* Large Visual 2x2 Category Cards (>= 78px tall) */}
        <div
          className="mapp-finder-grid"
          role="tablist"
          aria-label="Choose project application area"
        >
          {PANEL_FINDER_CASES.map((item) => {
            const active = item.id === finderId;
            const Icon = item.Icon;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFinderId(item.id)}
                className={`mapp-finder-tile${active ? ' is-active' : ''}`}
              >
                <span className="mapp-finder-tile__top">
                  <span className="mapp-finder-tile__icon" aria-hidden="true">
                    <Icon size={19} />
                  </span>
                  <span className="mapp-finder-tile__dot" aria-hidden="true" />
                </span>
                <strong className="mapp-finder-tile__label">{item.label}</strong>
                <span className="mapp-finder-tile__cue">{item.cue}</span>
              </button>
            );
          })}
        </div>

        {/* Animated Prominent Suggested Product Card */}
        <article
          key={activeCase.id}
          className="mapp-finder-result"
          aria-live="polite"
        >
          <Link href={activeCase.href} className="mapp-finder-result__media">
            <img
              src={activeCase.image}
              alt={activeCase.pick}
              width={800}
              height={500}
              loading="eager"
              decoding="async"
            />
            <span className="mapp-finder-result__scrim" aria-hidden="true" />
            <div className="mapp-finder-result__badges">
              <span className="mapp-match-pill">RECOMMENDED PANEL</span>
              <span className="mapp-match-cert">{activeCase.cert}</span>
            </div>
          </Link>

          <div className="mapp-finder-result__body">
            <h3 className="mapp-finder-result__title">
              <Link href={activeCase.href}>{activeCase.pick}</Link>
            </h3>
            <p className="mapp-finder-result__desc">{activeCase.summary}</p>

            <div className="mapp-benefit-pills">
              {activeCase.highlights.map((hl) => (
                <span key={hl} className="mapp-benefit-pill mapp-benefit-pill--dark">
                  <CheckCircle2 size={13} aria-hidden="true" />
                  <span>{hl}</span>
                </span>
              ))}
            </div>

            <div className="mapp-card-actions">
              <Link
                href={activeCase.href}
                className="mapp-btn-strong mapp-btn-strong--mint"
              >
                <span>Open Panel</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <a
                href={getWhatsAppHref(activeCase.waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="mapp-wa-square"
                aria-label={`Request ${activeCase.pick} quote on WhatsApp`}
              >
                <WhatsAppIcon size={21} />
              </a>
            </div>
          </div>
        </article>
      </section>

      {/* ====================================================================
          03 · TACTILE PRODUCT CARDS (20-22PX TITLES, LARGE 4:3 VISUALS & SPECS)
          ==================================================================== */}
      <section
        id="mobile-core-panels"
        className="mapp-portfolio-sec"
        aria-labelledby="mapp-portfolio-h2"
      >
        <div className="mapp-sec-header">
          <span className="mapp-eyebrow">ENGINEERED PORTFOLIO</span>
          <h2 id="mapp-portfolio-h2" className="mapp-sec-h2">
            Core Wood Panel Range
          </h2>
          <p className="mapp-sec-lead">
            Certified marine plywood, decorative pre-laminated boards, structural
            formwork and calibrated joinery cores.
          </p>
        </div>

        {/* 46px Search Trigger + 44px+ Filter Chips */}
        <button
          type="button"
          onClick={openSearch}
          className="mapp-catalog-search"
          aria-label="Search panels, grades, thicknesses or technical guides"
        >
          <Search size={17} aria-hidden="true" />
          <span>Search grades, IS 710, 18 mm, shuttering…</span>
        </button>

        <div
          className="mapp-portfolio-chips"
          role="tablist"
          aria-label="Filter panel categories"
        >
          {PORTFOLIO_FILTERS.map((flt) => {
            const active = flt.id === filterId;
            return (
              <button
                key={flt.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFilterId(flt.id);
                  setShowAllPanels(false);
                }}
                className={`mapp-portfolio-chip${active ? ' is-active' : ''}`}
              >
                {flt.label}
              </button>
            );
          })}
        </div>

        <div className="mapp-cards-stack">
          {filteredPanels.map((panel) => (
            <article key={panel.slug} className="mapp-tactile-card">
              <Link
                href={`/products/${panel.slug}`}
                className="mapp-tactile-card__media"
              >
                <img
                  src={panel.image}
                  alt={panel.name}
                  width={840}
                  height={630}
                  loading="eager"
                  decoding="async"
                />
                <span className="mapp-tactile-card__scrim" aria-hidden="true" />
                <div className="mapp-tactile-card__badges">
                  <span className="mapp-card-cert">
                    <ShieldCheck size={13} aria-hidden="true" />
                    <span>{panel.cert}</span>
                  </span>
                  <span className="mapp-card-avail">Available</span>
                </div>
              </Link>

              <div className="mapp-tactile-card__body">
                <span className="mapp-tactile-card__cat">{panel.category}</span>

                <h3 className="mapp-tactile-card__title">
                  <Link href={`/products/${panel.slug}`}>{panel.name}</Link>
                </h3>

                <p className="mapp-tactile-card__desc">{panel.desc}</p>

                {/* Highlighted 2-Column Technical Spec Ledger */}
                <div className="mapp-spec-ledger">
                  <div className="mapp-spec-cell">
                    <span>{panel.specA[0]}</span>
                    <strong>{panel.specA[1]}</strong>
                  </div>
                  <div className="mapp-spec-cell">
                    <span>{panel.specB[0]}</span>
                    <strong>{panel.specB[1]}</strong>
                  </div>
                </div>

                {/* Standout Key Benefits */}
                <div className="mapp-benefit-pills">
                  {panel.benefits.map((b) => (
                    <span key={b} className="mapp-benefit-pill">
                      <CheckCircle2 size={13} aria-hidden="true" />
                      <span>{b}</span>
                    </span>
                  ))}
                </div>

                <div className="mapp-card-actions">
                  <Link
                    href={`/products/${panel.slug}`}
                    className="mapp-btn-strong mapp-btn-strong--forest"
                  >
                    <span>View Specs</span>
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>

                  <a
                    href={getWhatsAppHref(panel.waMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mapp-wa-square"
                    aria-label={`Enquire on WhatsApp about ${panel.name}`}
                  >
                    <WhatsAppIcon size={21} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filterId === 'all' && !showAllPanels && (
          <div className="mapp-portfolio-more">
            <button
              type="button"
              onClick={() => setShowAllPanels(true)}
              className="mapp-btn-outline-wide"
            >
              <span>Show All 6 Engineered Panels</span>
            </button>
            <Link href="/products" className="mapp-btn-link-wide">
              <span>Compare Full Catalogue &amp; STARWOOD Series</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        )}
      </section>

      {/* ====================================================================
          04 · MATERIAL STORYTELLING — WOOD EDGES, FILM FACE & CRAFT
          ==================================================================== */}
      <section
        className="mapp-craft-sec"
        aria-labelledby="mapp-craft-h2"
      >
        <div className="mapp-sec-header mapp-sec-header--padded">
          <span className="mapp-eyebrow mapp-eyebrow--mint">
            MATERIAL ANATOMY &amp; SUSTAINABILITY
          </span>
          <h2 id="mapp-craft-h2" className="mapp-sec-h2 mapp-sec-h2--light">
            Inside Every NEOM Sheet
          </h2>
          <p className="mapp-sec-lead mapp-sec-lead--light">
            Precision veneer grading, cross-laminated hardwood plies and calibrated
            hot-press curing built for long-cycle performance.
          </p>
        </div>

        <div className="mapp-craft-carousel">
          {MATERIAL_STORIES.map((story) => (
            <Link key={story.step} href={story.href} className="mapp-craft-card">
              <div className="mapp-craft-card__media">
                <img
                  src={story.image}
                  alt={story.title}
                  width={680}
                  height={480}
                  loading="eager"
                  decoding="async"
                />
                <span className="mapp-craft-card__step">{story.step}</span>
              </div>
              <div className="mapp-craft-card__body">
                <h3 className="mapp-craft-card__title">{story.title}</h3>
                <p className="mapp-craft-card__desc">{story.desc}</p>
                <span className="mapp-craft-card__cta">
                  <span>Inspect Detail</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Clean Events & Technical Buyer Guides Pair */}
        <div className="mapp-highlights-pair">
          <Link href="/gallery" className="mapp-highlight-banner">
            <img
              src="/assets/gallery/cuk-2026-felicitation.jpg"
              alt="NEOM Panels at Central University of Kerala National Conference"
              width={680}
              height={420}
              loading="eager"
              decoding="async"
              className="mapp-highlight-banner__img"
            />
            <span className="mapp-highlight-banner__scrim" aria-hidden="true" />
            <div className="mapp-highlight-banner__content">
              <span className="mapp-highlight-banner__tag">
                <Award size={13} aria-hidden="true" />
                <span>NATIONAL CONFERENCE · 15–16 DEC 2026</span>
              </span>
              <strong>Central University of Kerala Forum</strong>
              <span className="mapp-highlight-banner__link">
                <span>Open Events Gallery</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </div>
          </Link>

          <div className="mapp-guide-card">
            <div className="mapp-guide-card__top">
              <span className="mapp-guide-card__icon" aria-hidden="true">
                <BookOpen size={18} />
              </span>
              <span className="mapp-eyebrow mapp-eyebrow--mint" style={{ marginBottom: 0 }}>
                MATERIALS INTELLIGENCE
              </span>
            </div>
            <h3 className="mapp-guide-card__title">
              How to Inspect Plywood Core, Calibration &amp; Bonding
            </h3>
            <p className="mapp-guide-card__desc">
              Practical field benchmarks for architects, OEM workshops and project buyers.
            </p>
            <div className="mapp-guide-card__actions">
              <Link
                href="/materials-intelligence"
                className="mapp-btn-strong mapp-btn-strong--mint"
              >
                <span>Read Buyer Guides</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                href="/contact?category=Project+Supply"
                className="mapp-cta-secondary mapp-cta-secondary--full"
              >
                <span>Request Swatch / Quote</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
