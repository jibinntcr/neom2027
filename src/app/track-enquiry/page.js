'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, CheckCircle2, Clock, ArrowRight, FileCheck2 } from 'lucide-react';

const SAMPLE_REFS = [
  'NEOM-20261101-A84F21',
  'NEOM-20261102-C91E04',
  'NEOM-DOC-20261102-88C12A'
];

export default function TrackEnquiryPage() {
  const [refInput, setRefInput] = useState('');
  const [status, setStatus] = useState('idle');
  const [record, setRecord] = useState(null);
  const [error, setError] = useState('');

  async function lookupRef(code) {
    const clean = String(code ?? refInput).trim().toUpperCase();
    if (!clean) return;
    setRefInput(clean);
    setStatus('loading');
    setError('');
    setRecord(null);

    try {
      const res = await fetch(`/api/enquiries/track?ref=${encodeURIComponent(clean)}`);
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus('error');
        setError(data.error || 'Reference ID not found.');
        return;
      }
      setRecord(data.record);
      setStatus('found');
    } catch (_) {
      setStatus('error');
      setError('Unable to check status right now. Please try again.');
    }
  }

  return (
    <main>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <nav className="breadcrumb-bar" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Track Enquiry</span>
          </nav>
          <span className="eyebrow">B2B Enquiry &amp; Sample Status</span>
          <h1 className="display-lg" style={{ color: 'var(--white)', marginBottom: '0.9rem' }}>
            TRACK YOUR ENQUIRY OR DATASHEET REQUEST.
          </h1>
          <p className="lead" style={{ margin: 0 }}>
            Enter the Reference ID issued when you submitted a product, dealer, project, or
            technical datasheet/sample request.
          </p>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container-narrow">
          <div className="arch-card" style={{ marginBottom: '1.5rem' }}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                lookupRef(refInput);
              }}
              style={{ display: 'grid', gap: '1rem' }}
            >
              <label htmlFor="ref-code-input" className="form-label">
                NEOM Reference ID
              </label>
              <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                <input
                  id="ref-code-input"
                  type="text"
                  required
                  value={refInput}
                  onChange={(e) => setRefInput(e.target.value)}
                  placeholder="e.g., NEOM-20261101-A84F21"
                  className="form-input"
                  style={{ flex: '1 1 260px', fontFamily: 'var(--font-mono)' }}
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn btn-primary"
                >
                  <Search size={15} />
                  {status === 'loading' ? 'Checking…' : 'Check Status'}
                </button>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--charcoal-600)' }}>
                  Try a sample reference:
                </span>
                {SAMPLE_REFS.map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    onClick={() => lookupRef(sample)}
                    className="chip-filter"
                    style={{ fontSize: '0.74rem', padding: '0.28rem 0.6rem', fontFamily: 'var(--font-mono)' }}
                  >
                    {sample}
                  </button>
                ))}
              </div>
            </form>
          </div>

          {status === 'error' && <div className="form-error-box">{error}</div>}

          {status === 'found' && record && (
            <div className="arch-card" style={{ borderTop: '3px solid var(--forest-900)' }}>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.75rem',
                  paddingBottom: '1rem',
                  borderBottom: '1px solid var(--ivory-200)',
                  marginBottom: '1.25rem'
                }}
              >
                <div>
                  <span className="mono-label" style={{ color: 'var(--gold-600)', display: 'block', marginBottom: 4 }}>
                    {record.recordType}
                  </span>
                  <h2 className="font-serif" style={{ fontSize: '1.5rem', margin: 0 }}>
                    {record.reference}
                  </h2>
                </div>
                <span className="status-badge status-available">{record.status}</span>
              </div>

              <div
                style={{
                  background: 'var(--forest-50)',
                  border: '1px solid rgba(14,56,39,0.2)',
                  padding: '1rem 1.15rem',
                  borderRadius: 6,
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.75rem',
                  marginBottom: '1.35rem'
                }}
              >
                {record.status === 'quoted' || record.status === 'sent' ? (
                  <CheckCircle2 size={20} color="#0E3827" style={{ flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <Clock size={20} color="#85652E" style={{ flexShrink: 0, marginTop: 2 }} />
                )}
                <div>
                  <strong style={{ display: 'block', fontSize: '0.92rem', color: 'var(--forest-950)' }}>
                    Live Status Update
                  </strong>
                  <p style={{ margin: '3px 0 0', fontSize: '0.88rem', color: 'var(--charcoal-700)' }}>
                    {record.statusSummary}
                  </p>
                </div>
              </div>

              <table className="spec-table" style={{ marginBottom: '1.5rem' }}>
                <tbody>
                  <tr>
                    <th style={{ width: '34%' }}>Category</th>
                    <td>{record.category}</td>
                  </tr>
                  <tr>
                    <th>Brand / Scope</th>
                    <td>{record.brand} — {record.subject}</td>
                  </tr>
                  <tr>
                    <th>Logged On</th>
                    <td>{new Date(record.createdAt).toLocaleString('en-IN')}</td>
                  </tr>
                </tbody>
              </table>

              <div className="btn-group">
                <Link href="/contact" className="btn btn-outline btn-sm">
                  <FileCheck2 size={14} /> Submit New Enquiry
                </Link>
                <Link href="/products" className="btn btn-primary btn-sm">
                  Explore Panel Solutions <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
