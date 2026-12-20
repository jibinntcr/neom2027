import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Ruler,
  Wrench,
  BookOpen,
  PhoneCall
} from 'lucide-react';
import {
  PRODUCT_CATALOG,
  STARWOOD_TIERS,
  COMPANY_INFO,
  getWhatsAppHref,
  getProductWhatsAppHref
} from '@/lib/neom-data';
import { getAllPosts } from '@/lib/posts-store';
import { buildPageMetadata, getProductDetailJsonLd } from '@/lib/seo';
import { WhatsAppIcon } from '@/components/BrandIcons';
import ProductDetailGalleryClient from '@/components/ProductDetailGalleryClient';

function resolveProductRecord(slug) {
  const direct = PRODUCT_CATALOG.find((p) => p.slug === slug || p.id === slug);
  if (direct) return direct;

  const tier = STARWOOD_TIERS.find((t) => t.id === slug);
  if (tier) {
    return {
      id: tier.id,
      slug: tier.id,
      name: tier.tier,
      category: 'STARWOOD Plywood Series',
      brand: 'STARWOOD · A Brand of NEOM Panels',
      status: tier.status,
      shortDesc: tier.subtitle,
      description: `${tier.positioning} ${tier.construction}`,
      image: tier.image,
      imageAlt: tier.imageAlt,
      brandLogo: COMPANY_INFO.starwoodLogo,
      specs: {
        construction: tier.construction,
        grade: tier.verifiedGrade,
        thickness: 'Nominal thicknesses confirmed per specification review',
        dimensions: 'Standard commercial formats confirmed per order',
        woodSpecies: 'Selected veneer & core species matched to STARWOOD tier',
        faceBack: 'Prepared surface veneer aligned to cabinetry and interior finishing',
        coreComposition: 'Multi-ply cross-laminated veneer core',
        bonding: 'Verified bonding classification confirmed per order'
      },
      applications: tier.applications,
      whatsappType: 'product',
      enquiryParams: tier.enquiryHref.replace('/contact?', '')
    };
  }

  return null;
}

