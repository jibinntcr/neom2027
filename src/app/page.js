import Link from 'next/link';
import { Phone, Search, ArrowRight, ArrowUpRight, Leaf, BookOpen, Award } from 'lucide-react';
import {
  COMPANY_INFO,
  INDUSTRIES_LIST,
  getWhatsAppHref
} from '@/lib/neom-data';
import { buildPageMetadata } from '@/lib/seo';
import ApplicationIndexBrowser from '@/components/ApplicationIndexBrowser';
import Hero3DShowcase from '@/components/Hero3DShowcase';
import ModernBentoHighlights from '@/components/ModernBentoHighlights';
import HomePortfolioShowcase from '@/components/HomePortfolioShowcase';
import MobileAppHomeView from '@/components/MobileAppHomeView';
import { WhatsAppIcon } from '@/components/BrandIcons';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  absoluteTitle: 'NEOM Panels | Engineered Wood Panels & Sustainable Panel Solutions',
  description:
    'Engineering the next generation of sustainable wood panels. Explore ZEN WOOD ULTRA (IS 710 – BWP Marine Grade Plywood), NEOM Pre-Laminated Particle Board, NEOM Film Face Shuttering Plywood, Commercial & Hardwood Panels, STARWOOD and Packing Grade Plywood.',
  path: '/'
});

