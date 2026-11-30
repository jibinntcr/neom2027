import Link from 'next/link';
import { Phone, Mail, Search, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO, SOCIAL_LINKS } from '@/lib/neom-data';
import BrandLockup from '@/components/BrandLockup';
import { SocialBrandIcon } from '@/components/BrandIcons';

const FOOTER_COLUMNS = [
  {
    title: 'Panel Solutions',
    links: [
      { label: 'All Panel Solutions', href: '/products' },
      { label: 'Commercial Plywood', href: '/products/commercial-plywood' },
      { label: 'Hardwood Panels', href: '/products/hardwood-panels' },
      { label: 'NEOM Packing Grade Plywood', href: '/products/neom-packing-grade-plywood' },
      { label: 'STARWOOD Collection', href: '/products#starwood' },
      { label: 'Engineered Panel Development', href: '/products#engineered-panel-development' }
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
      { label: 'Leadership & Direction', href: '/about#leadership' },
      { label: 'Manufacturing & Capabilities', href: '/about#manufacturing' },
      { label: 'Partnerships & Roadmap', href: '/partnerships' },
      { label: 'Dealer & Distributor Enquiry', href: '/partnerships#dealer-enquiry' },
      { label: 'Responsibility', href: '/responsibility' }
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
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container">
        <div className="footer-top">
          <div style={{ maxWidth: 500 }}>
            <div style={{ marginBottom: '1.25rem' }}>
              <BrandLockup variant="dark" asLink={false} />
            </div>
            <p
              style={{
                margin: 0,
                fontSize: '0.94rem',
                lineHeight: 1.7,
                color: 'rgba(243, 239, 230, 0.72)'
              }}
            >
              An India-origin engineered wood panel company built around material research, product
              development, panel engineering, manufacturing expertise and long-term industry
              partnerships.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', alignItems: 'center' }}>
            <Link href="/contact?category=Project+Supply" className="btn btn-light btn-sm">
              Project Enquiry
              <ArrowUpRight size={14} />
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
          {FOOTER_COLUMNS.map((group) => (
            <div key={group.title}>
              <h2 className="footer-col-title">{group.title}</h2>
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

        <div className="footer-bottom">
          <div>
            &copy; {new Date().getFullYear()} NEOM Panels Pvt. Ltd. · India · Engineered for Excellence.
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.1rem', alignItems: 'center' }}>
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
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/site-map">Sitemap</Link>
            <Link href="/admin" style={{ opacity: 0.6 }}>
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
