'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Search, CheckCircle2, Clock, ArrowRight, FileCheck2, AlertCircle } from 'lucide-react';

const SAMPLE_REFS = [
  'NEOM-20261101-A84F21',
  'NEOM-20261102-C91E04',
  'NEOM-DOC-20261102-88C12A'
];

function TrackEnquiryInner() {
  const searchParams = useSearchParams();
  const [refInput, setRefInput] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'error' | 'found'
  const [record, setRecord] = useState(null);
  const [error, setError] = useState('');

  async function lookupRef(code) {
    const clean = String(code ?? refInput).trim().toUpperCase();
    if (!clean) {
      setStatus('error');
      setError('Please enter a Reference ID to check status.');
      return;
    }
    setRefInput(clean);
    setStatus('loading');
    setError('');
    setRecord(null);

    try {
      const res = await fetch(`/api/enquiries/track?ref=${encodeURIComponent(clean)}`);
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus('error');
        setError(
          data.error ||
            `No enquiry or document request was found for "${clean}". Check the spelling—your entered code is kept above.`
        );
        return;
      }
      setRecord(data.record);
      setStatus('found');
    } catch (_) {
      setStatus('error');
      setError('Unable to check status right now. Your Reference ID is retained above—please try again.');
    }
  }

  useEffect(() => {
    const initialRef = searchParams?.get('ref');
    if (initialRef) {
      lookupRef(initialRef);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  return (
    <div className="container-narrow">
      <div className="arch-card" style={{ marginBottom: '1.5rem' }}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            lookupRef(refInput);
          }}
          noValidate
          style={{ display: 'grid', gap: '0.9rem' }}
        >
          <label htmlFor="ref-code-input" className="form-label">
            NEOM Enquiry or Datasheet Reference ID *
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
              style={{ flex: '1 1 260px', fontVariantNumeric: 'tabular-nums' }}
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="btn btn-primary"
            >
              <Search size={15} />
              {status === 'loading' ? 'Checking Status…' : 'Check Status'}
            </button>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--neom-color-text-secondary)' }}>
              Sample references:
            </span>
            {SAMPLE_REFS.map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => lookupRef(sample)}
                className="chip-filter"
                style={{ minHeight: 32, fontSize: '0.78rem', padding: '0.25rem 0.6rem', fontVariantNumeric: 'tabular-nums' }}
              >
                {sample}
              </button>
            ))}
          </div>
        </form>
      </div>

      {/* Empty / Idle Guidance State */}
      {status === 'idle' && (
        <div
          className="arch-card"
          style={{
            backgroundColor: 'var(--neom-color-paper)',
            borderStyle: 'dashed'
          }}
        >
          <p className="body-muted" style={{ margin: 0 }}>
            Enter the Reference ID shown on your confirmation screen (for example, after submitting
            a Project Supply enquiry or Datasheet request) to view current review status.
          </p>
        </div>
      )}

      {/* Loading State */}
      {status === 'loading' && (
        <div role="status" className="arch-card">
          <p style={{ margin: 0, fontWeight: 600, color: 'var(--neom-color-forest)' }}>
            Looking up reference {refInput}…
          </p>
        </div>
      )}

      {/* Error State (Retains User Input) */}
      {status === 'error' && (
        <div
          role="alert"
          className="form-error-box"
          style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}
        >
          <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <span>{error}</span>
        </div>
      )}

      {/* Found / Result State */}
      {status === 'found' && record && (
        <div
          role="status"
          aria-live="polite"
          className="arch-card"
          style={{ borderTop: '3px solid var(--neom-color-forest)' }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.75rem',
              paddingBottom: '1rem',
              borderBottom: '1px solid var(--neom-color-rule-graphite)',
              marginBottom: '1.15rem'
            }}
          >
            <div>
              <span className="mono-label" style={{ color: 'var(--neom-color-forest)', display: 'block', marginBottom: 3 }}>
                {record.recordType}
              </span>
              <h2 style={{ fontSize: '1.45rem', margin: 0, fontVariantNumeric: 'tabular-nums' }}>
                {record.reference}
              </h2>
            </div>
            <span className="status-badge status-available">{record.status}</span>
          </div>

          <div
            style={{
              background: 'var(--neom-color-surface-tint)',
              border: '1px solid var(--neom-color-border-tint)',
              padding: '0.95rem 1.1rem',
              borderRadius: 4,
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.75rem',
              marginBottom: '1.25rem'
            }}
          >
            {record.status === 'quoted' || record.status === 'sent' ? (
              <CheckCircle2 size={20} color="#10372B" style={{ flexShrink: 0, marginTop: 2 }} />
            ) : (
              <Clock size={20} color="#10372B" style={{ flexShrink: 0, marginTop: 2 }} />
            )}
            <div>
              <strong style={{ display: 'block', fontSize: '0.94rem', color: 'var(--neom-color-ink)' }}>
                Current Review Status
              </strong>
              <p style={{ margin: '3px 0 0', fontSize: '0.9rem', color: 'var(--neom-color-ink)' }}>
                {record.statusSummary}
              </p>
            </div>
          </div>

          <div className="spec-table-wrap" style={{ marginBottom: '1.35rem' }}>
            <table className="spec-table">
              <tbody>
                <tr>
                  <th style={{ width: '34%' }}>Category</th>
                  <td>{record.category}</td>
                </tr>
                <tr>
                  <th>Brand / Product Scope</th>
                  <td>
                    {record.brand} — {record.subject}
                  </td>
                </tr>
                <tr>
                  <th>Logged On</th>
                  <td>{new Date(record.createdAt).toLocaleString('en-IN')}</td>
                </tr>
              </tbody>
            </table>
          </div>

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
  );
}

export default function TrackEnquiryPage() {
  return (
    <main>
      {/* Compact Header — Prioritises Reference Lookup Input */}
      <section className="page-hero page-hero--paper" style={{ paddingBlock: '2rem 1.75rem' }}>
        <div className="container-narrow">
          <nav className="breadcrumb-bar" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span style={{ color: 'var(--neom-color-ink)', fontWeight: 600 }}>Track Enquiry</span>
          </nav>
          <span className="eyebrow">Enquiry &amp; Datasheet Tracking</span>
          <h1 className="display-lg" style={{ marginBottom: '0.4rem' }}>
            Track your enquiry or technical request.
          </h1>
          <p className="body-muted" style={{ margin: 0 }}>
            Check the review status of any product, project supply, dealer or datasheet request.
          </p>
        </div>
      </section>

      <section className="section-sm section-ivory">
        <Suspense fallback={<div className="container-narrow"><div className="arch-card">Loading tracker…</div></div>}>
          <TrackEnquiryInner />
        </Suspense>
      </section>
    </main>
  );
}