function buildMaterialTriadFrames(product) {
  if (product.id === 'zen-wood-ultra-marine-plywood') {
    return [
      {
        shortLabel: '01 · IS 710 BWP Face',
        role: '01 · Marine Face & Moisture Resistance',
        src: '/assets/neom-products/zen-wood-ultra-marine-plywood.jpg',
        alt: 'ZEN WOOD ULTRA IS 710 BWP Marine Grade Plywood sheets and water-beading sample block',
        caption: 'Boiling Water Proof (IS 710 – BWP) marine plywood engineered for high-humidity interiors, modular kitchens and marine joinery.'
      },
      {
        shortLabel: '02 · Dense BWP Core',
        role: '02 · Gap-Free Phenolic Bonded Core',
        src: '/assets/neom-brand/face-edge-hardwood.jpg',
        alt: 'Dense hardwood cross-laminated multi-ply edge block',
        caption: 'Undiluted PF resin bonding across high-density hardwood veneers delivers superior structural strength and screw holding.'
      },
      {
        shortLabel: '03 · Kitchen & Marine Use',
        role: '03 · Real Application',
        src: '/assets/industry-modular-interiors.jpg',
        alt: 'Modular kitchen cabinetry and premium interior joinery',
        caption: 'Ideal for modular kitchens, wet-zone wardrobes, premium furniture, marine cabinetry and long-life interior projects.',
        badge: 'Application Example · Modular Kitchens & Marine'
      }
    ];
  }

  if (product.id === 'pre-laminated-particle-board') {
    return [
      {
        shortLabel: '01 · Decorative Surface',
        role: '01 · Factory-Applied Laminate Finish',
        src: '/assets/neom-products/neom-pre-laminated-particle-board.jpg',
        alt: 'NEOM Pre-Laminated Particle Board sheets in walnut and oak decorative finishes',
        caption: 'Factory-pressed decorative melamine laminate surface with uniform texture and exposed 3-layer fine-chip core.'
      },
      {
        shortLabel: '02 · OEM Processing',
        role: '02 · Clean Machining & Edge-Banding',
        src: '/assets/industry-furniture-oem.jpg',
        alt: 'Modular furniture workshop processing panel components',
        caption: 'Uniform calibrated board density supports fast panel-saw sizing, CNC drilling and clean PVC edge-banding.'
      },
      {
        shortLabel: '03 · Modular Interiors',
        role: '03 · Real Application',
        src: '/assets/industry-commercial-projects.jpg',
        alt: 'Modern office workstations, shelving and modular storage cabinetry',
        caption: 'Cost-effective, ready-finished solution for wardrobes, modular kitchen shutters/cabinets, office workstations and shelves.',
        badge: 'Application Example · Modular & Office Furniture'
      }
    ];
  }

  if (product.id === 'film-face-shuttering-plywood') {
    return [
      {
        shortLabel: '01 · Phenolic Film Face',
        role: '01 · Protective Phenolic Film (PF) Surface',
        src: '/assets/neom-products/neom-film-face-shuttering-plywood.jpg',
        alt: 'NEOM Film Face Shuttering Plywood bundles with glossy dark Phenolic Film coating',
        caption: 'Smooth protective Phenolic Film (PF) coating resists concrete moisture and alkali while delivering clean slab finishes.'
      },
      {
        shortLabel: '02 · Structural Core',
        role: '02 · Densified Formwork Core (12 / 16 / 18 mm)',
        src: '/assets/neom-real/neom-hot-press-machinery.jpg',
        alt: 'High-pressure multi-daylight hydraulic hot press curing structural plywood',
        caption: 'High-compression multi-ply hardwood core available in 12 mm, 16 mm and 18 mm across multiple sheet sizes.'
      },
      {
        shortLabel: '03 · Site Formwork',
        role: '03 · Real Application',
        src: '/assets/sector-construction.jpg',
        alt: 'Commercial building and concrete construction site',
        caption: 'Engineered for repeated formwork cycles across slab shuttering, beam & column boxes and structural wall pours.',
        badge: 'Application Example · Concrete Formwork'
      }
    ];
  }

  if (product.id === 'neom-packing-grade-plywood') {
    return [
      {
        shortLabel: '01 · Face & Stack',
        role: '01 · Panel Face & Sheet Stack',
        src: '/assets/neom-brand/face-edge-packing.jpg',
        alt: 'NEOM Packing Grade Plywood utility face and stacked sheets',
        caption: 'Utility-grade sanded face suitable for crate walls, stencilling and protective enclosures.'
      },
      {
        shortLabel: '02 · Multi-Ply Edge',
        role: '02 · Exposed Multi-Ply Edge',
        src: '/assets/neom-brand/detail-edge-commercial.jpg',
        alt: 'Cross-laminated multi-ply veneer edge for nail and staple retention',
        caption: 'Cross-laminated veneer plies engineered for reliable nailing, stapling and corner fastening.'
      },
      {
        shortLabel: '03 · Crate Use',
        role: '03 · Real Application',
        src: '/assets/packing-plywood-crates.jpg',
        alt: 'Assembled wooden industrial packing crates in warehouse',
        caption: 'Used for industrial crates, wooden boxes, machinery skids and transit protection.',
        badge: 'Application Example · Industrial Packaging'
      }
    ];
  }

  if (product.id === 'hardwood-panels' || product.id === 'starwood-signature' || product.id === 'starwood-supreme') {
    return [
      {
        shortLabel: '01 · Face & Sample',
        role: '01 · Hardwood Face & Edge Block',
        src: '/assets/neom-brand/face-edge-hardwood.jpg',
        alt: 'Warm hardwood panel face and multi-ply edge sample block',
        caption: 'Selected hardwood face grain and dense core block for furniture and architectural joinery.'
      },
      {
        shortLabel: '02 · Stacked Edges',
        role: '02 · Production Hall Hardwood Stacks',
        src: '/assets/neom-real/neom-hardwood-panels.jpg',
        alt: 'Hardwood engineered wood panel bundles in production hall',
        caption: 'Dense hardwood panel stacks conditioned on level floor aisles before batch inspection.'
      },
      {
        shortLabel: '03 · Joinery Use',
        role: '03 · Real Application',
        src: '/assets/industry-modular-interiors.jpg',
        alt: 'Modular cabinetry and architectural wood joinery interior',
        caption: 'Suited to bespoke cabinetry, modular wardrobes, work surfaces and interior millwork.',
        badge: 'Application Example · Cabinetry & Joinery'
      }
    ];
  }

  if (product.id === 'engineered-panel-development') {
    return [
      {
        shortLabel: '01 · Sample Review',
        role: '01 · Material & Substrate Evaluation',
        src: '/assets/starwoods-brand-showcase.jpg',
        alt: 'Engineered wood panel blocks and calliper on specification bench',
        caption: 'Evaluating veneer species, core layup and nominal thickness against target OEM requirements.'
      },
      {
        shortLabel: '02 · Pressing Line',
        role: '02 · Hydraulic Hot-Pressing Coordination',
        src: '/assets/neom-real/neom-hot-press-machinery.jpg',
        alt: 'Hydraulic hot-pressing line for engineered wood panels',
        caption: 'Aligning pressing schedules, bonding systems and calibration across production runs.'
      },
      {
        shortLabel: '03 · OEM Components',
        role: '03 · Application Context',
        src: '/assets/industry-furniture-oem.jpg',
        alt: 'Machined plywood furniture components in workshop',
        caption: 'Tailored panel constructions for OEM furniture lines, modular systems and contract programs.',
        badge: 'Application Example · OEM Production'
      }
    ];
  }

  // Default: Commercial Plywood / STARWOOD SELECT
  return [
    {
      shortLabel: '01 · Panel Face',
      role: '01 · Sanded Panel Face',
      src: '/assets/neom-brand/detail-face-commercial.jpg',
      alt: 'Smooth sanded rotary veneer face of commercial plywood',
      caption: 'Smooth sanded face veneer prepared for laminate pressing, veneer overlay or paint finish.'
    },
    {
      shortLabel: '02 · Exposed Edge',
      role: '02 · Multi-Ply Exposed Edge',
      src: '/assets/neom-brand/detail-edge-commercial.jpg',
      alt: 'Balanced multi-ply cross-laminated veneer edge',
      caption: 'Alternating cross-laminated core plies providing dimensional flatness and screw retention.'
    },
    {
      shortLabel: '03 · Furniture Use',
      role: '03 · Real Application',
      src: '/assets/industry-furniture-oem.jpg',
      alt: 'Furniture components and cabinetry carcasses in joinery workshop',
      caption: 'Used across furniture carcasses, cabinetry, partitions and general interior joinery.',
      badge: 'Application Example · Furniture & Joinery'
    }
  ];
}

