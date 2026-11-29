import Link from 'next/link';
import { Phone, Mail, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO, FOOTER_COLUMNS, SOCIAL_LINKS } from '@/lib/neom-data';

export default function Footer() {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container">
        <div className="footer-top">
          <div style={{ maxWidth: 520 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1rem' }}>
              <img
                src={COMPANY_INFO.logo}
                alt="NEOM Panels"
                width={176}
                height={44}
                style={{ height: 42, width: 'auto', filter: 'brightness(0) invert(1)' }}
              />
            </div>
            <p
              className="mono-label"
              style={{ color: 'var(--gold-400)', margin: '0 0 0.65rem' }}
            >
              {COMPANY_INFO.tagline}
            </p>
            <p style={{ margin: 0, fontSize: '0.92rem', color: 'rgba(250,248,244,0.74)' }}>
              An India-origin engineered wood panel company built around material research, product
              development, panel engineering, manufacturing expertise and long-term industry
              partnerships.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            <a
              href={COMPANY_INFO.phoneHref}
              className="btn btn-outline-light btn-sm"
            >
              <Phone size={15} />
              {COMPANY_INFO.phoneDisplay}
            </a>
            <a
              href={COMPANY_INFO.emailHref}
              className="btn btn-outline-light btn-sm"
            >
              <Mail size={15} />
              {COMPANY_INFO.email}
            </a>
          </div>
        </div>

        <div className="footer-grid">
          <div>
            <h3 className="footer-col-title">Company</h3>
            <ul className="footer-links">
              {FOOTER_COLUMNS.company.map((item) => (
                <li key={item.label}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title">Products</h3>
            <ul className="footer-links">
              {FOOTER_COLUMNS.products.map((item) => (
                <li key={item.label}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title">Industries</h3>
            <ul className="footer-links">
              {FOOTER_COLUMNS.industries.map((item) => (
                <li key={item.label}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title">Explore</h3>
            <ul className="footer-links">
              {FOOTER_COLUMNS.explore.map((item) => (
                <li key={item.label}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title">Connect</h3>
            <ul className="footer-links">
              {FOOTER_COLUMNS.connect.map((item) => (
                <li key={item.label}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title">Follow NEOM</h3>
            <ul className="footer-links">
              {SOCIAL_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                  >
                    {item.name}
                    <ArrowUpRight size={13} style={{ opacity: 0.65 }} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p style={{ margin: 0 }}>
            &copy; {new Date().getFullYear()} {COMPANY_INFO.legalName} All rights reserved.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center' }}>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms &amp; Conditions</Link>
            <Link href="/admin" style={{ opacity: 0.65 }}>
              CMS Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
