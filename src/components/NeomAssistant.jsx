'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  MessageSquare,
  X,
  Send,
  RotateCcw,
  PhoneCall,
  CheckCircle2,
  Globe,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { COMPANY_INFO, getWhatsAppHref } from '@/lib/neom-data';
import { WhatsAppIcon } from '@/components/BrandIcons';

const LANGUAGES = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'hi', label: 'हिंदी', short: 'हिंदी' },
  { code: 'ml', label: 'മലയാളം', short: 'മലയാളം' }
];

const UI_COPY = {
  en: {
    online: 'Online · Replies instantly',
    tabChat: 'Live Chat',
    tabCallback: 'Quick Callback',
    gateKicker: 'Quick Introduction',
    gateTitle: 'Chat with NEOM Panels',
    gateSub: 'Share your name and phone number to start chatting in English, Hindi, or Malayalam.',
    nameLabel: 'Your Name *',
    namePlaceholder: 'e.g. Rajesh Kumar',
    phoneLabel: 'Phone / WhatsApp Number *',
    phonePlaceholder: 'e.g. +91 98765 43210',
    startBtn: 'Start Chatting',
    startingBtn: 'Starting Chat…',
    inputPlaceholder: 'Type your question here…',
    greeting: (name) =>
      `Hi${name ? ` ${name}` : ''}! Welcome to NEOM Panels. I can help you choose the right plywood, check STARWOOD tiers, or arrange a quick quotation. What are you looking for today?`,
    followUps: ['Commercial Plywood', 'STARWOOD Tiers', 'Packing Grade Plywood', 'Get a Price Quote', 'Become a Dealer'],
    errName: 'Please enter your name to start chatting.',
    errPhone: 'Please enter a valid 10-digit phone or WhatsApp number.'
  },
  hi: {
    online: 'ऑनलाइन · तुरंत जवाब',
    tabChat: 'लाइव चैट',
    tabCallback: 'कॉल बैक',
    gateKicker: 'त्वरित परिचय',
    gateTitle: 'NEOM Panels से चैट करें',
    gateSub: 'हिंदी, English या മലയാളം में चैट शुरू करने के लिए अपना नाम और फ़ोन नंबर दर्ज करें।',
    nameLabel: 'आपका नाम *',
    namePlaceholder: 'जैसे: राजेश कुमार',
    phoneLabel: 'फ़ोन / व्हाट्सएप नंबर *',
    phonePlaceholder: 'जैसे: +91 98765 43210',
    startBtn: 'चैट शुरू करें',
    startingBtn: 'शुरू हो रहा है…',
    inputPlaceholder: 'अपना सवाल यहाँ लिखें…',
    greeting: (name) =>
      `नमस्ते${name ? ` ${name} जी` : ''}! NEOM Panels में आपका स्वागत है। आप घर के फर्नीचर, मॉड्यूलर किचन, प्रोजेक्ट सप्लाई या पैकिंग प्लाईवुड के बारे में क्या जानना चाहते हैं?`,
    followUps: ['कमर्शियल प्लाईवुड', 'STARWOOD रेंज', 'पैकिंग ग्रेड प्लाईवुड', 'रेट / कोटेशन जानें', 'डीलर बनें'],
    errName: 'कृपया चैट शुरू करने के लिए अपना नाम लिखें।',
    errPhone: 'कृपया सही 10 अंकों का फ़ोन या व्हाट्सएप नंबर दर्ज करें।'
  },
  ml: {
    online: 'ഓൺലൈൻ · ഉടൻ മറുപടി',
    tabChat: 'ലൈവ് ചാറ്റ്',
    tabCallback: 'കോൾ ബാക്ക്',
    gateKicker: 'ലളിതമായ തുടക്കം',
    gateTitle: 'NEOM Panels-മായി ചാറ്റ് ചെയ്യാം',
    gateSub: 'മലയാളം, English അല്ലെങ്കിൽ हिंदी എന്നിവയിൽ ചാറ്റ് ചെയ്യാൻ നിങ്ങളുടെ പേരും ഫോൺ നമ്പറും നൽകുക.',
    nameLabel: 'നിങ്ങളുടെ പേര് *',
    namePlaceholder: 'ഉദാ: രാജേഷ് കുമാർ',
    phoneLabel: 'ഫോൺ / വാട്സ്ആപ്പ് നമ്പർ *',
    phonePlaceholder: 'ഉദാ: +91 98765 43210',
    startBtn: 'ചാറ്റ് ആരംഭിക്കാം',
    startingBtn: 'തുടങ്ങുന്നു…',
    inputPlaceholder: 'നിങ്ങളുടെ ചോദ്യം ഇവിടെ എഴുതാം…',
    greeting: (name) =>
      `നമസ്കാരം${name ? ` ${name}` : ''}! NEOM Panels-ലേക്ക് സ്വാഗതം. ഫർണിച്ചർ, കിച്ചൺ ക്യാബിനറ്റ്, STARWOOD, അല്ലെങ്കിൽ പാക്കിംഗ് പ്ലൈവുഡ് എന്നിവയിൽ എന്തിനെക്കുറിച്ചാണ് അറിയേണ്ടത്?`,
    followUps: ['കൊമേഴ്‌സ്യൽ പ്ലൈവുഡ്', 'STARWOOD ശ്രേണി', 'പാക്കിംഗ് ഗ്രേഡ് പ്ലൈവുഡ്', 'വില / കൊട്ടേഷൻ', 'ഡീലർ ആകാൻ'],
    errName: 'ചാറ്റ് ആരംഭിക്കാൻ ദയവായി നിങ്ങളുടെ പേര് നൽകുക.',
    errPhone: 'ദയവായി ശരിയായ 10 അക്ക ഫോൺ നമ്പർ നൽകുക.'
  }
};

