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
  Briefcase,
  Building2,
  Home,
  Ruler,
  Leaf,
  Award,
  BookOpen,
  Sparkles,
  Search
} from 'lucide-react';
import { getProductWhatsAppHref } from '@/lib/neom-data';
import { WhatsAppIcon } from '@/components/BrandIcons';

const HERO_MATERIALS = [
  {
    id: 'marine',
    tab: 'IS 710 Marine',
    cert: 'IS 710 – BWP GRADE',
    name: 'ZEN WOOD ULTRA Marine Plywood',
    specLine: 'Boiling Water Proof PF Bond · Kitchens & Marine Joinery',
    image: '/assets/neom-products/zen-wood-ultra-marine-plywood.jpg',
    href: '/products/zen-wood-ultra-marine-plywood'
  },
  {
    id: 'prelam',
    tab: 'Pre-Lam Board',
    cert: 'FACTORY DECORATIVE FINISH',
    name: 'NEOM Pre-Laminated Particle Board',
    specLine: 'Ready Laminate Surface · Modular Wardrobes & Offices',
    image: '/assets/neom-products/neom-pre-laminated-particle-board.jpg',
    href: '/products/pre-laminated-particle-board'
  },
  {
    id: 'shuttering',
    tab: 'PF Shuttering',
    cert: '12 · 16 · 18 MM PHENOLIC FILM',
    name: 'NEOM Film Face Shuttering Plywood',
    specLine: 'Protective Phenolic Surface · Repeated Concrete Formwork',
    image: '/assets/neom-products/neom-film-face-shuttering-plywood.jpg',
    href: '/products/film-face-shuttering-plywood'
  },
  {
    id: 'core',
    tab: 'Commercial Core',
    cert: 'CALIBRATED MULTI-PLY',
    name: 'Commercial & Hardwood Panels',
    specLine: 'Cross-Laminated Veneers · Clean Carpentry & Cabinetry',
    image: '/assets/neom-brand/face-edge-commercial.jpg',
    href: '/products/commercial-plywood'
  }
];

const PANEL_FINDER_CASES = [
  {
    id: 'kitchen',
    label: 'Kitchen & Bathroom',
    cue: 'Sink units & humid areas',
    Icon: Droplets,
    cert: 'IS 710 – BWP GRADE',
    pick: 'ZEN WOOD ULTRA Marine Plywood',
    summary:
      'Bonded with waterproof Phenol Formaldehyde (PF) resin to resist steam, sink moisture and high humidity without swelling or layer separation.',
    highlights: ['Boiling Water Proof', 'Strong Screw Grip', 'Wet & Coastal Zones'],
    image: '/assets/neom-products/zen-wood-ultra-marine-plywood.jpg',
    href: '/products/zen-wood-ultra-marine-plywood'
  },
  {
    id: 'wardrobe',
    label: 'Wardrobes',
    cue: 'Bedroom & dressing storage',
    Icon: Layers,
    cert: 'ARCHITECTURAL PLYWOOD',
    pick: 'STARWOOD & Commercial Plywood',
    summary:
      'Balanced cross-laminated veneer construction keeps tall wardrobe shutters and shelves straight while offering a smooth sanded face for laminates or veneers.',
    highlights: ['Warp-Resistant Plies', 'Smooth Sanded Face', 'Clean Edge Finishing'],
    image: '/assets/starwoods-brand-showcase.jpg',
    href: '/products#starwood'
  },
  {
    id: 'modular',
    label: 'Modular & Office',
    cue: 'Workstations & shelving',
    Icon: Briefcase,
    cert: 'FACTORY PRE-LAMINATED',
    pick: 'NEOM Pre-Laminated Particle Board',
    summary:
      'Supplied with a factory-applied decorative laminate finish over a uniform board core—saving pressing time across modular cabinets, desks and storage.',
    highlights: ['Ready Decorative Face', 'Easy CNC & Edge-Band', 'Cost-Effective Build'],
    image: '/assets/neom-products/neom-pre-laminated-particle-board.jpg',
    href: '/products/pre-laminated-particle-board'
  },
  {
    id: 'formwork',
    label: 'Construction & Formwork',
    cue: 'Slabs, beams & columns',
    Icon: Building2,
    cert: '12 · 16 · 18 MM PF COATED',
    pick: 'NEOM Film Face Shuttering Plywood',
    summary:
      'High-strength densified plywood sealed with a smooth Phenolic Film (PF) coating for clean concrete release and dependable reuse on construction sites.',
    highlights: ['12 / 16 / 18 mm', 'Phenolic Film Surface', 'Repeated Formwork Use'],
    image: '/assets/neom-products/neom-film-face-shuttering-plywood.jpg',
    href: '/products/film-face-shuttering-plywood'
  },
  {
    id: 'living',
    label: 'Beds & Living Spaces',
    cue: 'Home furniture & wall panels',
    Icon: Home,
    cert: 'DENSE HARDWOOD & INTERIOR',
    pick: 'Hardwood Panels & Commercial Plywood',
    summary:
      'Dense hardwood and balanced interior multi-ply sheets designed for bed frames, TV consoles, partitions and custom residential joinery.',
    highlights: ['Dense Veneer Core', 'Reliable Fastening', 'Dry Interior Joinery'],
    image: '/assets/neom-brand/face-edge-hardwood.jpg',
    href: '/products/hardwood-panels'
  }
];

