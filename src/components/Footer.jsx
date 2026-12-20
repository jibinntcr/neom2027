import Link from 'next/link';
import { Phone, Mail, Search, ChevronDown } from 'lucide-react';
import { COMPANY_INFO, SOCIAL_LINKS } from '@/lib/neom-data';
import BrandLockup from '@/components/BrandLockup';
import { SocialBrandIcon } from '@/components/BrandIcons';
import FooterMonumentParticles from '@/components/FooterMonumentParticles';

const FOOTER_COLUMNS = [
  {
    title: 'Panel Solutions',
    links: [
      { label: 'All Panel Solutions', href: '/products' },
      { label: 'ZEN WOOD ULTRA (IS 710 BWP)', href: '/products/zen-wood-ultra-marine-plywood' },
      { label: 'Pre-Laminated Particle Board', href: '/products/pre-laminated-particle-board' },
      { label: 'Film Face Shuttering Plywood', href: '/products/film-face-shuttering-plywood' },
      { label: 'Commercial Plywood', href: '/products/commercial-plywood' },
      { label: 'Hardwood Panels', href: '/products/hardwood-panels' },
      { label: 'NEOM Packing Grade Plywood', href: '/products/neom-packing-grade-plywood' },
      { label: 'STARWOOD Collection', href: '/products#starwood' }
    ]
  },
  {
    title: 'Industries',
    links: [
      { label: 'Furniture Manufacturing', href: '/industries#furniture-manufacturing' },
      { label: 'Modular Furniture', href: '/industries#modular-furniture' },
      { label: 'Interior & Design', href: '/industries#interior-design' },
      { label: 'Construction & Building', href: '/industries#construction-building' },
      { label: 'Industrial Packaging', href: '/industries#industrial-packaging' },
      { label: 'Commercial & Institutional', href: '/industries#commercial-institutional' },
      { label: 'Project Supply', href: '/industries#project-supply' }
    ]
  },
  {
    title: 'Company',
    links: [
      { label: 'About NEOM Panels', href: '/about' },
      { label: 'Events & Media Gallery', href: '/gallery' },
      { label: 'Management & Leadership', href: '/leadership' },
      { label: 'Manufacturing & Capabilities', href: '/about#manufacturing' },
      { label: 'Partnerships & Roadmap', href: '/partnerships' },
      { label: 'Dealer & Distributor Enquiry', href: '/partnerships#dealer-enquiry' },
      { label: 'Sustainability & Craft', href: '/sustainability' }
    ]
  },
  {
    title: 'Knowledge & Desk',
    links: [
      { label: 'Materials Intelligence', href: '/materials-intelligence' },
      { label: 'Blog & Updates', href: '/blog' },
      { label: 'Technical Resources', href: '/resources' },
      { label: 'Project Enquiry', href: '/contact?category=Project+Supply' },
      { label: 'Track Enquiry Status', href: '/track-enquiry' },
      { label: 'Contact Desk', href: '/contact' }
    ]
  }
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container">
        <div className="footer-top">
          <div style={{ maxWidth: 500 }}>
            <div className="aq-footer-tag">
              <span className="aq-live-dot" aria-hidden="true" />
              <span> SUSTAINABLE PANEL ENGINEERING · INDIA ORIGIN</span>
            </div>
            <div style={{ marginBottom: '0.9rem' }}>
              <BrandLockup variant="dark" asLink={false} />
            </div>
            <p className="footer-brand-desc">
              An India-origin engineered wood panel company uniting responsible veneer utilization,
              material research, cross-laminated panel engineering and long-cycle manufacturing
              partnerships.
            </p>
          </div>

          <div className="footer-top-actions">
            <Link href="/contact?category=Project+Supply" className="btn btn-mint btn-sm">
              Project Enquiry
            </Link>
            <Link href="/track-enquiry" className="btn btn-outline-light btn-sm">
              <Search size={14} />
              Track Enquiry
            </Link>
            <a href={COMPANY_INFO.phoneHref} className="btn btn-outline-light btn-sm">
              <Phone size={14} />
              {COMPANY_INFO.phoneDisplay}
            </a>
            <a href={COMPANY_INFO.emailHref} className="btn btn-outline-light btn-sm">
              <Mail size={14} />
              {COMPANY_INFO.email}
            </a>
          </div>
        </div>

        <div className="footer-grid">
          {FOOTER_COLUMNS.map((group, colIdx) => (
            <div key={group.title}>
              <h2 className="footer-col-title">
                <span className="footer-col-idx">0{colIdx + 1} /</span> {group.title}
              </h2>
              <ul className="footer-links">
                {group.links.map((item) => (
                  <li key={item.href + item.label}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Mobile-Only Compact App Accordions (<= 768px) */}
        <div className="mapp-footer-accordions" aria-label="Footer quick directories">
          {FOOTER_COLUMNS.map((group, colIdx) => (
            <details key={group.title} className="mapp-footer-acc">
              <summary className="mapp-footer-acc__sum">
                <span>
                  <em className="footer-col-idx">0{colIdx + 1} /</em> {group.title}
                </span>
                <ChevronDown size={15} aria-hidden="true" />
              </summary>
              <ul className="mapp-footer-acc__list">
                {group.links.map((item) => (
                  <li key={item.href + item.label}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>

        <div className="footer-utility-bar">
          <div className="social-icon-row" aria-label="NEOM Panels social channels">
            {SOCIAL_LINKS.map((soc) => (
              <a
                key={soc.id}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`social-icon-btn${soc.id === 'whatsapp' ? ' social-icon-btn--wa' : ''}`}
                aria-label={soc.name}
                title={soc.name}
              >
                <SocialBrandIcon id={soc.id} size={16} />
              </a>
            ))}
          </div>

          <div className="footer-credit">
            <span>Designed &amp; Developed by </span>
            <a
              href="https://infinoai.com"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-credit__link"
            >
              Infinio Technology Solutions
            </a>
          </div>
        </div>
      </div>

      {/* Monumental Lower-Footer Brand Signature (Wood Veneer + Formal Biosphere Particle Field) */}
      <div className="footer-monument">
        <div className="footer-monument__aurora" aria-hidden="true" />
        <div className="footer-monument__wordmark" aria-hidden="true">
          NEOM PANELS
        </div>
        <FooterMonumentParticles />

        <div className="container footer-monument__bar">
          <div className="footer-monument__links">
            <span className="footer-monument__entity">NEOM Panels Pvt. Ltd.</span>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Use</Link>
            <Link href="/site-map">Sitemap</Link>
            <Link href="/admin" style={{ opacity: 0.65 }}>
              Admin
            </Link>
          </div>
          <div className="footer-monument__copy">
            &copy; {year} NEOM Panels · Engineered for Excellence
          </div>
        </div>
      </div>
    </footer>
  );
}