export default function HomePage() {
  return (
    <main>
      {/* =====================================================================
          MOBILE-ONLY LIGHTWEIGHT APPLICATION VIEW (<= 768px)
          ===================================================================== */}
      <MobileAppHomeView />

      {/* =====================================================================
          DESKTOP FULL SHOWCASE VIEW (> 768px — UNCHANGED)
          ===================================================================== */}
      <div className="aq-desktop-home">
      {/* =====================================================================
          01. INTERACTIVE 3D EXPLODED WOOD-PANEL BIOSPHERE HERO
          ===================================================================== */}
      <Hero3DShowcase />

      {/* =====================================================================
          02. SMOOTH SPEC MARQUEE + INTERACTIVE 3-TILE MODERN BENTO
          ===================================================================== */}
      <ModernBentoHighlights />

      {/* =====================================================================
          03. CLEAN 4-CARD VISUAL PRODUCT SHOWCASE (BOTANICAL FIELD-SHEET)
          ===================================================================== */}
      <section
        id="portfolio"
        className="section band-topopaper aq-clean-section"
        aria-labelledby="portfolio-heading"
      >
        <span className="aq-corner-plus aq-corner-plus--tl" aria-hidden="true">+</span>
        <span className="aq-corner-plus aq-corner-plus--tr" aria-hidden="true">+</span>

        <div className="container">
          <div className="aq-fig-rule">
            <span className="aq-fig-rule__code">02 — PANEL PORTFOLIO · NEW LAUNCHES &amp; CORE LINES</span>
            <span className="aq-fig-rule__line" aria-hidden="true" />
            <span className="aq-fig-rule__tag">06 ACTIVE LINES + STARWOOD</span>
          </div>

          <div className="section-header" style={{ marginBottom: '1.6rem' }}>
            <div className="section-header-copy">
              <h2 id="portfolio-heading" className="aq-poppins-h2" style={{ marginBottom: '0.45rem' }}>
                Marine BWP, pre-laminated boards, shuttering &amp; core plywood.
              </h2>
              <p className="body-muted" style={{ margin: 0 }}>
                Filter by category to inspect our latest product additions alongside core commercial,
                hardwood and industrial packaging lines.
              </p>
            </div>
            <Link href="/products" className="aq-line-btn">
              <span>Full Catalogue &amp; Custom OEM</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <HomePortfolioShowcase />
        </div>
      </section>

      {/* =====================================================================
          04. LUSH RAINFOREST INTERACTIVE 7-SECTOR SHOWCASE
          ===================================================================== */}
      <section
        id="industries"
        className="section band-rainforest aq-clean-section"
        aria-labelledby="industries-heading"
      >
        <div className="container">
          <div className="aq-fig-rule aq-fig-rule--dark">
            <span className="aq-fig-rule__code">03 — INDUSTRIES &amp; APPLICATIONS</span>
            <span className="aq-fig-rule__line" aria-hidden="true" />
            <span className="aq-fig-rule__tag">07 SECTORS</span>
          </div>

          <div className="section-header" style={{ marginBottom: '1.85rem' }}>
            <div className="section-header-copy">
              <h2 id="industries-heading" className="aq-poppins-h2 aq-poppins-h2--light" style={{ marginBottom: '0.4rem' }}>
                Seven sectors shaped by <span className="aq-mint-span">material performance.</span>
              </h2>
              <p className="aq-light-muted" style={{ margin: 0 }}>
                Select a sector below to preview recommended NEOM panel lines and applications.
              </p>
            </div>
            <Link href="/industries" className="aq-line-btn aq-line-btn--light">
              <span>All Seven Industries</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <ApplicationIndexBrowser industries={INDUSTRIES_LIST} />
        </div>
      </section>

      {/* =====================================================================
          05. MODERN 2-CARD DEEP-DIVE GATEWAY (SUSTAINABILITY + INTELLIGENCE)
          ===================================================================== */}
      <section
        className="section band-topopaper band-topopaper--light aq-clean-section"
        aria-labelledby="explore-heading"
      >
        <div className="container">
          <div className="aq-fig-rule">
            <span className="aq-fig-rule__code">04 — EXPLORE DEEPER</span>
            <span className="aq-fig-rule__line" aria-hidden="true" />
            <span className="aq-fig-rule__tag">CRAFT · FORUMS · GUIDES</span>
          </div>

          <h2 id="explore-heading" className="visually-hidden">
            Explore Sustainability, Events Gallery and Materials Intelligence
          </h2>

          <div className="aq-gateway-grid aq-gateway-grid--3">
            {/* Gateway 1 -> /sustainability */}
            <Link href="/sustainability" className="aq-gateway-card aq-gateway-card--dark">
              <img
                src="/assets/neom-real/neom-hot-press-machinery.jpg"
                alt=""
                width={960}
                height={560}
                loading="eager"
                fetchPriority="low"
                decoding="async"
                className="aq-gateway-card__bg"
              />
              <div className="aq-gateway-card__scrim" aria-hidden="true" />

              <div className="aq-gateway-card__top">
                <span className="aq-bento-pill aq-bento-pill--mint">
                  <Leaf size={13} aria-hidden="true" />
                  <span>Sustainability &amp; 5-Stage Craft</span>
                </span>
                <span className="aq-gateway-card__arrow">
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </div>

              <div className="aq-gateway-card__bottom">
                <h3 className="aq-gateway-card__title">
                  Responsible timber yield, hydraulic pressing &amp; UN SDG alignment.
                </h3>
                <div className="aq-gateway-card__chips">
                  <span>Yield Explorer</span>
                  <span>5-Stage Process</span>
                  <span>SDG 12 · 9 · 15</span>
                </div>
              </div>
            </Link>

            {/* Gateway 2 -> /gallery */}
            <Link href="/gallery" className="aq-gateway-card aq-gateway-card--dark">
              <img
                src="/assets/gallery/cuk-2026-felicitation.jpg"
                alt=""
                width={960}
                height={560}
                loading="eager"
                fetchPriority="low"
                decoding="async"
                className="aq-gateway-card__bg"
                style={{ objectPosition: 'center 20%' }}
              />
              <div className="aq-gateway-card__scrim" aria-hidden="true" />

              <div className="aq-gateway-card__top">
                <span className="aq-bento-pill aq-bento-pill--mint">
                  <Award size={13} aria-hidden="true" />
                  <span>Events &amp; Conference Gallery</span>
                </span>
                <span className="aq-gateway-card__arrow">
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </div>

              <div className="aq-gateway-card__bottom">
                <h3 className="aq-gateway-card__title">
                  Central University of Kerala National Conference &amp; visual archive.
                </h3>
                <div className="aq-gateway-card__chips">
                  <span>15 Dec 2026</span>
                  <span>Sustainable Future</span>
                  <span>Event Photos</span>
                </div>
              </div>
            </Link>

            {/* Gateway 3 -> /materials-intelligence */}
            <Link href="/materials-intelligence" className="aq-gateway-card aq-gateway-card--dark">
              <img
                src="/assets/neom-edu/mi-plywood-anatomy.jpg"
                alt=""
                width={960}
                height={560}
                loading="eager"
                fetchPriority="low"
                decoding="async"
                className="aq-gateway-card__bg"
              />
              <div className="aq-gateway-card__scrim" aria-hidden="true" />

              <div className="aq-gateway-card__top">
                <span className="aq-bento-pill">
                  <BookOpen size={13} aria-hidden="true" />
                  <span>Materials Intelligence &amp; Guides</span>
                </span>
                <span className="aq-gateway-card__arrow">
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </div>

              <div className="aq-gateway-card__bottom">
                <h3 className="aq-gateway-card__title">
                  Interactive room-by-room panel matcher, anatomy &amp; buyer checklists.
                </h3>
                <div className="aq-gateway-card__chips">
                  <span>Room Matcher</span>
                  <span>Edge Inspection</span>
                  <span>Technical Datasheets</span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          06. SLEEK BIOSPHERE RAINFOREST CLOSING CTA
          ===================================================================== */}
      <section className="section band-rainforest-cta" aria-labelledby="closing-heading">
        <div className="container">
          <div className="grid-split" style={{ alignItems: 'center', gap: '2.25rem' }}>
            <div>
              <span className="aq-micro-mint" style={{ display: 'inline-block', marginBottom: '0.75rem' }}>
                START A PROJECT CONVERSATION
              </span>
              <h2 id="closing-heading" className="aq-disp-h2" style={{ marginBottom: '0.75rem' }}>
                <span className="aq-disp-h2__white">SPECIFY RESPONSIBLY.</span>
                <span className="aq-disp-h2__mint">BUILD FOR DECADES.</span>
              </h2>
              <p style={{ color: 'var(--neom-dim-light)', margin: 0, maxWidth: '50ch' }}>
                Share your application, thickness, sheet volume and delivery city for direct
                technical and dispatch confirmation.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', alignItems: 'flex-start' }}>
              <div className="btn-group">
                <Link href="/contact?category=Project+Supply" className="btn btn-mint">
                  <span>Project Supply Enquiry</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link href="/track-enquiry" className="btn btn-outline-light">
                  <Search size={14} />
                  Track Enquiry
                </Link>
              </div>
              <div className="btn-group">
                <a href={COMPANY_INFO.phoneHref} className="aq-line-btn aq-line-btn--light">
                  <Phone size={14} />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={getWhatsAppHref('Hello NEOM Panels, I would like to discuss a panel requirement.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn social-icon-btn--wa"
                  aria-label="Message NEOM Panels on WhatsApp"
                  title="WhatsApp NEOM Panels"
                >
                  <WhatsAppIcon size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      </div>
    </main>
  );
}