const PORTFOLIO_FILTERS = [
  { id: 'all', label: 'All Products' },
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
    desc: 'Premium IS 710 – BWP marine-grade plywood engineered for high moisture resistance and structural longevity across modular kitchens, bathrooms and marine interiors.',
    specA: ['Grade & Bond', 'IS 710 – BWP (PF Resin)'],
    specB: ['Recommended Use', 'Modular Kitchens & Wet Areas'],
    benefits: ['Boiling Water Proof', 'Multi-Ply Hardwood', 'Strong Bonding'],
    image: '/assets/neom-products/zen-wood-ultra-marine-plywood.jpg'
  },
  {
    slug: 'pre-laminated-particle-board',
    group: 'prelam',
    featured: true,
    category: 'Pre-Laminated Boards',
    cert: 'FACTORY PRE-LAM',
    name: 'NEOM Pre-Laminated Particle Board',
    desc: 'Engineered wood panel with a factory-applied decorative laminate finish for clean, efficient manufacturing of wardrobes, office furniture and modular cabinets.',
    specA: ['Surface Finish', 'Factory Decorative Laminate'],
    specB: ['Recommended Use', 'Wardrobes, Desks & Shelving'],
    benefits: ['Uniform Surface', 'Easy Machining', 'Ready Finish'],
    image: '/assets/neom-products/neom-pre-laminated-particle-board.jpg'
  },
  {
    slug: 'film-face-shuttering-plywood',
    group: 'formwork',
    featured: true,
    category: 'Shuttering & Formwork',
    cert: '12 · 16 · 18 MM PF',
    name: 'NEOM Film Face Shuttering Plywood',
    desc: 'High-strength structural plywood coated with protective Phenolic Film (PF) for slab, beam, column and wall concrete formwork across repeated site cycles.',
    specA: ['Thicknesses', '12 mm · 16 mm · 18 mm'],
    specB: ['Recommended Use', 'Concrete Slabs & Columns'],
    benefits: ['Phenolic Film Face', 'Moisture-Resistant', 'Repeated Pour Use'],
    image: '/assets/neom-products/neom-film-face-shuttering-plywood.jpg'
  },
  {
    slug: 'commercial-plywood',
    group: 'interior',
    featured: true,
    category: 'Commercial Plywood',
    cert: 'INTERIOR MULTI-PLY',
    name: 'Commercial Plywood',
    desc: 'Balanced cross-laminated interior plywood with smooth sanded face veneers prepared for laminate pressing, veneer finishes and everyday cabinetry.',
    specA: ['Core Structure', '0°/90° Cross-Laminated Plies'],
    specB: ['Recommended Use', 'Furniture, Partitions & Joinery'],
    benefits: ['Sanded Smooth Face', 'Dimensional Flatness', 'Clean Carpentry'],
    image: '/assets/neom-brand/face-edge-commercial.jpg'
  },
  {
    slug: 'hardwood-panels',
    group: 'interior',
    featured: false,
    category: 'Hardwood Panels',
    cert: 'DENSE HARDWOOD',
    name: 'Hardwood Panels',
    desc: 'High-density hardwood veneer core construction offering dependable load support, screw holding and machining stability for demanding interior fit-outs.',
    specA: ['Core Material', 'Selected Hardwood Veneers'],
    specB: ['Recommended Use', 'Heavy Furniture & Millwork'],
    benefits: ['High Screw Grip', 'Structural Rigidity', 'Uniform Veneers'],
    image: '/assets/neom-brand/face-edge-hardwood.jpg'
  },
  {
    slug: 'neom-packing-grade-plywood',
    group: 'formwork',
    featured: false,
    category: 'Industrial Packaging',
    cert: 'PACKING GRADE',
    name: 'NEOM Packing Grade Plywood',
    desc: 'Cross-laminated industrial sheets built for dependable nail and staple holding across protective crates, machinery boxes, pallets and transit skids.',
    specA: ['Fastening', 'High Nail & Staple Retention'],
    specB: ['Recommended Use', 'Crates, Boxes & Transit Skids'],
    benefits: ['Impact Protection', 'Reliable Fastening', 'Project Volumes'],
    image: '/assets/neom-brand/face-edge-packing.jpg'
  }
];

