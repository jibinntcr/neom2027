import fs from 'node:fs';
import path from 'node:path';
import { STORAGE_DIR } from '@/lib/storage';
import { getMongoDatabase } from '@/lib/mongodb';

export const POSTS_JSON_PATH = path.join(STORAGE_DIR, 'posts.json');

export function normalizePostType(type) {
  const raw = String(type || '').trim();
  if (!raw || raw.toLowerCase() === 'seo article' || raw.toLowerCase() === 'seo guide') {
    return 'Materials Intelligence';
  }
  return raw;
}

// Initial research-led articles strictly following Section 12 of the Master Brief
export const INITIAL_SEO_POSTS = [
  {
    id: 'post-understanding-commercial-plywood-grades',
    slug: 'understanding-commercial-plywood-grades',
    title: 'Understanding Commercial Plywood Grades',
    type: 'Research Brief',
    category: 'Plywood Fundamentals',
    brand: 'NEOM Panels',
    featured: true,
    status: 'published',
    publishedAt: '2026-11-18T09:00:00Z',
    updatedAt: '2026-11-28T09:00:00Z',
    author: 'NEOM Materials Intelligence Desk',
    readingTime: '6 min read',
    coverImage: '/assets/neom-real/neom-commercial-plywood-stack.jpg',
    coverImageAlt: 'Cross-section of multi-ply commercial plywood layers',
    summary:
      'A structured buyer and specifier guide to how commercial plywood grades are classified by bonding system, veneer selection, moisture exposure and intended interior application.',
    keyTakeaways: [
      'Commercial plywood grades reflect the relationship between core wood species, adhesive bonding system and expected ambient humidity.',
      'Moisture-Resistant (MR) grades are suited to dry and normal indoor interior applications—they are not waterproof.',
      'Evaluating grade alongside core composition, dimensional stability and surface preparation prevents costly downstream fabrication issues.'
    ],
    comparisonTable: {
      headers: ['Parameter', 'Interior / MR Grade Context', 'Higher Moisture-Exposure Context'],
      rows: [
        ['Primary Use Environment', 'Dry interior furniture, cabinetry, partitions', 'Humid zones such as kitchens and utility cabinetry'],
        ['Bonding Focus', 'Resists ambient indoor humidity', 'Formulated for elevated moisture resistance'],
        ['Key Spec Check', 'Core uniformity, flatness, face veneer quality', 'Verified grade classification & edge sealing'],
        ['Selection Principle', 'Match to actual indoor exposure & finishing method', 'Confirm verified product specification before ordering']
      ]
    },
    sections: [
      {
        heading: '1. Why "Commercial Plywood" Is a Broad Category',
        body: 'In everyday trade conversations, the term commercial plywood is often used loosely to describe standard interior-grade plywood. In reality, performance varies substantially depending on veneer species, core layup, moisture conditioning, adhesive chemistry and pressing discipline. Understanding what sits beneath the face veneer is essential for furniture makers, interior contractors and project buyers.'
      },
      {
        heading: '2. Bonding Systems and Exposure Alignment',
        body: 'Panel grades are closely tied to the adhesive system used to bond veneer layers together. Interior moisture-resistant grades are engineered for normal indoor humidity in living rooms, bedrooms, offices and dry cabinetry. Where elevated humidity or occasional water contact is expected, buyers should review verified higher moisture-resistance grades and ensure edges are properly sealed during fabrication.'
      },
      {
        heading: '3. Beyond the Label: What to Verify Before Specifying',
        body: 'Rather than relying on generic market terminology, specifiers should evaluate four tangible factors: core composition and absence of excessive core gaps, nominal thickness consistency across the sheet, face and back veneer smoothness for laminate or veneer pressing, and verified grade documentation from the supplier.'
      }
    ],
    seoTitle: 'Understanding Commercial Plywood Grades | Materials Intelligence | NEOM Panels',
    seoDescription:
      'Learn how commercial plywood grades are classified by bonding system, veneer quality, core composition and interior application suitability.',
    seoKeywords: [
      'commercial plywood grades',
      'plywood fundamentals',
      'interior plywood selection India',
      'engineered wood panels',
      'NEOM Panels Materials Intelligence'
    ]
  },
  {
    id: 'post-what-makes-up-an-engineered-wood-panel',
    slug: 'what-makes-up-an-engineered-wood-panel',
    title: 'What Makes Up an Engineered Wood Panel?',
    type: 'Research Brief',
    category: 'Engineered Panel Basics',
    brand: 'NEOM Panels',
    featured: true,
    status: 'published',
    publishedAt: '2026-11-16T09:00:00Z',
    updatedAt: '2026-11-28T09:00:00Z',
    author: 'NEOM Materials Intelligence Desk',
    readingTime: '5 min read',
    coverImage: '/assets/hero-architectural-panels.jpg',
    coverImageAlt: 'Engineered wood panel anatomy and natural veneer layers',
    summary:
      'An anatomical breakdown of engineered wood panels—exploring veneers, fibres, particles, adhesives, pressing cycles and how engineered construction overcomes the limitations of solid timber.',
    keyTakeaways: [
      'Engineered wood panels combine wood elements (veneers, strands, fibres or particles) with adhesives under controlled heat and pressure.',
      'Cross-lamination in plywood balances grain movement, improving dimensional stability compared to solid wood.',
      'Different engineered board formats serve distinct machining, load-bearing, surface finishing and commercial cost objectives.'
    ],
    sections: [
      {
        heading: '1. The Core Idea Behind Engineered Wood',
        body: 'Solid natural timber expands, contracts and warps unevenly across its grain as humidity changes. Engineered wood panels solve this challenge by breaking timber into veneers, fibres or particles and reconstructing them into flat, predictable, wide-format sheets with consistent mechanical and surface behaviour.'
      },
      {
        heading: '2. Primary Building Blocks of a Panel',
        body: 'Every engineered panel is defined by three interacting inputs: the lignocellulosic wood component (rotary-cut veneers for plywood, refined wood fibres for MDF/HDHMR, or graded wood chips for particle board), the resin or bonding system that cures under heat and pressure, and the surface preparation (sanding, calibration or decorative overlay).'
      },
      {
        heading: '3. Matching Construction to Purpose',
        body: 'No single engineered panel is optimal for every task. Plywood excels where screw-holding, cross-grain stability and structural joinery are priorities; fibreboards offer smooth routing and uniform density for profiled shutters; and packaging-grade plywood prioritizes practical strength and commercial efficiency for crates and enclosures.'
      }
    ],
    seoTitle: 'What Makes Up an Engineered Wood Panel? | Materials Intelligence | NEOM Panels',
    seoDescription:
      'Explore the anatomy of engineered wood panels—wood veneers, fibres, adhesives, pressing and why panel construction determines real-world performance.',
    seoKeywords: [
      'engineered wood panels',
      'engineered panel basics',
      'wood panel composition',
      'panel materials India'
    ]
  },
  {
    id: 'post-plywood-vs-mdf-vs-hdhmr',
    slug: 'plywood-vs-mdf-vs-hdhmr',
    title: 'Plywood vs MDF vs HDHMR',
    type: 'Material Comparison',
    category: 'Material Comparisons',
    brand: 'NEOM Panels',
    featured: true,
    status: 'published',
    publishedAt: '2026-11-14T09:00:00Z',
    updatedAt: '2026-11-28T09:00:00Z',
    author: 'NEOM Materials Intelligence Desk',
    readingTime: '7 min read',
    coverImage: '/assets/product-engineered-boards.jpg',
    coverImageAlt: 'Comparison of plywood, MDF and HDHMR engineered board cross-sections',
    summary:
      'An objective, application-first comparison of Plywood, Medium Density Fibreboard (MDF) and High Density High Moisture Resistance (HDHMR) boards for furniture, modular kitchens and interior design.',
    keyTakeaways: [
      'Plywood uses cross-laminated wood veneers for strong screw-holding and structural carcass reliability.',
      'MDF provides an ultra-smooth, uniform fibre matrix ideal for routing, CNC carving and painted dry-interior components.',
      'HDHMR offers higher density and improved moisture resistance compared to standard MDF, making it popular for modular shutters and humid interior zones.'
    ],
    comparisonTable: {
      headers: ['Attribute', 'Plywood', 'MDF', 'HDHMR'],
      rows: [
        ['Core Structure', 'Cross-laminated wood veneers', 'Compressed fine wood fibres', 'High-density moisture-resistant wood fibres'],
        ['Machining & Routing', 'Clean cutting; edges require banding', 'Excellent smooth CNC profiling', 'Clean high-density CNC routing'],
        ['Fastener Holding', 'High across face and ply edges', 'Moderate; requires proper hardware', 'Improved over standard MDF'],
        ['Typical Interior Uses', 'Carcasses, structural joinery, cabinetry', 'Dry decorative panels, routed shutters', 'Modular shutters, humid-zone cabinetry']
      ]
    },
    sections: [
      {
        heading: '1. Moving Past "Which Material Is Best?"',
        body: 'In modern furniture and interior architecture, asking whether plywood is universally better than MDF or HDHMR misses the point. Each substrate behaves differently under load, humidity, CNC machining and surface finishing. Smart specification combines materials where each performs best.'
      },
      {
        heading: '2. Where Plywood Leads',
        body: 'Because plywood is built from alternating layers of real wood veneer, it delivers reliable load-bearing strength, strong hinge and screw retention, and resilience in cabinet carcasses, beds, wardrobes and site-built joinery.'
      },
      {
        heading: '3. Where MDF and HDHMR Fit',
        body: 'Standard MDF shines in dry interior applications requiring crisp routed profiles or seamless painted finishes. HDHMR increases fibre compaction and moisture resistance, serving modular kitchen shutters and interior elements where smooth surface finish and dimensional consistency are prized.'
      }
    ],
    seoTitle: 'Plywood vs MDF vs HDHMR: Objective Material Comparison | NEOM Panels',
    seoDescription:
      'Compare Plywood, MDF and HDHMR across core construction, moisture behaviour, machining, screw-holding and modular furniture applications.',
    seoKeywords: [
      'Plywood vs MDF vs HDHMR',
      'engineered wood comparison',
      'furniture panel materials',
      'modular kitchen board materials'
    ]
  },
  {
    id: 'post-understanding-panel-core-construction',
    slug: 'understanding-panel-core-construction',
    title: 'Understanding Panel Core Construction',
    type: 'Research Brief',
    category: 'Panel Construction',
    brand: 'NEOM Panels',
    featured: true,
    status: 'published',
    publishedAt: '2026-11-12T09:00:00Z',
    updatedAt: '2026-11-28T09:00:00Z',
    author: 'NEOM Materials Intelligence Desk',
    readingTime: '6 min read',
    coverImage: '/assets/neom-real/neom-hardwood-panels.jpg',
    coverImageAlt: 'Layered hardwood veneer panel stacks in production hall',
    summary:
      'Why the hidden inner core—veneer alignment, alternating grain orientation, core gap control and species consistency—determines flatness, machining quality and long-term panel reliability.',
    keyTakeaways: [
      'A panel’s outer face only tells part of the story; dimensional stability originates in the core layup.',
      'Odd-numbered symmetrical ply layups balance internal stresses so sheets remain flat after cutting.',
      'Controlling core overlaps and voids is critical for clean edge-banding and dependable hardware mounting.'
    ],
    sections: [
      {
        heading: '1. Symmetrical Cross-Lamination',
        body: 'In multi-ply wood panels, adjacent veneer layers are oriented with their grain directions perpendicular to one another, arranged symmetrically around a central core ply. This symmetry neutralizes natural wood movement and resists warping across seasonal humidity shifts.'
      },
      {
        heading: '2. Core Continuity and Machining Behaviour',
        body: 'When panels are processed on panel saws or CNC routers, hidden voids or overlapping core veneers immediately show up along cut edges—weakening edge-band adhesion and screw grip. Careful core veneer grading and assembly discipline are therefore fundamental indicators of panel quality.'
      },
      {
        heading: '3. Species Balance and Density',
        body: 'Core wood species influence panel weight, screw retention and pressing behaviour. Aligning core composition with the intended furniture, interior or packaging application ensures buyers neither over-specify nor under-specify their material.'
      }
    ],
    seoTitle: 'Understanding Panel Core Construction | Materials Intelligence | NEOM Panels',
    seoDescription:
      'Learn how symmetrical veneer layup, core continuity, wood species and pressing discipline determine plywood flatness and machining performance.',
    seoKeywords: [
      'plywood core construction',
      'panel engineering',
      'veneer layup',
      'wood panel quality'
    ]
  },
  {
    id: 'post-packing-grade-plywood-industrial-applications',
    slug: 'packing-grade-plywood-and-its-industrial-applications',
    title: 'Packing Grade Plywood and Its Industrial Applications',
    type: 'Application Guide',
    category: 'Product Applications',
    brand: 'NEOM Packing Grade Plywood',
    featured: false,
    status: 'published',
    publishedAt: '2026-11-08T09:00:00Z',
    updatedAt: '2026-11-28T09:00:00Z',
    author: 'NEOM Packaging Solutions Desk',
    readingTime: '5 min read',
    coverImage: '/assets/neom-real/neom-packing-plywood-production.jpg',
    coverImageAlt: 'Industrial packing grade plywood stacks beside hydraulic press',
    summary:
      'How industrial buyers select packing grade plywood for machinery crates, wooden boxes, skids and protective transit enclosures based on handling conditions and commercial needs.',
    keyTakeaways: [
      'Packing grade plywood balances structural protection, clean nail/screw holding and commercial efficiency for transit enclosures.',
      'Selection should be driven by cargo geometry, crate design, handling conditions and storage environment.',
      'Always confirm dimensional tolerances, moisture exposure requirements and export compliance expectations prior to production.'
    ],
    sections: [
      {
        heading: '1. Role of Plywood in Modern Industrial Packaging',
        body: 'Compared to rough sawn timber planks, plywood panels offer continuous surface coverage, lighter crate weight, uniform sheet sizing and rapid assembly for industrial boxes, machinery enclosures and protective dividers.'
      },
      {
        heading: '2. Specifying Around Real Handling Conditions',
        body: 'Effective packaging specification starts with the cargo: total load distribution, internal bracing, stacking height during warehousing, forklift handling and ambient transit humidity. Matching thickness and grade to these practical realities prevents both transit damage and unnecessary packaging cost.'
      }
    ],
    seoTitle: 'Packing Grade Plywood & Industrial Applications | NEOM Panels',
    seoDescription:
      'Practical guide to specifying packing grade plywood for industrial crates, wooden boxes, equipment packaging and transport protection.',
    seoKeywords: [
      'packing grade plywood',
      'industrial packing plywood',
      'plywood for wooden boxes and crates',
      'NEOM Packing Grade Plywood'
    ]
  },
  {
    id: 'post-how-engineered-wood-panels-are-manufactured',
    slug: 'how-engineered-wood-panels-are-manufactured',
    title: 'How Engineered Wood Panels Are Manufactured',
    type: 'Technical Explainer',
    category: 'Manufacturing & Technology',
    brand: 'NEOM Panels',
    featured: false,
    status: 'published',
    publishedAt: '2026-11-04T09:00:00Z',
    updatedAt: '2026-11-28T09:00:00Z',
    author: 'NEOM Manufacturing & Engineering Desk',
    readingTime: '6 min read',
    coverImage: '/assets/neom-real/neom-hot-press-machinery.jpg',
    coverImageAlt: 'Engineered wood panel hydraulic hot-pressing and production line',
    summary:
      'A step-by-step overview of how raw logs and veneers are conditioned, composed, bonded, hot-pressed, calibrated and inspected to create dependable engineered wood panels.',
    keyTakeaways: [
      'Consistent moisture conditioning of veneers before gluing is essential to prevent delamination and warping.',
      'Controlled hot-pressing temperature, pressure and cure time determine bond integrity.',
      'Post-press conditioning, edge trimming and sanding/calibration prepare the panel for accurate downstream fabrication.'
    ],
    sections: [
      {
        heading: '1. Veneer Preparation and Moisture Control',
        body: 'Manufacturing begins with timber selection, rotary peeling into uniform veneers and controlled drying. Veneers that are too wet can create steam blisters during hot-pressing; veneers that are too dry can absorb adhesive unevenly.'
      },
      {
        heading: '2. Adhesive Application, Layup and Hot-Pressing',
        body: 'Graded veneers receive controlled adhesive spread and are assembled into cross-laminated stacks. Pre-pressing consolidates the stack before hydraulic hot-pressing cures the resin under defined heat and pressure.'
      },
      {
        heading: '3. Conditioning, Trimming and Quality Review',
        body: 'Freshly pressed sheets are stabilized, trimmed to square dimensions and sanded or calibrated for surface flatness before undergoing dimensional and visual inspection prior to commercial dispatch.'
      }
    ],
    seoTitle: 'How Engineered Wood Panels Are Manufactured | NEOM Panels',
    seoDescription:
      'Step-by-step overview of engineered wood panel manufacturing—from veneer conditioning and cross-laminated layup to hot-pressing and calibration.',
    seoKeywords: [
      'how engineered wood panels are manufactured',
      'plywood manufacturing process',
      'wood panel engineering India'
    ]
  }
];