function buildEngineeringHighlights(product) {
  if (Array.isArray(product.keyFeatures) && product.keyFeatures.length === 4) {
    const icons = ['shield', 'layers', 'ruler', 'wrench'];
    const details = [
      product.specs.grade,
      product.specs.bonding,
      `${product.specs.thickness} · ${product.specs.dimensions}`,
      product.specs.faceBack
    ];
    return product.keyFeatures.map((feat, idx) => ({
      num: `0${idx + 1}`,
      icon: icons[idx],
      title: feat,
      detail: details[idx]
    }));
  }

  return [
    {
      num: '01',
      icon: 'layers',
      title: 'Cross-Laminated Core',
      detail: product.specs.coreComposition
    },
    {
      num: '02',
      icon: 'shield',
      title: 'Prepared Surface Veneer',
      detail: product.specs.faceBack
    },
    {
      num: '03',
      icon: 'ruler',
      title: 'Calibrated Dimensions',
      detail: product.specs.thickness
    },
    {
      num: '04',
      icon: 'wrench',
      title: 'Verified Bonding Scope',
      detail: product.specs.bonding
    }
  ];
}

function buildApplicationVisuals(product) {
  if (product.id === 'film-face-shuttering-plywood') {
    return [
      {
        src: '/assets/sector-construction.jpg',
        alt: 'Structural building construction and concrete slab/column formwork context',
        label: 'Slab, Beam, Column & Wall Formwork',
        caption: 'High load-bearing stiffness and smooth PF release surface across 12 mm, 16 mm and 18 mm thicknesses.'
      },
      {
        src: '/assets/neom-products/neom-film-face-shuttering-plywood.jpg',
        alt: 'Strapped bundles of NEOM Film Face Shuttering Plywood staged for site dispatch',
        label: 'Repeated Formwork Cycles & Site Supply',
        caption: 'Moisture-sealed edges and waterproof PF bonding engineered for multiple pours across project schedules.'
      }
    ];
  }

  if (product.id === 'pre-laminated-particle-board') {
    return [
      {
        src: '/assets/neom-products/neom-pre-laminated-particle-board.jpg',
        alt: 'Pre-laminated particle board decors in modern modular studio',
        label: 'Modular Wardrobes, Cabinets & Shelving',
        caption: 'Factory-finished decorative surfaces eliminate secondary laminating steps for faster OEM turnaround.'
      },
      {
        src: '/assets/industry-commercial-projects.jpg',
        alt: 'Contemporary office workstations and commercial cabinetry',
        label: 'Office Workstations & Interior Fit-Outs',
        caption: 'Uniform surface finish and cost-effective processing for workstations, storage units and commercial interiors.'
      }
    ];
  }

  if (product.id === 'zen-wood-ultra-marine-plywood') {
    return [
      {
        src: '/assets/industry-modular-interiors.jpg',
        alt: 'Premium modular kitchen and moisture-exposed interior cabinetry',
        label: 'Modular Kitchens & Wet-Zone Joinery',
        caption: 'IS 710 – BWP waterproof bonding protects kitchen sink cabinets, utility zones and coastal wardrobes.'
      },
      {
        src: '/assets/arch-executive-lounge.jpg',
        alt: 'High-end architectural wood interior and bespoke furniture',
        label: 'Premium Furniture & Marine Applications',
        caption: 'Superior structural density and moisture endurance for luxury furniture, hospitality and marine interiors.'
      }
    ];
  }

  if (product.id === 'neom-packing-grade-plywood') {
    return [
      {
        src: '/assets/packing-plywood-crates.jpg',
        alt: 'Industrial wooden packing crates constructed with NEOM Packing Grade Plywood',
        label: 'Transit & Export Crates',
        caption: 'Braced industrial crates, machinery cases and protective transit enclosures.'
      },
      {
        src: '/assets/neom-real/neom-dispatch-loading.jpg',
        alt: 'NEOM warehouse loading bay and phased batch dispatch',
        label: 'Volume Batch Supply',
        caption: 'Scheduled bundle staging for factories, exporters and logistics fabricators.'
      }
    ];
  }

  return [
    {
      src: '/assets/industry-furniture-oem.jpg',
      alt: 'Furniture carcasses and CNC-machined cabinetry components',
      label: 'Furniture & Cabinetry Workshops',
      caption: 'Clean edge machining, reliable screw holding and flat pressing for laminates or veneers.'
    },
    {
      src: '/assets/industry-modular-interiors.jpg',
      alt: 'Finished modular interiors, wardrobes and architectural panelling',
      label: 'Interior Fit-Outs & Millwork',
      caption: 'Consistent sheet flatness for wardrobes, wall linings, partitions and commercial spaces.'
    }
  ];
}