const MATERIAL_STORIES = [
  {
    step: '01 · CORE GEOMETRY',
    title: 'Cross-Laminated Veneer Construction',
    desc: 'Alternating 0°/90° wood grain layers balance natural timber movement and keep panels flat across furniture spans.',
    image: '/assets/neom-brand/detail-edge-commercial.jpg',
    href: '/about#manufacturing'
  },
  {
    step: '02 · BONDING & PROTECTION',
    title: 'Waterproof Resin & Phenolic Surfaces',
    desc: 'Application-matched PF bonding and phenolic film finishes protect panels in wet kitchens and concrete formwork.',
    image: '/assets/neom-brand/face-edge-hardwood.jpg',
    href: '/products/zen-wood-ultra-marine-plywood'
  },
  {
    step: '03 · INTERIOR APPLICATIONS',
    title: 'Prepared for Modular & Custom Joinery',
    desc: 'Smooth sanded surfaces and uniform core density support clean sawing, edge-banding, laminate pressing and fastening.',
    image: '/assets/industry-modular-interiors.jpg',
    href: '/industries'
  },
  {
    step: '04 · RESPONSIBLE MANUFACTURING',
    title: 'Disciplined Pressing & Timber Yield',
    desc: 'Controlled hydraulic hot-pressing and responsible veneer utilisation aligned with long-life interior performance.',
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
              <span>NEOM PANELS · ENGINEERED FOR EXCELLENCE</span>
            </span>
          </div>

          <div className="mapp-hero-h1" role="heading" aria-level={2}>
            Engineered for Strength.{' '}
            <span className="mapp-hero-h1__accent">Designed for Lasting Spaces.</span>
          </div>

          <p className="mapp-hero-lead">
            Discover engineered plywood and panel solutions for contemporary interiors,
            modular furniture and construction.
          </p>

          <div className="mapp-hero-ctas">
            <Link href="/products" className="mapp-cta-primary">
              <span>Explore Products</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <a href="#mobile-panel-finder" className="mapp-cta-secondary">
              <Sparkles size={16} aria-hidden="true" />
              <span>Find Your Panel</span>
            </a>
          </div>

          {/* Full-Width Immersive Material Showcase Visual */}
          <div className="mapp-hero-stage">
            <Link
              key={activeHero.id}
              href={activeHero.href}
              className="mapp-hero-plate"
              aria-label={`View ${activeHero.name}`}
            >
              <picture>
                <source
                  media="(min-width: 768px)"
                  srcSet="data:image/gif;base64,R0lGODlhAQABAAAAACw="
                />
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
              </picture>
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
              aria-label="Preview NEOM panel categories"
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

          {/* Verified Material Benchmarks Strip */}
          <div className="mapp-trust-bar" aria-label="NEOM panel quality pillars">
            <div className="mapp-trust-item">
              <ShieldCheck size={16} aria-hidden="true" />
              <div>
                <strong>IS 710 BWP</strong>
                <span>Marine Grade</span>
              </div>
            </div>
            <div className="mapp-trust-item">
              <Ruler size={16} aria-hidden="true" />
              <div>
                <strong>Calibrated</strong>
                <span>Uniform Plies</span>
              </div>
            </div>
            <div className="mapp-trust-item">
              <Leaf size={16} aria-hidden="true" />
              <div>
                <strong>Responsible</strong>
                <span>Timber Yield</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          02 · INTERACTIVE PANEL FINDER ("FIND THE RIGHT PANEL")
          ==================================================================== */}
      <section
        id="mobile-panel-finder"
        className="mapp-finder-sec"
        aria-labelledby="mapp-finder-h2"
      >
        <div className="mapp-sec-header">
          <span className="mapp-eyebrow mapp-eyebrow--mint">
            PANEL SELECTOR
          </span>
          <h2 id="mapp-finder-h2" className="mapp-sec-h2 mapp-sec-h2--light">
            Find the Right Panel
          </h2>
          <p className="mapp-sec-lead mapp-sec-lead--light">
            Choose where the panel will be used to see our recommended material and why
            it fits your project.
          </p>
        </div>

        {/* Visual Application Category Cards */}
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
                <span className="mapp-finder-tile__copy">
                  <strong className="mapp-finder-tile__label">{item.label}</strong>
                  <span className="mapp-finder-tile__cue">{item.cue}</span>
                </span>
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
              loading="lazy"
              decoding="async"
            />
            <span className="mapp-finder-result__scrim" aria-hidden="true" />
            <div className="mapp-finder-result__badges">
              <span className="mapp-match-pill">RECOMMENDED</span>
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
                <span>View Specifications</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <a
                href={getProductWhatsAppHref(activeCase.pick)}
                target="_blank"
                rel="noopener noreferrer"
                className="mapp-wa-square"
                aria-label={`Enquire about ${activeCase.pick} on WhatsApp`}
              >
                <WhatsAppIcon size={21} />
              </a>
            </div>
          </div>
        </article>
      </section>

      {/* ====================================================================
          03 · TACTILE PRODUCT CARDS ("EXPLORE OUR PRODUCTS")
          ==================================================================== */}
      <section
        id="mobile-core-panels"
        className="mapp-portfolio-sec"
        aria-labelledby="mapp-portfolio-h2"
      >
        <div className="mapp-sec-header">
          <span className="mapp-eyebrow">PRODUCT CATALOGUE</span>
          <h2 id="mapp-portfolio-h2" className="mapp-sec-h2">
            Explore Our Products
          </h2>
          <p className="mapp-sec-lead">
            Marine BWP plywood, decorative pre-laminated boards, phenolic shuttering and
            interior joinery panels.
          </p>
        </div>

        <button
          type="button"
          onClick={openSearch}
          className="mapp-catalog-search"
          aria-label="Search panels, grades, thicknesses or guides"
        >
          <Search size={17} aria-hidden="true" />
          <span>Search products, IS 710, 18 mm, shuttering…</span>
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
                  loading="lazy"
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
                    <span>View Specifications</span>
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>

                  <a
                    href={getProductWhatsAppHref(panel.name)}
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
              <span>Show All 6 Product Lines</span>
            </button>
            <Link href="/products" className="mapp-btn-link-wide">
              <span>Full Catalogue &amp; STARWOOD Series</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        )}
      </section>

      {/* ====================================================================
          04 · MATERIAL STORYTELLING ("THE ENGINEERING BEHIND EVERY PANEL")
          ==================================================================== */}
      <section
        className="mapp-craft-sec"
        aria-labelledby="mapp-craft-h2"
      >
        <div className="mapp-sec-header mapp-sec-header--padded">
          <span className="mapp-eyebrow mapp-eyebrow--mint">
            MANUFACTURING &amp; CRAFT
          </span>
          <h2 id="mapp-craft-h2" className="mapp-sec-h2 mapp-sec-h2--light">
            The Engineering Behind Every Panel
          </h2>
          <p className="mapp-sec-lead mapp-sec-lead--light">
            Graded veneers, cross-laminated hardwood cores and controlled hot-press
            curing built for reliable long-term performance.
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
                  loading="lazy"
                  decoding="async"
                />
                <span className="mapp-craft-card__step">{story.step}</span>
              </div>
              <div className="mapp-craft-card__body">
                <h3 className="mapp-craft-card__title">{story.title}</h3>
                <p className="mapp-craft-card__desc">{story.desc}</p>
                <span className="mapp-craft-card__cta">
                  <span>Learn More</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mapp-highlights-pair">
          <Link href="/gallery" className="mapp-highlight-banner">
            <img
              src="/assets/gallery/cuk-2026-felicitation.jpg"
              alt="NEOM Panels at Central University of Kerala National Conference"
              width={680}
              height={420}
              loading="lazy"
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
                <span>View Events Gallery</span>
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
                INSIGHTS &amp; RESOURCES
              </span>
            </div>
            <h3 className="mapp-guide-card__title">
              How to Evaluate Plywood Grades, Core Layers &amp; Moisture Fit
            </h3>
            <p className="mapp-guide-card__desc">
              Clear buying guides for architects, interior contractors, furniture makers
              and homeowners.
            </p>
            <div className="mapp-guide-card__actions">
              <Link
                href="/materials-intelligence"
                className="mapp-btn-strong mapp-btn-strong--mint"
              >
                <span>Explore Insights &amp; Guides</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                href="/contact?category=Project+Supply"
                className="mapp-cta-secondary mapp-cta-secondary--full"
              >
                <span>Enquire Now</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
