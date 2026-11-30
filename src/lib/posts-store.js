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
  },
  {
    id: 'post-home-plywood-room-by-room-guide',
    slug: 'how-to-choose-plywood-for-your-home-room-by-room-guide',
    title: 'How to Choose the Right Plywood for Your Home: A Plain-English Room-by-Room Guide',
    type: 'Homeowner Guide',
    category: 'Buyer & Homeowner Guides',
    brand: 'NEOM Panels',
    featured: true,
    status: 'published',
    publishedAt: '2026-11-29T09:00:00Z',
    updatedAt: '2026-11-30T09:00:00Z',
    author: 'NEOM Materials Intelligence Desk',
    readingTime: '5 min read',
    coverImage: '/assets/neom-edu/mi-interior-application.jpg',
    coverImageAlt: 'Sunlit modern home interior with custom wooden wardrobe and fluted wood wall panelling',
    summary:
      'Confused by plywood shop jargon? Here is a simple, room-by-room guide for homeowners explaining which panel grade and thickness works best for wardrobes, beds, kitchens and living rooms.',
    keyTakeaways: [
      'Dry rooms (bedrooms, study rooms, living rooms) perform reliably with Commercial (MR) plywood or STARWOOD SELECT.',
      'Kitchens, utility spaces and humid areas benefit from denser Hardwood Panels or higher moisture-resistant bonding grades.',
      'Most wardrobe carcasses and shutters use 18 mm–19 mm sheets, drawers use 12 mm, and back panels use 6 mm–8 mm.'
    ],
    comparisonTable: {
      headers: ['Home Area', 'Recommended Panel Type', 'Common Thickness', 'Practical Tip'],
      rows: [
        ['Bedroom Wardrobes & Beds', 'Commercial Plywood (MR) / STARWOOD SELECT', '18 mm–19 mm carcass · 6 mm–8 mm back', 'Focus on sheet flatness so tall doors stay aligned'],
        ['Living Room TV Unit & Shelving', 'Commercial Plywood / STARWOOD SIGNATURE', '18 mm shelves · 12 mm drawers', 'Check sanded face smoothness before laminate pressing'],
        ['Modular Kitchen & Utility', 'Hardwood Panels / High Moisture-Resistant Grade', '18 mm–19 mm base & wall units', 'Seal all cut edges tightly around sinks and appliances'],
        ['Shipping Crates & Storage Boxes', 'NEOM Packing Grade Plywood', '6 mm–12 mm depending on load', 'Strictly for packaging & transit—never for home furniture']
      ]
    },
    sections: [
      {
        heading: '1. Start With One Simple Question: Is the Room Dry or Humid?',
        body: 'You do not need to memorize dozens of factory codes to buy the right plywood. Simply look at how much water or steam the furniture will face every day. Dry bedrooms, living rooms and home offices only experience normal indoor humidity, whereas kitchen sink units and bathroom vanities face constant dampness.'
      },
      {
        heading: '2. Understanding Thicknesses Without Guesswork',
        body: 'In almost every Indian home interior, three thicknesses do 90% of the work: 18 mm or 19 mm for strong outer frames, shelves and wardrobe shutters; 12 mm for drawer boxes and lighter partitions; and 6 mm or 8 mm for wardrobe back panels and drawer bottoms.'
      },
      {
        heading: '3. Why Choosing the Right Grade Saves Money Long Term',
        body: 'Buying low-grade packing plywood for home furniture leads to sagging shelves, loose hinges and early replacement. Conversely, matching Commercial Plywood to dry rooms and denser Hardwood Panels to high-load or humid joinery gives you decades of dependable performance at a sensible budget.'
      }
    ],
    seoTitle: 'How to Choose Plywood for Your Home (Room-by-Room Guide) | NEOM Panels',
    seoDescription:
      'A plain-English room-by-room plywood buying guide for Indian homeowners covering wardrobes, kitchens, thicknesses in mm and commercial vs hardwood panels.',
    seoKeywords: [
      'how to choose plywood for home India',
      'best plywood for wardrobe and kitchen',
      'plywood thickness guide mm',
      'commercial plywood vs hardwood plywood'
    ]
  },
  {
    id: 'post-mr-vs-bwr-vs-bwp-explained',
    slug: 'mr-vs-bwr-vs-bwp-plywood-explained-for-homeowners',
    title: 'MR vs BWR vs BWP Plywood Explained: A Simple Water-Resistance Guide',
    type: 'Homeowner Guide',
    category: 'Buyer & Homeowner Guides',
    brand: 'NEOM Panels',
    featured: true,
    status: 'published',
    publishedAt: '2026-11-28T11:00:00Z',
    updatedAt: '2026-11-30T09:00:00Z',
    author: 'NEOM Materials Intelligence Desk',
    readingTime: '4 min read',
    coverImage: '/assets/neom-edu/mi-plywood-anatomy.jpg',
    coverImageAlt: 'Stepped cross-section of multi-ply plywood showing alternating cross-laminated veneer layers',
    summary:
      'Every carpenter mentions MR, BWR and BWP—but what do those letters actually mean in everyday life? Learn how moisture-resistant bonding works in plain English.',
    keyTakeaways: [
      'MR (Moisture Resistant) is standard Commercial Plywood for dry indoor furniture—it handles room humidity, not standing water.',
      'BWR (Boiling Water Resistant) uses stronger phenolic bonding for semi-humid interiors and steam-exposed areas.',
      'BWP (Boiling Water Proof) offers the highest water resistance for wet kitchen sink cabinets and bathroom vanities.'
    ],
    sections: [
      {
        heading: '1. MR Grade (Moisture Resistant / Commercial Plywood)',
        body: 'MR stands for Moisture Resistant—not waterproof. It is engineered to withstand normal indoor humidity inside bedrooms, living rooms and offices. It is the most popular and economical choice for wardrobes, bookshelves, study desks and bed frames.'
      },
      {
        heading: '2. BWR Grade (Boiling Water Resistant)',
        body: 'BWR plywood uses stronger synthetic phenolic resin cured under hydraulic hot-pressing. It resists steam, kitchen humidity and occasional splashes far better than MR grade, making it a strong choice for utility rooms and kitchen wall cabinets.'
      },
      {
        heading: '3. BWP Grade (Boiling Water Proof / Marine-Class Bonding)',
        body: 'BWP is built for areas that face regular water contact—such as under-sink kitchen base units and bathroom vanities. Regardless of grade, always remind your carpenter to seal exposed cut edges with laminate or edge-banding so moisture cannot seep into the core.'
      }
    ],
    seoTitle: 'MR vs BWR vs BWP Plywood Difference Explained Simply | NEOM Panels',
    seoDescription:
      'Understand the plain-English difference between MR, BWR and BWP plywood grades in India so you pick the right moisture resistance for every room.',
    seoKeywords: [
      'MR vs BWR vs BWP plywood difference',
      'is commercial plywood waterproof',
      'best plywood for modular kitchen India',
      'plywood moisture grades explained'
    ]
  },
  {
    id: 'post-five-visual-checks-quality-plywood',
    slug: 'five-visual-checks-to-spot-quality-plywood-before-buying',
    title: '5 Visual Checks Anyone Can Do to Spot Quality Plywood Before Buying',
    type: 'Homeowner Guide',
    category: 'Buyer & Homeowner Guides',
    brand: 'NEOM Panels',
    featured: false,
    status: 'published',
    publishedAt: '2026-11-27T10:00:00Z',
    updatedAt: '2026-11-30T09:00:00Z',
    author: 'NEOM Materials Intelligence Desk',
    readingTime: '4 min read',
    coverImage: '/assets/neom-edu/mi-edge-inspection.jpg',
    coverImageAlt: 'Architect hands checking uniform plywood edge thickness with a brass Vernier calliper',
    summary:
      'You do not need technical lab equipment to judge a plywood sheet. Here are five 60-second visual checks any homeowner or buyer can perform right at the showroom.',
    keyTakeaways: [
      'Inspect all four cut edges for neat, continuous horizontal layers with minimal core gaps or overlapping plies.',
      'Check thickness at both the corners and centre—calibrated panels keep uniform thickness for crisp modular cabinetry.',
      'Confirm the sheet lies flat without bowing and has a smooth, splinter-free face veneer.'
    ],
    sections: [
      {
        heading: '1. Inspect the Exposed Cut Edge First',
        body: 'The edge tells the true story of what sits inside a board. Look for tidy, evenly stacked veneer layers without wide hollow gaps or messy overlapping core strips. Tighter cores mean stronger screw holding and cleaner hinge alignment.'
      },
      {
        heading: '2. Check Flatness and Corner-to-Centre Thickness',
        body: 'Sight along the length of the sheet to ensure it is not bent or wavy. If you are building modular furniture with factory edge-banding, ask specifically for calibrated plywood so every sheet matches uniform nominal thickness.'
      },
      {
        heading: '3. Feel the Weight, Surface Sanding and Confirm the Grade',
        body: 'Quality hardwood and commercial sheets feel solid for their thickness and have a smoothly sanded top face free of rough patches. Finally, confirm the exact grade and intended application with your supplier before dispatch.'
      }
    ],
    seoTitle: '5 Visual Checks to Spot Quality Plywood Before Buying | NEOM Panels',
    seoDescription:
      'Learn 5 practical 60-second visual checks to inspect plywood core gaps, calibrated thickness, flatness and veneer quality before buying.',
    seoKeywords: [
      'how to check plywood quality',
      'plywood core gap check',
      'calibrated plywood explained',
      'plywood buying checklist India'
    ]
  },
  {
    id: 'post-starwood-select-signature-supreme-tier-guide',
    slug: 'starwood-select-signature-supreme-tier-guide',
    title: 'STARWOOD SELECT vs SIGNATURE vs SUPREME: Which Plywood Tier Fits Your Project?',
    type: 'Buyer Guide',
    category: 'Buyer & Homeowner Guides',
    brand: 'STARWOOD',
    featured: true,
    status: 'published',
    publishedAt: '2026-11-30T10:00:00Z',
    updatedAt: '2026-11-30T10:00:00Z',
    author: 'NEOM Panels Product Desk',
    readingTime: '5 min read',
    coverImage: '/assets/neom-real/neom-commercial-plywood-stack.jpg',
    coverImageAlt: 'STARWOOD multi-ply plywood stacks engineered for structured interior selection',
    summary:
      'A clear tier-by-tier comparison of STARWOOD SELECT, SIGNATURE and SUPREME so homeowners, carpenters and interior architects can match each room to the right panel tier without overpaying.',
    keyTakeaways: [
      'STARWOOD SELECT is engineered for everyday utility furniture, dry wardrobes and cost-disciplined interior joinery.',
      'STARWOOD SIGNATURE balances elevated core uniformity and smooth veneer faces for modular kitchens, bespoke cabinetry and commercial interiors.',
      'STARWOOD SUPREME targets demanding architectural joinery where premium veneer selection, dimensional stability and verified construction matter most.'
    ],
    sections: [
      {
        heading: '1. Why Structured Tier Selection Beats Guesswork',
        body: 'In traditional timber markets, buyers are often shown confusing local grade names with no clear explanation of why one sheet costs more than another. STARWOOD organizes plywood selection into three transparent tiers—SELECT, SIGNATURE and SUPREME—so every room and budget has a clear, purpose-built fit.'
      },
      {
        heading: '2. Matching Each STARWOOD Tier to Real Rooms',
        body: 'Use STARWOOD SELECT for guest-room storage, loft enclosures, study tables and dry interior partitions. Step up to STARWOOD SIGNATURE for primary wardrobes, modular cabinetry carcasses and commercial retail fixtures where cleaner machining and flatter surfaces save finishing time. Specify STARWOOD SUPREME for flagship residential kitchens, architectural wall panelling and signature furniture pieces.'
      },
      {
        heading: '3. Confirming Verified Specifications Before Dispatch',
        body: 'Before finalizing quantities, share your required nominal thickness (6mm, 12mm, 16mm or 18mm), moisture exposure and finishing plan with the NEOM Panels desk so the exact verified product sheet is aligned with your order.'
      }
    ],
    seoTitle: 'STARWOOD SELECT vs SIGNATURE vs SUPREME Plywood Guide | NEOM Panels',
    seoDescription:
      'Compare STARWOOD SELECT, SIGNATURE and SUPREME plywood tiers by NEOM Panels to choose the right engineered wood panel for furniture and modular interiors.',
    seoKeywords: [
      'STARWOOD plywood tiers',
      'STARWOOD SELECT SIGNATURE SUPREME',
      'best plywood for modular interiors India',
      'NEOM Panels STARWOOD'
    ]
  },
  {
    id: 'post-calibrated-plywood-for-modular-kitchens-and-cnc-factories',
    slug: 'calibrated-plywood-for-modular-kitchens-and-cnc-factories',
    title: 'Calibrated Plywood for Modular Kitchens & CNC Factories: Why Thickness Tolerance Matters',
    type: 'Technical Guide',
    category: 'Modular & CNC Joinery',
    brand: 'NEOM Panels',
    featured: true,
    status: 'published',
    publishedAt: '2026-11-29T10:00:00Z',
    updatedAt: '2026-11-29T10:00:00Z',
    author: 'NEOM Engineering Desk',
    readingTime: '6 min read',
    coverImage: '/assets/neom-real/neom-hot-press-machinery.jpg',
    coverImageAlt: 'Multi-daylight hot press and calibration equipment in engineered plywood production',
    summary:
      'How uniform sheet calibration eliminates edge-banding misalignment, hinge wobble and laminate telegraphing in automated modular furniture factories and precision kitchens.',
    keyTakeaways: [
      'Even a 1mm thickness variation across a plywood sheet causes visible step-offs on PVC edge-banders and concealed soft-close hinges.',
      'Calibrated multi-ply panels are sanded to uniform thickness across the entire 8x4 sheet for clean CNC grooving and laminate pressing.',
      'Consistent panel calibration reduces workshop rework, adhesive waste and installation delays on site.'
    ],
    sections: [
      {
        heading: '1. What Calibration Actually Does to a Plywood Sheet',
        body: 'Standard uncalibrated plywood can vary slightly in thickness from the centre to the edges due to natural veneer compression differences. Calibrated plywood passes through precision wide-belt sanding heads that bring every square inch of the sheet to a uniform nominal thickness.'
      },
      {
        heading: '2. Why Modular Kitchen & OEM Factories Require It',
        body: 'Modern modular factories rely on panel saws, automated edge-banders and multi-boring CNC machines calibrated to tight tolerances. When sheet thickness fluctuates, edge-band trimming knives gouge laminates, cam-lock dowels misalign and cabinet shutters hang unevenly.'
      },
      {
        heading: '3. Pairing Calibration with Smooth Face Veneers',
        body: 'Uniform thickness works hand in hand with smooth, knot-free face veneers. Together, they allow high-gloss acrylics, matte laminates and architectural veneers to bond evenly without waves or shadow lines under kitchen task lighting.'
      }
    ],
    seoTitle: 'Calibrated Plywood for Modular Kitchens & CNC Factories | NEOM Panels',
    seoDescription:
      'Discover why calibrated plywood is essential for modular kitchens, edge-banding and CNC furniture factories in India. Technical guide by NEOM Panels.',
    seoKeywords: [
      'calibrated plywood India',
      'modular kitchen plywood thickness',
      'CNC furniture plywood supplier',
      'NEOM Panels engineered wood'
    ]
  },
  {
    id: 'post-hardwood-panels-vs-commercial-plywood-load-and-longevity',
    slug: 'hardwood-panels-vs-commercial-plywood-load-and-longevity',
    title: 'Hardwood Panels vs Commercial Plywood: Choosing for Load, Screw-Holding & Longevity',
    type: 'Materials Intelligence',
    category: 'Plywood Fundamentals',
    brand: 'NEOM Panels',
    featured: false,
    status: 'published',
    publishedAt: '2026-11-28T10:00:00Z',
    updatedAt: '2026-11-28T10:00:00Z',
    author: 'NEOM Materials Intelligence Desk',
    readingTime: '5 min read',
    coverImage: '/assets/neom-real/neom-hardwood-panels.jpg',
    coverImageAlt: 'Stacked dense hardwood plywood panels inside the NEOM manufacturing facility',
    summary:
      'Understand when dense hardwood core panels justify the upgrade over standard commercial plywood for heavy bookshelves, tall wardrobe shutters, office workstations and structural furniture.',
    keyTakeaways: [
      'Dense hardwood veneers deliver superior screw-holding strength for heavy hinges, drawer channels and repeated assembly.',
      'Tall wardrobe doors and wide shelving spans resist sagging far better when built with dense hardwood-core multi-ply panels.',
      'Smart project budgets often combine hardwood panels in high-load carcasses with commercial plywood in lighter secondary elements.'
    ],
    sections: [
      {
        heading: '1. Density and Screw-Holding in Everyday Use',
        body: 'Every time a heavy wardrobe door swings open or a kitchen drawer slides shut, the mounting screws transfer shear stress directly into the plywood core. Denser hardwood plies grip screw threads more tightly, preventing hinge cups from loosening after a few years of use.'
      },
      {
        heading: '2. Preventing Shelf Sag Across Wide Spans',
        body: 'Long bookshelves, TV consoles and retail display counters experience continuous downward load. Dense cross-laminated hardwood panels offer higher bending stiffness, keeping horizontal spans flat and clean.'
      },
      {
        heading: '3. Practical Hybrid Specification for Projects',
        body: 'Architects and contractors do not always need to specify one single panel everywhere. Using NEOM Hardwood Panels for kitchen carcasses, tall shutters and load-bearing desks while specifying Commercial Plywood for dry wall panelling and light storage achieves optimal performance and budget discipline.'
      }
    ],
    seoTitle: 'Hardwood Panels vs Commercial Plywood: Load & Longevity Guide | NEOM Panels',
    seoDescription:
      'Compare hardwood plywood panels and commercial plywood for screw-holding, bending stiffness and long-term furniture durability.',
    seoKeywords: [
      'hardwood plywood vs commercial plywood',
      'best plywood for heavy wardrobes',
      'high screw holding plywood India',
      'NEOM Hardwood Panels'
    ]
  },
  {
    id: 'post-monsoon-and-coastal-humidity-plywood-guide-kerala-india',
    slug: 'monsoon-and-coastal-humidity-plywood-guide-kerala-india',
    title: 'Plywood in Coastal & Monsoon Climates: Preventing Warping, Swelling & Delamination',
    type: 'Buyer Guide',
    category: 'Buyer & Homeowner Guides',
    brand: 'NEOM Panels',
    featured: false,
    status: 'published',
    publishedAt: '2026-11-27T10:00:00Z',
    updatedAt: '2026-11-27T10:00:00Z',
    author: 'NEOM Materials Intelligence Desk',
    readingTime: '6 min read',
    coverImage: '/assets/neom-edu/mi-edge-inspection.jpg',
    coverImageAlt: 'Close-up edge inspection of cross-laminated plywood layers for moisture readiness',
    summary:
      'Essential plywood selection, acclimatization and edge-sealing practices for high-humidity coastal regions like Kerala, Mumbai, Chennai and Goa during heavy monsoon seasons.',
    keyTakeaways: [
      'High ambient humidity in coastal India accelerates swelling along unsealed cut edges—even in moisture-resistant boards.',
      'Balanced laminate or veneer backing on BOTH sides of a panel prevents seasonal bowing and cupping.',
      'Allowing sheets to acclimatize flat on site for 24–48 hours before cutting reduces post-installation movement.'
    ],
    sections: [
      {
        heading: '1. Why Coastal Humidity Challenges Wood Panels',
        body: 'Wood is naturally hygroscopic: it absorbs moisture during monsoon months and releases it during dry summers. In coastal states like Kerala, relative humidity regularly crosses 80%, testing adhesive bonds and veneer balance.'
      },
      {
        heading: '2. The Golden Rule of Balanced Lamination & Edge Sealing',
        body: 'Never laminate only the front face of a wardrobe shutter while leaving the inside raw. Moisture enters the unlaminated side faster, causing the door to bow. Always apply a balancing liner laminate on the reverse face and seal every exposed cut edge with PVC edge-banding or waterproof primer.'
      },
      {
        heading: '3. Safe Storage Before Carpentry Begins',
        body: 'Store delivered plywood stacks flat on dry wooden battens off the concrete floor, away from damp exterior walls and direct rain splash. Proper storage preserves factory calibration until the day of fabrication.'
      }
    ],
    seoTitle: 'Plywood in Monsoon & Coastal Climates (Kerala & India Guide) | NEOM Panels',
    seoDescription:
      'Learn how to prevent plywood warping, swelling and delamination in high-humidity coastal and monsoon climates across Kerala and India.',
    seoKeywords: [
      'plywood for Kerala climate',
      'moisture resistant plywood monsoon India',
      'prevent plywood warping humidity',
      'coastal interior plywood guide'
    ]
  },
  {
    id: 'post-export-packing-grade-plywood-crates-boxes-industrial-guide',
    slug: 'export-packing-grade-plywood-crates-boxes-industrial-guide',
    title: 'Industrial Export Crates & Heavy Machinery Packaging: Selecting NEOM Packing Grade Plywood',
    type: 'Industrial Brief',
    category: 'Industrial Packaging',
    brand: 'NEOM Packing Grade Plywood',
    featured: false,
    status: 'published',
    publishedAt: '2026-11-26T10:00:00Z',
    updatedAt: '2026-11-26T10:00:00Z',
    author: 'NEOM Packaging Solutions Desk',
    readingTime: '5 min read',
    coverImage: '/assets/neom-real/neom-packing-plywood-production.jpg',
    coverImageAlt: 'NEOM Packing Grade Plywood production stacks prepared for industrial crate manufacturing',
    summary:
      'How logistics teams, machinery exporters and industrial crate makers choose cost-effective packing grade plywood for nail-holding, stacking strength and reliable transit protection.',
    keyTakeaways: [
      'Packing grade plywood delivers lightweight structural protection and fast nailing compared to heavy solid timber planks.',
      'Unlike raw solid-wood crates, engineered plywood panels naturally resist splitting during pneumatic nailing and strapping.',
      'Matching sheet thickness (6mm–18mm) to cargo weight and forklift handling avoids both transit damage and unnecessary freight cost.'
    ],
    sections: [
      {
        heading: '1. Why Exporters Prefer Plywood Over Solid Wood Planks',
        body: 'Solid timber crating is heavy, prone to splitting along the grain when nailed, and often requires complex heat-treatment paperwork. Engineered packing grade plywood offers wide, uniform sheets that assemble rapidly into rigid boxes and protective enclosures.'
      },
      {
        heading: '2. Matching Thickness to Cargo Load',
        body: 'Light industrial components and protective inner dividers typically use 6mm to 9mm packing plywood. Medium machinery enclosures and stacked pallet collars favour 12mm, while heavy engineering equipment and export skids rely on 15mm to 18mm sheets reinforced with timber battens.'
      },
      {
        heading: '3. Phased Commercial Dispatch for Industrial Buyers',
        body: 'NEOM Packing Grade Plywood supports recurring industrial buyers with consistent batch coordination and phased commercial delivery aligned to factory dispatch schedules.'
      }
    ],
    seoTitle: 'Industrial Export Crates & Packing Grade Plywood Guide | NEOM Panels',
    seoDescription:
      'Select the right NEOM Packing Grade Plywood for industrial crates, wooden boxes, machinery skids and export shipping enclosures in India.',
    seoKeywords: [
      'packing grade plywood India',
      'export crate plywood manufacturer',
      'industrial wooden box plywood',
      'NEOM Packing Grade Plywood'
    ]
  },
  {
    id: 'post-contract-manufacturing-and-oem-wood-panel-sourcing-india',
    slug: 'contract-manufacturing-and-oem-wood-panel-sourcing-india',
    title: 'Contract Manufacturing & OEM Wood Panel Sourcing in India: A Procurement Playbook',
    type: 'Industry Insight',
    category: 'Manufacturing & Supply',
    brand: 'NEOM Panels',
    featured: false,
    status: 'published',
    publishedAt: '2026-11-25T10:00:00Z',
    updatedAt: '2026-11-25T10:00:00Z',
    author: 'NEOM Commercial & Operations Desk',
    readingTime: '6 min read',
    coverImage: '/assets/neom-real/neom-dispatch-loading.jpg',
    coverImageAlt: 'NEOM Panels dispatch bay loading engineered wood panel batches for B2B partners',
    summary:
      'A practical B2B guide for furniture OEMs, regional distributors and private-label brands evaluating contract plywood manufacturing and structured supply partnerships in India.',
    keyTakeaways: [
      'Reliable OEM panel sourcing depends on documented core construction, press-cycle discipline and batch-to-batch repeatability.',
      'Hybrid own-and-partner manufacturing coordination helps scale regional supply without compromising specification oversight.',
      'Clear trial-batch verification before volume rollout protects brand reputation for private-label trade partners.'
    ],
    sections: [
      {
        heading: '1. Beyond Spot Purchasing: Why OEMs Need Specification Alignment',
        body: 'Furniture manufacturers and regional distributors lose margin when panel quality drifts from one truckload to the next. Contract manufacturing aligns timber species, adhesive formulation, face veneer grade and calibration tolerances upfront before production begins.'
      },
      {
        heading: '2. Evaluating a Manufacturing Partner',
        body: 'Look beyond price-per-square-foot quotes. Assess whether the partner understands core layup engineering, verifies moisture conditioning prior to hot-pressing, and can coordinate phased dispatch across seasonal demand spikes.'
      },
      {
        heading: '3. How NEOM Panels Structures B2B & Private-Label Discussions',
        body: 'NEOM Panels works with vetted production foundations and partner facilities to evaluate custom panel specifications, trial batches and long-term commercial supply agreements tailored to each buyer’s market.'
      }
    ],
    seoTitle: 'Contract Manufacturing & OEM Plywood Sourcing in India | NEOM Panels',
    seoDescription:
      'B2B procurement playbook for OEM furniture factories and private-label distributors evaluating contract wood panel manufacturing in India.',
    seoKeywords: [
      'contract plywood manufacturing India',
      'OEM engineered wood panels',
      'private label plywood supplier',
      'B2B plywood procurement NEOM'
    ]
  },
  {
    id: 'post-veneer-face-quality-and-laminate-bonding-best-practices',
    slug: 'veneer-face-quality-and-laminate-bonding-best-practices',
    title: 'Face Veneer Smoothness & Laminate Pressing: How to Avoid Telegraphing and Bubbling',
    type: 'Technical Guide',
    category: 'Modular & CNC Joinery',
    brand: 'NEOM Panels',
    featured: false,
    status: 'published',
    publishedAt: '2026-11-24T10:00:00Z',
    updatedAt: '2026-11-24T10:00:00Z',
    author: 'NEOM Engineering Desk',
    readingTime: '5 min read',
    coverImage: '/assets/starwoods-brand-showcase.jpg',
    coverImageAlt: 'Selected face veneers and multi-ply edges inspected with a brass calliper',
    summary:
      'Why smooth, tightly spliced face veneers and controlled panel moisture are critical before pressing high-gloss laminates, acrylic sheets or decorative natural veneers.',
    keyTakeaways: [
      'High-gloss laminates magnify every pinhole, rough grain patch or overlapped sub-veneer underneath—known as telegraphing.',
      'Even adhesive spread, clean dust-free sanding and uniform pressing pressure prevent edge lifting and air bubbles.',
      'Checking face veneer smoothness before cutting saves expensive decorative laminate sheets from being wasted.'
    ],
    sections: [
      {
        heading: '1. What Causes Laminate Telegraphing?',
        body: 'Telegraphing happens when underlying veneer roughness, core overlaps or sunken patches show through a thin 0.8mm or 1mm decorative laminate after adhesive curing. Smoothly sanded, well-composed face veneers eliminate this defect.'
      },
      {
        heading: '2. Surface Prep Before Adhesive Application',
        body: 'Always wipe sanded plywood faces free of fine sawdust before rolling PVA or contact adhesive. Trapped dust pockets weaken bonding and create micro-bubbles that expand in warm rooms.'
      },
      {
        heading: '3. Cold-Pressing vs Manual Clamping',
        body: 'Whenever possible, press laminated shutters inside a hydraulic cold press for uniform edge-to-edge pressure. For site carpentry, use closely spaced cauls and weighted flat stacks during curing.'
      }
    ],
    seoTitle: 'Face Veneer Quality & Laminate Bonding Best Practices | NEOM Panels',
    seoDescription:
      'Prevent laminate bubbling, edge lifting and telegraphing by choosing smooth face-veneer plywood and following disciplined pressing practices.',
    seoKeywords: [
      'laminate bonding plywood tips',
      'prevent laminate bubbling plywood',
      'smooth face veneer plywood India',
      'high gloss laminate substrate'
    ]
  },
  {
    id: 'post-wardrobe-and-cabinet-carcass-plywood-thickness-guide',
    slug: 'wardrobe-and-cabinet-carcass-plywood-thickness-guide',
    title: '6mm, 12mm, 16mm or 18mm? The Complete Plywood Thickness Guide for Wardrobes & Cabinets',
    type: 'Buyer Guide',
    category: 'Buyer & Homeowner Guides',
    brand: 'NEOM Panels',
    featured: false,
    status: 'published',
    publishedAt: '2026-11-23T10:00:00Z',
    updatedAt: '2026-11-23T10:00:00Z',
    author: 'NEOM Materials Intelligence Desk',
    readingTime: '5 min read',
    coverImage: '/assets/neom-edu/mi-plywood-anatomy.jpg',
    coverImageAlt: 'Stepped multi-ply cross-section illustrating plywood layer thickness',
    summary:
      'A plain-English thickness reference for homeowners and carpenters showing exactly where 6mm, 9mm, 12mm, 16mm and 18mm plywood belongs in modern home interiors.',
    keyTakeaways: [
      '18mm (or 19mm) plywood is the gold standard for wardrobe carcasses, kitchen boxes, bed platforms and heavy shutters.',
      '12mm plywood works cleanly for drawer sides, shallow shelves, ceiling pelmets and lighter vanity partitions.',
      '6mm to 8mm plywood is ideal for wardrobe back panels and drawer bottoms where lightweight rigidity is needed.'
    ],
    sections: [
      {
        heading: '1. Why Thickness Determines Structural Stiffness',
        body: 'Bending stiffness increases dramatically with thickness. Stepping up from 12mm to 18mm plywood makes a shelf more than three times stiffer under the same load, preventing drooping wardrobe shelves and binding sliding doors.'
      },
      {
        heading: '2. Room-by-Room Thickness Cheat Sheet',
        body: 'Use 18mm for kitchen base and wall carcasses, full-height wardrobe sides, hinged shutters and dining/study tops. Use 12mm for internal drawer boxes, shoe-rack dividers and decorative wall battens. Use 6mm for cabinet backings grooved neatly into the carcass.'
      },
      {
        heading: '3. Checking Nominal vs Actual Thickness',
        body: 'Always confirm calibrated nominal thickness on your quotation sheet—especially when installing European concealed hinges or tandem drawer channels that rely on exact 16mm or 18mm side walls.'
      }
    ],
    seoTitle: '6mm, 12mm, 16mm or 18mm Plywood Thickness Guide | NEOM Panels',
    seoDescription:
      'Plain-English plywood thickness guide for wardrobes, kitchen cabinets, drawer boxes and furniture. Know where to use 6mm, 12mm, 16mm and 18mm sheets.',
    seoKeywords: [
      'plywood thickness for wardrobe',
      '16mm vs 18mm plywood kitchen',
      'plywood thickness guide India',
      'best plywood thickness furniture'
    ]
  },
  {
    id: 'post-sustainable-timber-and-responsible-engineered-wood-manufacturing',
    slug: 'sustainable-timber-and-responsible-engineered-wood-manufacturing',
    title: 'Responsible Timber Sourcing & Disciplined Pressing: Inside Modern Engineered Wood Production',
    type: 'Research Brief',
    category: 'Manufacturing & Supply',
    brand: 'NEOM Panels',
    featured: false,
    status: 'published',
    publishedAt: '2026-11-22T10:00:00Z',
    updatedAt: '2026-11-22T10:00:00Z',
    author: 'NEOM Materials Intelligence Desk',
    readingTime: '5 min read',
    coverImage: '/assets/neom-real/neom-facility-overview.jpg',
    coverImageAlt: 'Organized engineered wood panel manufacturing hall with stacked timber sheets',
    summary:
      'How plantation-grown timber species, rotary veneer recovery and disciplined thermal pressing maximize material yield and extend the useful lifespan of interior wood products.',
    keyTakeaways: [
      'Rotary peeling converts plantation logs into thin veneers with far higher usable yield than traditional solid-wood sawing.',
      'Well-engineered panels that last 15–20+ years in interiors reduce replacement waste and lifecycle environmental impact.',
      'Disciplined moisture conditioning and resin control improve indoor usability while minimizing factory rejects.'
    ],
    sections: [
      {
        heading: '1. Higher Material Yield Through Veneer Engineering',
        body: 'When a log is sawn into solid planks, significant volume is lost to sawdust and offcuts. Rotary-peeling plantation timber into thin veneers and cross-laminating them into multi-ply sheets extracts substantially more structural surface area per tree.'
      },
      {
        heading: '2. Longevity Is True Sustainability',
        body: 'The most sustainable panel is one that does not warp, swell or delaminate after two monsoons. Disciplined drying, core composition and pressing ensure furniture stays in service for decades rather than ending up in landfill.'
      },
      {
        heading: '3. NEOM Panels’ Approach to Responsible Production',
        body: 'NEOM Panels aligns raw-material evaluation, partner facility standards and transparent product communication so buyers make durable, long-term material choices.'
      }
    ],
    seoTitle: 'Responsible Timber Sourcing & Engineered Wood Production | NEOM Panels',
    seoDescription:
      'Explore how plantation veneer recovery, disciplined pressing and long-life panel engineering support responsible wood manufacturing in India.',
    seoKeywords: [
      'sustainable plywood manufacturing India',
      'plantation timber engineered wood',
      'responsible wood panel sourcing',
      'NEOM Panels sustainability'
    ]
  },
  {
    id: 'post-commercial-interior-boq-plywood-specification-checklist',
    slug: 'commercial-interior-boq-plywood-specification-checklist',
    title: 'Architect & Contractor BOQ Checklist: 8 Things to Specify Before Ordering Commercial Plywood',
    type: 'Technical Guide',
    category: 'Architects & Projects',
    brand: 'NEOM Panels',
    featured: false,
    status: 'published',
    publishedAt: '2026-11-21T10:00:00Z',
    updatedAt: '2026-11-21T10:00:00Z',
    author: 'NEOM Specification Desk',
    readingTime: '6 min read',
    coverImage: '/assets/neom-edu/mi-interior-application.jpg',
    coverImageAlt: 'Warm architectural timber interior joinery specified for commercial spaces',
    summary:
      'A practical 8-point BOQ checklist for architects, PMC teams and interior contractors to prevent ambiguous quotes, mismatched deliveries and site delays on commercial fit-outs.',
    keyTakeaways: [
      'Writing only "18mm plywood" in a BOQ invites inconsistent quality quotes across competing contractors.',
      'Specifying application zone, moisture exposure, calibration tolerance and delivery phasing produces clean apples-to-apples pricing.',
      'Requesting a physical edge-and-face sample swatch before bulk dispatch aligns client, architect and contractor expectations.'
    ],
    sections: [
      {
        heading: '1. Define Zone Exposure Clearly (Dry vs Wet vs Semi-Humid)',
        body: 'Separate dry workstation joinery and wall panelling from pantry counters, washroom vanities and utility zones right inside the Bill of Quantities so the appropriate bonding grade is quoted for each area.'
      },
      {
        heading: '2. Specify Thickness, Sheet Format & Calibration Requirement',
        body: 'State exact nominal thicknesses (e.g., 6mm, 12mm, 16mm, 18mm), standard 8x4 sheet format and whether precision calibration is required for CNC/modular factory fabrication.'
      },
      {
        heading: '3. Align Swatch Approval & Phased Site Delivery',
        body: 'Commercial sites rarely have space to store 500 sheets at once. Confirming a signed physical sample swatch and scheduling phased batch dispatches with NEOM Panels keeps site floors clear and installation timelines predictable.'
      }
    ],
    seoTitle: 'Architect & Contractor BOQ Plywood Specification Checklist | NEOM Panels',
    seoDescription:
      '8-point BOQ checklist for architects and contractors specifying commercial plywood, hardwood panels and STARWOOD tiers for projects in India.',
    seoKeywords: [
      'commercial plywood BOQ specification',
      'architect plywood checklist India',
      'project supply plywood supplier',
      'NEOM Panels project specification'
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
      const existingSlugs = new Set(parsed.map((p) => p.slug));
      const missingSeeds = INITIAL_SEO_POSTS.filter((p) => !existingSlugs.has(p.slug));
      const merged = missingSeeds.length > 0 ? [...parsed, ...missingSeeds] : parsed;
      if (missingSeeds.length > 0) {
        fs.writeFileSync(POSTS_JSON_PATH, JSON.stringify(merged, null, 2), 'utf8');
      }
      return merged.map((p) => ({ ...p, type: normalizePostType(p.type) }));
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
          const existingSlugs = new Set(mongoPosts.map((p) => p.slug));
          const missingSeeds = INITIAL_SEO_POSTS.filter((p) => !existingSlugs.has(p.slug)).map(
            (p) => ({ ...p, type: normalizePostType(p.type) })
          );
          if (missingSeeds.length > 0) {
            await col.insertMany(missingSeeds);
            posts = [...mongoPosts, ...missingSeeds].map((p) => ({
              ...p,
              type: normalizePostType(p.type)
            }));
          } else {
            posts = mongoPosts.map((p) => ({ ...p, type: normalizePostType(p.type) }));
          }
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
