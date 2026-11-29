'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight, Phone, ChevronDown, Search } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/neom-data';
import BrandLockup from '@/components/BrandLockup';

const PRIMARY_NAV = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  {
    label: 'Products',
    href: '/products',
    children: [
      { title: 'All Panel Solutions', sub: 'Complete product & capability matrix', href: '/products' },
      { title: 'Commercial Plywood', sub: 'Furniture, interiors & general joinery', href: '/products#commercial-plywood' },
      { title: 'Hardwood Panels', sub: 'Selected species & dense veneer cores', href: '/products#hardwood-panels' },
      { title: 'NEOM Packing Grade Plywood', sub: 'Industrial crates, boxes & skids', href: '/products#neom-packing-grade-plywood' },
      { title: 'STARWOOD Tiers', sub: 'SELECT · SIGNATURE · SUPREME', href: '/products#starwood' },
      { title: 'Contract Manufacturing', sub: 'Tailored & private-label programs', href: '/products#contract-manufacturing' }
    ]
  },
  { label: 'Industries', href: '/industries' },
  { label: 'Materials Intelligence', href: '/materials-intelligence' },
  { label: 'Partnerships', href: '/partnerships' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' }
];

export default function Navbar() {
  const pathname = usePathname() || '/';
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProductsOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProductsOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {/* Top B2B Utility Bar */}
      <div className="utility-topbar">
        <div className="container utility-topbar-inner">
          <span style={{ letterSpacing: '0.02em' }}>
            NEOM Panels Pvt. Ltd. &middot; Engineered Wood &amp; Panel Materials &middot; India
          </span>
          <div className="utility-links">
            <Link href="/track-enquiry">
              <Search size={12} /> Track Enquiry
            </Link>
            <Link href="/previews">Design Previews</Link>
            <a href={COMPANY_INFO.phoneHref}>
              <Phone size={12} /> {COMPANY_INFO.phoneDisplay}
            </a>
            <Link href="/admin">CMS Portal</Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
        <div className="container nav-inner">
          <BrandLockup variant="light" />

          <nav aria-label="Primary Navigation">
            <ul className="nav-links">
              {PRIMARY_NAV.map((item) =>
                item.children ? (
                  <li
                    key={item.href}
                    ref={dropdownRef}
                    className="nav-item-wrap"
                    onMouseEnter={() => setProductsOpen(true)}
                    onMouseLeave={() => setProductsOpen(false)}
                  >
                    <Link
                      href={item.href}
                      className={`nav-link${isActive(item.href) ? ' active' : ''}`}
                      aria-expanded={productsOpen}
                    >
                      {item.label}
                      <ChevronDown size={14} style={{ opacity: 0.7 }} />
                    </Link>

                    {productsOpen && (
                      <div className="nav-dropdown" role="menu">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className="nav-dropdown-link"
                            onClick={() => setProductsOpen(false)}
                          >
                            <span style={{ fontWeight: 600, fontSize: '0.86rem', color: 'var(--forest-950)' }}>
                              {sub.title}
                            </span>
                            <span style={{ fontSize: '0.75rem', color: 'var(--charcoal-600)', marginTop: 2 }}>
                              {sub.sub}
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </li>
                ) : (
                  <li key={item.href} className="nav-item-wrap">
                    <Link
                      href={item.href}
                      className={`nav-link${isActive(item.href) ? ' active' : ''}`}
                      aria-current={isActive(item.href) ? 'page' : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </nav>

          <div className="nav-actions">
            <Link href="/contact" className="btn btn-primary btn-sm nav-cta-desktop">
              Enquire
              <ArrowUpRight size={14} />
            </Link>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Tap-Operated Drawer */}
      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          {PRIMARY_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`mobile-drawer-link${isActive(item.href) ? ' active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              <span>
                {item.label === 'About'
                  ? 'About NEOM Panels'
                  : item.label === 'Products'
                    ? 'Products & Panel Solutions'
                    : item.label === 'Industries'
                      ? 'Industries & Applications'
                      : item.label === 'Partnerships'
                        ? 'Partnerships & Growth'
                        : item.label}
              </span>
              <ArrowUpRight size={17} />
            </Link>
          ))}

          <Link
            href="/track-enquiry"
            className="mobile-drawer-link"
            onClick={() => setMobileOpen(false)}
          >
            <span>Track Enquiry Status</span>
            <ArrowUpRight size={17} />
          </Link>

          <div style={{ marginTop: '1.5rem', display: 'grid', gap: '0.75rem' }}>
            <Link
              href="/contact"
              className="btn btn-primary"
              onClick={() => setMobileOpen(false)}
            >
              Contact NEOM Panels
              <ArrowUpRight size={15} />
            </Link>
            <a href={COMPANY_INFO.phoneHref} className="btn btn-outline">
              <Phone size={15} />
              {COMPANY_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
