import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="section section-ivory" style={{ minHeight: '65vh', display: 'flex', alignItems: 'center' }}>
      <div className="container-narrow" style={{ textAlign: 'center' }}>
        <span className="eyebrow" style={{ justifyContent: 'center' }}>
          404 · Page Not Found
        </span>
        <h1 className="display-lg" style={{ marginBottom: '1rem' }}>
          The page you are looking for could not be found.
        </h1>
        <p className="lead" style={{ marginInline: 'auto', marginBottom: '2rem' }}>
          Explore our engineered wood panel solutions, Materials Intelligence Knowledge Centre, or
          connect directly with the NEOM Panels team.
        </p>
        <div className="btn-group" style={{ justifyContent: 'center' }}>
          <Link href="/" className="btn btn-primary">
            <ArrowLeft size={15} /> Return Home
          </Link>
          <Link href="/products" className="btn btn-outline">
            Products &amp; Panel Solutions
          </Link>
          <Link href="/contact" className="btn btn-outline">
            Contact NEOM Panels
          </Link>
        </div>
      </div>
    </main>
  );
}
