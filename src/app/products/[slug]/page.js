import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, PhoneCall, CheckCircle2 } from 'lucide-react';
import {
  PRODUCT_CATALOG,
  STARWOOD_TIERS,
  COMPANY_INFO,
  getWhatsAppHref
} from '@/lib/neom-data';
import { getAllPosts } from '@/lib/posts-store';
import { buildPageMetadata } from '@/lib/seo';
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
    ogImageAlt: product.imageAlt
  });
}

export default async function ProductDetailPage({ params }) {
  const product = resolveProductRecord(params.slug);
  if (!product) {
    notFound();
  }

  const frames = buildMaterialTriadFrames(product);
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

  return (
    <main>
      {/* Breadcrumb & Product Identity Header on Obsidian Forest */}
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb-bar" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/products">Products &amp; Panel Solutions</Link>
            <span>/</span>
            <span style={{ color: 'var(--neom-linen)', fontWeight: 600 }}>{product.name}</span>
          </nav>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem'
            }}
          >
            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.65rem', marginBottom: '0.5rem' }}>
                <span className="eyebrow" style={{ marginBottom: 0 }}>{product.brand}</span>
                <span
                  className={`status-badge ${
                    product.status === 'Available' ? 'status-available' : 'status-development'
                  }`}
                >
                  {product.status}
                </span>
              </div>
              <h1 className="display-xl" style={{ marginBottom: '0.5rem' }}>
                {product.name}
              </h1>
              <p className="lead" style={{ margin: 0 }}>{product.shortDesc}</p>
            </div>

            {product.brandLogo && (
              <div
                style={{
                  background: 'var(--neom-color-white)',
                  border: '1px solid var(--neom-color-rule-graphite)',
                  padding: '0.65rem 1rem',
                  borderRadius: 4
                }}
              >
                <img
                  src={product.brandLogo}
                  alt={`${product.brand} logo`}
                  width={160}
                  height={46}
                  style={{ height: 38, width: 'auto' }}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Inspection Grid: Face/Edge/Application Gallery + Specs & Preselected Enquiry */}
      <section className="section section-white section-border-bottom">
        <div className="container">
          <div className="grid-split" style={{ alignItems: 'start' }}>
            {/* Left: Interactive Face · Edge · Application Gallery + Datasheet Request */}
            <ProductDetailGalleryClient productName={product.name} frames={frames} />

            {/* Right: Description, Suitable Applications, Preselected Enquiry & Specs */}
            <div>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '0.65rem' }}>
                Material Overview &amp; Application Fit
              </h2>
              <p style={{ margin: '0 0 1.25rem', color: 'var(--neom-color-ink)' }}>
                {product.description}
              </p>

              {/* Primary Preselected Enquiry Box */}
              <div
                className="arch-card"
                style={{
                  backgroundColor: 'var(--neom-color-paper)',
                  borderLeft: '3px solid var(--neom-color-forest)',
                  marginBottom: '1.75rem'
                }}
              >
                <span className="mono-label" style={{ color: 'var(--neom-color-forest)', marginBottom: 4 }}>
                  Preselected Product Enquiry
                </span>
                <p style={{ margin: '0 0 1rem', fontSize: '0.92rem', color: 'var(--neom-color-ink)' }}>
                  Share required nominal thickness (mm), sheet quantity and delivery city to confirm
                  current batch availability and specifications for <strong>{product.name}</strong>.
                </p>
                <div className="btn-group">
                  <Link
                    href={`/contact?${product.enquiryParams}`}
                    className="btn btn-primary"
                  >
                    Enquire for {product.name}
                    <ArrowRight size={15} />
                  </Link>
                  <a
                    href={getWhatsAppHref(product.whatsappType || 'product')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon-btn social-icon-btn--wa-solid"
                    aria-label={`Message on WhatsApp about ${product.name}`}
                    title="WhatsApp Desk"
                  >
                    <WhatsAppIcon size={19} />
                  </a>
                </div>
              </div>

              {/* Suitable Applications */}
              <h3 style={{ fontSize: '1.15rem', marginBottom: '0.65rem' }}>
                Suitable Applications
              </h3>
              <ul
                className="check-list"
                style={{
                  gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                  marginBottom: '1.75rem'
                }}
              >
                {product.applications.map((app) => (
                  <li key={app} style={{ fontSize: '0.92rem' }}>
                    <CheckCircle2 size={15} color="#10372B" style={{ marginTop: 3, flexShrink: 0 }} />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>

              {/* Available Specifications Table */}
              <h3 style={{ fontSize: '1.15rem', marginBottom: '0.65rem' }}>
                Specification Parameters
              </h3>
              <div className="spec-table-wrap" style={{ marginBottom: '1rem' }}>
                <table className="spec-table">
                  <thead>
                    <tr>
                      <th style={{ width: '36%' }}>Parameter</th>
                      <th>Details &amp; Verification Scope</th>
                    </tr>
                  </thead>
                  <tbody>
                    {specRows.map(([label, val]) => (
                      <tr key={label}>
                        <td style={{ fontWeight: 600 }}>{label}</td>
                        <td>{val}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="caption-text" style={{ marginTop: 0 }}>
                Exact nominal thicknesses, sheet tolerances and bonding classifications are
                attributed on the verified product sheet issued at quotation stage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Technical Guidance & Back to Catalogue */}
      <section className="section-sm section-ivory">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1.5rem'
            }}
          >
            <div>
              <span className="mono-label" style={{ color: 'var(--neom-color-forest)' }}>
                Related Materials Intelligence Guide
              </span>
              {relatedGuide && (
                <div style={{ marginTop: 4 }}>
                  <Link
                    href={`/materials-intelligence/${relatedGuide.slug}`}
                    className="text-link"
                    style={{ fontSize: '1.05rem' }}
                  >
                    {relatedGuide.title} ({relatedGuide.readingTime}) →
                  </Link>
                </div>
              )}
            </div>

            <Link href="/products" className="btn btn-outline btn-sm">
              <ArrowLeft size={14} />
              Back to All Panel Solutions
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
