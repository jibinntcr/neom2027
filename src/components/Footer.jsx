import Link from 'next/link';
import { Phone, Mail, Search, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO, SOCIAL_LINKS } from '@/lib/neom-data';
import BrandLockup from '@/components/BrandLockup';

const TASK_FOOTER_GROUPS = [
  {
    title: 'Select a Material',
    links: [
      { label: 'All Panel Solutions', href: '/products' },
      { label: 'Commercial Plywood', href: '/products/commercial-plywood' },
      { label: 'Hardwood Panels', href: '/products/hardwood-panels' },
      { label: 'NEOM Packing Grade Plywood', href: '/products/neom-packing-grade-plywood' },
      { label: 'STARWOOD Tiers', href: '/products#starwood' },
      { label: 'Engineered Panel Development', href: '/products#engineered-panel-development' }
    ]
  },
  {
    title: 'Browse by Application',
    links: [
      { label: 'Furniture Manufacturing', href: '/industries#furniture-manufacturing' },
      { label: 'Modular Furniture', href: '/industries#modular-furniture' },
      { label: 'Interior & Design', href: '/industries#interior-design' },
      { label: 'Construction & Building', href: '/industries#construction-building' },
      { label: 'Industrial Packaging', href: '/industries#industrial-packaging' },
      { label: 'Commercial & Institutional', href: '/industries#commercial-institutional' },
      { label: 'Project Supply & Procurement', href: '/industries#project-supply' }
    ]
  },
  {
    title: 'Specify, Learn & Track',
    links: [
      { label: 'Project Supply Enquiry', href: '/contact?category=Project+Supply' },
      { label: 'Track Enquiry Status', href: '/track-enquiry' },
      { label: 'Materials Intelligence', href: '/materials-intelligence' },
      { label: 'Technical Resources', href: '/resources' },
      { label: 'Blog & Company Updates', href: '/blog' },
      { label: 'Contact Desk', href: '/contact' }
    ]
  },
  {
    title: 'Company & Partnerships',
    links: [
      { label: 'About NEOM Panels', href: '/about' },
      { label: 'Leadership & Governance', href: '/about#leadership' },
      { label: 'Manufacturing Approach', href: '/about#manufacturing' },
      { label: 'Dealer & Distributor Enquiry', href: '/partnerships#dealer-enquiry' },
      { label: 'Manufacturing Partnerships', href: '/partnerships#manufacturing-partnerships' },
      { label: 'Responsibility', href: '/responsibility' }
    ]
  }
];

export default function Footer() {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container">
        <div className="footer-top">
          <div style={{ maxWidth: 520 }}>
            <div style={{ marginBottom: '1rem' }}>
              <BrandLockup variant="dark" asLink={false} />
            </div>
            <p style={{ margin: 0, fontSize: '0.92rem', color: 'rgba(247, 245, 239, 0.8)' }}>
              An India-origin engineered wood panel company built around material research, product
              development, panel engineering, manufacturing expertise and long-term industry
              partnerships.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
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
          {TASK_FOOTER_GROUPS.map((group) => (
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
            &copy; {new Date().getFullYear()} NEOM Panels Pvt. Ltd. · India · All rights reserved.
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.15rem', alignItems: 'center' }}>
            {SOCIAL_LINKS.slice(0, 3).map((soc) => (
              <a
                key={soc.id}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'rgba(247, 245, 239, 0.72)' }}
              >
                {soc.name}
              </a>
            ))}
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Use</Link>
            <Link href="/site-map">Sitemap</Link>
            {/* Administrative & design reference links kept discreetly in legal strip */}
            <Link href="/previews" style={{ opacity: 0.72 }}>
              Template Archive
            </Link>
            <Link href="/admin" style={{ opacity: 0.72 }}>
              Admin Sign-In
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