function ensurePostsFileInitialized() {
  fs.mkdirSync(STORAGE_DIR, { recursive: true });
  if (!fs.existsSync(POSTS_JSON_PATH)) {
    fs.writeFileSync(POSTS_JSON_PATH, JSON.stringify(INITIAL_SEO_POSTS, null, 2), 'utf8');
  }
}

export function slugifyTitle(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 96);
}

export function getLocalPosts() {
  ensurePostsFileInitialized();
  try {
    const raw = fs.readFileSync(POSTS_JSON_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.map((p) => ({ ...p, type: normalizePostType(p.type) }));
    }
  } catch (_) {
    // Fallback to initial seed
  }
  return INITIAL_SEO_POSTS.map((p) => ({ ...p, type: normalizePostType(p.type) }));
}

export function saveLocalPosts(posts) {
  ensurePostsFileInitialized();
  const normalized = (posts || []).map((p) => ({ ...p, type: normalizePostType(p.type) }));
  fs.writeFileSync(POSTS_JSON_PATH, JSON.stringify(normalized, null, 2), 'utf8');
}

export async function getAllPosts({ includeDrafts = false } = {}) {
  let posts = getLocalPosts();

  try {
    const db = await getMongoDatabase();
    if (db) {
      const col = db.collection('posts');
      const count = await col.countDocuments();
      if (count === 0 && posts.length > 0) {
        await col.insertMany(posts.map((p) => ({ ...p, type: normalizePostType(p.type) })));
      } else if (count > 0) {
        const mongoPosts = await col.find({}, { projection: { _id: 0 } }).toArray();
        if (mongoPosts.length > 0) {
          posts = mongoPosts.map((p) => ({ ...p, type: normalizePostType(p.type) }));
          saveLocalPosts(posts);
        }
      }
    }
  } catch (_) {
    // Fallback to local posts
  }

  const filtered = includeDrafts
    ? posts
    : posts.filter((p) => (p.status || 'published') === 'published');

  return filtered.sort(
    (a, b) => new Date(b.publishedAt || 0).getTime() - new Date(a.publishedAt || 0).getTime()
  );
}

