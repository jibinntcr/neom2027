'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  LayoutDashboard,
  Inbox,
  FileText,
  BookOpen,
  Layers,
  Users,
  Database,
  LogOut,
  Plus,
  Search,
  RefreshCw,
  Download,
  ExternalLink,
  Trash2,
  CheckCircle2,
  Eye,
  EyeOff
} from 'lucide-react';
import { KNOWLEDGE_CATEGORIES } from '@/lib/neom-data';

const ADMIN_AUTH_EMAIL = 'jibintcr@gmail.com';
const ADMIN_AUTH_PASS = 'jibin@neom';
const ADMIN_SESSION_KEY = 'neom_admin_auth_v3';

const COVER_PRESETS = [
  { label: 'Manufacturing Hall Overview', value: '/assets/neom-real/neom-facility-overview.jpg' },
  { label: 'Commercial Plywood Multi-Ply Stack', value: '/assets/neom-real/neom-commercial-plywood-stack.jpg' },
  { label: 'Hardwood Panel Stacks', value: '/assets/neom-real/neom-hardwood-panels.jpg' },
  { label: 'Hydraulic Hot-Pressing Line', value: '/assets/neom-real/neom-hot-press-machinery.jpg' },
  { label: 'Packing Grade Plywood Line', value: '/assets/neom-real/neom-packing-plywood-production.jpg' },
  { label: 'Dispatch & Loading Bay', value: '/assets/neom-real/neom-dispatch-loading.jpg' },
  { label: 'Engineered Boards Studio', value: '/assets/product-engineered-boards.jpg' }
];

const EMPTY_POST = {
  id: '',
  title: '',
  slug: '',
  type: 'Research Brief',
  category: 'Plywood Fundamentals',
  brand: 'NEOM Panels',
  featured: false,
  status: 'published',
  author: 'NEOM Materials Intelligence Desk',
  readingTime: '5 min read',
  coverImage: '/assets/neom-real/neom-commercial-plywood-stack.jpg',
  summary: '',
  keyTakeaways: '',
  content: '',
  seoTitle: '',
  seoDescription: ''
};

