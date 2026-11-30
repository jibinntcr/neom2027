'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  MessageSquare,
  X,
  Send,
  RotateCcw,
  ArrowUpRight,
  PhoneCall,
  CheckCircle2
} from 'lucide-react';
import { COMPANY_INFO, getWhatsAppHref } from '@/lib/neom-data';
import { WhatsAppIcon } from '@/components/BrandIcons';

const INITIAL_GREETING = {
  id: 'welcome',
  role: 'assistant',
  category: 'NEOM Assistant',
  text: "Hello! Welcome to NEOM Panels. I can help you compare panel categories, understand core constructions, prepare a Project Supply enquiry or connect with our commercial desk. What are you working on?",
  followUps: [
    'Explore Panel Products',
    'Find the Right Material',
    'Packing Grade Plywood Enquiry',
    'Become a Dealer',
    'Project Supply',
    'Talk to Our Team'
  ]
};

export default function NeomAssistant() {
  const [open, setOpen] = useState(false);
  const [showNudge, setShowNudge] = useState(false);
  const [mode, setMode] = useState('chat');
  const [messages, setMessages] = useState([INITIAL_GREETING]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const [leadForm, setLeadForm] = useState({
    name: '',
    phone: '',
    email: '',
    category: 'Product Enquiry',
    note: ''
  });
  const [leadStatus, setLeadStatus] = useState('idle');
  const [leadRef, setLeadRef] = useState('');

  const scrollRef = useRef(null);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem('neom_assistant_history');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) setMessages(parsed);
      }
    } catch (_) {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem('neom_assistant_history', JSON.stringify(messages));
    } catch (_) {
      // ignore
    }
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, mode]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && open) setOpen(false);
    };
    const onOpenEvent = () => {
      setShowNudge(false);
      setOpen(true);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('open-neom-assistant', onOpenEvent);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('open-neom-assistant', onOpenEvent);
    };
  }, [open]);

  // Auto-popup friendly greeting bubble after 3.2s (once per session, never blocks WhatsApp)
  useEffect(() => {
    try {
      if (sessionStorage.getItem('neom_assistant_nudge_dismissed') === '1') return;
    } catch (_) {
      // ignore
    }
    const timer = setTimeout(() => {
      if (!open) setShowNudge(true);
    }, 3200);
    return () => clearTimeout(timer);
  }, [open]);

  const dismissNudge = () => {
    setShowNudge(false);
    try {
      sessionStorage.setItem('neom_assistant_nudge_dismissed', '1');
    } catch (_) {
      // ignore
    }
  };

  async function sendPrompt(text) {
    const clean = String(text || '').trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: 'user', text: clean }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: clean })
      });
      const data = await res.json();
      if (data.ok && data.reply) {
        setMessages((prev) => [...prev, { id: `a-${Date.now()}`, ...data.reply }]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            role: 'assistant',
            category: 'NEOM Assistant',
            text: 'Please connect directly with our team via the Quick Enquiry tab above or WhatsApp.',
            cta: { label: 'Open Contact Page', href: '/contact' }
          }
        ]);
      }
    } catch (_) {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: 'assistant',
          category: 'NEOM Assistant',
          text: 'Connection interrupted. You can leave a quick enquiry right here or reach us on WhatsApp.',
          cta: { label: 'Open Contact Page', href: '/contact' }
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  async function submitQuickLead(e) {
    e.preventDefault();
    setLeadStatus('submitting');
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: leadForm.name,
          phone: leadForm.phone,
          email: leadForm.email,
          category: leadForm.category,
          brand: 'General NEOM Panels Enquiry',
          description: `[Submitted via NEOM Assistant] ${leadForm.note || leadForm.category}`,
          preferredContactMethod: leadForm.phone ? 'Phone' : 'Email'
        })
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setLeadStatus('success');
        setLeadRef(data.reference || '');
      } else {
        setLeadStatus('error');
      }
    } catch (_) {
      setLeadStatus('error');
    }
  }

  return (
    <>
      {/* Right-Side Floating Quick-Access Dock (Collision-Free Auto-Popup Assistant + WhatsApp) */}
      <div
        className="neom-float-dock"
        role="region"
        aria-label="Quick access NEOM Assistant and WhatsApp"
      >
        <div className="neom-float-chat-row">
          {showNudge && !open && (
            <div className="neom-assistant-nudge" role="status" aria-live="polite">
              <button
                type="button"
                className="neom-assistant-nudge__close"
                onClick={dismissNudge}
                aria-label="Dismiss assistant greeting"
              >
                <X size={13} />
              </button>
              <button
                type="button"
                className="neom-assistant-nudge__body"
                onClick={() => {
                  dismissNudge();
                  setOpen(true);
                }}
              >
                <span className="neom-assistant-nudge__kicker">
                  <span className="neom-assistant-nudge__dot" aria-hidden="true" />
                  NEOM Material Assistant
                </span>
                <span className="neom-assistant-nudge__text">
                  Need help choosing the right plywood grade or thickness?
                </span>
                <span className="neom-assistant-nudge__cta">Ask a quick question →</span>
              </button>
            </div>
          )}

          <button
            type="button"
            className={`neom-float-btn neom-float-btn--chat${open ? ' is-open' : ''}`}
            onClick={() => {
              dismissNudge();
              setOpen((v) => !v);
            }}
            aria-expanded={open}
            aria-label={open ? 'Close NEOM Assistant' : 'Open NEOM Assistant'}
            title={open ? 'Close NEOM Assistant' : 'NEOM Material Assistant'}
          >
            <span className="neom-float-btn__icon">
              {open ? <X size={20} /> : <MessageSquare size={20} />}
            </span>
            <span className="neom-float-btn__label">
              {open ? 'Close Assistant' : 'NEOM Assistant'}
            </span>
          </button>
        </div>

        <a
          href={getWhatsAppHref('general')}
          target="_blank"
          rel="noopener noreferrer"
          className="neom-float-btn neom-float-btn--wa"
          aria-label={`Message NEOM Panels on WhatsApp (${COMPANY_INFO.phoneDisplay})`}
          title={`WhatsApp ${COMPANY_INFO.phoneDisplay}`}
        >
          <span className="neom-float-btn__icon">
            <WhatsAppIcon size={22} />
          </span>
          <span className="neom-float-btn__label">{COMPANY_INFO.phoneDisplay}</span>
        </a>
      </div>

      {/* Accessible On-Demand Assistant Drawer (Anchored Bottom-Right) */}
      {open && (
        <div
          className="product-modal-backdrop"
          style={{ alignItems: 'flex-end', justifyContent: 'flex-end', padding: '1rem 1.25rem 5.5rem 1rem' }}
          onClick={() => setOpen(false)}
        >
          <aside
            className="assistant-drawer"
            style={{ position: 'relative', right: 'auto', bottom: 'auto' }}
            role="dialog"
            aria-modal="true"
            aria-label="NEOM Assistant"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                backgroundColor: 'var(--neom-color-deep-green)',
                color: 'var(--neom-color-white)',
                padding: '0.85rem 1rem',
                borderBottom: '2px solid var(--neom-color-brass-accent)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <MessageSquare size={15} color="#CFA66A" />
                  <strong style={{ fontSize: '0.9rem', letterSpacing: '0.04em' }}>
                    NEOM Material Assistant
                  </strong>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <button
                    type="button"
                    onClick={() => {
                      setMessages([INITIAL_GREETING]);
                      sessionStorage.removeItem('neom_assistant_history');
                    }}
                    title="Reset conversation"
                    aria-label="Reset conversation"
                    style={{
                      background: 'rgba(255,255,255,0.08)',
                      border: '1px solid rgba(255,255,255,0.2)',
                      color: 'var(--neom-color-white)',
                      width: 32,
                      height: 32,
                      borderRadius: 3,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer'
                    }}
                  >
                    <RotateCcw size={13} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    title="Close assistant"
                    aria-label="Close assistant"
                    style={{
                      background: 'rgba(255,255,255,0.08)',
                      border: '1px solid rgba(255,255,255,0.2)',
                      color: 'var(--neom-color-white)',
                      width: 32,
                      height: 32,
                      borderRadius: 3,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer'
                    }}
                  >
                    <X size={15} />
                  </button>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.4rem', marginTop: '0.65rem' }}>
                <button
                  type="button"
                  onClick={() => setMode('chat')}
                  style={{
                    padding: '0.42rem',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    borderRadius: 3,
                    border: '1px solid rgba(255,255,255,0.22)',
                    background: mode === 'chat' ? 'var(--neom-color-forest)' : 'transparent',
                    color: 'var(--neom-color-white)',
                    cursor: 'pointer'
                  }}
                >
                  Material Guide
                </button>
                <button
                  type="button"
                  onClick={() => setMode('lead')}
                  style={{
                    padding: '0.42rem',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    borderRadius: 3,
                    border: '1px solid rgba(255,255,255,0.22)',
                    background: mode === 'lead' ? 'var(--neom-color-forest)' : 'transparent',
                    color: 'var(--neom-color-white)',
                    cursor: 'pointer'
                  }}
                >
                  Quick Callback
                </button>
              </div>
            </div>

            {mode === 'chat' ? (
              <>
                <div
                  ref={scrollRef}
                  style={{
                    flex: 1,
                    overflowY: 'auto',
                    padding: '1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.85rem',
                    backgroundColor: 'var(--neom-color-paper)'
                  }}
                >
                  {messages.map((m) => (
                    <div
                      key={m.id}
                      style={{
                        alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                        maxWidth: '88%',
                        backgroundColor:
                          m.role === 'user' ? 'var(--neom-color-forest)' : 'var(--neom-color-white)',
                        color:
                          m.role === 'user' ? 'var(--neom-color-white)' : 'var(--neom-color-ink)',
                        border:
                          m.role === 'user' ? 'none' : '1px solid var(--neom-color-rule-graphite)',
                        borderRadius: 4,
                        padding: '0.75rem 0.9rem',
                        fontSize: '0.88rem',
                        lineHeight: 1.52
                      }}
                    >
                      <p style={{ margin: 0 }}>{m.text}</p>
                      {m.cta && (
                        <Link
                          href={m.cta.href}
                          onClick={() => setOpen(false)}
                          className="text-link"
                          style={{ marginTop: '0.55rem', fontSize: '0.84rem' }}
                        >
                          {m.cta.label} <ArrowUpRight size={13} />
                        </Link>
                      )}
                      {Array.isArray(m.followUps) && m.followUps.length > 0 && (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.65rem' }}>
                          {m.followUps.map((f) => (
                            <button
                              key={f}
                              type="button"
                              onClick={() => sendPrompt(f)}
                              style={{
                                padding: '0.3rem 0.55rem',
                                fontSize: '0.76rem',
                                fontWeight: 600,
                                background: 'var(--neom-color-paper)',
                                border: '1px solid var(--neom-color-rule-graphite)',
                                borderRadius: 2,
                                color: 'var(--neom-color-ink)',
                                cursor: 'pointer'
                              }}
                            >
                              {f}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                  {loading && (
                    <div style={{ fontSize: '0.82rem', color: 'var(--neom-color-text-secondary)' }}>
                      Checking NEOM material catalogue…
                    </div>
                  )}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendPrompt(input);
                  }}
                  style={{
                    padding: '0.75rem',
                    borderTop: '1px solid var(--neom-color-rule-graphite)',
                    backgroundColor: 'var(--neom-color-white)',
                    display: 'flex',
                    gap: '0.5rem'
                  }}
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about plywood, grades or supply…"
                    aria-label="Ask NEOM Assistant"
                    className="form-input"
                    style={{ flex: 1, minHeight: 40, padding: '0.45rem 0.75rem' }}
                  />
                  <button type="submit" className="btn btn-primary btn-sm" aria-label="Send question">
                    <Send size={15} />
                  </button>
                </form>
              </>
            ) : (
              <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', background: 'var(--neom-color-paper)' }}>
                {leadStatus === 'success' ? (
                  <div className="form-success-box">
                    <CheckCircle2 size={22} color="#10372B" style={{ marginBottom: 6 }} />
                    <strong style={{ display: 'block', marginBottom: 4 }}>Enquiry Logged</strong>
                    <p style={{ margin: '0 0 8px', fontSize: '0.88rem' }}>
                      Our commercial team will reach out shortly.
                    </p>
                    {leadRef && (
                      <p className="mono-label" style={{ color: 'var(--neom-color-forest)', margin: 0 }}>
                        Ref: {leadRef}
                      </p>
                    )}
                  </div>
                ) : (
                  <form onSubmit={submitQuickLead} style={{ display: 'grid', gap: '0.75rem' }}>
                    <div>
                      <label htmlFor="assist-name" className="form-label">Name *</label>
                      <input
                        id="assist-name"
                        type="text"
                        required
                        className="form-input"
                        value={leadForm.name}
                        onChange={(e) => setLeadForm((p) => ({ ...p, name: e.target.value }))}
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="assist-phone" className="form-label">Phone *</label>
                      <input
                        id="assist-phone"
                        type="tel"
                        required
                        className="form-input"
                        value={leadForm.phone}
                        onChange={(e) => setLeadForm((p) => ({ ...p, phone: e.target.value }))}
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                    <div>
                      <label htmlFor="assist-email" className="form-label">Email (Optional)</label>
                      <input
                        id="assist-email"
                        type="email"
                        className="form-input"
                        value={leadForm.email}
                        onChange={(e) => setLeadForm((p) => ({ ...p, email: e.target.value }))}
                        placeholder="name@company.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="assist-note" className="form-label">Requirement *</label>
                      <textarea
                        id="assist-note"
                        required
                        minLength={10}
                        className="form-textarea"
                        style={{ minHeight: 84 }}
                        value={leadForm.note}
                        onChange={(e) => setLeadForm((p) => ({ ...p, note: e.target.value }))}
                        placeholder="Product, thickness, quantity or destination…"
                      />
                    </div>
                    {leadStatus === 'error' && (
                      <div className="form-error-box">Please enter a valid phone number and 10+ character note.</div>
                    )}
                    <button type="submit" disabled={leadStatus === 'submitting'} className="btn btn-primary">
                      {leadStatus === 'submitting' ? 'Submitting…' : 'Request Callback'}
                    </button>
                  </form>
                )}
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
