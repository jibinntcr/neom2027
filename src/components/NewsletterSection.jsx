'use client';

import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

const INTEREST_OPTIONS = [
  'Materials Intelligence & Research',
  'Product Updates & New Launches',
  'Dealer / Distribution Opportunities',
  'Architect & Interior Specification',
  'Manufacturing & Contract Partnerships'
];

export default function NewsletterSection({ sourcePage = '/' }) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [interest, setInterest] = useState('');
  const [consent, setConsent] = useState(true);
  const [showOptional, setShowOptional] = useState(false);
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('submitting');
    setMessage('');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          name,
          company,
          interest,
          consent,
          sourcePage
        })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus('error');
        setMessage(data.error || 'Please check your email address and try again.');
        return;
      }
      setStatus('success');
      setMessage(data.message);
      setEmail('');
      setName('');
      setCompany('');
      setInterest('');
    } catch (_) {
      setStatus('error');
      setMessage('Unable to subscribe right now. Please try again.');
    }
  }

  return (
    <section className="section section-ivory-deep section-border-top section-border-bottom">
      <div className="container">
        <div className="grid-split" style={{ alignItems: 'center' }}>
          <div>
            <span className="eyebrow">Newsletter &amp; Industry Updates</span>
            <h2 className="display-lg" style={{ marginBottom: '0.75rem' }}>
              Stay connected to material and product updates.
            </h2>
            <p className="body-muted" style={{ margin: 0 }}>
              Stay informed about engineered wood, panel materials, product developments,
              manufacturing insights, industry trends, research and business updates from NEOM
              Panels.
            </p>
          </div>

          <div className="arch-card">
            {status === 'success' ? (
              <div className="form-success-box" style={{ padding: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <CheckCircle2 size={22} color="#103F2C" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <strong style={{ display: 'block', marginBottom: '0.35rem' }}>
                      Subscription Confirmed
                    </strong>
                    <p style={{ margin: 0, fontSize: '0.92rem' }}>{message}</p>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
                <div className="form-field">
                  <label htmlFor="newsletter-email" className="form-label">
                    Work or Personal Email *
                  </label>
                  <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                    <input
                      id="newsletter-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="form-input"
                      style={{ flex: '1 1 220px' }}
                    />
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="btn btn-primary"
                    >
                      {status === 'submitting' ? 'Subscribing…' : 'Subscribe to Updates'}

                    </button>
                  </div>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => setShowOptional((v) => !v)}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: '0.4rem 0',
                      minHeight: 36,
                      display: 'inline-flex',
                      alignItems: 'center',
                      color: 'var(--forest-900)',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      textDecoration: 'underline'
                    }}
                  >
                    {showOptional
                      ? 'Hide optional profile details'
                      : '+ Add optional name, company or topic preference'}
                  </button>
                </div>

                {showOptional && (
                  <div className="form-grid" style={{ gap: '0.85rem' }}>
                    <div className="form-field">
                      <label htmlFor="newsletter-name" className="form-label">
                        Name (Optional)
                      </label>
                      <input
                        id="newsletter-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="form-input"
                      />
                    </div>
                    <div className="form-field">
                      <label htmlFor="newsletter-company" className="form-label">
                        Company (Optional)
                      </label>
                      <input
                        id="newsletter-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Organisation"
                        className="form-input"
                      />
                    </div>
                    <div className="form-field form-field-full">
                      <label htmlFor="newsletter-interest" className="form-label">
                        Industry / Professional Interest (Optional)
                      </label>
                      <select
                        id="newsletter-interest"
                        value={interest}
                        onChange={(e) => setInterest(e.target.value)}
                        className="form-select"
                      >
                        <option value="">Select primary topic interest</option>
                        {INTEREST_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                <label
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.55rem',
                    fontSize: '0.8rem',
                    color: 'var(--charcoal-600)',
                    cursor: 'pointer'
                  }}
                >
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    required
                    style={{ marginTop: 3 }}
                  />
                  <span>
                    I consent to receive Materials Intelligence, product and corporate updates from
                    NEOM Panels Pvt. Ltd. You may unsubscribe at any time.
                  </span>
                </label>

                {status === 'error' && (
                  <div className="form-error-box">{message}</div>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
