'use client';

import { useState } from 'react';
import { X, CheckCircle2, FileText } from 'lucide-react';

export default function SampleDatasheetModal({ productTitle = 'Panel Specification', onClose }) {
  const [form, setForm] = useState({
    name: '',
    organisation: '',
    email: '',
    requestType: 'Technical Datasheet & Specification',
    applicationScope: ''
  });
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [reference, setReference] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('submitting');
    setError('');
    try {
      const res = await fetch('/api/document-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          documentTitle: `${productTitle} — ${form.requestType}`,
          documentCategory: form.requestType,
          name: form.name,
          organisation: form.organisation,
          email: form.email,
          applicationScope: form.applicationScope || `Request for ${productTitle}`,
          testMode: true
        })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus('error');
        setError(
          (Array.isArray(data.errors) && data.errors.join(' ')) ||
            'Please verify your name and email address.'
        );
        return;
      }
      setStatus('success');
      setReference(data.reference || '');
    } catch (_) {
      setStatus('error');
      setError('Unable to submit request right now. Please try again.');
    }
  }

  return (
    <div
      className="product-modal-backdrop"
      style={{ alignItems: 'center', justifyContent: 'center', padding: '1rem' }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Request datasheet or sample for ${productTitle}`}
    >
      <div
        className="arch-card mapp-modal-sheet"
        style={{ width: 'min(520px, 100%)', maxHeight: '92vh', overflowY: 'auto' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '1rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid var(--ivory-200)',
            marginBottom: '1.25rem'
          }}
        >
          <div>
            <span className="mono-label" style={{ color: 'var(--gold-600)' }}>
              Technical Resource &amp; Sample Desk
            </span>
            <h3 className="font-serif" style={{ fontSize: '1.45rem', margin: '0.25rem 0 0' }}>
              {productTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            style={{
              width: 44,
              height: 44,
              flexShrink: 0,
              background: 'var(--ivory-50)',
              border: '1px solid var(--ivory-200)',
              borderRadius: 999,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <X size={18} />
          </button>
        </div>

        {status === 'success' ? (
          <div className="form-success-box">
            <CheckCircle2 size={24} color="#0E3827" style={{ marginBottom: 8 }} />
            <h4 className="font-serif" style={{ fontSize: '1.3rem', margin: '0 0 0.4rem' }}>
              Request Recorded
            </h4>
            <p style={{ margin: '0 0 0.75rem', fontSize: '0.9rem' }}>
              Our Product &amp; Specification Desk will review your application scope and share the
              verified documentation or sample dispatch details to your email.
            </p>
            {reference && (
              <p className="mono-label" style={{ color: 'var(--forest-900)', margin: '0 0 1rem' }}>
                Tracking ID: {reference}
              </p>
            )}
            <button type="button" onClick={onClose} className="btn btn-primary btn-sm">
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
            <div className="form-field">
              <label className="form-label">Request Type *</label>
              <select
                className="form-select"
                value={form.requestType}
                onChange={(e) => setForm((p) => ({ ...p, requestType: e.target.value }))}
              >
                <option value="Technical Datasheet & Specification">
                  Technical Datasheet &amp; Specification
                </option>
                <option value="Material Swatch / Sample Evaluation">
                  Material Swatch / Sample Evaluation
                </option>
                <option value="Brand Brochure & Catalogue">Brand Brochure &amp; Catalogue</option>
              </select>
            </div>

            <div className="form-grid">
              <div className="form-field">
                <label className="form-label">Your Name *</label>
                <input
                  type="text"
                  autoComplete="name"
                  required
                  className="form-input"
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder="Full name"
                />
              </div>
              <div className="form-field">
                <label className="form-label">Company / Studio *</label>
                <input
                  type="text"
                  autoComplete="organization"
                  required
                  className="form-input"
                  value={form.organisation}
                  onChange={(e) => setForm((p) => ({ ...p, organisation: e.target.value }))}
                  placeholder="Firm or company"
                />
              </div>
            </div>

            <div className="form-field">
              <label className="form-label">Work Email *</label>
              <input
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                className="form-input"
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                placeholder="name@company.com"
              />
            </div>

            <div className="form-field">
              <label className="form-label">Application Scope / Thickness Interest *</label>
              <textarea
                required
                minLength={8}
                className="form-textarea"
                style={{ minHeight: 84 }}
                value={form.applicationScope}
                onChange={(e) => setForm((p) => ({ ...p, applicationScope: e.target.value }))}
                placeholder="e.g., 16mm & 18mm panels for modular kitchen project in Bengaluru..."
              />
            </div>

            {status === 'error' && <div className="form-error-box">{error}</div>}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="btn btn-primary"
            >
              <FileText size={15} />
              {status === 'submitting' ? 'Submitting Request…' : 'Submit Request'}

            </button>
          </form>
        )}
      </div>
    </div>
  );
}
