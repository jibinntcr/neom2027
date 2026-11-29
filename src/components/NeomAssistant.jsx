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
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { getWhatsAppHref } from '@/lib/neom-data';

const INITIAL_GREETING = {
  id: 'welcome',
  role: 'assistant',
  category: 'NEOM Assistant',
  text: "Hello! Welcome to NEOM Panels. I'm the NEOM Assistant. I can help you explore our products, understand engineered wood panel materials, learn about our manufacturing capabilities, discuss a project requirement or connect with our team. What are you looking for today?",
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
  const [mode, setMode] = useState('chat'); // 'chat' | 'lead'
  const [messages, setMessages] = useState([INITIAL_GREETING]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  // Quick in-chat enquiry state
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
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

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
      {open && (
        <aside className="assistant-drawer" role="dialog" aria-label="NEOM Assistant">
          {/* Header */}
          <div
            style={{
              backgroundColor: 'var(--forest-950)',
              color: 'var(--white)',
              padding: '0.85rem 1rem',
              borderBottom: '1px solid rgba(202,169,110,0.3)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <Sparkles size={15} color="#CAA96E" />
                <strong style={{ fontSize: '0.88rem', letterSpacing: '0.05em' }}>
                  NEOM ASSISTANT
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
                    border: '1px solid rgba(255,255,255,0.16)',
                    color: 'var(--white)',
                    width: 28,
                    height: 28,
                    borderRadius: 4,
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
                    border: '1px solid rgba(255,255,255,0.16)',
                    color: 'var(--white)',
                    width: 28,
                    height: 28,
                    borderRadius: 4,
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

            {/* Mode Switcher: Chat vs Quick Callback */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginTop: '0.7rem' }}>
              <button
                type="button"
                onClick={() => setMode('chat')}
                style={{
                  padding: '0.38rem',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  borderRadius: 4,
                  border: '1px solid rgba(255,255,255,0.18)',
                  background: mode === 'chat' ? 'var(--gold-500)' : 'rgba(255,255,255,0.06)',
                  color: mode === 'chat' ? 'var(--forest-950)' : 'var(--white)',
                  cursor: 'pointer'
                }}
              >
                AI Guide
              </button>
              <button
                type="button"
                onClick={() => setMode('lead')}
                style={{
                  padding: '0.38rem',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  borderRadius: 4,
                  border: '1px solid rgba(255,255,255,0.18)',
                  background: mode === 'lead' ? 'var(--gold-500)' : 'rgba(255,255,255,0.06)',
                  color: mode === 'lead' ? 'var(--forest-950)' : 'var(--white)',
                  cursor: 'pointer'
                }}
              >
                Quick Callback / Quote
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
                  backgroundColor: 'var(--ivory-50)'
                }}
              >
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    style={{
                      alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                      maxWidth: '90%'
                    }}
                  >
                    {msg.role === 'assistant' && msg.category && (
                      <div
                        className="mono-label"
                        style={{ fontSize: '0.64rem', color: 'var(--gold-600)', marginBottom: 3 }}
                      >
                        {msg.category}
                      </div>
                    )}
                    <div
                      style={{
                        padding: '0.78rem 0.95rem',
                        borderRadius: 6,
                        fontSize: '0.86rem',
                        lineHeight: 1.56,
                        whiteSpace: 'pre-line',
                        backgroundColor: msg.role === 'user' ? 'var(--forest-900)' : 'var(--white)',
                        color: msg.role === 'user' ? 'var(--white)' : 'var(--charcoal-900)',
                        border:
                          msg.role === 'user'
                            ? '1px solid var(--forest-900)'
                            : '1px solid var(--ivory-200)'
                      }}
                    >
                      {msg.text}
                    </div>

                    {(msg.cta || msg.whatsapp) && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
                        {msg.cta && (
                          <Link
                            href={msg.cta.href}
                            onClick={() => setOpen(false)}
                            className="btn btn-primary btn-sm"
                            style={{ fontSize: '0.75rem', padding: '0.42rem 0.75rem' }}
                          >
                            {msg.cta.label} <ArrowUpRight size={12} />
                          </Link>
                        )}
                        {msg.whatsapp && (
                          <a
                            href={msg.whatsapp.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-outline btn-sm"
                            style={{ fontSize: '0.75rem', padding: '0.42rem 0.75rem' }}
                          >
                            <PhoneCall size={12} /> {msg.whatsapp.label}
                          </a>
                        )}
                      </div>
                    )}

                    {msg.followUps && msg.followUps.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 7 }}>
                        {msg.followUps.map((p) => (
                          <button
                            key={p}
                            type="button"
                            onClick={() => sendPrompt(p)}
                            style={{
                              fontSize: '0.73rem',
                              padding: '0.3rem 0.6rem',
                              backgroundColor: 'var(--white)',
                              border: '1px solid var(--ivory-300)',
                              color: 'var(--forest-900)',
                              borderRadius: 999,
                              cursor: 'pointer'
                            }}
                          >
                            {p}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                {loading && (
                  <div style={{ fontSize: '0.8rem', color: 'var(--charcoal-600)' }}>
                    NEOM Assistant is typing…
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
                  backgroundColor: 'var(--white)',
                  borderTop: '1px solid var(--ivory-200)'
                }}
              >
                <div style={{ display: 'flex', gap: 6 }}>
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about panels, STARWOOD, dealers..."
                    aria-label="Ask NEOM Assistant"
                    className="form-input"
                    style={{ padding: '0.58rem 0.75rem', fontSize: '0.84rem' }}
                  />
                  <button
                    type="submit"
                    disabled={loading || !input.trim()}
                    className="btn btn-primary btn-sm"
                    aria-label="Send message"
                    style={{ padding: '0.58rem 0.85rem' }}
                  >
                    <Send size={14} />
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div style={{ flex: 1, overflowY: 'auto', padding: '1.15rem', background: 'var(--ivory-50)' }}>
              {leadStatus === 'success' ? (
                <div className="form-success-box" style={{ padding: '1.25rem' }}>
                  <CheckCircle2 size={22} color="#0E3827" style={{ marginBottom: 8 }} />
                  <strong style={{ display: 'block', marginBottom: 6 }}>
                    Callback Request Logged
                  </strong>
                  <p style={{ margin: '0 0 8px', fontSize: '0.86rem' }}>
                    Our team has received your details and will connect shortly.
                  </p>
                  {leadRef && (
                    <div className="mono-label" style={{ color: 'var(--forest-900)', marginBottom: 10 }}>
                      Ref: {leadRef}
                    </div>
                  )}
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => {
                      setLeadStatus('idle');
                      setLeadForm({ name: '', phone: '', email: '', category: 'Product Enquiry', note: '' });
                    }}
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={submitQuickLead} style={{ display: 'grid', gap: '0.8rem' }}>
                  <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--charcoal-700)' }}>
                    Leave your contact details and requirement—saved directly to the NEOM Panels CRM
                    with a tracking ID.
                  </p>
                  <div>
                    <label className="form-label">Full Name *</label>
                    <input
                      type="text"
                      required
                      className="form-input"
                      value={leadForm.name}
                      onChange={(e) => setLeadForm((p) => ({ ...p, name: e.target.value }))}
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="form-label">Phone / WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      className="form-input"
                      value={leadForm.phone}
                      onChange={(e) => setLeadForm((p) => ({ ...p, phone: e.target.value }))}
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                  <div>
                    <label className="form-label">Email (Optional)</label>
                    <input
                      type="email"
                      className="form-input"
                      value={leadForm.email}
                      onChange={(e) => setLeadForm((p) => ({ ...p, email: e.target.value }))}
                      placeholder="name@company.com"
                    />
                  </div>
                  <div>
                    <label className="form-label">Requirement *</label>
                    <textarea
                      required
                      minLength={10}
                      className="form-textarea"
                      style={{ minHeight: 80 }}
                      value={leadForm.note}
                      onChange={(e) => setLeadForm((p) => ({ ...p, note: e.target.value }))}
                      placeholder="Product, thickness, city or dealer interest..."
                    />
                  </div>
                  {leadStatus === 'error' && (
                    <div className="form-error-box">Please enter valid phone &amp; 10+ char note.</div>
                  )}
                  <button
                    type="submit"
                    disabled={leadStatus === 'submitting'}
                    className="btn btn-primary"
                  >
                    {leadStatus === 'submitting' ? 'Saving…' : 'Request Callback'}
                  </button>
                </form>
              )}
            </div>
          )}
        </aside>
      )}

      {/* Sleek Unified Floating Dock */}
      <div className="floating-dock">
        <a
          href={getWhatsAppHref('general')}
          target="_blank"
          rel="noopener noreferrer"
          className="dock-whatsapp-btn"
          title="Chat on WhatsApp"
          aria-label="Chat with NEOM Panels on WhatsApp"
        >
          <PhoneCall size={16} />
        </a>

        <button
          type="button"
          className="dock-assistant-btn"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Open NEOM Assistant"
        >
          {open ? <X size={15} /> : <MessageSquare size={15} color="#CAA96E" />}
          <span>{open ? 'Close' : 'Ask NEOM'}</span>
        </button>
      </div>
    </>
  );
}
