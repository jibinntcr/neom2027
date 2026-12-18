import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Phone } from 'lucide-react';
import { COMPANY_INFO, getWhatsAppHref } from '@/lib/neom-data';
import { FEATURED_CONFERENCE_EVENT } from '@/lib/gallery-data';
import { buildPageMetadata } from '@/lib/seo';
import GalleryLightboxClient from '@/components/GalleryLightboxClient';
import { WhatsAppIcon } from '@/components/BrandIcons';

export const metadata = buildPageMetadata({
  absoluteTitle: 'Events, Conferences & Visual Gallery | NEOM Panels',
  description:
    'Explore NEOM Panels’ academic and industry forums—including the National Conference "Transforming Business for a Sustainable Future" at Central University of Kerala—alongside manufacturing and product photography.',
  path: '/gallery'
});

export default function GalleryPage() {
  const ev = FEATURED_CONFERENCE_EVENT;

  return (
    <main>
      {/* =====================================================================
          01. DEEP BIOSPHERE GALLERY & EVENTS HERO
          ===================================================================== */}
      <section className="aq-about-hero" aria-labelledby="gallery-hero-heading">
        <div className="aq-about-hero__bg" aria-hidden="true">
          <div className="aq-hero-reticle aq-hero-reticle--tl">
            <span className="aq-reticle-mark">+</span>
            <span className="aq-reticle-text">FORUM · CENTRAL UNIVERSITY OF KERALA</span>
          </div>
          <div className="aq-hero-reticle aq-hero-reticle--tr">
            <span className="aq-reticle-mark">+</span>
            <span className="aq-reticle-text">ARCHIVE · EVENTS &amp; MANUFACTURING</span>
          </div>
        </div>

        <div className="container aq-about-hero__container">
          <nav className="breadcrumb-bar" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span style={{ color: 'var(--neom-mint)', fontWeight: 600 }}>Events &amp; Gallery</span>
          </nav>

          <div className="aq-about-hero__grid">
            <div className="aq-about-hero__copy">
              <span className="hero3d__eyebrow">
                <span className="aq-live-dot" aria-hidden="true" />
                <span>EVENTS, FORUMS &amp; VISUAL ARCHIVE · NEOM PANELS</span>
              </span>

              <h1 id="gallery-hero-heading" className="aq-hero-disp">
                <span className="aq-hero-disp__white">INDUSTRY DIALOGUE.</span>
                <span className="aq-hero-disp__mint">SUSTAINABLE LEADERSHIP.</span>
              </h1>

              <p className="aq-about-hero__lead">
                Documenting NEOM Panels&apos; participation in national sustainability conferences,
                executive leadership forums, academic-industry dialogues and calibrated engineered
                wood production.
              </p>

              <div className="btn-group">
                <a href="#featured-event" className="btn btn-mint btn-sm">
                  <span>Featured Conference Gallery</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
                <a href="#visual-archive" className="btn btn-outline-light btn-sm">
                  Complete Visual Archive
                </a>
                <Link href="/about#leadership" className="btn btn-outline-light btn-sm">
                  Leadership Board
                </Link>
              </div>
            </div>

            <figure className="aq-about-hero__plate">
              <div className="aq-about-hero__plate-media">
                <img
                  src={ev.photos[0].src}
                  alt={ev.photos[0].alt}
                  width={1440}
                  height={960}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
                <span className="aq-about-hero__plate-badge">
                  <span className="aq-live-dot" aria-hidden="true" />
                  <span>{ev.dateDisplay.toUpperCase()} · KASARAGOD, KERALA</span>
                </span>
              </div>
              <figcaption className="aq-about-hero__plate-bar">
                <div>
                  <span className="aq-about-hero__plate-kicker">
                    SCHOOL OF BUSINESS STUDIES · CENTRAL UNIVERSITY OF KERALA
                  </span>
                  <span className="aq-about-hero__plate-title">
                    {ev.conferenceTitle}
                  </span>
                </div>
                <a href="#featured-event" className="aq-line-btn aq-line-btn--light">
                  <span>4 Photos</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </figcaption>
            </figure>
          </div>

          <div className="aq-hero-ruler" aria-hidden="true">
            <div className="aq-hero-ruler__ticks" />
            <div className="aq-hero-ruler__meta">
              <span>FIG. 00 — MEDIA &amp; CONFERENCE GALLERY</span>
              <span>CENTRAL UNIVERSITY OF KERALA · 15 DEC 2026</span>
              <span>AI · SUSTAINABILITY · RESPONSIBLE LEADERSHIP</span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          02. FEATURED EVENT MONOGRAPH & INTERACTIVE LIGHTBOX ARCHIVE
          ===================================================================== */}
      <section
        id="featured-event"
        className="section band-topopaper"
        aria-label="Featured event and visual gallery"
      >
        <span className="aq-corner-plus aq-corner-plus--tl" aria-hidden="true">+</span>
        <span className="aq-corner-plus aq-corner-plus--tr" aria-hidden="true">+</span>

        <div className="container">
          <div className="aq-fig-rule">
            <span className="aq-fig-rule__code">FIG. 01 — FEATURED ACADEMIC &amp; SUSTAINABILITY FORUM</span>
            <span className="aq-fig-rule__line" aria-hidden="true" />
            <span className="aq-fig-rule__tag">CLICK ANY PHOTO TO ENLARGE</span>
          </div>

          <GalleryLightboxClient />
        </div>
      </section>

      {/* =====================================================================
          03. RAINFOREST CLOSING INVITATION
          ===================================================================== */}
      <section className="section band-rainforest-cta" aria-labelledby="gallery-closing-heading">
        <div className="container">
          <div className="grid-split" style={{ alignItems: 'center', gap: '2.5rem' }}>
            <div>
              <span className="aq-micro-mint" style={{ display: 'inline-block', marginBottom: '0.8rem' }}>
                INDUSTRY &amp; ACADEMIC COLLABORATION
              </span>
              <h2 id="gallery-closing-heading" className="aq-disp-h2" style={{ marginBottom: '0.8rem' }}>
                <span className="aq-disp-h2__white">CONNECT WITH OUR</span>
                <span className="aq-disp-h2__mint">LEADERSHIP &amp; TECHNICAL DESK.</span>
              </h2>
              <p style={{ color: 'var(--neom-dim-light)', margin: 0, maxWidth: '54ch' }}>
                For industry panels, institutional partnerships, dealer enquiries or project material
                specifications, reach out directly to the NEOM Panels team.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem', alignItems: 'flex-start' }}>
              <div className="btn-group">
                <Link href="/contact" className="btn btn-mint">
                  <span>Contact NEOM Panels</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link href="/products" className="btn btn-outline-light">
                  Explore Panel Portfolio
                </Link>
              </div>
              <div className="btn-group">
                <a href={COMPANY_INFO.phoneHref} className="aq-line-btn aq-line-btn--light">
                  <Phone size={14} />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={getWhatsAppHref('general')}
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
    </main>
  );
}
