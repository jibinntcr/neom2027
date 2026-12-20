'use client';

import { useState } from 'react';
import { CheckCircle2, PhoneCall } from 'lucide-react';
import { getWhatsAppHref } from '@/lib/neom-data';
import { WhatsAppIcon } from '@/components/BrandIcons';
import { PRODUCT_INTEREST_OPTIONS } from '@/lib/enquiry-config';

export default function DealerEnquiryFormClient() {
  const [form, setForm] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    city: '',
    state: '',
    currentBusiness: '',
    existingNetwork: '',
    productInterest: 'STARWOOD SELECT',
    expectedCoverage: '',
    message: '',
    consent: true,
    website: ''
  });

  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [reference, setReference] = useState('');

  const update = (key, val) => setForm((prev) => ({ ...prev, [key]: val }));

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('submitting');
    setError('');

    try {
      const description = [
        `Dealer / Distributor Application`,
        `Current Business: ${form.currentBusiness || 'Not specified'}`,
        `Existing Distribution Network: ${form.existingNetwork || 'Not specified'}`,
        `Product Interest: ${form.productInterest || 'General'}`,
        `Expected Market Coverage: ${form.expectedCoverage || 'Not specified'}`,
        `Message: ${form.message}`
      ].join(' | ');

      const payload = {
        category: 'Dealer/Distributor',
        brand: form.productInterest.includes('STARWOOD')
          ? 'STARWOOD'
          : form.productInterest.includes('Packing')
            ? 'NEOM Packing Grade Plywood'
            : 'General NEOM Panels Enquiry',
        applicationProduct: form.productInterest,
        destination: [form.city, form.state].filter(Boolean).join(', '),
        territory: form.expectedCoverage || [form.city, form.state].filter(Boolean).join(', '),
        description,
        name: form.name,
        organisation: form.company,
        buyerProfile: 'Dealers & Distributors',
        email: form.email,
        phone: form.phone,
        preferredContactMethod: 'Phone',
        privacyConsent: form.consent,
        marketingConsent: form.consent,
        honeypot: form.website,
        sourcePage: '/partnerships#dealer-enquiry'
      };

      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus('error');
        setError(
          (Array.isArray(data.errors) && data.errors.join(' ')) ||
            data.error ||
            'Please verify all required fields and try again.'
        );
        return;
      }

      setStatus('success');
      setReference(data.reference || '');
    } catch (_) {
      setStatus('error');
      setError('Unable to submit your enquiry right now. Please try again or use WhatsApp.');
    }
  }

  if (status === 'success') {
    return (
      <div className="form-success-box">
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
          <CheckCircle2 size={24} color="#103F2C" style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <h3 className="font-serif" style={{ fontSize: '1.5rem', marginBottom: '0.4rem' }}>
              Thank you for contacting NEOM Panels.
            </h3>
            <p style={{ margin: '0 0 0.75rem', fontSize: '0.95rem' }}>
              Your dealer/distributor enquiry has been received. Our team will review the details
              and connect with you regarding your market and requirement.
            </p>
            {reference && (
              <p className="mono-label" style={{ color: 'var(--forest-900)', margin: '0 0 1rem' }}>
                Reference ID: {reference}
              </p>
            )}
            <a
              href={getWhatsAppHref('dealer')}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow up on WhatsApp"
              className="btn btn-outline btn-sm mapp-wa-logo-btn"
            >
              <WhatsAppIcon size={18} />
              <span className="mapp-hide-mobile">Follow Up on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="arch-card" style={{ display: 'grid', gap: '1.25rem' }}>
      <input
        type="text"
        name="website"
        value={form.website}
        onChange={(e) => update('website', e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        style={{ position: 'absolute', left: '-9999px' }}
        aria-hidden="true"
      />

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="dealer-name" className="form-label">Name *</label>
          <input
            id="dealer-name"
            type="text"
            required
            className="form-input"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            placeholder="Full name"
          />
        </div>
        <div className="form-field">
          <label htmlFor="dealer-company" className="form-label">Company *</label>
          <input
            id="dealer-company"
            type="text"
            required
            className="form-input"
            value={form.company}
            onChange={(e) => update('company', e.target.value)}
            placeholder="Business / Firm name"
          />
        </div>
        <div className="form-field">
          <label htmlFor="dealer-phone" className="form-label">Contact Number *</label>
          <input
            id="dealer-phone"
            type="tel"
            required
            className="form-input"
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            placeholder="+91 XXXXX XXXXX"
          />
        </div>
        <div className="form-field">
          <label htmlFor="dealer-email" className="form-label">Email *</label>
          <input
            id="dealer-email"
            type="email"
            required
            className="form-input"
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            placeholder="name@company.com"
          />
        </div>
        <div className="form-field">
          <label htmlFor="dealer-city" className="form-label">City *</label>
          <input
            id="dealer-city"
            type="text"
            required
            className="form-input"
            value={form.city}
            onChange={(e) => update('city', e.target.value)}
            placeholder="City"
          />
        </div>
        <div className="form-field">
          <label htmlFor="dealer-state" className="form-label">State *</label>
          <input
            id="dealer-state"
            type="text"
            required
            className="form-input"
            value={form.state}
            onChange={(e) => update('state', e.target.value)}
            placeholder="State"
          />
        </div>
        <div className="form-field">
          <label htmlFor="dealer-business" className="form-label">Current Business</label>
          <input
            id="dealer-business"
            type="text"
            className="form-input"
            value={form.currentBusiness}
            onChange={(e) => update('currentBusiness', e.target.value)}
            placeholder="e.g., Plywood & hardware trade, building materials"
          />
        </div>
        <div className="form-field">
          <label htmlFor="dealer-network" className="form-label">Existing Distribution Network</label>
          <input
            id="dealer-network"
            type="text"
            className="form-input"
            value={form.existingNetwork}
            onChange={(e) => update('existingNetwork', e.target.value)}
            placeholder="e.g., Retail counters, contractors, OEM accounts"
          />
        </div>
        <div className="form-field">
          <label htmlFor="dealer-product" className="form-label">Product Interest</label>
          <select
            id="dealer-product"
            className="form-select"
            value={form.productInterest}
            onChange={(e) => update('productInterest', e.target.value)}
          >
            {PRODUCT_INTEREST_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="dealer-coverage" className="form-label">Expected Market Coverage</label>
          <input
            id="dealer-coverage"
            type="text"
            className="form-input"
            value={form.expectedCoverage}
            onChange={(e) => update('expectedCoverage', e.target.value)}
            placeholder="Districts / region covered"
          />
        </div>
        <div className="form-field form-field-full">
          <label htmlFor="dealer-message" className="form-label">Message *</label>
          <textarea
            id="dealer-message"
            required
            className="form-textarea"
            value={form.message}
            onChange={(e) => update('message', e.target.value)}
            placeholder="Share your market context, monthly demand expectations and questions."
          />
        </div>
      </div>

      <label
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '0.55rem',
          fontSize: '0.82rem',
          color: 'var(--charcoal-600)'
        }}
      >
        <input
          type="checkbox"
          required
          checked={form.consent}
          onChange={(e) => update('consent', e.target.checked)}
          style={{ marginTop: 3 }}
        />
        <span>
          I consent to NEOM Panels Pvt. Ltd. reviewing and storing this dealer enquiry in accordance
          with the Privacy Policy.
        </span>
      </label>

      {status === 'error' && <div className="form-error-box">{error}</div>}

      <div className="btn-group">
        <button type="submit" disabled={status === 'submitting'} className="btn btn-primary">
          {status === 'submitting' ? 'Submitting…' : 'Become a Dealer/Distributor'}

        </button>
        <a
          href={getWhatsAppHref('dealer')}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message Dealer Desk on WhatsApp"
          className="btn btn-outline mapp-wa-logo-btn"
        >
          <WhatsAppIcon size={18} />
          <span className="mapp-hide-mobile">WhatsApp Dealer Desk</span>
        </a>
      </div>
    </form>
  );
}
