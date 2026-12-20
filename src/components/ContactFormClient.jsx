'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  CheckCircle2,
  Paperclip,
  PhoneCall,
  Search,
  AlertCircle
} from 'lucide-react';
import {
  PRIMARY_ENQUIRY_TYPES,
  PRODUCT_INTEREST_OPTIONS,
  normalizeCategoryParam
} from '@/lib/enquiry-config';
import { getWhatsAppHref, getProductWhatsAppHref } from '@/lib/neom-data';
import { WhatsAppIcon } from '@/components/BrandIcons';

const CONDITIONAL_PRODUCT_CATEGORIES = new Set([
  'Product Enquiry',
  'Dealer/Distributor',
  'Project Supply',
  'Architect/Designer',
  'Contract Manufacturing',
  'Institutional Enquiry',
  'Manufacturing Partnership'
]);

export default function ContactFormClient() {
  const searchParams = useSearchParams();
  const statusRef = useRef(null);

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
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'error' | 'success'
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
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

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const showProductField = CONDITIONAL_PRODUCT_CATEGORIES.has(form.category);

  function validateClient() {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = 'Please enter your name.';
    if (!form.email.trim() || !form.email.includes('@')) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 7) {
      errs.phone = 'Please enter a valid contact phone number.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      errs.message = 'Please include at least a brief note (10+ characters) on your requirement.';
    }
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validateClient();
    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      setStatus('error');
      setError('Please review the highlighted fields below—your entered details have been kept.');
      return;
    }

    setStatus('submitting');
    setError('');
    setFieldErrors({});

    try {
      const fd = new FormData();
      fd.append('fullName', form.fullName);
      fd.append('companyName', form.companyName);
      fd.append('email', form.email);
      fd.append('phone', form.phone);
      fd.append('category', form.category);
      fd.append(
        'brand',
        form.productInterest.toUpperCase().includes('ZEN WOOD')
          ? 'ZEN WOOD ULTRA'
          : form.productInterest.toUpperCase().includes('STARWOOD')
            ? 'STARWOOD'
            : form.productInterest.toLowerCase().includes('particle')
              ? 'NEOM Pre-Laminated Particle Board'
              : form.productInterest.toLowerCase().includes('shuttering')
                ? 'NEOM Film Face Shuttering Plywood'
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
      if (searchParams?.get('test') === '1') {
        fd.append('testMode', 'true');
      }

      const composedDescription = [
        form.designation ? `Designation: ${form.designation}` : null,
        form.whatsappNumber ? `WhatsApp: ${form.whatsappNumber}` : null,
        form.productInterest ? `Product/Grade Interest: ${form.productInterest}` : null,
        form.projectRequirement ? `Quantity/Schedule: ${form.projectRequirement}` : null,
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
            'Please verify your details and try again. Your entered information is preserved.'
        );
        return;
      }

      setStatus('success');
      setReference(data.reference || '');
      setTimeout(() => {
        statusRef.current?.focus();
      }, 50);
    } catch (_) {
      setStatus('error');
      setError('Unable to submit your enquiry right now. Your inputs remain saved—please try again or contact us on WhatsApp.');
    }
  }

  if (status === 'success') {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="form-success-box"
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.9rem' }}>
          <CheckCircle2 size={26} color="#10372B" style={{ flexShrink: 0, marginTop: 2 }} />
          <div style={{ flex: 1 }}>
            <span className="mono-label" style={{ color: 'var(--neom-color-forest)' }}>
              Enquiry Confirmed · {form.category}
            </span>
            <h2 style={{ fontSize: '1.55rem', margin: '0.25rem 0 0.5rem' }}>
              Thank you, {form.fullName}. Your requirement has been logged.
            </h2>
            <p style={{ margin: '0 0 1rem', fontSize: '0.96rem', color: 'var(--neom-color-ink)' }}>
              Our commercial desk will review your details
              {form.productInterest ? ` for ${form.productInterest}` : ''} and respond via email or
              phone.
            </p>

            {reference && (
              <div
                style={{
                  background: 'var(--neom-color-white)',
                  border: '1px solid var(--neom-color-rule-graphite)',
                  padding: '0.85rem 1rem',
                  borderRadius: 3,
                  marginBottom: '1.25rem',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem'
                }}
              >
                <div>
                  <span className="mono-label" style={{ display: 'block', fontSize: '0.7rem' }}>
                    Enquiry Reference ID
                  </span>
                  <strong style={{ fontSize: '1.08rem', fontVariantNumeric: 'tabular-nums' }}>
                    {reference}
                  </strong>
                </div>
                <Link
                  href={`/track-enquiry?ref=${encodeURIComponent(reference)}`}
                  className="btn btn-primary btn-sm"
                >
                  <Search size={14} />
                  Track This Enquiry
                </Link>
              </div>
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
                href={
                  form.productInterest
                    ? getProductWhatsAppHref(form.productInterest)
                    : getWhatsAppHref('general')
                }
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="btn btn-outline btn-sm mapp-wa-logo-btn"
              >
                <WhatsAppIcon size={18} />
                <span className="mapp-hide-mobile">WhatsApp Desk</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="arch-card" style={{ display: 'grid', gap: '1.25rem' }}>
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

      {/* Active Enquiry Context Summary Banner */}
      <div
        style={{
          background: 'var(--neom-color-paper)',
          border: '1px solid var(--neom-color-rule-graphite)',
          borderLeft: '3px solid var(--neom-color-forest)',
          padding: '0.85rem 1rem',
          borderRadius: 3,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.5rem'
        }}
      >
        <div>
          <span className="mono-label" style={{ color: 'var(--neom-color-forest)', display: 'block', fontSize: '0.7rem' }}>
            Selected Enquiry Context
          </span>
          <strong style={{ fontSize: '0.98rem', color: 'var(--neom-color-ink)' }}>
            {form.category}
            {form.productInterest ? ` · ${form.productInterest}` : ' · General Panel Selection'}
          </strong>
        </div>
        <span style={{ fontSize: '0.8rem', color: 'var(--neom-color-text-secondary)' }}>
          Fields marked * are required
        </span>
      </div>

      {status === 'error' && error && (
        <div role="alert" className="form-error-box" style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
          <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <span>{error}</span>
        </div>
      )}

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="contact-category" className="form-label">Enquiry Type *</label>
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

        {showProductField && (
          <div className="form-field">
            <label htmlFor="contact-product" className="form-label">Product / Grade / Scope</label>
            <input
              id="contact-product"
              type="text"
              list="neom-product-interest-list"
              className="form-input"
              value={form.productInterest}
              onChange={(e) => update('productInterest', e.target.value)}
              placeholder="Select or type product / grade"
            />
            <datalist id="neom-product-interest-list">
              {PRODUCT_INTEREST_OPTIONS.map((opt) => (
                <option key={opt} value={opt} />
              ))}
            </datalist>
          </div>
        )}

        <div className="form-field">
          <label htmlFor="contact-fullName" className="form-label">Full Name *</label>
          <input
            id="contact-fullName"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(fieldErrors.fullName)}
            className="form-input"
            style={fieldErrors.fullName ? { borderColor: 'var(--neom-color-status-error)' } : undefined}
            value={form.fullName}
            onChange={(e) => update('fullName', e.target.value)}
            placeholder="Your full name"
          />
          {fieldErrors.fullName && (
            <span style={{ fontSize: '0.8rem', color: 'var(--neom-color-status-error)' }}>
              {fieldErrors.fullName}
            </span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="contact-companyName" className="form-label">Company / Studio / Workshop</label>
          <input
            id="contact-companyName"
            type="text"
            autoComplete="organization"
            className="form-input"
            value={form.companyName}
            onChange={(e) => update('companyName', e.target.value)}
            placeholder="Organisation name"
          />
        </div>

        <div className="form-field">
          <label htmlFor="contact-email" className="form-label">Email *</label>
          <input
            id="contact-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(fieldErrors.email)}
            className="form-input"
            style={fieldErrors.email ? { borderColor: 'var(--neom-color-status-error)' } : undefined}
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            placeholder="name@company.com"
          />
          {fieldErrors.email && (
            <span style={{ fontSize: '0.8rem', color: 'var(--neom-color-status-error)' }}>
              {fieldErrors.email}
            </span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="contact-phone" className="form-label">Phone *</label>
          <input
            id="contact-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            aria-invalid={Boolean(fieldErrors.phone)}
            className="form-input"
            style={fieldErrors.phone ? { borderColor: 'var(--neom-color-status-error)' } : undefined}
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            placeholder="+91 XXXXX XXXXX"
          />
          {fieldErrors.phone && (
            <span style={{ fontSize: '0.8rem', color: 'var(--neom-color-status-error)' }}>
              {fieldErrors.phone}
            </span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="contact-city" className="form-label">Destination City &amp; State</label>
          <input
            id="contact-city"
            type="text"
            className="form-input"
            value={form.city}
            onChange={(e) => update('city', e.target.value)}
            placeholder="e.g., Kochi, Kerala / Bengaluru"
          />
        </div>

        <div className="form-field">
          <label htmlFor="contact-schedule" className="form-label">Nominal Thickness, Quantity &amp; Schedule</label>
          <input
            id="contact-schedule"
            type="text"
            className="form-input"
            value={form.projectRequirement}
            onChange={(e) => update('projectRequirement', e.target.value)}
            placeholder="e.g., 18 mm · 240 sheets · Phased delivery"
          />
        </div>

        <div className="form-field form-field-full">
          <label htmlFor="contact-message" className="form-label">Application &amp; Requirement Details *</label>
          <textarea
            id="contact-message"
            required
            aria-invalid={Boolean(fieldErrors.message)}
            className="form-textarea"
            style={fieldErrors.message ? { borderColor: 'var(--neom-color-status-error)' } : undefined}
            value={form.message}
            onChange={(e) => update('message', e.target.value)}
            placeholder="Describe intended application (furniture carcasses, modular joinery, packing crates, project BOQ), exposure conditions or questions…"
          />
          {fieldErrors.message && (
            <span style={{ fontSize: '0.8rem', color: 'var(--neom-color-status-error)' }}>
              {fieldErrors.message}
            </span>
          )}
        </div>

        <div className="form-field form-field-full">
          <label htmlFor="contact-file" className="form-label">
            Attach Specification Schedule or BOQ (Optional — PDF, DOCX, XLSX, JPG, PNG up to 5 MB)
          </label>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.65rem 0.85rem',
              background: 'var(--neom-color-paper)',
              border: '1px dashed var(--neom-color-border-input)',
              borderRadius: 3
            }}
          >
            <Paperclip size={16} color="#536158" />
            <input
              id="contact-file"
              type="file"
              accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.jpg,.jpeg,.png"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              style={{ fontSize: '0.88rem', width: '100%' }}
            />
          </div>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          paddingTop: '0.5rem',
          borderTop: '1px solid var(--neom-color-rule-subtle)'
        }}
      >
        <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--neom-color-text-secondary)' }}>
          Product availability and delivery schedules are confirmed per verified requirement.
        </p>

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="btn btn-primary"
        >
          {status === 'submitting' ? 'Submitting Enquiry…' : 'Submit Requirement & Request Quote'}

        </button>
      </div>
    </form>
  );
}