export async function getPostBySlug(slug, { includeDrafts = false } = {}) {
  const posts = await getAllPosts({ includeDrafts });
  return posts.find((p) => p.slug === slug || p.id === slug) || null;
}

export async function upsertPost(payload) {
  const posts = await getAllPosts({ includeDrafts: true });
  const now = new Date().toISOString();

  const title = String(payload.title || '').trim();
  if (!title) {
    throw new Error('Post title is required.');
  }

  const slug = payload.slug ? slugifyTitle(payload.slug) : slugifyTitle(title);
  const existingIdx = posts.findIndex(
    (p) => (payload.id && p.id === payload.id) || p.slug === slug
  );
  const existing = existingIdx >= 0 ? posts[existingIdx] : null;

  const sections = Array.isArray(payload.sections)
    ? payload.sections.filter((s) => s && (s.heading || s.body))
    : typeof payload.content === 'string' && payload.content.trim()
      ? payload.content
          .trim()
          .split(/\n{2,}/)
          .map((block, idx) => {
            const lines = block.trim().split('\n');
            if (lines.length > 1 && lines[0].length < 110) {
              return {
                heading: lines[0].replace(/^#+\s*/, ''),
                body: lines.slice(1).join(' ').trim()
              };
            }
            return {
              heading: idx === 0 ? 'Overview' : `Section ${idx + 1}`,
              body: block.trim()
            };
          })
      : existing?.sections || [];

  const keyTakeaways = Array.isArray(payload.keyTakeaways)
    ? payload.keyTakeaways.map((k) => String(k).trim()).filter(Boolean)
    : typeof payload.keyTakeaways === 'string'
      ? payload.keyTakeaways
          .split('\n')
          .map((k) => k.trim())
          .filter(Boolean)
      : existing?.keyTakeaways || [];

  const seoKeywords = Array.isArray(payload.seoKeywords)
    ? payload.seoKeywords.map((k) => String(k).trim()).filter(Boolean)
    : typeof payload.seoKeywords === 'string'
      ? payload.seoKeywords
          .split(',')
          .map((k) => k.trim())
          .filter(Boolean)
      : existing?.seoKeywords || ['NEOM Panels', 'engineered wood panels India'];

  const record = {
    id: existing?.id || payload.id || `post-${Date.now()}`,
    slug,
    title,
    type: normalizePostType(payload.type || existing?.type || 'Research Brief'),
    category: String(payload.category || existing?.category || 'Plywood Fundamentals').trim(),
    brand: String(payload.brand || existing?.brand || 'NEOM Panels').trim(),
    featured:
      payload.featured !== undefined ? Boolean(payload.featured) : Boolean(existing?.featured),
    status: String(payload.status || existing?.status || 'published').trim(),
    publishedAt: existing?.publishedAt || payload.publishedAt || now,
    updatedAt: now,
    author: String(payload.author || existing?.author || 'NEOM Materials Intelligence Desk').trim(),
    readingTime: String(payload.readingTime || existing?.readingTime || '5 min read').trim(),
    coverImage: String(
      payload.coverImage || existing?.coverImage || '/assets/product-structural-plywood.jpg'
    ).trim(),
    coverImageAlt: String(
      payload.coverImageAlt || existing?.coverImageAlt || title
    ).trim(),
    summary: String(payload.summary || existing?.summary || '').trim(),
    keyTakeaways,
    comparisonTable: payload.comparisonTable || existing?.comparisonTable || null,
    sections,
    seoTitle: String(payload.seoTitle || `${title} | Materials Intelligence | NEOM Panels`).trim(),
    seoDescription: String(payload.seoDescription || payload.summary || title).trim(),
    seoKeywords
  };

  if (existingIdx >= 0) {
    posts[existingIdx] = record;
  } else {
    posts.unshift(record);
  }

  saveLocalPosts(posts);

  try {
    const db = await getMongoDatabase();
    if (db) {
      await db.collection('posts').updateOne({ id: record.id }, { $set: record }, { upsert: true });
    }
  } catch (_) {
    // Local durable store already updated
  }

  return record;
}

export async function deletePostBySlugOrId(identifier) {
  const posts = await getAllPosts({ includeDrafts: true });
  const target = posts.find((p) => p.id === identifier || p.slug === identifier);
  if (!target) {
    return false;
  }
  const remaining = posts.filter((p) => p.id !== target.id && p.slug !== target.slug);
  saveLocalPosts(remaining);

  try {
    const db = await getMongoDatabase();
    if (db) {
      await db.collection('posts').deleteOne({ id: target.id });
    }
  } catch (_) {
    // Ignore
  }
  return true;
}
