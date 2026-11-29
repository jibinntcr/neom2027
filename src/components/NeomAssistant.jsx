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
  Sparkles
} from 'lucide-react';
import { getWhatsAppHref } from '@/lib/neom-data';

const INITIAL_GREETING = {
  id: 'welcome',
  role: 'assistant',
  category: 'NEOM Assistant',
  text: "Hello! Welcome to NEOM Panels. I'm the NEOM Assistant. I can help you explore our products, understand engineered wood panel materials, learn about our manufacturing capabilities, discuss a project requirement or connect with our team. What are you looking for today?",
  followUps: [
    'Explore NEOM Panels',
    'Explore Panel Products',
    'Find the Right Material',
    'Packing Grade Plywood Enquiry',
    'Manufacturing & Contract Manufacturing',
    'Become a Dealer',
    'Project Supply',
    'Architect & Designer Support',
    'Talk to Our Team'
  ]
};

export default function NeomAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([INITIAL_GREETING]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem('neom_assistant_history');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed);
        }
      }
    } catch (_) {
      // ignore storage errors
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
  }, [messages, open]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  async function sendPrompt(text) {
    const clean = String(text || '').trim();
    if (!clean || loading) return;

    const userMsg = { id: `u-${Date.now()}`, role: 'user', text: clean };
    setMessages((prev) => [...prev, userMsg]);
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
        setMessages((prev) => [
          ...prev,
          { id: `a-${Date.now()}`, ...data.reply }
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            role: 'assistant',
            category: 'NEOM Assistant',
            text: 'I could not process that right now. Please connect directly with our team via Contact or WhatsApp.',
            cta: { label: 'Open Contact Page', href: '/contact' },
            whatsapp: { label: 'WhatsApp NEOM Panels', href: getWhatsAppHref('general') }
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
          text: 'Connection interrupted. You can reach our team directly through the Contact page or WhatsApp.',
          cta: { label: 'Open Contact Page', href: '/contact' },
          whatsapp: { label: 'WhatsApp NEOM Panels', href: getWhatsAppHref('general') }
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleClear() {
    setMessages([INITIAL_GREETING]);
    try {
      sessionStorage.removeItem('neom_assistant_history');
    } catch (_) {
      // ignore
    }
  }

  return (
    <>
      {open && (
        <aside
          className="assistant-drawer"
          role="dialog"
          aria-label="NEOM Assistant"
        >
          {/* Header */}
          <div
            style={{
              backgroundColor: 'var(--forest-950)',
              color: 'var(--white)',
              padding: '1rem 1.2rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid rgba(199,168,111,0.3)'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Sparkles size={16} color="#C7A86F" />
                <strong style={{ fontSize: '0.92rem', letterSpacing: '0.06em' }}>
                  NEOM ASSISTANT
                </strong>
              </div>
              <div
                style={{
                  fontSize: '0.74rem',
                  color: 'rgba(250,248,244,0.72)',
                  marginTop: '0.15rem'
                }}
              >
                Materials, Products &amp; Partnership Guide
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <button
                type="button"
                onClick={handleClear}
                title="Clear conversation"
                aria-label="Clear conversation"
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.16)',
                  color: 'var(--white)',
                  width: 32,
                  height: 32,
                  borderRadius: '4px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <RotateCcw size={14} />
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
                  width: 32,
                  height: 32,
                  borderRadius: '4px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: '1.1rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.95rem',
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
                    style={{
                      fontSize: '0.66rem',
                      color: 'var(--gold-600)',
                      marginBottom: '0.28rem'
                    }}
                  >
                    {msg.category}
                  </div>
                )}

                <div
                  style={{
                    padding: '0.85rem 1rem',
                    borderRadius: '4px',
                    fontSize: '0.88rem',
                    lineHeight: 1.58,
                    whiteSpace: 'pre-line',
                    backgroundColor:
                      msg.role === 'user' ? 'var(--forest-900)' : 'var(--white)',
                    color:
                      msg.role === 'user' ? 'var(--white)' : 'var(--charcoal-900)',
                    border:
                      msg.role === 'user'
                        ? '1px solid var(--forest-900)'
                        : '1px solid var(--ivory-200)'
                  }}
                >
                  {msg.text}
                </div>

                {(msg.cta || msg.whatsapp) && (
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '0.5rem',
                      marginTop: '0.55rem'
                    }}
                  >
                    {msg.cta && (
                      <Link
                        href={msg.cta.href}
                        onClick={() => setOpen(false)}
                        className="btn btn-primary btn-sm"
                        style={{ fontSize: '0.78rem', padding: '0.48rem 0.85rem' }}
                      >
                        {msg.cta.label}
                        <ArrowUpRight size={13} />
                      </Link>
                    )}
                    {msg.whatsapp && (
                      <a
                        href={msg.whatsapp.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline btn-sm"
                        style={{ fontSize: '0.78rem', padding: '0.48rem 0.85rem' }}
                      >
                        <PhoneCall size={13} />
                        {msg.whatsapp.label}
                      </a>
                    )}
                  </div>
                )}

                {msg.followUps && msg.followUps.length > 0 && (
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '0.4rem',
                      marginTop: '0.65rem'
                    }}
                  >
                    {msg.followUps.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => sendPrompt(prompt)}
                        style={{
                          fontSize: '0.76rem',
                          padding: '0.35rem 0.65rem',
                          backgroundColor: 'var(--white)',
                          border: '1px solid var(--ivory-300)',
                          color: 'var(--forest-900)',
                          borderRadius: '2px',
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div
                style={{
                  fontSize: '0.82rem',
                  color: 'var(--charcoal-600)',
                  fontStyle: 'italic'
                }}
              >
                NEOM Assistant is preparing a response…
              </div>
            )}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendPrompt(input);
            }}
            style={{
              padding: '0.85rem',
              backgroundColor: 'var(--white)',
              borderTop: '1px solid var(--ivory-200)'
            }}
          >
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about products, materials, dealers, projects..."
                aria-label="Ask NEOM Assistant"
                className="form-input"
                style={{ padding: '0.65rem 0.8rem', fontSize: '0.86rem' }}
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="btn btn-primary btn-sm"
                aria-label="Send message"
                style={{ padding: '0.65rem 0.9rem' }}
              >
                <Send size={15} />
              </button>
            </div>
            <p
              style={{
                margin: '0.45rem 0 0',
                fontSize: '0.7rem',
                color: 'var(--charcoal-400)',
                lineHeight: 1.4
              }}
            >
              Provides general material guidance &amp; approved NEOM info. Commercial quotes and
              technical specifications are confirmed directly by our team.{' '}
              <Link href="/privacy" style={{ textDecoration: 'underline' }}>
                Privacy Policy
              </Link>
            </p>
          </form>
        </aside>
      )}

      {/* Floating Controls (WhatsApp + NEOM Assistant) */}
      <div className="floating-controls">
        <a
          href={getWhatsAppHref('general')}
          target="_blank"
          rel="noopener noreferrer"
          className="fab-whatsapp"
          aria-label="Chat with NEOM Panels on WhatsApp"
        >
          <PhoneCall size={17} />
          <span className="fab-label-mobile-hide">WhatsApp</span>
        </a>

        <button
          type="button"
          className="fab-assistant"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Open NEOM Assistant"
        >
          {open ? <X size={18} /> : <MessageSquare size={18} />}
          <span>{open ? 'Close' : 'NEOM Assistant'}</span>
        </button>
      </div>
    </>
  );
}