function makeGreeting(lang, name = '') {
  const copy = UI_COPY[lang] || UI_COPY.en;
  return {
    id: `welcome-${lang}`,
    role: 'assistant',
    category: lang === 'hi' ? 'NEOM सहायक' : lang === 'ml' ? 'NEOM അസിസ്റ്റന്റ്' : 'NEOM Assistant',
    text: copy.greeting(name),
    followUps: copy.followUps,
    time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
  };
}

export default function NeomAssistant() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState('chat');
  const [lang, setLang] = useState('en');
  const [messages, setMessages] = useState(() => [makeGreeting('en')]);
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

  // Pre-chat Name & Phone gate (required once per session before chatting)
  const [visitor, setVisitor] = useState(null);
  const [gateName, setGateName] = useState('');
  const [gatePhone, setGatePhone] = useState('');
  const [gateError, setGateError] = useState('');
  const [gateSaving, setGateSaving] = useState(false);

  const scrollRef = useRef(null);
  const copy = UI_COPY[lang] || UI_COPY.en;

  useEffect(() => {
    const onOpenAssistant = () => setOpen(true);
    window.addEventListener('neom:open-assistant', onOpenAssistant);
    return () => window.removeEventListener('neom:open-assistant', onOpenAssistant);
  }, []);

  useEffect(() => {
    try {
      const savedLang = sessionStorage.getItem('neom_assistant_lang');
      if (savedLang && ['en', 'hi', 'ml'].includes(savedLang)) {
        setLang(savedLang);
      }
      const savedVisitor = sessionStorage.getItem('neom_assistant_visitor');
      if (savedVisitor) {
        const parsedV = JSON.parse(savedVisitor);
        if (parsedV?.name && parsedV?.phone) {
          setVisitor(parsedV);
          setLeadForm((prev) => ({
            ...prev,
            name: prev.name || parsedV.name,
            phone: prev.phone || parsedV.phone
          }));
        }
      }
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
  }, [messages, open, mode, loading]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && open) setOpen(false);
    };
    const onOpenEvent = () => setOpen(true);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('open-neom-assistant', onOpenEvent);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('open-neom-assistant', onOpenEvent);
    };
  }, [open]);

  function handleLanguageSwitch(nextLang) {
    setLang(nextLang);
    try {
      sessionStorage.setItem('neom_assistant_lang', nextLang);
    } catch (_) {
      // ignore
    }
    if (visitor) {
      setMessages((prev) => {
        if (prev.length <= 1) {
          return [makeGreeting(nextLang, visitor.name)];
        }
        return [...prev, makeGreeting(nextLang, visitor.name)];
      });
    }
  }

  async function handleStartChat(e) {
    e.preventDefault();
    const cleanName = gateName.trim();
    const cleanPhone = gatePhone.trim();
    const digits = cleanPhone.replace(/\D/g, '');

    if (cleanName.length < 2) {
      setGateError(copy.errName);
      return;
    }
    if (digits.length < 10 || digits.length > 15) {
      setGateError(copy.errPhone);
      return;
    }

    setGateError('');
    setGateSaving(true);
    try {
      const res = await fetch('/api/chat-leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: cleanName, phone: cleanPhone, language: lang })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setGateError(data.error || 'Could not save your details. Please try again.');
        setGateSaving(false);
        return;
      }

      const savedVisitor = {
        name: cleanName,
        phone: cleanPhone,
        reference: data.reference || ''
      };
      setVisitor(savedVisitor);
      setLeadForm((prev) => ({
        ...prev,
        name: prev.name || cleanName,
        phone: prev.phone || cleanPhone
      }));
      try {
        sessionStorage.setItem('neom_assistant_visitor', JSON.stringify(savedVisitor));
      } catch (_) {
        // ignore
      }
      setMessages([makeGreeting(lang, cleanName)]);
    } catch (_) {
      setGateError('Connection issue. Please check your internet and try again.');
    } finally {
      setGateSaving(false);
    }
  }

  async function sendPrompt(text) {
    const clean = String(text || '').trim();
    if (!clean || loading) return;

    const nowTime = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: 'user', text: clean, time: nowTime }]);
    setInput('');
    setLoading(true);

    try {
      const [res] = await Promise.all([
        fetch('/api/assistant', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: clean,
            language: lang,
            visitorName: visitor?.name || '',
            visitorPhone: visitor?.phone || '',
            leadReference: visitor?.reference || '',
            history: messages.slice(-6).map((m) => ({ role: m.role, text: String(m.text || '').slice(0, 220) }))
          })
        }),
        new Promise((r) => setTimeout(r, 340))
      ]);
      const data = await res.json();
      const replyTime = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
      if (data.language && ['en', 'hi', 'ml'].includes(data.language) && data.language !== lang) {
        setLang(data.language);
      }
      if (data.ok && data.reply) {
        setMessages((prev) => [...prev, { id: `a-${Date.now()}`, time: replyTime, ...data.reply }]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            role: 'assistant',
            category: 'NEOM Assistant',
            time: replyTime,
            text: 'Please connect directly with our team via the Quick Callback tab above or WhatsApp.',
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
          time: nowTime,
          text: 'Connection interrupted. You can leave a quick callback right here or reach us on WhatsApp.',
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
          description: `[Submitted via NEOM Assistant (${lang.toUpperCase()})] ${leadForm.note || leadForm.category}`,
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
      {/* Right-Side Non-Intrusive Floating Quick-Access Dock */}
      <div
        className="neom-float-dock"
        role="region"
        aria-label="Quick access NEOM Assistant and WhatsApp"
      >
        <button
          type="button"
          className={`neom-float-btn neom-float-btn--chat${open ? ' is-open' : ''}`}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close NEOM Assistant' : 'Open NEOM Assistant'}
          title={open ? 'Close NEOM Assistant' : 'NEOM Material Assistant'}
        >
          <span className="neom-float-btn__icon">
            {open ? <X size={20} /> : <MessageSquare size={20} />}
            {!open && <span className="neom-float-btn__status" aria-hidden="true" />}
          </span>
          <span className="neom-float-btn__label">
            {open ? 'Close Assistant' : 'NEOM Assistant'}
          </span>
        </button>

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

      {/* Modernized Trilingual Assistant Drawer */}
      {open && (
        <div
          className="neom-chat-backdrop"
          onClick={() => setOpen(false)}
        >
          <aside
            className="neom-chat-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="NEOM Material Assistant"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="neom-chat-header">
              <div className="neom-chat-header__row">
                <div className="neom-chat-header__brand">
                  <span className="neom-chat-avatar" aria-hidden="true">
                    <Sparkles size={15} />
                  </span>
                  <div>
                    <strong className="neom-chat-header__title">NEOM Assistant</strong>
                    <span className="neom-chat-header__status">
                      <span className="neom-chat-online-dot" aria-hidden="true" />
                      {copy.online}
                    </span>
                  </div>
                </div>
                <div className="neom-chat-header__controls">
                  {visitor && (
                    <button
                      type="button"
                      onClick={() => {
                        setMessages([makeGreeting(lang, visitor.name)]);
                        sessionStorage.removeItem('neom_assistant_history');
                      }}
                      title="Reset conversation"
                      aria-label="Reset conversation"
                      className="neom-chat-icon-btn"
                    >
                      <RotateCcw size={13} />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    title="Close assistant"
                    aria-label="Close assistant"
                    className="neom-chat-icon-btn"
                  >
                    <X size={15} />
                  </button>
                </div>
              </div>

              {/* Language Switcher: English · हिंदी · മലയാളം */}
              <div className="neom-chat-lang-bar" role="group" aria-label="Select chat language">
                <span className="neom-chat-lang-icon" aria-hidden="true">
                  <Globe size={12} />
                </span>
                {LANGUAGES.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => handleLanguageSwitch(item.code)}
                    className={`neom-chat-lang-pill${lang === item.code ? ' is-active' : ''}`}
                    aria-pressed={lang === item.code}
                  >
                    {item.short}
                  </button>
                ))}
              </div>

              {/* Mode Switcher */}
              <div className="neom-chat-tabs">
                <button
                  type="button"
                  onClick={() => setMode('chat')}
                  className={`neom-chat-tab${mode === 'chat' ? ' is-active' : ''}`}
                >
                  {copy.tabChat}
                </button>
                <button
                  type="button"
                  onClick={() => setMode('lead')}
                  className={`neom-chat-tab${mode === 'lead' ? ' is-active' : ''}`}
                >
                  {copy.tabCallback}
                </button>
              </div>
            </div>

            {mode === 'chat' ? (
              !visitor ? (
                <div className="neom-chat-gate-wrap">
                  <div className="neom-chat-gate-card">
                    <span className="neom-chat-gate-kicker">
                      <PhoneCall size={12} /> {copy.gateKicker}
                    </span>
                    <h3 className="neom-chat-gate-title">{copy.gateTitle}</h3>
                    <p className="neom-chat-gate-sub">{copy.gateSub}</p>

                    <form onSubmit={handleStartChat} className="neom-chat-gate-form">
                      <div>
                        <label htmlFor="neom-chat-name" className="neom-chat-label">
                          {copy.nameLabel}
                        </label>
                        <input
                          id="neom-chat-name"
                          type="text"
                          required
                          value={gateName}
                          onChange={(e) => setGateName(e.target.value)}
                          placeholder={copy.namePlaceholder}
                          className="form-input neom-chat-input"
                        />
                      </div>

                      <div>
                        <label htmlFor="neom-chat-phone" className="neom-chat-label">
                          {copy.phoneLabel}
                        </label>
                        <input
                          id="neom-chat-phone"
                          type="tel"
                          required
                          value={gatePhone}
                          onChange={(e) => setGatePhone(e.target.value)}
                          placeholder={copy.phonePlaceholder}
                          className="form-input neom-chat-input"
                        />
                      </div>

                      {gateError && (
                        <div role="alert" className="neom-chat-error">
                          {gateError}
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={gateSaving}
                        className="btn btn-primary btn-sm neom-chat-start-btn"
                      >
                        <span>{gateSaving ? copy.startingBtn : copy.startBtn}</span>
                        <ArrowRight size={14} />
                      </button>
                    </form>
                  </div>
                </div>
              ) : (
                <>
                  <div ref={scrollRef} className="neom-chat-messages">
                    {messages.map((m) => (
                      <div
                        key={m.id}
                        className={`neom-chat-bubble ${m.role === 'user' ? 'is-user' : 'is-bot'}`}
                      >
                        <p className="neom-chat-bubble__text">{m.text}</p>

                        {(m.cta || m.whatsapp) && (
                          <div className="neom-chat-bubble__links">
                            {m.cta && (
                              <Link
                                href={m.cta.href}
                                onClick={() => setOpen(false)}
                                className="neom-chat-action-pill"
                              >
                                <span>{m.cta.label}</span>
                                <ArrowRight size={12} />
                              </Link>
                            )}
                            {m.whatsapp && (
                              <a
                                href={m.whatsapp.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="neom-chat-action-pill is-wa"
                              >
                                <WhatsAppIcon size={13} />
                                <span>{m.whatsapp.label}</span>
                              </a>
                            )}
                          </div>
                        )}

                        {Array.isArray(m.followUps) && m.followUps.length > 0 && (
                          <div className="neom-chat-chips">
                            {m.followUps.map((f) => (
                              <button
                                key={f}
                                type="button"
                                onClick={() => sendPrompt(f)}
                                className="neom-chat-chip"
                              >
                                {f}
                              </button>
                            ))}
                          </div>
                        )}

                        {m.time && <span className="neom-chat-time">{m.time}</span>}
                      </div>
                    ))}

                    {loading && (
                      <div className="neom-chat-bubble is-bot is-typing" aria-label="Typing">
                        <span className="neom-chat-dot" />
                        <span className="neom-chat-dot" />
                        <span className="neom-chat-dot" />
                      </div>
                    )}
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      sendPrompt(input);
                    }}
                    className="neom-chat-composer"
                  >
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder={copy.inputPlaceholder}
                      aria-label={copy.inputPlaceholder}
                      className="form-input neom-chat-composer__input"
                    />
                    <button
                      type="submit"
                      disabled={loading || !input.trim()}
                      className="neom-chat-composer__send"
                      aria-label="Send message"
                    >
                      <Send size={15} />
                    </button>
                  </form>
                </>
              )
            ) : (
              <div className="neom-chat-gate-wrap">
                {leadStatus === 'success' ? (
                  <div className="neom-chat-gate-card" style={{ textAlign: 'center' }}>
                    <CheckCircle2 size={32} color="#173d2e" style={{ margin: '0 auto 0.65rem' }} />
                    <h3 className="neom-chat-gate-title">Callback Recorded</h3>
                    <p className="neom-chat-gate-sub">
                      Thank you! Reference: <strong>{leadRef}</strong>. Our commercial desk will reach out shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setLeadStatus('idle');
                        setMode('chat');
                      }}
                      className="btn btn-outline btn-sm"
                    >
                      Back to Chat
                    </button>
                  </div>
                ) : (
                  <div className="neom-chat-gate-card">
                    <span className="neom-chat-gate-kicker">
                      <PhoneCall size={12} /> Direct Commercial Desk
                    </span>
                    <h3 className="neom-chat-gate-title">Request a Callback</h3>
                    <form onSubmit={submitQuickLead} className="neom-chat-gate-form">
                      <div>
                        <label className="neom-chat-label">Full Name *</label>
                        <input
                          type="text"
                          required
                          value={leadForm.name}
                          onChange={(e) => setLeadForm((p) => ({ ...p, name: e.target.value }))}
                          placeholder="Your name"
                          className="form-input neom-chat-input"
                        />
                      </div>
                      <div>
                        <label className="neom-chat-label">Phone / WhatsApp *</label>
                        <input
                          type="tel"
                          required
                          value={leadForm.phone}
                          onChange={(e) => setLeadForm((p) => ({ ...p, phone: e.target.value }))}
                          placeholder="+91 98765 43210"
                          className="form-input neom-chat-input"
                        />
                      </div>
                      <div>
                        <label className="neom-chat-label">Requirement</label>
                        <textarea
                          rows={2}
                          value={leadForm.note}
                          onChange={(e) => setLeadForm((p) => ({ ...p, note: e.target.value }))}
                          placeholder="Thickness, quantity, or city..."
                          className="form-input neom-chat-input"
                          style={{ minHeight: 62 }}
                        />
                      </div>
                      {leadStatus === 'error' && (
                        <div className="neom-chat-error">Could not submit right now. Please try again.</div>
                      )}
                      <button
                        type="submit"
                        disabled={leadStatus === 'submitting'}
                        className="btn btn-primary btn-sm neom-chat-start-btn"
                      >
                        {leadStatus === 'submitting' ? 'Submitting…' : 'Request Callback'}
                      </button>
                    </form>
                  </div>
                )}
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