export default function AdminPortalClient({
  initialEnquiries = [],
  initialDocRequests = [],
  initialPosts = [],
  initialMongoStatus = null
}) {
  const [authed, setAuthed] = useState(false);
  const [checked, setChecked] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [authErr, setAuthErr] = useState('');

  const [tab, setTab] = useState('overview');
  const [toast, setToast] = useState('');

  // Live backend state
  const [enquiries, setEnquiries] = useState(initialEnquiries);
  const [docRequests, setDocRequests] = useState(initialDocRequests);
  const [posts, setPosts] = useState(initialPosts);
  const [products, setProducts] = useState([]);
  const [subscribers, setSubscribers] = useState([]);
  const [mongoStatus, setMongoStatus] = useState(
    initialMongoStatus || { mode: 'hybrid-durable-json', connected: false }
  );

  // CRM selections & filters
  const [enqSearch, setEnqSearch] = useState('');
  const [enqStatusFilter, setEnqStatusFilter] = useState('all');
  const [selectedEnq, setSelectedEnq] = useState(null);
  const [noteDraft, setNoteDraft] = useState('');

  // Blog editor state
  const [editingPost, setEditingPost] = useState(false);
  const [postForm, setPostForm] = useState(EMPTY_POST);
  const [savingPost, setSavingPost] = useState(false);

  // Mongo config
  const [mongoUri, setMongoUri] = useState('');
  const [mongoDb, setMongoDb] = useState('neom_panels_db');

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  async function refreshAll() {
    try {
      const [enqR, docR, postR, prodR, subR, ovR] = await Promise.all([
        fetch('/api/enquiries'),
        fetch('/api/document-requests'),
        fetch('/api/posts?includeDrafts=true'),
        fetch('/api/products'),
        fetch('/api/newsletter'),
        fetch('/api/admin/overview')
      ]);
      if (enqR.ok) {
        const d = await enqR.json();
        if (Array.isArray(d.enquiries)) setEnquiries(d.enquiries);
      }
      if (docR.ok) {
        const d = await docR.json();
        if (Array.isArray(d.requests)) setDocRequests(d.requests);
      }
      if (postR.ok) {
        const d = await postR.json();
        if (Array.isArray(d.posts)) setPosts(d.posts);
      }
      if (prodR.ok) {
        const d = await prodR.json();
        if (Array.isArray(d.products)) setProducts(d.products);
      }
      if (subR.ok) {
        const d = await subR.json();
        if (Array.isArray(d.subscribers)) setSubscribers(d.subscribers);
      }
      if (ovR.ok) {
        const d = await ovR.json();
        if (d.mongoStatus) setMongoStatus(d.mongoStatus);
      }
    } catch (_) {
      // ignore
    }
  }

  useEffect(() => {
    try {
      if (sessionStorage.getItem(ADMIN_SESSION_KEY) === ADMIN_AUTH_EMAIL) {
        setAuthed(true);
      }
    } catch (_) {}
    setChecked(true);
    refreshAll();
  }, []);

  function handleLogin(e) {
    e.preventDefault();
    if (email.trim().toLowerCase() === ADMIN_AUTH_EMAIL && password === ADMIN_AUTH_PASS) {
      setAuthed(true);
      setAuthErr('');
      try {
        sessionStorage.setItem(ADMIN_SESSION_KEY, ADMIN_AUTH_EMAIL);
      } catch (_) {}
      refreshAll();
    } else {
      setAuthErr('Invalid administrator email or password.');
    }
  }

  async function updateEnquiry(reference, patch) {
    const res = await fetch('/api/enquiries', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reference, ...patch })
    });
    const data = await res.json();
    if (res.ok && data.ok) {
      setEnquiries((prev) => prev.map((e) => (e.reference === reference ? data.enquiry : e)));
      if (selectedEnq?.reference === reference) setSelectedEnq(data.enquiry);
      notify(`Updated ${reference}`);
    }
  }

  async function deleteEnquiry(reference) {
    const res = await fetch(`/api/enquiries?reference=${encodeURIComponent(reference)}`, {
      method: 'DELETE'
    });
    if (res.ok) {
      setEnquiries((prev) => prev.filter((e) => e.reference !== reference));
      if (selectedEnq?.reference === reference) setSelectedEnq(null);
      notify(`Deleted ${reference}`);
    }
  }

  async function updateDocStatus(reference, status) {
    const res = await fetch('/api/document-requests', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reference, status })
    });
    if (res.ok) {
      setDocRequests((prev) =>
        prev.map((r) => (r.reference === reference ? { ...r, status } : r))
      );
      notify(`Marked ${reference} as ${status}`);
    }
  }

  function startEditPost(post) {
    const contentText = (post.sections || [])
      .map((s) => `${s.heading ? `## ${s.heading}\n` : ''}${s.body || ''}`)
      .join('\n\n');
    setPostForm({
      id: post.id || '',
      title: post.title || '',
      slug: post.slug || '',
      type: post.type || 'Research Brief',
      category: post.category || 'Plywood Fundamentals',
      brand: post.brand || 'NEOM Panels',
      featured: Boolean(post.featured),
      status: post.status || 'published',
      author: post.author || 'NEOM Materials Intelligence Desk',
      readingTime: post.readingTime || '5 min read',
      coverImage: post.coverImage || COVER_PRESETS[0].value,
      summary: post.summary || '',
      keyTakeaways: (post.keyTakeaways || []).join('\n'),
      content: contentText,
      seoTitle: post.seoTitle || '',
      seoDescription: post.seoDescription || ''
    });
    setEditingPost(true);
  }

  async function savePost(e) {
    e.preventDefault();
    setSavingPost(true);
    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(postForm)
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        await refreshAll();
        setEditingPost(false);
        setPostForm(EMPTY_POST);
        notify('Article saved and live on /blog & /materials-intelligence!');
      } else {
        notify((data.errors && data.errors[0]) || 'Please fill title & summary.');
      }
    } finally {
      setSavingPost(false);
    }
  }

  async function deletePost(id) {
    const res = await fetch(`/api/posts?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    if (res.ok) {
      setPosts((prev) => prev.filter((p) => p.id !== id));
      notify('Article deleted.');
    }
  }

  async function saveProductStatus(productId, status) {
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, status })
    });
    if (res.ok) {
      setProducts((prev) => prev.map((p) => (p.id === productId ? { ...p, status } : p)));
      notify('Product status updated.');
    }
  }

  function exportEnquiriesCsv() {
    const headers = ['Reference', 'Date', 'Status', 'Category', 'Brand', 'Name', 'Company', 'Email', 'Phone', 'Destination', 'Requirement'];
    const rows = enquiries.map((e) => [
      e.reference,
      e.createdAt,
      e.status || 'received',
      e.requirement?.category || '',
      e.requirement?.brand || '',
      e.contact?.name || '',
      e.contact?.organisation || '',
      e.contact?.email || '',
      e.contact?.phone || '',
      e.requirement?.destination || '',
      (e.requirement?.description || '').replace(/"/g, '""')
    ]);
    const csv = [headers, ...rows].map((r) => r.map((v) => `"${v || ''}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `neom-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  }

  const filteredEnquiries = useMemo(() => {
    return enquiries.filter((e) => {
      const matchSt = enqStatusFilter === 'all' || (e.status || 'received') === enqStatusFilter;
      const q = enqSearch.trim().toLowerCase();
      if (!q) return matchSt;
      const hay = [
        e.reference,
        e.contact?.name,
        e.contact?.organisation,
        e.contact?.email,
        e.contact?.phone,
        e.requirement?.category,
        e.requirement?.description
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return matchSt && hay.includes(q);
    });
  }, [enquiries, enqStatusFilter, enqSearch]);

  if (!checked) return null;

  if (!authed) {
    return (
      <div
        style={{
          minHeight: '100vh',
          backgroundColor: '#071E15',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem'
        }}
      >
        <div
          className="arch-card"
          style={{ width: 'min(430px, 100%)', padding: '2.25rem', borderRadius: 8 }}
        >
          <div style={{ marginBottom: '1.5rem' }}>
            <img
              src="/assets/logo-horizontal.png"
              alt="NEOM Panels"
              style={{ height: 38, width: 'auto', marginBottom: 6 }}
            />
            <span className="mono-label" style={{ color: 'var(--gold-600)' }}>
              Enterprise CMS &amp; Lead CRM
            </span>
          </div>

          <form onSubmit={handleLogin} style={{ display: 'grid', gap: '1rem' }}>
            <div className="form-field">
              <label className="form-label">Administrator Email</label>
              <input
                type="email"
                required
                className="form-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@neompanels.com"
              />
            </div>

            <div className="form-field">
              <label className="form-label">Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPw ? 'text' : 'password'}
                  required
                  className="form-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  style={{ paddingRight: '2.5rem' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  style={{
                    position: 'absolute',
                    right: 10,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--charcoal-600)'
                  }}
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {authErr && <div className="form-error-box">{authErr}</div>}

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              Sign In to Admin Workspace
            </button>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: '0.75rem',
                borderTop: '1px solid var(--ivory-200)',
                fontSize: '0.8rem'
              }}
            >
              <Link href="/" style={{ color: 'var(--forest-900)', fontWeight: 600 }}>
                ← Return to Website
              </Link>
              <span style={{ color: 'var(--charcoal-400)' }}>NEOM CMS v3.0</span>
            </div>
          </form>
        </div>
      </div>
    );
  }

  const NAV_ITEMS = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'enquiries', label: `User Enquiries (${enquiries.length})`, icon: Inbox },
    { id: 'docs', label: `Samples & Datasheets (${docRequests.length})`, icon: FileText },
    { id: 'blog', label: `Blog & Research (${posts.length})`, icon: BookOpen },
    { id: 'products', label: 'Products & Status', icon: Layers },
    { id: 'subscribers', label: `Subscribers (${subscribers.length})`, icon: Users },
    { id: 'database', label: 'Database & Sync', icon: Database }
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '250px minmax(0, 1fr)', backgroundColor: '#F4F5F3' }}>
      {/* Left Admin Sidebar */}
      <aside
        style={{
          backgroundColor: '#071E15',
          color: '#FFFFFF',
          padding: '1.5rem 1rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          borderRight: '1px solid rgba(255,255,255,0.1)'
        }}
      >
        <div>
          <div style={{ padding: '0 0.5rem 1.4rem', borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: '1.2rem' }}>
            <img
              src="/assets/logo-horizontal-dark.png"
              alt="NEOM Panels"
              style={{ height: 34, width: 'auto', marginBottom: 4 }}
            />
            <span className="mono-label" style={{ color: '#CAA96E', fontSize: '0.6rem' }}>
              CMS &amp; Lead Management
            </span>
          </div>

          <nav style={{ display: 'grid', gap: '0.3rem' }}>
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                    padding: '0.68rem 0.8rem',
                    borderRadius: 6,
                    border: 'none',
                    background: active ? '#165038' : 'transparent',
                    color: active ? '#FFFFFF' : 'rgba(255,255,255,0.74)',
                    fontWeight: active ? 600 : 500,
                    fontSize: '0.84rem',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                >
                  <Icon size={16} color={active ? '#CAA96E' : 'currentColor'} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div style={{ display: 'grid', gap: '0.5rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <Link
            href="/"
            target="_blank"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.55rem 0.8rem',
              fontSize: '0.82rem',
              color: 'rgba(255,255,255,0.8)'
            }}
          >
            <ExternalLink size={14} /> View Live Website
          </Link>
          <button
            type="button"
            onClick={() => {
              setAuthed(false);
              sessionStorage.removeItem(ADMIN_SESSION_KEY);
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.55rem 0.8rem',
              background: 'rgba(255,255,255,0.06)',
              border: 'none',
              borderRadius: 6,
              color: '#FCA5A5',
              fontSize: '0.82rem',
              cursor: 'pointer'
            }}
          >
            <LogOut size={14} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Right Workspace */}
      <main style={{ padding: '1.75rem 2.25rem', overflowY: 'auto' }}>
        {/* Top Workspace Header */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            marginBottom: '1.75rem'
          }}
        >
          <div>
            <h1 className="font-serif" style={{ fontSize: '1.75rem', margin: 0 }}>
              {NAV_ITEMS.find((i) => i.id === tab)?.label.replace(/\s*\(.*\)/, '')}
            </h1>
            <span style={{ fontSize: '0.82rem', color: 'var(--charcoal-600)' }}>
              Storage Mode: <strong>{mongoStatus?.connected ? 'MongoDB Atlas Connected' : 'Hybrid Durable Storage Active'}</strong>
            </span>
          </div>

          <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'center' }}>
            {toast && (
              <span className="status-badge status-available" style={{ padding: '0.4rem 0.8rem' }}>
                <CheckCircle2 size={13} /> {toast}
              </span>
            )}
            <button type="button" onClick={refreshAll} className="btn btn-outline btn-sm">
              <RefreshCw size={14} /> Refresh
            </button>
          </div>
        </div>

        {/* TAB 1: OVERVIEW */}
        {tab === 'overview' && (
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            <div className="grid-4">
              <div className="arch-card" style={{ padding: '1.35rem' }}>
                <span className="mono-label" style={{ color: 'var(--gold-600)' }}>Total Enquiries</span>
                <div className="font-serif" style={{ fontSize: '2.2rem', margin: '0.4rem 0' }}>
                  {enquiries.length}
                </div>
                <span style={{ fontSize: '0.8rem', color: 'var(--charcoal-600)' }}>
                  {enquiries.filter((e) => (e.status || 'received') === 'received').length} awaiting review
                </span>
              </div>
              <div className="arch-card" style={{ padding: '1.35rem' }}>
                <span className="mono-label" style={{ color: 'var(--gold-600)' }}>Sample &amp; Datasheet</span>
                <div className="font-serif" style={{ fontSize: '2.2rem', margin: '0.4rem 0' }}>
                  {docRequests.length}
                </div>
                <span style={{ fontSize: '0.8rem', color: 'var(--charcoal-600)' }}>
                  {docRequests.filter((d) => (d.status || 'pending') === 'pending').length} pending dispatch
                </span>
              </div>
              <div className="arch-card" style={{ padding: '1.35rem' }}>
                <span className="mono-label" style={{ color: 'var(--gold-600)' }}>Blog &amp; Research</span>
                <div className="font-serif" style={{ fontSize: '2.2rem', margin: '0.4rem 0' }}>
                  {posts.length}
                </div>
                <span style={{ fontSize: '0.8rem', color: 'var(--charcoal-600)' }}>
                  {posts.filter((p) => (p.status || 'published') === 'published').length} published live
                </span>
              </div>
              <div className="arch-card" style={{ padding: '1.35rem' }}>
                <span className="mono-label" style={{ color: 'var(--gold-600)' }}>Subscribers</span>
                <div className="font-serif" style={{ fontSize: '2.2rem', margin: '0.4rem 0' }}>
                  {subscribers.length}
                </div>
                <span style={{ fontSize: '0.8rem', color: 'var(--charcoal-600)' }}>
                  Consent-verified emails
                </span>
              </div>
            </div>

            <div className="arch-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h2 className="heading-sm" style={{ margin: 0 }}>Recent User Enquiries</h2>
                <button type="button" onClick={() => setTab('enquiries')} className="btn-ghost">
                  Manage All →
                </button>
              </div>
              <table className="spec-table">
                <thead>
                  <tr>
                    <th>Ref ID</th>
                    <th>Contact</th>
                    <th>Category / Brand</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {enquiries.slice(0, 5).map((e) => (
                    <tr key={e.reference}>
                      <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>{e.reference}</td>
                      <td>
                        <strong>{e.contact?.name}</strong>
                        <div style={{ fontSize: '0.78rem', color: 'var(--charcoal-600)' }}>
                          {e.contact?.organisation || e.contact?.email}
                        </div>
                      </td>
                      <td>{e.requirement?.category} · {e.requirement?.brand}</td>
                      <td>
                        <span className="status-badge status-available">{e.status || 'received'}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: USER ENQUIRIES CRM */}
        {tab === 'enquiries' && (
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {['all', 'received', 'in-review', 'quoted', 'closed'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setEnqStatusFilter(st)}
                    className={`chip-filter${enqStatusFilter === st ? ' active' : ''}`}
                    style={{ textTransform: 'capitalize' }}
                  >
                    {st}
                  </button>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '0.6rem' }}>
                <div style={{ position: 'relative' }}>
                  <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--charcoal-400)' }} />
                  <input
                    type="search"
                    value={enqSearch}
                    onChange={(e) => setEnqSearch(e.target.value)}
                    placeholder="Search leads..."
                    className="form-input"
                    style={{ paddingLeft: '2rem', paddingBlock: '0.5rem', width: 220 }}
                  />
                </div>
                <button type="button" onClick={exportEnquiriesCsv} className="btn btn-outline btn-sm">
                  <Download size={14} /> Export CSV
                </button>
              </div>
            </div>

            <div className="grid-split" style={{ gridTemplateColumns: selectedEnq ? '1fr 0.95fr' : '1fr' }}>
              <div className="arch-card" style={{ padding: 0, overflow: 'hidden' }}>
                <table className="spec-table" style={{ border: 'none' }}>
                  <thead>
                    <tr>
                      <th>Reference</th>
                      <th>Buyer / Company</th>
                      <th>Category</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredEnquiries.map((e) => (
                      <tr key={e.reference} style={{ background: selectedEnq?.reference === e.reference ? 'var(--ivory-50)' : undefined }}>
                        <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem' }}>{e.reference}</td>
                        <td>
                          <strong>{e.contact?.name}</strong>
                          <div style={{ fontSize: '0.76rem', color: 'var(--charcoal-600)' }}>
                            {e.contact?.organisation || e.contact?.phone || e.contact?.email}
                          </div>
                        </td>
                        <td style={{ fontSize: '0.82rem' }}>{e.requirement?.category}</td>
                        <td>
                          <span className="status-badge status-available">{e.status || 'received'}</span>
                        </td>
                        <td>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            style={{ padding: '0.32rem 0.7rem', fontSize: '0.75rem' }}
                            onClick={() => {
                              setSelectedEnq(e);
                              setNoteDraft(e.adminNotes || '');
                            }}
                          >
                            Inspect
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {selectedEnq && (
                <div className="arch-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <div>
                      <span className="mono-label" style={{ color: 'var(--gold-600)' }}>{selectedEnq.reference}</span>
                      <h3 className="font-serif" style={{ fontSize: '1.4rem', margin: '0.2rem 0 0' }}>
                        {selectedEnq.contact?.name}
                      </h3>
                      <div style={{ fontSize: '0.84rem', color: 'var(--charcoal-600)' }}>
                        {selectedEnq.contact?.organisation} · {selectedEnq.requirement?.destination}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteEnquiry(selectedEnq.reference)}
                      title="Delete record"
                      style={{ background: 'none', border: 'none', color: '#B91C1C', cursor: 'pointer' }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div style={{ fontSize: '0.86rem', background: 'var(--ivory-50)', padding: '0.9rem', borderRadius: 6, marginBottom: '1rem' }}>
                    <div><strong>Email:</strong> {selectedEnq.contact?.email || '—'}</div>
                    <div><strong>Phone:</strong> {selectedEnq.contact?.phone || '—'}</div>
                    <div><strong>Brand:</strong> {selectedEnq.requirement?.brand || 'General'}</div>
                    <div style={{ marginTop: 8 }}><strong>Requirement:</strong> {selectedEnq.requirement?.description}</div>
                  </div>

                  <div className="form-field" style={{ marginBottom: '0.9rem' }}>
                    <label className="form-label">Lead Pipeline Status</label>
                    <select
                      className="form-select"
                      value={selectedEnq.status || 'received'}
                      onChange={(ev) => updateEnquiry(selectedEnq.reference, { status: ev.target.value })}
                    >
                      <option value="received">Received</option>
                      <option value="in-review">In Review</option>
                      <option value="quoted">Quoted</option>
                      <option value="closed">Closed</option>
                    </select>
                  </div>

                  <div className="form-field" style={{ marginBottom: '1rem' }}>
                    <label className="form-label">Internal Commercial Notes</label>
                    <textarea
                      className="form-textarea"
                      style={{ minHeight: 80 }}
                      value={noteDraft}
                      onChange={(ev) => setNoteDraft(ev.target.value)}
                      placeholder="Add quotation reference, thickness notes or follow-up status..."
                    />
                  </div>

                  <div className="btn-group">
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => updateEnquiry(selectedEnq.reference, { adminNotes: noteDraft })}
                    >
                      Save Notes
                    </button>
                    {selectedEnq.contact?.email && (
                      <a href={`mailto:${selectedEnq.contact.email}?subject=NEOM Panels Enquiry ${selectedEnq.reference}`} className="btn btn-outline btn-sm">
                        Email Buyer
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: SAMPLE & DATASHEET REQUESTS */}
        {tab === 'docs' && (
          <div className="arch-card" style={{ padding: 0, overflow: 'hidden' }}>
            <table className="spec-table" style={{ border: 'none' }}>
              <thead>
                <tr>
                  <th>Reference</th>
                  <th>Requester</th>
                  <th>Requested Document / Sample</th>
                  <th>Application Scope</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {docRequests.map((d) => (
                  <tr key={d.reference}>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>{d.reference}</td>
                    <td>
                      <strong>{d.contact?.name}</strong>
                      <div style={{ fontSize: '0.76rem', color: 'var(--charcoal-600)' }}>
                        {d.contact?.organisation} · {d.contact?.email}
                      </div>
                    </td>
                    <td>{d.documentTitle}</td>
                    <td style={{ fontSize: '0.82rem' }}>{d.applicationScope}</td>
                    <td>
                      <select
                        className="form-select"
                        style={{ padding: '0.35rem 0.6rem', fontSize: '0.8rem' }}
                        value={d.status || 'pending'}
                        onChange={(ev) => updateDocStatus(d.reference, ev.target.value)}
                      >
                        <option value="pending">Pending</option>
                        <option value="sent">Sent / Dispatched</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 4: BLOG & RESEARCH CMS */}
        {tab === 'blog' && (
          <div>
            {!editingPost ? (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--charcoal-600)' }}>
                    Published articles appear automatically on both <strong>/blog</strong> and <strong>/materials-intelligence</strong>.
                  </p>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      setPostForm(EMPTY_POST);
                      setEditingPost(true);
                    }}
                  >
                    <Plus size={15} /> Create New Article
                  </button>
                </div>

                <div className="grid-2">
                  {posts.map((p) => (
                    <div key={p.id} className="arch-card" style={{ justifyContent: 'space-between', gap: '0.85rem' }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                          <span className="mono-label" style={{ color: 'var(--gold-600)' }}>
                            {p.category} · {p.readingTime}
                          </span>
                          <span className={`status-badge ${p.status === 'draft' ? 'status-evaluation' : 'status-available'}`}>
                            {p.status || 'published'}
                          </span>
                        </div>
                        <h3 className="font-serif" style={{ fontSize: '1.3rem', marginBottom: 6 }}>{p.title}</h3>
                        <p className="body-muted" style={{ margin: 0, fontSize: '0.85rem' }}>{p.summary}</p>
                      </div>
                      <div className="btn-group" style={{ paddingTop: '0.75rem', borderTop: '1px solid var(--ivory-200)' }}>
                        <button type="button" onClick={() => startEditPost(p)} className="btn btn-outline btn-sm">
                          Edit Article
                        </button>
                        <Link href={`/blog/${p.slug}`} target="_blank" className="btn-ghost">
                          View Live ↗
                        </Link>
                        <button
                          type="button"
                          onClick={() => deletePost(p.id)}
                          style={{ marginLeft: 'auto', background: 'none', border: 'none', color: '#B91C1C', cursor: 'pointer' }}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <form onSubmit={savePost} className="arch-card" style={{ display: 'grid', gap: '1.15rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h2 className="font-serif" style={{ fontSize: '1.5rem', margin: 0 }}>
                    {postForm.id ? 'Edit Article' : 'Publish New Article'}
                  </h2>
                  <button type="button" onClick={() => setEditingPost(false)} className="btn btn-outline btn-sm">
                    Cancel
                  </button>
                </div>

                <div className="form-grid">
                  <div className="form-field form-field-full">
                    <label className="form-label">Article Title *</label>
                    <input
                      type="text"
                      required
                      className="form-input"
                      value={postForm.title}
                      onChange={(e) => setPostForm((p) => ({ ...p, title: e.target.value }))}
                      placeholder="e.g., Selecting Moisture-Appropriate Plywood for Hospitality Joinery"
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label">Category</label>
                    <select
                      className="form-select"
                      value={postForm.category}
                      onChange={(e) => setPostForm((p) => ({ ...p, category: e.target.value }))}
                    >
                      {KNOWLEDGE_CATEGORIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field">
                    <label className="form-label">Publication Status</label>
                    <select
                      className="form-select"
                      value={postForm.status}
                      onChange={(e) => setPostForm((p) => ({ ...p, status: e.target.value }))}
                    >
                      <option value="published">Published (Live)</option>
                      <option value="draft">Draft (Hidden)</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label className="form-label">Cover Photograph</label>
                    <select
                      className="form-select"
                      value={postForm.coverImage}
                      onChange={(e) => setPostForm((p) => ({ ...p, coverImage: e.target.value }))}
                    >
                      {COVER_PRESETS.map((cp) => (
                        <option key={cp.value} value={cp.value}>{cp.label}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field">
                    <label className="form-label">Author &amp; Reading Time</label>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <input
                        type="text"
                        className="form-input"
                        value={postForm.author}
                        onChange={(e) => setPostForm((p) => ({ ...p, author: e.target.value }))}
                      />
                      <input
                        type="text"
                        className="form-input"
                        style={{ width: 120 }}
                        value={postForm.readingTime}
                        onChange={(e) => setPostForm((p) => ({ ...p, readingTime: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="form-field form-field-full">
                    <label className="form-label">Executive Summary *</label>
                    <textarea
                      required
                      minLength={12}
                      className="form-textarea"
                      style={{ minHeight: 74 }}
                      value={postForm.summary}
                      onChange={(e) => setPostForm((p) => ({ ...p, summary: e.target.value }))}
                    />
                  </div>

                  <div className="form-field form-field-full">
                    <label className="form-label">Key Takeaways (One per line)</label>
                    <textarea
                      className="form-textarea"
                      style={{ minHeight: 84 }}
                      value={postForm.keyTakeaways}
                      onChange={(e) => setPostForm((p) => ({ ...p, keyTakeaways: e.target.value }))}
                    />
                  </div>

                  <div className="form-field form-field-full">
                    <label className="form-label">Article Body (Separate sections with blank lines; start headings with ##)</label>
                    <textarea
                      required
                      className="form-textarea"
                      style={{ minHeight: 200 }}
                      value={postForm.content}
                      onChange={(e) => setPostForm((p) => ({ ...p, content: e.target.value }))}
                    />
                  </div>
                </div>

                <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.86rem' }}>
                  <input
                    type="checkbox"
                    checked={postForm.featured}
                    onChange={(e) => setPostForm((p) => ({ ...p, featured: e.target.checked }))}
                  />
                  <span>Feature on Homepage Materials Intelligence section</span>
                </label>

                <div className="btn-group">
                  <button type="submit" disabled={savingPost} className="btn btn-primary">
                    {savingPost ? 'Publishing…' : 'Save & Publish Article'}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* TAB 5: PRODUCTS & STATUS CMS */}
        {tab === 'products' && (
          <div className="grid-2">
            {products.map((prod) => (
              <div key={prod.id} className="arch-card">
                <span className="mono-label" style={{ color: 'var(--gold-600)' }}>{prod.brand}</span>
                <h3 className="font-serif" style={{ fontSize: '1.4rem', margin: '0.3rem 0 0.6rem' }}>
                  {prod.name}
                </h3>
                <p className="body-muted" style={{ fontSize: '0.86rem', marginBottom: '1rem' }}>
                  {prod.description}
                </p>
                <div className="form-field" style={{ marginTop: 'auto' }}>
                  <label className="form-label">Public Availability Status</label>
                  <select
                    className="form-select"
                    value={prod.status}
                    onChange={(e) => saveProductStatus(prod.id, e.target.value)}
                  >
                    <option value="Available">Available</option>
                    <option value="Development">Development</option>
                    <option value="Under Evaluation">Under Evaluation</option>
                    <option value="Future Portfolio">Future Portfolio</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 6: NEWSLETTER SUBSCRIBERS */}
        {tab === 'subscribers' && (
          <div className="arch-card" style={{ padding: 0, overflow: 'hidden' }}>
            <table className="spec-table" style={{ border: 'none' }}>
              <thead>
                <tr>
                  <th>Subscriber Email</th>
                  <th>Name / Company</th>
                  <th>Interest</th>
                  <th>Subscribed At</th>
                </tr>
              </thead>
              <tbody>
                {subscribers.length === 0 ? (
                  <tr>
                    <td colSpan={4} style={{ textAlign: 'center', padding: '2rem', color: 'var(--charcoal-600)' }}>
                      No newsletter subscribers recorded yet.
                    </td>
                  </tr>
                ) : (
                  subscribers.map((s) => (
                    <tr key={s.id || s.email}>
                      <td><strong>{s.email}</strong></td>
                      <td>{[s.name, s.company].filter(Boolean).join(' · ') || '—'}</td>
                      <td>{s.interest || 'General Updates'}</td>
                      <td>{s.subscribedAt ? new Date(s.subscribedAt).toLocaleDateString('en-IN') : '—'}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 7: DATABASE & MONGODB SYNC */}
        {tab === 'database' && (
          <div className="arch-card" style={{ maxWidth: 680 }}>
            <span className="mono-label" style={{ color: 'var(--gold-600)', marginBottom: 6 }}>
              Hybrid Persistence Engine
            </span>
            <h2 className="font-serif" style={{ fontSize: '1.5rem', marginBottom: '0.6rem' }}>
              MongoDB Atlas &amp; Durable JSON Sync
            </h2>
            <p className="body-muted" style={{ marginBottom: '1.25rem' }}>
              By default, NEOM Panels runs in zero-configuration durable storage mode and seamlessly
              syncs Enquiries, Sample/Datasheet Requests, Blog Posts, Products, and Subscribers to
              MongoDB Atlas whenever <code>MONGODB_URI</code> is configured.
            </p>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const res = await fetch('/api/admin/overview', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ action: 'configure-mongo', mongodbUri: mongoUri, dbName: mongoDb })
                });
                const d = await res.json();
                if (d.mongoStatus) setMongoStatus(d.mongoStatus);
                notify('Database configuration updated & synced.');
              }}
              style={{ display: 'grid', gap: '1rem' }}
            >
              <div className="form-field">
                <label className="form-label">MongoDB Connection URI (Optional)</label>
                <input
                  type="password"
                  className="form-input"
                  value={mongoUri}
                  onChange={(e) => setMongoUri(e.target.value)}
                  placeholder="mongodb+srv://..."
                />
              </div>
              <div className="form-field">
                <label className="form-label">Database Name</label>
                <input
                  type="text"
                  className="form-input"
                  value={mongoDb}
                  onChange={(e) => setMongoDb(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-primary btn-sm" style={{ justifySelf: 'start' }}>
                Save &amp; Sync Collections
              </button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
