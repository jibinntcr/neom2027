'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, CheckCircle2, Paperclip, PhoneCall } from 'lucide-react';
import {
  PRIMARY_ENQUIRY_TYPES,
  PRODUCT_INTEREST_OPTIONS,
  normalizeCategoryParam
} from '@/lib/enquiry-config';
import { getWhatsAppHref } from '@/lib/neom-data';

const CONDITIONAL_PRODUCT_CATEGORIES = new Set([
  'Product Enquiry',
  'Dealer/Distributor',
  'Project Supply',
  'Architect/Designer',
  'Contract Manufacturing',
  'Institutional Enquiry'
]);

export default function ContactFormClient() {
  const searchParams = useSearchParams();

  const [form, setForm] = useState({
    fullName: '',
    companyName: '',
    designation: '',
    email: '',
    phone: '',
    whatsappNumber: '',
    country: 'India',
    state: '',
    city: '',
    category: 'Product Enquiry',
    productInterest: '',
    projectRequirement: '',
    message: '',
    consent: true,
    company_website_hp: ''
  });
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [reference, setReference] = useState('');

  useEffect(() => {
    const rawCat = searchParams?.get('category') || searchParams?.get('type') || '';
    const rawProduct = searchParams?.get('product') || searchParams?.get('brand') || '';
    const normalizedCat = normalizeCategoryParam(rawCat);
    setForm((prev) => ({
      ...prev,
      ...(normalizedCat ? { category: normalizedCat } : {}),
      ...(rawProduct ? { productInterest: rawProduct } : {})
    }));
  }, [searchParams]);

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const showProductField = CONDITIONAL_PRODUCT_CATEGORIES.has(form.category);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('submitting');
    setError('');

    try {
      const fd = new FormData();
      fd.append('fullName', form.fullName);
      fd.append('companyName', form.companyName);
      fd.append('email', form.email);
      fd.append('phone', form.phone);
      fd.append('category', form.category);
      fd.append(
        'brand',
        form.productInterest.toUpperCase().includes('STARWOOD')
          ? 'STARWOOD'
          : form.productInterest.toLowerCase().includes('packing')
            ? 'NEOM Packing Grade Plywood'
            : 'General NEOM Panels Enquiry'
      );
      fd.append('applicationProduct', form.productInterest || form.category);
      fd.append(
        'destination',
        [form.city, form.state, form.country].filter(Boolean).join(', ')
      );
      fd.append('preferredContactMethod', 'Email');
      fd.append('marketingConsent', String(form.consent));
      fd.append('company_website_hp', form.company_website_hp);

      const composedDescription = [
        form.designation ? `Designation: ${form.designation}` : null,
        form.whatsappNumber ? `WhatsApp: ${form.whatsappNumber}` : null,
        form.productInterest ? `Product/Grade Interest: ${form.productInterest}` : null,
        form.projectRequirement ? `Project/Business Requirement: ${form.projectRequirement}` : null,
        `Message: ${form.message}`
      ]
        .filter(Boolean)
        .join(' | ');

      fd.append('requirementDescription', composedDescription);

      if (file) {
        fd.append('attachment', file);
      }

      const res = await fetch('/api/enquiries', {
        method: 'POST',
        body: fd
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setStatus('error');
        setError(
          (Array.isArray(data.errors) && data.errors.join(' ')) ||
            data.error ||
            'Please verify your details and try again.'
        );
        return;
      }

      setStatus('success');
      setReference(data.reference || '');
    } catch (_) {
      setStatus('error');
      setError('Unable to submit your enquiry right now. Please try again or reach us on WhatsApp.');
    }
  }

  if (status === 'success') {
    return (
      <div className="form-success-box">
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.9rem' }}>
          <CheckCircle2 size={26} color="#103F2C" style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <h2 className="font-serif" style={{ fontSize: '1.65rem', marginBottom: '0.5rem' }}>
              Thank you for contacting NEOM Panels.
            </h2>
            <p style={{ margin: '0 0 0.85rem', fontSize: '0.98rem', color: 'var(--charcoal-800)' }}>
              Your enquiry has been received. Our team will review the details and connect with you
              regarding your requirement.
            </p>
            {reference && (
              <p className="mono-label" style={{ color: 'var(--forest-900)', margin: '0 0 1.25rem' }}>
                Enquiry Reference ID: {reference}
              </p>
            )}
            <div className="btn-group">
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => {
                  setStatus('idle');
                  setForm((prev) => ({ ...prev, message: '', projectRequirement: '' }));
                  setFile(null);
                }}
              >
                Submit Another Enquiry
              </button>
              <a
                href={getWhatsAppHref('general')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <PhoneCall size={14} /> Continue on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="arch-card" style={{ display: 'grid', gap: '1.35rem' }}>
      {/* Honeypot anti-spam */}
      <input
        type="text"
        name="company_website_hp"
        value={form.company_website_hp}
        onChange={(e) => update('company_website_hp', e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        style={{ position: 'absolute', left: '-9999px' }}
        aria-hidden="true"
      />

      <div>
        <span className="mono-label" style={{ color: 'var(--gold-600)' }}>
          Structured Business Enquiry
        </span>
        <h2 className="font-serif" style={{ fontSize: '1.75rem', margin: '0.35rem 0 0' }}>
          Tell Us About Your Requirement
        </h2>
      </div>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="contact-fullName" className="form-label">Full Name *</label>
          <input
            id="contact-fullName"
            type="text"
            required
            className="form-input"
            value={form.fullName}
            onChange={(e) => update('fullName', e.target.value)}
            placeholder="Your full name"
          />
        </div>

        <div className="form-field">
          <label htmlFor="contact-companyName" className="form-label">Company Name (Optional)</label>
          <input
            id="contact-companyName"
            type="text"
            className="form-input"
            value={form.companyName}
            onChange={(e) => update('companyName', e.target.value)}
            placeholder="Company / studio / organisation"
          />
        </div>

        <div className="form-field">
          <label htmlFor="contact-designation" className="form-label">Designation (Optional)</label>
          <input
            id="contact-designation"
            type="text"
            className="form-input"
            value={form.designation}
            onChange={(e) => update('designation', e.target.value)}
            placeholder="e.g., Procurement Manager, Architect, Director"
          />
        </div>

        <div className="form-field">
          <label htmlFor="contact-category" className="form-label">Enquiry Category *</label>
          <select
            id="contact-category"
            required
            className="form-select"
            value={form.category}
            onChange={(e) => update('category', e.target.value)}
          >
            {PRIMARY_ENQUIRY_TYPES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="contact-email" className="form-label">Email *</label>
          <input
            id="contact-email"
            type="email"
            required
            className="form-input"
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            placeholder="name@company.com"
          />
        </div>

        <div className="form-field">
          <label htmlFor="contact-phone" className="form-label">Phone *</label>
          <input
            id="contact-phone"
            type="tel"
            required
            className="form-input"
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            placeholder="+91 XXXXX XXXXX"
          />
        </div>

        <div className="form-field">
          <label htmlFor="contact-whatsapp" className="form-label">WhatsApp Number (Optional)</label>
          <input
            id="contact-whatsapp"
            type="tel"
            className="form-input"
            value={form.whatsappNumber}
            onChange={(e) => update('whatsappNumber', e.target.value)}
            placeholder="If different from phone"
          />
        </div>

        <div className="form-field">
          <label htmlFor="contact-country" className="form-label">Country</label>
          <input
            id="contact-country"
            type="text"
            className="form-input"
            value={form.country}
            onChange={(e) => update('country', e.target.value)}
            placeholder="India"
          />
        </div>

        <div className="form-field">
          <label htmlFor="contact-state" className="form-label">State / Region</label>
          <input
            id="contact-state"
            type="text"
            className="form-input"
            value={form.state}
            onChange={(e) => update('state', e.target.value)}
            placeholder="State or Emirate"
          />
        </div>

        <div className="form-field">
          <label htmlFor="contact-city" className="form-label">City</label>
          <input
            id="contact-city"
            type="text"
            className="form-input"
            value={form.city}
            onChange={(e) => update('city', e.target.value)}
            placeholder="City"
          />
        </div>

        {showProductField && (
          <div className="form-field form-field-full">
            <label htmlFor="contact-productInterest" className="form-label">
              Product / Grade Interest
            </label>
            <select
              id="contact-productInterest"
              className="form-select"
              value={
                PRODUCT_INTEREST_OPTIONS.includes(form.productInterest)
                  ? form.productInterest
                  : ''
              }
              onChange={(e) => update('productInterest', e.target.value)}
            >
              <option value="">Select product or panel category (optional)</option>
              {PRODUCT_INTEREST_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
        )}

        <div className="form-field form-field-full">
          <label htmlFor="contact-projectReq" className="form-label">
            Project / Business Requirement Summary
          </label>
          <input
            id="contact-projectReq"
            type="text"
            className="form-input"
            value={form.projectRequirement}
            onChange={(e) => update('projectRequirement', e.target.value)}
            placeholder="e.g., Estimated sheet volume, thicknesses, timeline or market coverage"
          />
        </div>

        <div className="form-field form-field-full">
          <label htmlFor="contact-message" className="form-label">Message *</label>
          <textarea
            id="contact-message"
            required
            minLength={10}
            className="form-textarea"
            value={form.message}
            onChange={(e) => update('message', e.target.value)}
            placeholder="Share your panel requirement, application details, or partnership proposal."
          />
        </div>

        <div className="form-field form-field-full">
          <label htmlFor="contact-file" className="form-label">
            Supporting Attachment (Optional — PDF, JPG, PNG up to 10MB)
          </label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <label
              htmlFor="contact-file"
              className="btn btn-outline btn-sm"
              style={{ cursor: 'pointer' }}
            >
              <Paperclip size={14} />
              {file ? file.name : 'Attach BOQ / Specification Sheet'}
            </label>
            <input
              id="contact-file"
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              style={{ display: 'none' }}
            />
            {file && (
              <button
                type="button"
                onClick={() => setFile(null)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--charcoal-600)',
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                  textDecoration: 'underline'
                }}
              >
                Remove file
              </button>
            )}
          </div>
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
          I consent to NEOM Panels Pvt. Ltd. processing my enquiry details to respond to my
          request, in accordance with the Privacy Policy.
        </span>
      </label>

      {status === 'error' && <div className="form-error-box">{error}</div>}

      <div className="btn-group">
        <button type="submit" disabled={status === 'submitting'} className="btn btn-primary">
          {status === 'submitting' ? 'Submitting Enquiry…' : 'Submit Enquiry'}
          <ArrowRight size={16} />
        </button>
        <a
          href={getWhatsAppHref('general')}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline"
        >
          <PhoneCall size={15} />
          WhatsApp Direct
        </a>
      </div>
    </form>
  );
}