function renderHighlightIcon(name) {
  const props = { size: 20, strokeWidth: 1.75 };
  if (name === 'shield') return <ShieldCheck {...props} />;
  if (name === 'ruler') return <Ruler {...props} />;
  if (name === 'wrench') return <Wrench {...props} />;
  return <Layers {...props} />;
}

export function generateStaticParams() {
  return [
    ...PRODUCT_CATALOG.map((p) => ({ slug: p.slug })),
    ...STARWOOD_TIERS.map((t) => ({ slug: t.id }))
  ];
}

export function generateMetadata({ params }) {
  const product = resolveProductRecord(params.slug);
  if (!product) {
    return buildPageMetadata({
      title: 'Product Not Found',
      description: 'Requested panel product specification could not be found.',
      path: `/products/${params.slug}`
    });
  }
  return buildPageMetadata({
    absoluteTitle: `${product.name} | Specifications & Applications | NEOM Panels`,
    description: product.description,
    path: `/products/${product.slug}`,
    ogImage: product.image,
    ogImageAlt: product.imageAlt || `${product.name} — NEOM Panels`
  });
}

export default async function ProductDetailPage({ params }) {
  const product = resolveProductRecord(params.slug);
  if (!product) {
    notFound();
  }

  const frames = buildMaterialTriadFrames(product);
  const highlights = buildEngineeringHighlights(product);
  const appVisuals = buildApplicationVisuals(product);
  const relatedProducts = PRODUCT_CATALOG.filter((p) => p.slug !== product.slug).slice(0, 3);

  const posts = await getAllPosts();
  const relatedGuide =
    posts.find((p) =>
      product.id.includes('packing')
        ? p.slug.includes('packing') || p.category.toLowerCase().includes('application')
        : p.slug === 'understanding-commercial-plywood-grades'
    ) || posts[0];

  const specRows = [
    ['Panel Construction', product.specs.construction],
    ['Grade Classification', product.specs.grade],
    ['Nominal Thickness', product.specs.thickness],
    ['Sheet Dimensions', product.specs.dimensions],
    ['Wood Species', product.specs.woodSpecies],
    ['Face & Back Veneer', product.specs.faceBack],
    ['Core Composition', product.specs.coreComposition],
    ['Bonding System', product.specs.bonding]
  ];

  const heroPlateSrc =
    product.id === 'commercial-plywood'
      ? '/assets/neom-brand/face-edge-commercial.jpg'
      : product.image;

  const productJsonLd = getProductDetailJsonLd(product);

  return (
    <main>
      {productJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
        />
      )}

      {/* 01 · ARCHITECTURAL SPLIT PRODUCT HERO */}
      <section className="page-hero pdp-hero">
        <div className="container">
          <Link href="/products" className="mapp-only-mobile mapp-back-pill">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>All Panels</span>
          </Link>

          <nav className="breadcrumb-bar mapp-hide-mobile" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/products">Products &amp; Panel Solutions</Link>
            <span>/</span>
            <span style={{ color: 'var(--neom-linen)', fontWeight: 600 }}>{product.name}</span>
          </nav>

          <div className="pdp-hero__grid">
            <div className="pdp-hero__copy">
              <div className="pdp-hero__badges">
                <span className="eyebrow eyebrow-light" style={{ marginBottom: 0 }}>
                  {product.brand}
                </span>
                <span
                  className={`status-badge ${
                    product.status === 'Available' ? 'status-available' : 'status-development'
                  }`}
                >
                  {product.status}
                </span>
              </div>

              <h1 className="display-xl pdp-hero__title">{product.name}</h1>

              <p className="lead pdp-hero__lead">{product.shortDesc}</p>

              <p className="pdp-hero__summary mapp-hide-mobile">{product.description}</p>

              <div className="btn-group pdp-hero__actions">
                <Link
                  href={`/contact?${product.enquiryParams}`}
                  className="btn btn-light"
                >
                  <span className="mapp-hide-mobile">Enquire for {product.name}</span>
                  <span className="mapp-only-mobile">Get Price &amp; Quote</span>
                </Link>
                <a
                  href={getProductWhatsAppHref(product.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Chat on WhatsApp about ${product.name}`}
                  className="btn btn-outline-light mapp-wa-logo-btn"
                >
                  <WhatsAppIcon size={19} />
                  <span className="mapp-hide-mobile">WhatsApp Desk</span>
                </a>
                <a
                  href={COMPANY_INFO.phoneHref}
                  aria-label={`Call ${COMPANY_INFO.phoneDisplay}`}
                  className="mapp-only-mobile mapp-call-logo-btn"
                >
                  <PhoneCall size={17} aria-hidden="true" />
                </a>
                <a href="#specifications" className="text-link text-link--light mapp-hide-mobile">
                  Specification Table
                </a>
              </div>

              {/* Quick Specification Telemetry Strip */}
              <div className="pdp-hero__metrics">
                <div className="pdp-metric">
                  <span className="pdp-metric__label">Category</span>
                  <span className="pdp-metric__value">{product.category}</span>
                </div>
                <div className="pdp-metric">
                  <span className="pdp-metric__label">Grade Scope</span>
                  <span className="pdp-metric__value">{product.specs.grade}</span>
                </div>
                <div className="pdp-metric">
                  <span className="pdp-metric__label">Supply Status</span>
                  <span className="pdp-metric__value">{product.status} · Verified Supply</span>
                </div>
              </div>
            </div>

            {/* Right: Architectural Hero Visual Plate */}
            <div className="pdp-hero__visual">
              <figure className="pdp-hero__plate">
                <img
                  src={heroPlateSrc}
                  alt={product.imageAlt || product.name}
                  width={960}
                  height={720}
                  fetchPriority="high"
                  decoding="async"
                />
                <figcaption className="pdp-hero__plate-bar">
                  <div>
                    <span className="pdp-hero__plate-kicker">NEOM Material Plate</span>
                    <strong className="pdp-hero__plate-name">{product.name}</strong>
                  </div>
                  {product.brandLogo && (
                    <span className="pdp-hero__logo-pill">
                      <img
                        src={product.brandLogo}
                        alt={`${product.brand} logo`}
                        width={110}
                        height={32}
                      />
                    </span>
                  )}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 02 · FOUR ENGINEERING & MATERIAL HIGHLIGHTS */}
      <section className="section section-ivory section-border-bottom">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Material Engineering Highlights</span>
              <h2 className="display-lg" style={{ marginBottom: '0.45rem' }}>
                Built for <em>consistency</em> across face, core and bond.
              </h2>
              <p className="body-muted" style={{ margin: 0, maxWidth: '58ch' }}>
                Every sheet of {product.name} is evaluated across veneer preparation, cross-laminated
                core stability, nominal thickness calibration and commercial application fit.
              </p>
            </div>
            <a href="#inspection-studio" className="text-link">
              Inspect Face &amp; Edge
            </a>
          </div>

          <div className="pdp-highlights-grid">
            {highlights.map((item) => (
              <article key={item.num} className="pdp-highlight-card">
                <div className="pdp-highlight-card__top">
                  <span className="pdp-highlight-card__icon" aria-hidden="true">
                    {renderHighlightIcon(item.icon)}
                  </span>
                  <span className="mono-label" style={{ color: 'var(--neom-brass-text)' }}>
                    {item.num}
                  </span>
                </div>
                <h3 className="pdp-highlight-card__title">{item.title}</h3>
                <p className="pdp-highlight-card__desc">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 03 · INTERACTIVE FACE · EDGE · APPLICATION INSPECTION STUDIO */}
      <section id="inspection-studio" className="section section-white section-border-bottom">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Visual Material Inspection</span>
              <h2 className="display-lg" style={{ marginBottom: '0.45rem' }}>
                Inspect surface finish, <em>exposed core</em> and workshop use.
              </h2>
            </div>
          </div>

          <div className="grid-split pdp-studio-grid" style={{ alignItems: 'start' }}>
            {/* Left: Interactive 3-View Gallery + Datasheet/Sample Modal */}
            <ProductDetailGalleryClient productName={product.name} frames={frames} />

            {/* Right: Architectural Overview + Preselected Commercial Desk Card */}
            <div className="pdp-studio-aside">
              <div className="pdp-overview-card">
                <span className="mono-label" style={{ color: 'var(--neom-color-forest)', display: 'block', marginBottom: '0.45rem' }}>
                  Material Overview &amp; Positioning
                </span>
                <h3 className="display-md" style={{ marginBottom: '0.75rem' }}>
                  Engineered for dependable everyday joinery &amp; commercial fabrication.
                </h3>
                <p className="body-muted" style={{ margin: '0 0 1.1rem' }}>
                  {product.description}
                </p>
                <div className="pdp-overview-pills">
                  <span>Multi-Ply Cross-Laminated</span>
                  <span>Sanded Surface Veneer</span>
                  <span>Batch-Verified Supply</span>
                </div>
              </div>

              {/* Preselected Commercial Enquiry Card */}
              <div className="pdp-enquiry-card">
                <span className="mono-label" style={{ color: 'var(--neom-mint)', display: 'block', marginBottom: '0.45rem' }}>
                  Preselected Commercial Desk · {product.name}
                </span>
                <h3 style={{ color: '#FFFFFF', fontSize: '1.35rem', marginBottom: '0.55rem' }}>
                  Request quotation, thickness options or sample swatch.
                </h3>
                <p style={{ color: 'rgba(243, 239, 230, 0.8)', fontSize: '0.92rem', margin: '0 0 1.25rem', lineHeight: 1.6 }}>
                  Share required nominal thickness (mm), sheet quantity and delivery city to confirm
                  current batch availability and specifications for <strong>{product.name}</strong>.
                </p>
                <div className="btn-group">
                  <Link
                    href={`/contact?${product.enquiryParams}`}
                    className="btn btn-light btn-sm"
                  >
                    Enquire for {product.name}
                  </Link>
                  <a
                    href={getProductWhatsAppHref(product.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp enquiry for ${product.name}`}
                    className="btn btn-outline-light btn-sm mapp-wa-logo-btn"
                  >
                    <WhatsAppIcon size={18} />
                    <span className="mapp-hide-mobile">WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04 · SPECIFICATION PARAMETERS & VERIFICATION SCOPE */}
      <section id="specifications" className="section section-stone section-border-bottom">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Technical Specification Sheet</span>
              <h2 className="display-lg" style={{ marginBottom: '0.45rem' }}>
                Specification parameters &amp; <em>verification scope.</em>
              </h2>
              <p className="body-muted" style={{ margin: 0, maxWidth: '60ch' }}>
                Structured specification reference for buyers, architects, modular workshops and
                project procurement teams.
              </p>
            </div>
            <Link href={`/contact?${product.enquiryParams}`} className="btn btn-primary btn-sm">
              Request Full Datasheet
            </Link>
          </div>

          <div className="pdp-spec-layout">
            <div className="spec-table-wrap">
              <table className="spec-table">
                <thead>
                  <tr>
                    <th style={{ width: '34%' }}>Parameter</th>
                    <th>Details &amp; Verification Scope</th>
                  </tr>
                </thead>
                <tbody>
                  {specRows.map(([label, val]) => (
                    <tr key={label}>
                      <td>{label}</td>
                      <td>{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <aside className="pdp-spec-note">
              <span className="mono-label" style={{ color: 'var(--neom-color-forest)', display: 'block', marginBottom: '0.5rem' }}>
                Quotation &amp; Batch Verification
              </span>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.65rem' }}>
                Confirmed per order specification
              </h3>
              <p className="body-muted" style={{ fontSize: '0.88rem', margin: '0 0 1rem' }}>
                Exact nominal thicknesses, sheet tolerances, core species and bonding classifications
                are attributed on the verified product sheet issued at quotation stage.
              </p>
              <ul className="check-list" style={{ marginBottom: '1.25rem' }}>
                <li>
                  <CheckCircle2 size={15} color="#173D2E" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>Standard commercial sheet formats</span>
                </li>
                <li>
                  <CheckCircle2 size={15} color="#173D2E" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>Consistent thickness &amp; flat stacking</span>
                </li>
                <li>
                  <CheckCircle2 size={15} color="#173D2E" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>Direct factory &amp; dealer dispatch coordination</span>
                </li>
              </ul>
              <a href={COMPANY_INFO.phoneHref} className="text-link">
                Call Commercial Desk · {COMPANY_INFO.phoneDisplay}
              </a>
            </aside>
          </div>
        </div>
      </section>

      {/* 05 · APPLICATIONS & INDUSTRY SUITABILITY SHOWCASE */}
      <section className="section section-white section-border-bottom">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Applications &amp; Workshop Suitability</span>
              <h2 className="display-lg" style={{ marginBottom: '0.45rem' }}>
                Where {product.name} performs <em>best.</em>
              </h2>
              <p className="body-muted" style={{ margin: 0, maxWidth: '58ch' }}>
                Recommended interior, furniture and commercial applications matched to this
                panel&apos;s construction and surface finish.
              </p>
            </div>
            <Link href="/industries" className="text-link">
              Explore All Seven Industries
            </Link>
          </div>

          <div className="pdp-apps-grid">
            {product.applications.map((app, idx) => (
              <div key={app} className="pdp-app-card">
                <span className="pdp-app-card__num">0{idx + 1}</span>
                <div className="pdp-app-card__body">
                  <CheckCircle2 size={16} color="#173D2E" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{app}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="grid-2 pdp-app-visuals">
            {appVisuals.map((vis) => (
              <figure key={vis.label} className="doc-figure pdp-visual-card">
                <img
                  src={vis.src}
                  alt={vis.alt}
                  width={960}
                  height={600}
                  decoding="async"
                  style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover' }}
                />
                <figcaption className="doc-figure-caption">
                  <strong>{vis.label}:</strong> {vis.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 06 · RELATED PANEL SOLUTIONS & TECHNICAL GUIDE */}
      <section className="section section-ivory section-border-bottom">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Compare &amp; Explore Portfolio</span>
              <h2 className="display-lg" style={{ marginBottom: '0.45rem' }}>
                Related NEOM <em>panel solutions.</em>
              </h2>
            </div>
            <Link href="/products" className="text-link">
              View Full Product Catalogue
            </Link>
          </div>

          <div className="grid-3" style={{ marginBottom: '2rem' }}>
            {relatedProducts.map((rel, idx) => (
              <article key={rel.id} className="gallery-plate">
                <Link href={`/products/${rel.slug}`} className="gallery-plate-media">
                  <img
                    src={rel.image}
                    alt={rel.imageAlt}
                    width={960}
                    height={720}
                    decoding="async"
                  />
                </Link>
                <div className="gallery-plate-body">
                  <div className="gallery-plate-meta">
                    <span className="mono-label">0{idx + 1} · {rel.category}</span>
                    <span className="gallery-plate-status">{rel.status}</span>
                  </div>
                  <h3 className="gallery-plate-title">
                    <Link href={`/products/${rel.slug}`}>{rel.name}</Link>
                  </h3>
                  <p className="gallery-plate-desc">{rel.shortDesc}</p>
                  <div className="gallery-plate-actions">
                    <Link href={`/products/${rel.slug}`} className="text-link">
                      View Specifications
                    </Link>
                    <Link href={`/contact?${rel.enquiryParams}`} className="gallery-plate-enquire">
                      Enquire
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {relatedGuide && (
            <div className="pdp-guide-banner">
              <div className="pdp-guide-banner__copy">
                <span className="mono-label" style={{ color: 'var(--neom-color-forest)', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.35rem' }}>
                  <BookOpen size={14} />
                  Related Materials Intelligence Guide · {relatedGuide.readingTime}
                </span>
                <h3 style={{ fontSize: '1.3rem', margin: '0 0 0.35rem' }}>
                  {relatedGuide.title}
                </h3>
                <p className="body-muted" style={{ margin: 0, fontSize: '0.9rem' }}>
                  {relatedGuide.summary}
                </p>
              </div>
              <Link
                href={`/materials-intelligence/${relatedGuide.slug}`}
                className="btn btn-primary btn-sm"
              >
                Read Technical Guide
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 07 · OBSIDIAN FOREST COMMERCIAL ENQUIRY CTA */}
      <section className="section section-forest">
        <div className="container">
          <div className="grid-split" style={{ alignItems: 'center', gap: '2rem' }}>
            <div>
              <span className="eyebrow eyebrow-light">Commercial &amp; Specification Desk</span>
              <h2 className="display-lg" style={{ color: 'var(--neom-linen)', marginBottom: '0.65rem' }}>
                Specify {product.name} for your next <em>project or workshop batch.</em>
              </h2>
              <p style={{ color: 'rgba(243, 239, 230, 0.78)', margin: 0, maxWidth: '54ch', fontSize: '0.98rem' }}>
                Connect directly with our team for thickness availability, dealer pricing, OEM
                supply coordination or technical datasheets.
              </p>
            </div>

            <div className="btn-group" style={{ justifyContent: 'flex-start' }}>
              <Link href={`/contact?${product.enquiryParams}`} className="btn btn-light">
                Request Quote &amp; Swatch
              </Link>
              <a
                href={getProductWhatsAppHref(product.name)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp desk for ${product.name}`}
                className="btn btn-outline-light mapp-wa-logo-btn"
              >
                <WhatsAppIcon size={18} />
                <span className="mapp-hide-mobile">WhatsApp Desk</span>
              </a>
              <Link href="/products" className="btn btn-outline-light">
                <ArrowLeft size={15} />
                All Products
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
