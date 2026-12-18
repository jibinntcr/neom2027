import { NextResponse } from 'next/server';
import {
  PRODUCT_CATALOG,
  STARWOOD_TIERS,
  FUTURE_PORTFOLIO_CATEGORIES,
  INDUSTRIES_LIST,
  CORE_CAPABILITIES,
  RESEARCH_CATEGORIES,
  GROWTH_ROADMAP_PHASES,
  COMPANY_VALUES,
  GOVERNANCE_PILLARS
} from '@/lib/neom-data';
import { LEADERSHIP_PROFILES } from '@/lib/leadership-data';
import { FEATURED_CONFERENCE_EVENT } from '@/lib/gallery-data';
import { getAllPosts } from '@/lib/posts-store';

export const dynamic = 'force-dynamic';

const STATIC_PAGES = [
  {
    id: 'page-home',
    type: 'Pages',
    title: 'Home — NEOM Panels',
    subtitle: 'Interactive 3D wood panel showcase, portfolio gallery & manufacturing overview',
    href: '/',
    keywords: 'home landing 3d plywood neom panels india engineered wood'
  },
  {
    id: 'page-about',
    type: 'Pages',
    title: 'About NEOM Panels',
    subtitle: 'Company overview, vision, mission, 7 values, manufacturing & 10 engineering considerations',
    href: '/about',
    keywords: 'about company vision mission values manufacturing capabilities india'
  },
  {
    id: 'page-gallery',
    type: 'Pages',
    title: 'Events, Conferences & Media Gallery',
    subtitle: 'Central University of Kerala National Conference ("Transforming Business for a Sustainable Future") & visual archive',
    href: '/gallery',
    keywords: 'gallery events conference photos media central university of kerala kasaragod muneer sustainable future'
  },
  {
    id: 'page-sustainability',
    type: 'Pages',
    title: 'Sustainability & 5-Stage Craft',
    subtitle: 'Responsible timber yield explorer, 5-stage cross-laminated craft & UN SDG alignment',
    href: '/sustainability',
    keywords: 'sustainability esg sdg craft process timber yield environment'
  },
  {
    id: 'page-leadership',
    type: 'Pages',
    title: 'Management & Leadership Team',
    subtitle: 'Executive leadership, roles, responsibilities and corporate governance',
    href: '/leadership',
    keywords: 'leadership management directors ceo managing director founders team governance'
  },
  {
    id: 'page-products',
    type: 'Pages',
    title: 'Products & Panel Solutions',
    subtitle: 'Commercial Plywood, Hardwood Panels, Packing Grade, STARWOOD & Contract Manufacturing',
    href: '/products',
    keywords: 'products catalogue plywood hardwood starwood packing grade contract manufacturing'
  },
  {
    id: 'page-industries',
    type: 'Pages',
    title: 'Industries & Applications',
    subtitle: 'Seven sectors served across furniture, interiors, construction & industrial packaging',
    href: '/industries',
    keywords: 'industries sectors furniture modular interior construction packaging project supply'
  },
  {
    id: 'page-mi',
    type: 'Pages',
    title: 'Materials Intelligence — Visual Plywood Guide',
    subtitle: 'Plywood 101 anatomy, room matcher, 60-second quality checklist & buyer FAQs',
    href: '/materials-intelligence',
    keywords: 'materials intelligence education guide mr bwr bwp calibrated quality check faq'
  },
  {
    id: 'page-blog',
    type: 'Pages',
    title: 'Blog & Buyer Guides',
    subtitle: 'Plain-English homeowner guides, technical briefs and NEOM Panels updates',
    href: '/blog',
    keywords: 'blog articles news homeowner plywood guide layman education'
  },
  {
    id: 'page-partnerships',
    type: 'Pages',
    title: 'Partnerships & Growth Roadmap',
    subtitle: 'Dealer onboarding, manufacturing partnerships, 5-phase roadmap & industry ecosystem',
    href: '/partnerships',
    keywords: 'partnerships dealer distributor supplier roadmap architect ecosystem'
  },
  {
    id: 'page-contact',
    type: 'Pages',
    title: 'Contact & Project Enquiry Desk',
    subtitle: 'Submit product, project BOQ, dealer or contract manufacturing enquiries',
    href: '/contact',
    keywords: 'contact enquiry quote phone whatsapp email boq'
  },
  {
    id: 'page-track',
    type: 'Pages',
    title: 'Track Enquiry Status',
    subtitle: 'Look up the live review status of your NEOM Panels enquiry or datasheet request',
    href: '/track-enquiry',
    keywords: 'track enquiry reference status lookup'
  },
  {
    id: 'page-resources',
    type: 'Pages',
    title: 'Technical Resources & Datasheets',
    subtitle: 'Request product-specific datasheets and physical material swatch evaluations',
    href: '/resources',
    keywords: 'resources datasheets downloads samples swatches technical sheets'
  }
];

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const q = String(searchParams.get('q') || '').trim().toLowerCase();
  const typeFilter = String(searchParams.get('type') || 'All').trim();

  const posts = await getAllPosts({ includeDrafts: false });

  const index = [
    ...PRODUCT_CATALOG.map((p) => ({
      id: `prod-${p.id}`,
      type: 'Products',
      title: p.name,
      subtitle: `${p.brand} · ${p.shortDesc}`,
      href: `/products/${p.slug}`,
      keywords: `${p.name} ${p.brand} ${p.shortDesc} ${p.description} ${(p.applications || []).join(' ')} ${Object.values(p.specs || {}).join(' ')}`
    })),
    ...STARWOOD_TIERS.map((t) => ({
      id: `starwood-${t.id}`,
      type: 'Products',
      title: `${t.tier} — ${t.subtitle}`,
      subtitle: t.positioning,
      href: '/products#starwood',
      keywords: `starwood ${t.tier} ${t.subtitle} ${t.positioning} ${(t.highlights || []).join(' ')}`
    })),
    ...FUTURE_PORTFOLIO_CATEGORIES.map((f, idx) => ({
      id: `future-${idx}`,
      type: 'Products',
      title: `${f.name || f.title || 'Future Panel'} (Future Portfolio)`,
      subtitle: f.desc || f.description || 'Planned engineered panel expansion category',
      href: '/products#future-portfolio',
      keywords: `future portfolio ${f.name || f.title || ''} ${f.desc || f.description || ''}`
    })),
    ...INDUSTRIES_LIST.map((ind) => ({
      id: `ind-${ind.id}`,
      type: 'Industries',
      title: ind.title,
      subtitle: ind.shortDesc,
      href: `/industries#${ind.id}`,
      keywords: `${ind.title} ${ind.shortDesc} ${ind.detail} ${(ind.applications || []).join(' ')}`
    })),
    ...posts.map((post) => ({
      id: `post-${post.slug}`,
      type: 'Guides & Blog',
      title: post.title,
      subtitle: `${post.category} · ${post.readingTime} — ${post.summary}`,
      href: `/materials-intelligence/${post.slug}`,
      keywords: `${post.title} ${post.category} ${post.summary} ${(post.seoKeywords || []).join(' ')} ${(post.keyTakeaways || []).join(' ')}`
    })),
    ...LEADERSHIP_PROFILES.map((leader) => ({
      id: `leader-${leader.id}`,
      type: 'Leadership',
      title: `${leader.name} — ${leader.role}`,
      subtitle: leader.focus,
      href: `/leadership#${leader.id}`,
      keywords: `${leader.name} ${leader.role} ${leader.focus} ${leader.overviewBio} ${(leader.responsibilityList || []).join(' ')}`
    })),
    ...CORE_CAPABILITIES.map((c) => ({
      id: `cap-${c.index}`,
      type: 'Company',
      title: c.title,
      subtitle: c.description,
      href: '/about#manufacturing',
      keywords: `capability ${c.title} ${c.description}`
    })),
    ...RESEARCH_CATEGORIES.map((r) => ({
      id: `res-${r.index}`,
      type: 'Guides & Blog',
      title: `${r.title} (Research Domain)`,
      subtitle: r.description,
      href: '/materials-intelligence',
      keywords: `research ${r.title} ${r.description}`
    })),
    ...GROWTH_ROADMAP_PHASES.map((g) => ({
      id: `phase-${g.phase}`,
      type: 'Company',
      title: `${g.phase}: ${g.title}`,
      subtitle: g.description,
      href: '/partnerships#roadmap',
      keywords: `roadmap ${g.phase} ${g.title} ${g.description}`
    })),
    ...COMPANY_VALUES.map((v) => ({
      id: `val-${v.title}`,
      type: 'Company',
      title: `${v.title} — NEOM Value`,
      subtitle: v.description,
      href: '/about#vision-mission',
      keywords: `value ${v.title} ${v.description}`
    })),
    ...GOVERNANCE_PILLARS.map((gp) => ({
      id: `gov-${gp.title}`,
      type: 'Company',
      title: `${gp.title} — Governance`,
      subtitle: gp.description,
      href: '/leadership#governance',
      keywords: `governance ${gp.title} ${gp.description}`
    })),
    {
      id: `event-${FEATURED_CONFERENCE_EVENT.id}`,
      type: 'Company',
      title: `${FEATURED_CONFERENCE_EVENT.conferenceTitle} — National Conference`,
      subtitle: `${FEATURED_CONFERENCE_EVENT.organiser} · ${FEATURED_CONFERENCE_EVENT.dateDisplay} · ${FEATURED_CONFERENCE_EVENT.neomSpeaker}`,
      href: '/gallery#featured-event',
      keywords: `gallery event conference ${FEATURED_CONFERENCE_EVENT.conferenceTitle} ${FEATURED_CONFERENCE_EVENT.sessionTitle} ${FEATURED_CONFERENCE_EVENT.sessionSubtitle} ${FEATURED_CONFERENCE_EVENT.organiser} ${FEATURED_CONFERENCE_EVENT.venue} ${FEATURED_CONFERENCE_EVENT.neomSpeaker}`
    },
    ...STATIC_PAGES
  ];

  const terms = q.split(/\s+/).filter(Boolean);

  let results = index;
  if (typeFilter && typeFilter !== 'All') {
    results = results.filter((item) => item.type === typeFilter);
  }

  if (terms.length > 0) {
    results = results
      .map((item) => {
        const titleLow = String(item.title || '').toLowerCase();
        const subLow = String(item.subtitle || '').toLowerCase();
        const keyLow = String(item.keywords || '').toLowerCase();
        let score = 0;
        for (const t of terms) {
          if (titleLow.includes(t)) score += 10;
          else if (subLow.includes(t)) score += 5;
          else if (keyLow.includes(t)) score += 2;
          else return null;
        }
        return { ...item, score };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score);
  }

  return NextResponse.json({
    ok: true,
    totalIndexed: index.length,
    count: results.length,
    results: results.slice(0, 24).map(({ keywords, score, ...clean }) => clean)
  });
}
