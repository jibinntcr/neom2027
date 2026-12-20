// Master content & structured data for NEOM Panels Pvt. Ltd.
// Strictly aligned with NEOM PANELS Master Website Content & Development Brief
// and NEOM PANELS Strategic Pitch Deck.

export const COMPANY_INFO = {
  brandName: 'NEOM PANELS',
  legalName: 'NEOM Panels Pvt. Ltd.',
  tagline: 'Engineered for Excellence',
  heroHeadline: 'ENGINEERING THE NEXT GENERATION OF WOOD PANELS.',
  heroSubline: 'Research. Development. Product Engineering. Manufacturing.',
  philosophyHeadline: 'BEYOND PRODUCTS. BUILT AROUND PANEL EXPERTISE.',
  country: 'India',
  website: 'https://www.neompanels.com',
  phoneDisplay: '+91 97454 50618',
  phoneHref: 'tel:+919745450618',
  whatsappNumber: '919745450618',
  email: 'neompanels@gmail.com',
  emailHref: 'mailto:neompanels@gmail.com',
  logo: '/assets/logo-horizontal.png',
  logoMark: '/assets/neom-logo-cropped.png',
  starwoodLogo: '/assets/starwood-logo.png',
  packingLogo: '/assets/neom-packing-plywood-logo-horizontal.svg'
};

export const WHATSAPP_MESSAGES = {
  general:
    'Hello NEOM Panels, I would like to know more about your company and products.',
  product:
    'Hello, I would like information about your engineered wood panel products.',
  packing:
    'Hello, I am interested in NEOM Packing Grade Plywood and would like to discuss my requirement.',
  dealer:
    'Hello, I would like to explore a dealer/distributor partnership with NEOM Panels.',
  project:
    'Hello, I have a project requirement and would like to discuss material supply.',
  manufacturing:
    'Hello, I would like to explore a manufacturing or contract manufacturing partnership with NEOM Panels.',
  architect:
    'Hello, I am an architect/interior designer and would like to connect with NEOM Panels regarding materials and applications.'
};

export function getWhatsAppHref(type = 'general', customText = '') {
  const message = customText || WHATSAPP_MESSAGES[type] || WHATSAPP_MESSAGES.general;
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getProductWhatsAppHref(productName, extraContext = '') {
  const cleanName = String(productName || 'your engineered wood panels').trim();
  const suffix = extraContext ? ` ${extraContext}` : '';
  const message = `Hello NEOM Panels, I would like to know more about ${cleanName}, including available thicknesses, pricing and availability in my location.${suffix}`;
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const SOCIAL_LINKS = [
  {
    id: 'instagram',
    name: 'Instagram',
    href: 'https://www.instagram.com/neompanels',
    purpose: 'Visual product storytelling, material imagery, interiors and educational content.'
  },
  {
    id: 'facebook',
    name: 'Facebook',
    href: 'https://www.facebook.com/neompanels',
    purpose: 'Company updates, product information and community engagement.'
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/neom-panels',
    purpose: 'Corporate credibility, leadership, industry insights and partnerships.'
  },
  {
    id: 'x',
    name: 'X',
    href: 'https://x.com/neompanels',
    purpose: 'Industry commentary, material news and professional visibility.'
  },
  {
    id: 'youtube',
    name: 'YouTube',
    href: 'https://www.youtube.com/@neompanels',
    purpose: 'Product education, manufacturing explainers and material guides.'
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    href: getWhatsAppHref('general'),
    purpose: 'Direct enquiries, product questions and business follow-up.'
  }
];

export const MAIN_NAVIGATION = [
  { label: 'Home', href: '/' },
  { label: 'About NEOM Panels', href: '/about' },
  { label: 'Products & Panel Solutions', href: '/products' },
  { label: 'Industries & Applications', href: '/industries' },
  { label: 'Insights & Resources', href: '/materials-intelligence' },
  { label: 'Partnerships & Growth', href: '/partnerships' },
  { label: 'Contact', href: '/contact' }
];

export const CORE_CAPABILITIES = [
  {
    index: '01',
    title: 'Research & Development',
    summary:
      'Material understanding, panel characteristics, product opportunities and evolving industry requirements.',
    detail:
      'Continuous study of wood species, veneer grades, core layups, moisture behaviour and emerging board technologies.'
  },
  {
    index: '02',
    title: 'Product Development',
    summary:
      'Product construction, grades, specifications, applications and commercial product development.',
    detail:
      'Structuring panel offerings around real furniture, interior, packaging and commercial application demands.'
  },
  {
    index: '03',
    title: 'Panel Engineering',
    summary:
      'Understanding core construction, layers, bonding systems, wood species and material properties.',
    detail:
      'Aligning ply layup, adhesive selection, density and dimensional stability with intended end-use performance.'
  },
  {
    index: '04',
    title: 'Manufacturing Expertise',
    summary:
      'Manufacturing knowledge, process alignment, production capability and quality considerations.',
    detail:
      'Translating material specifications into repeatable production coordination, calibration and inspection routines.'
  },
  {
    index: '05',
    title: 'Contract Manufacturing',
    summary:
      'Product-specific manufacturing partnerships and market-aligned production arrangements.',
    detail:
      'Coordinating tailored panel constructions, private-label programs where viable, and reliable partner production.'
  },
  {
    index: '06',
    title: 'Commercial Development',
    summary:
      'Connecting panel solutions with dealers, projects, furniture makers and industry partners.',
    detail:
      'Building transparent, specification-led supply channels across India and preparing for international corridors.'
  }
];

export const PRODUCT_DEVELOPMENT_CONSIDERATIONS = [
  'Material selection',
  'Wood species and veneer characteristics',
  'Core composition',
  'Bonding systems',
  'Panel construction',
  'Product grade',
  'Thickness and dimensional requirements',
  'Application suitability',
  'Manufacturing feasibility',
  'Market requirements'
];

export const PRODUCT_PROCESS_STEPS = [
  { step: '01', label: 'Research', desc: 'Material & market study' },
  { step: '02', label: 'Development', desc: 'Grade & construction design' },
  { step: '03', label: 'Engineering', desc: 'Core, veneer & bonding alignment' },
  { step: '04', label: 'Manufacturing', desc: 'Own & partner production coordination' },
  { step: '05', label: 'Application Alignment', desc: 'Commercial & project fit' }
];

export const MANUFACTURING_APPROACH_STEPS = [
  {
    step: '01',
    title: 'Understanding Requirements',
    description:
      'Reviewing end-use application, environmental exposure, machining method and commercial scope.'
  },
  {
    step: '02',
    title: 'Product Alignment',
    description:
      'Matching core composition, veneer characteristics, bonding system and panel construction to the requirement.'
  },
  {
    step: '03',
    title: 'Manufacturing Capability Alignment',
    description:
      'Assigning production across own manufacturing foundations or vetted partner facilities based on product fit.'
  },
  {
    step: '04',
    title: 'Production Coordination',
    description:
      'Coordinating layup, pressing, conditioning, calibration and dimensional sizing with clear communication.'
  },
  {
    step: '05',
    title: 'Product Review',
    description:
      'Verifying dimensional consistency, face condition and agreed order parameters prior to release.'
  },
  {
    step: '06',
    title: 'Commercial & Application Alignment',
    description:
      'Supporting packaging, dispatch readiness and ongoing customer communication beyond delivery.'
  }
];

export const CONTRACT_MANUFACTURING_PILLARS = [
  {
    title: 'Contract Manufacturing',
    description:
      'Structured production arrangements aligned to defined panel constructions, grades and commercial schedules.'
  },
  {
    title: 'Private-Label Opportunities',
    description:
      'Brand-specific manufacturing programs evaluated and structured where commercially and operationally viable.'
  },
  {
    title: 'Product Construction Development',
    description:
      'Collaborative evaluation of core materials, veneer layers, bonding systems and thickness specifications.'
  },
  {
    title: 'Manufacturing Coordination',
    description:
      'End-to-end alignment between specification requirements, production capabilities and quality expectations.'
  },
  {
    title: 'Production Partnerships',
    description:
      'Selective long-term alliances with capable manufacturing partners to expand capacity and product depth.'
  },
  {
    title: 'Commercial Alignment',
    description:
      'Transparent costing, batch planning and disciplined supply commitments built for repeat business.'
  }
];

export const ECOSYSTEM_STAKEHOLDERS = [
  { id: 'manufacturers', label: 'Manufacturers', group: 'Supply & Production' },
  { id: 'suppliers', label: 'Suppliers', group: 'Supply & Production' },
  { id: 'dealers', label: 'Dealers & Distributors', group: 'Channel & Trade' },
  { id: 'builders', label: 'Builders & Contractors', group: 'Build & Projects' },
  { id: 'architects', label: 'Architects & Interior Designers', group: 'Design & Spec' },
  { id: 'furniture', label: 'Furniture Manufacturers', group: 'Fabrication' },
  { id: 'modular', label: 'Modular Furniture Companies', group: 'Fabrication' },
  { id: 'projects', label: 'Project Buyers', group: 'Build & Projects' },
  { id: 'institutional', label: 'Institutional Customers', group: 'Build & Projects' },
  { id: 'international', label: 'International Partners', group: 'Global Outlook' }
];

export const COMPANY_VALUES = [
  {
    number: '01',
    title: 'Integrity',
    description: 'Transparent communication and responsible business conduct.'
  },
  {
    number: '02',
    title: 'Quality',
    description: 'Focus on product requirements and consistent standards.'
  },
  {
    number: '03',
    title: 'Reliability',
    description: 'Dependable relationships, communication and supply.'
  },
  {
    number: '04',
    title: 'Knowledge',
    description: 'Research, learning and material understanding.'
  },
  {
    number: '05',
    title: 'Innovation',
    description: 'Evolving products and business capabilities.'
  },
  {
    number: '06',
    title: 'Responsibility',
    description: 'Disciplined commercial and operational decisions.'
  },
  {
    number: '07',
    title: 'Partnership',
    description: 'Long-term relationships across the value chain.'
  }
];

export const COMPANY_MISSION_POINTS = [
  'Develop a focused and relevant portfolio of panel materials.',
  'Strengthen product knowledge and engineering capability.',
  'Build dependable manufacturing and supply relationships.',
  'Support customers through product understanding and application alignment.',
  'Develop dealer, project, institutional and industry relationships.',
  'Expand through disciplined, commercially sustainable execution.',
  'Explore international opportunities with appropriate compliance and market understanding.'
];

export const GOVERNANCE_PILLARS = [
  {
    title: 'Defined Management Responsibilities',
    description:
      'Clear executive ownership across corporate strategy, operations, financial discipline and technology enablement.'
  },
  {
    title: 'Financial Discipline',
    description:
      'Structured budgeting, working-capital management and commercially sustainable resource allocation.'
  },
  {
    title: 'Commercial Accountability',
    description:
      'Transparent quotations, honest specification communication and dependable follow-through on commitments.'
  },
  {
    title: 'Responsible Business Decisions',
    description:
      'Disciplined growth paced by operational readiness rather than exaggerated claims or speculative overextension.'
  },
  {
    title: 'Quality & Product Requirements',
    description:
      'Presenting only verified specifications, product statuses and application-appropriate grade guidance.'
  },
  {
    title: 'Risk Awareness',
    description:
      'Proactive commercial, supply-chain and compliance review across domestic and future international markets.'
  },
  {
    title: 'Supplier & Partner Relationships',
    description:
      'Building durable, fair and well-documented partnerships across raw materials, manufacturing and distribution.'
  },
  {
    title: 'Long-Term Organizational Development',
    description:
      'Investing in people, digital workflows and governance structures designed to scale responsibly.'
  }
];

// Products & Panel Solutions (Strictly honest, CMS-structured, no invented specs)
export const PRODUCT_CATALOG = [
  {
    id: 'zen-wood-ultra-marine-plywood',
    slug: 'zen-wood-ultra-marine-plywood',
    name: 'ZEN WOOD ULTRA – Premium Marine Grade Plywood',
    shortTitle: 'ZEN WOOD ULTRA Marine Plywood',
    category: 'Marine Grade Plywood',
    brand: 'ZEN WOOD ULTRA · NEOM Panels',
    status: 'Available',
    isNewAddition: true,
    badgeLabel: 'IS 710 – BWP · NEW',
    shortDesc: 'IS 710 – BWP premium marine-grade plywood for superior strength, durability and moisture resistance.',
    description:
      'Premium marine-grade plywood (Grade: IS 710 – BWP) designed for superior strength, durability and moisture resistance. Ideal for premium furniture, modular kitchens, wardrobes, marine applications and interior projects.',
    keyFeatures: [
      'IS 710 – BWP Boiling Water Proof grade',
      'Strong structural bonding',
      'Durable multi-ply construction',
      'Excellent moisture & humidity resistance'
    ],
    image: '/assets/neom-products/zen-wood-ultra-marine-plywood.jpg',
    imageAlt: 'ZEN WOOD ULTRA IS 710 BWP Premium Marine Grade Plywood sheets with moisture-beading test block',
    brandLogo: null,
    specs: {
      construction: 'High-density multi-ply cross-laminated marine construction',
      grade: 'IS 710 – BWP (Boiling Water Proof Marine Grade)',
      thickness: 'Standard marine & modular thicknesses confirmed per order',
      dimensions: 'Standard 8 × 4 ft and project-aligned sheet sizes',
      woodSpecies: 'Selected high-density hardwood veneers',
      faceBack: 'Smooth calibrated hardwood face and back veneers for premium laminates, veneers or marine finishes',
      coreComposition: 'Gap-free cross-laminated hardwood core engineered for wet & humid zones',
      bonding: 'BWP Grade Phenol Formaldehyde (PF) waterproof synthetic resin bonding'
    },
    applications: [
      'Premium furniture',
      'Modular kitchens',
      'Wardrobes',
      'Marine applications',
      'High-moisture interior projects',
      'Bathroom & utility vanities'
    ],
    whatsappType: 'product',
    enquiryParams: 'category=Product+Enquiry&product=ZEN+WOOD+ULTRA+Marine+Grade+Plywood+(IS+710+BWP)'
  },
  {
    id: 'pre-laminated-particle-board',
    slug: 'pre-laminated-particle-board',
    name: 'NEOM – Pre-Laminated Particle Board',
    shortTitle: 'Pre-Laminated Particle Board',
    category: 'Pre-Laminated Boards',
    brand: 'NEOM Panels',
    status: 'Available',
    isNewAddition: true,
    badgeLabel: 'FACTORY PRE-LAM · NEW',
    shortDesc: 'Factory-applied decorative laminate engineered wood panel for modern furniture & interiors.',
    description:
      'An engineered wood panel with a factory-applied decorative laminate finish, designed for modern furniture manufacturing and interior applications—offering a smooth decorative finish, uniform surface, easy processing and a cost-effective furniture solution.',
    keyFeatures: [
      'Smooth factory-applied decorative finish',
      'Uniform calibrated surface',
      'Easy CNC routing, sawing & edge-banding',
      'Cost-effective modern furniture solution'
    ],
    image: '/assets/neom-products/neom-pre-laminated-particle-board.jpg',
    imageAlt: 'NEOM Pre-Laminated Particle Board sheets in walnut and oak finishes with exposed engineered particle edge',
    brandLogo: null,
    specs: {
      construction: '3-layer graded engineered wood-particle board with factory-fused decorative laminate surface',
      grade: 'Interior & modular furniture pre-laminated engineered board',
      thickness: 'Standard modular furniture thicknesses confirmed per shade and order',
      dimensions: 'Standard modular factory sheet formats',
      woodSpecies: 'Graded fine surface & structural core wood particles',
      faceBack: 'Factory-applied smooth decorative laminate finish (woodgrain, matte & solid decors)',
      coreComposition: 'Uniform high-stability particle matrix engineered for clean machining and hardware assembly',
      bonding: 'Controlled resin-bonded core with thermally fused melamine decorative overlay'
    },
    applications: [
      'Modular kitchens',
      'Wardrobes',
      'Office furniture & workstations',
      'Cabinets',
      'Shelves & storage systems',
      'Interior projects'
    ],
    whatsappType: 'product',
    enquiryParams: 'category=Product+Enquiry&product=NEOM+Pre-Laminated+Particle+Board'
  },
  {
    id: 'film-face-shuttering-plywood',
    slug: 'film-face-shuttering-plywood',
    name: 'NEOM – Film Face Shuttering Plywood',
    shortTitle: 'Film Face Shuttering Plywood',
    category: 'Shuttering & Formwork',
    brand: 'NEOM Panels',
    status: 'Available',
    isNewAddition: true,
    badgeLabel: '12 / 16 / 18 MM · PF COATED',
    shortDesc: 'High-strength Phenolic Film (PF) coated plywood for concrete formwork and construction projects.',
    description:
      'High-strength plywood with a protective Phenolic Film (PF) coating, specially designed for concrete formwork and construction applications. Combines a moisture-resistant phenolic surface with a strong plywood core suitable for repeated formwork use.',
    keyFeatures: [
      'Protective Phenolic Film (PF) surface',
      'High-strength densified plywood core',
      'Moisture-resistant smooth concrete release face',
      'Suitability for repeated formwork use'
    ],
    image: '/assets/neom-products/neom-film-face-shuttering-plywood.jpg',
    imageAlt: 'NEOM Film Face Shuttering Plywood bundles with glossy dark Phenolic Film PF coating and dense hardwood core edges',
    brandLogo: null,
    specs: {
      construction: 'High-strength densified multi-ply structural core hot-pressed with Phenolic Film (PF) coating',
      grade: 'Phenolic Film (PF) Faced Concrete Formwork / Shuttering Grade',
      thickness: '12 mm, 16 mm and 18 mm',
      dimensions: 'Multiple sheet sizes available',
      woodSpecies: 'Selected high-density structural hardwood veneers',
      faceBack: 'Smooth protective Phenolic Film (PF) coating with moisture-sealed edges',
      coreComposition: 'Strong cross-laminated veneer core resisting deflection under wet concrete loads',
      bonding: 'Waterproof Phenol Formaldehyde (PF) structural resin bonding'
    },
    applications: [
      'Slab shuttering',
      'Beam and column formwork',
      'Wall formwork',
      'Civil & commercial construction projects'
    ],
    whatsappType: 'project',
    enquiryParams: 'category=Project+Supply&product=NEOM+Film+Face+Shuttering+Plywood+(12mm+%2F+16mm+%2F+18mm)'
  },
  {
    id: 'neom-packing-grade-plywood',
    slug: 'neom-packing-grade-plywood',
    name: 'NEOM Packing Grade Plywood',
    category: 'Packing Grade Plywood',
    brand: 'NEOM Packing Grade Plywood',
    status: 'Available',
    shortDesc: 'Industrial plywood engineered for protective crates, wooden boxes, skids and heavy transit packaging.',
    description:
      'NEOM Packing Grade Plywood is built for industrial packaging and transport protection—combining cross-laminated impact resistance with dependable nail and staple holding across crates, machinery boxes and pallet bases.',
    image: '/assets/neom-brand/face-edge-packing.jpg',
    imageAlt: 'NEOM Packing Grade Plywood multi-ply sheets beside an industrial wooden shipping crate',
    brandLogo: '/assets/neom-packing-plywood-logo-horizontal.svg',
    specs: {
      construction: 'Multi-ply wood panel construction aligned to packaging requirements',
      grade: 'Packaging-oriented grade (Moisture-Resistant MR options confirmed per enquiry)',
      thickness: 'Nominal thicknesses confirmed against requirement and batch availability',
      dimensions: 'Standard and project-aligned sheet sizes confirmed per order',
      woodSpecies: 'Selected plantation & hardwood veneer combinations per grade specification',
      faceBack: 'Utility-grade face and back suitable for industrial crating and enclosures',
      coreComposition: 'Cross-laminated veneer core for consistent nailing and fastening',
      bonding: 'Confirmed per verified product specification at quotation stage'
    },
    applications: [
      'Industrial crates',
      'Wooden boxes',
      'Protective packaging structures',
      'Equipment packaging',
      'Transport packaging',
      'Packaging skids and structures',
      'Industrial shipping applications',
      'Export packaging, subject to requirements'
    ],
    whatsappType: 'packing',
    enquiryParams: 'category=Product+Enquiry&product=NEOM+Packing+Grade+Plywood'
  },
  {
    id: 'commercial-plywood',
    slug: 'commercial-plywood',
    name: 'Commercial Plywood',
    category: 'Commercial Plywood',
    brand: 'NEOM Panels / STARWOOD',
    status: 'Available',
    shortDesc: 'Balanced multi-ply interior plywood with smooth sanded faces for furniture, cabinetry and clean joinery.',
    description:
      'Commercial Plywood engineered for dry-zone residential and commercial interiors—offering balanced cross-laminated stability, smooth sanded face veneers for laminate or veneer pressing, and clean workshop machining.',
    image: '/assets/neom-brand/face-edge-commercial.jpg',
    imageAlt: 'Commercial plywood rotary-sanded face veneer and exposed multi-ply cross-laminated edge',
    brandLogo: null,
    specs: {
      construction: 'Balanced multi-ply cross-laminated construction',
      grade: 'Interior-grade, moisture-related grades & application-specific constructions',
      thickness: 'Standard commercial thicknesses confirmed per verified product sheet',
      dimensions: 'Standard commercial sheet formats confirmed per order',
      woodSpecies: 'Selected timber and veneer species matched to grade',
      faceBack: 'Smooth sanded face and back ready for laminate, veneer or finish application',
      coreComposition: 'Uniform core layup designed for machining and screw retention',
      bonding: 'Application-aligned bonding classification verified before supply'
    },
    applications: [
      'Furniture and cabinetry carcasses',
      'Interior fit-outs and partitions',
      'General joinery and millwork',
      'Commercial spaces and institutional interiors',
      'Modular furniture components',
      'Application-specific commercial constructions'
    ],
    whatsappType: 'product',
    enquiryParams: 'category=Product+Enquiry&product=Commercial+Plywood'
  },
  {
    id: 'hardwood-panels',
    slug: 'hardwood-panels',
    name: 'Hardwood Panels',
    category: 'Hardwood Panels',
    brand: 'NEOM Panels / STARWOOD',
    status: 'Available',
    shortDesc: 'Dense hardwood-core panels built for structural rigidity, load-bearing spans and strong screw retention.',
    description:
      'Hardwood Panels crafted from selected dense hardwood core veneers for furniture frames, tall shutters, architectural millwork and commercial interiors demanding superior fastening grip and dimensional strength.',
    image: '/assets/neom-brand/face-edge-hardwood.jpg',
    imageAlt: 'Dense hardwood multi-ply cross-laminated wood panel block showing tight core layers',
    brandLogo: null,
    specs: {
      construction: 'Engineered multi-layer hardwood panel construction',
      grade: 'Verified grade aligned to furniture, interior and commercial requirements',
      thickness: 'Confirmed per verified technical specification',
      dimensions: 'Standard and application-aligned dimensions confirmed on enquiry',
      woodSpecies: 'Hardwood species selected according to construction and application',
      faceBack: 'Carefully selected face and back veneers for surface uniformity',
      coreComposition: 'Dense hardwood veneer core composition',
      bonding: 'Verified bonding system appropriate to intended exposure'
    },
    applications: [
      'Premium furniture manufacturing',
      'Architectural joinery and custom cabinetry',
      'Bespoke residential and hospitality interiors',
      'Commercial work surfaces and panelling',
      'High-durability interior components'
    ],
    whatsappType: 'product',
    enquiryParams: 'category=Product+Enquiry&product=Hardwood+Panels'
  },
  {
    id: 'engineered-panel-development',
    slug: 'engineered-panel-development',
    name: 'Engineered Panel Development',
    category: 'Engineered Panel Solutions',
    brand: 'NEOM Panels',
    status: 'Development',
    shortDesc: 'Custom-engineered panel constructions developed around OEM furniture, project and private-label specifications.',
    description:
      'NEOM Panels collaborates with OEM manufacturers, commercial specifiers and trade brands to align core composition, veneer layup, bonding chemistry and production capability around specific market needs.',
    image: '/assets/neom-real/neom-production-stacks.jpg',
    imageAlt: 'Graded engineered wood panel stacks staged inside manufacturing facility',
    brandLogo: null,
    specs: {
      construction: 'Custom-evaluated core composition, veneer layup and panel layers',
      grade: 'Defined collaboratively around target application and compliance scope',
      thickness: 'Evaluated per structural, machining and manufacturing feasibility',
      dimensions: 'Tailored to project or OEM production layout where feasible',
      woodSpecies: 'Species and fibre/particle options assessed against performance goals',
      faceBack: 'Surface characteristics aligned to pressing, coating or decorative needs',
      coreComposition: 'Engineered core evaluation (plywood, composite or board substrates)',
      bonding: 'Bonding system selected for environmental exposure and commercial viability'
    },
    applications: [
      'OEM furniture production lines',
      'Specialized modular interior systems',
      'Brand-specific or private-label panel specifications',
      'Commercial and institutional project specifications',
      'Industrial and technical panel applications'
    ],
    whatsappType: 'manufacturing',
    enquiryParams: 'category=Contract+Manufacturing&product=Engineered+Panel+Development'
  }
];

export const STARWOOD_TIERS = [
  {
    id: 'starwood-select',
    tier: 'STARWOOD SELECT',
    subtitle: 'The Essential Selection',
    status: 'Available',
    image: '/assets/neom-real/neom-commercial-plywood-stack.jpg',
    imageAlt: 'STARWOOD SELECT engineered plywood panel construction',
    positioning:
      'A core product offering developed for practical furniture, cabinetry, interior and general joinery requirements.',
    construction:
      'Balanced multi-ply construction engineered for dependable everyday machining, fastening and interior stability.',
    verifiedGrade: 'Verified commercial/interior grade confirmed per technical specification',
    specifications:
      'Verified thickness, sheet dimensions, core composition and bonding details provided on specification review.',
    applications: [
      'Practical residential & office furniture',
      'Cabinetry carcasses & storage units',
      'General interior joinery & partitions'
    ],
    enquiryHref: '/contact?category=Product+Enquiry&product=STARWOOD+SELECT'
  },
  {
    id: 'starwood-signature',
    tier: 'STARWOOD SIGNATURE',
    subtitle: 'Elevated Panel Construction',
    status: 'Available',
    image: '/assets/starwoods-brand-showcase.jpg',
    imageAlt: 'STARWOOD SIGNATURE curated hardwood veneers and precision thickness inspection',
    positioning:
      'Positioned as a higher-tier plywood selection within the STARWOOD product family, subject to verified construction and specifications.',
    construction:
      'Refined veneer selection, consistent core composition and smooth surface preparation suited for design-led fabrication.',
    verifiedGrade: 'Higher-tier verified grade confirmed per product datasheet',
    specifications:
      'Verified construction, grade, nominal thicknesses, sizes and surface characteristics shared upon enquiry.',
    applications: [
      'Premium & modular furniture lines',
      'Precision cabinetry & wardrobes',
      'Bespoke interiors & suitable commercial spaces'
    ],
    enquiryHref: '/contact?category=Product+Enquiry&product=STARWOOD+SIGNATURE'
  },
  {
    id: 'starwood-supreme',
    tier: 'STARWOOD SUPREME',
    subtitle: 'The Premium Selection',
    status: 'Available',
    image: '/assets/arch-executive-lounge.jpg',
    imageAlt: 'STARWOOD SUPREME flagship architectural wood panel interior',
    positioning:
      'The top-tier product within the STARWOOD product hierarchy, positioned around its verified material selection, construction and surface characteristics.',
    construction:
      'Flagship material selection and precision-aligned panel construction developed for demanding architectural and luxury interior work.',
    verifiedGrade: 'Top-tier verified grade confirmed per approved specification',
    specifications:
      'Verified material selection, face/back characteristics, dimensions and technical documentation confirmed per order.',
    applications: [
      'Signature architectural joinery',
      'High-end hospitality & executive interiors',
      'Demanding custom furniture & bespoke cabinetry'
    ],
    enquiryHref: '/contact?category=Product+Enquiry&product=STARWOOD+SUPREME'
  }
];

export const FUTURE_PORTFOLIO_CATEGORIES = [
  { name: 'MDF', status: 'Future Portfolio', note: 'Medium Density Fibreboard evaluated for smooth routing and interior fabrication.' },
  { name: 'HDHMR', status: 'Under Evaluation', note: 'High Density High Moisture Resistance boards for humid interior zones.' },
  { name: 'Pre-Laminated MDF', status: 'Future Portfolio', note: 'Factory-finished decorative MDF board surfaces for routed modular fronts.' },
  { name: 'Decorative Fluted Panels', status: 'Future Portfolio', note: 'Architectural fluted, textured and design-forward interior surfaces.' },
  { name: 'Laminates', status: 'Future Portfolio', note: 'High-pressure decorative surfaces aligned with modern interior palettes.' },
  { name: 'Veneers', status: 'Future Portfolio', note: 'Natural and engineered decorative wood veneers for bespoke spaces.' },
  { name: 'Specialty Engineered Boards', status: 'Development', note: 'Application-specific board constructions developed around buyer needs.' },
  { name: 'Low-Emission Boards', status: 'Under Evaluation', note: 'Lower-emission panel options aligned with evolving indoor air quality expectations.' }
];

export const INDUSTRIES_LIST = [
  {
    id: 'construction-building',
    index: '01',
    title: 'Construction & Building',
    shortDesc:
      'Panel materials for building-related applications, interior elements, joinery and application-specific requirements.',
    detail:
      'We focus on material selection, grade suitability, dimensional alignment and practical site requirements rather than unsupported structural claims.',
    applications: ['Slab, beam, column & wall formwork', 'Interior partitions & linings', 'Architectural joinery elements', 'Commercial building fit-outs'],
    image: '/assets/sector-construction.jpg',
    imageAlt: 'Modern construction and architectural building development'
  },
  {
    id: 'furniture-manufacturing',
    index: '02',
    title: 'Furniture Manufacturing',
    shortDesc:
      'Panel materials used in furniture production, components, cabinetry, joinery, work surfaces and furniture structures, according to product suitability.',
    detail:
      'Supporting OEM workshops and furniture brands with consistent panel construction, dependable batch coordination and clear material guidance.',
    applications: ['Cabinetry & wardrobe carcasses', 'Work surfaces & table cores', 'Precision joinery components', 'Repeat batch production supply'],
    image: '/assets/industry-furniture-oem.jpg',
    imageAlt: 'Precision furniture manufacturing workshop with wood panels'
  },
  {
    id: 'interior-design',
    index: '03',
    title: 'Interior & Design',
    shortDesc:
      'Materials for interior design, furniture, decorative applications, cabinetry, wall-related applications and interior construction requirements.',
    detail:
      'Engaging architects, interior designers and turnkey contractors with transparent material knowledge and application-oriented panel selection.',
    applications: ['Bespoke wall panelling & millwork', 'Custom residential cabinetry', 'Hospitality & lounge interiors', 'Specification & material discussions'],
    image: '/assets/arch-lobby-reception.jpg',
    imageAlt: 'Architectural interior lobby with refined wood panelling'
  },
  {
    id: 'modular-furniture',
    index: '04',
    title: 'Modular Furniture',
    shortDesc:
      'Panel products and materials relevant to modular furniture production, cabinetry, storage systems and interior solutions.',
    detail:
      'Aligned to factory-cut modular kitchens, wardrobes and office systems where flatness, surface readiness and consistent sizing matter.',
    applications: ['Modular kitchen carcasses', 'Wardrobe & storage systems', 'Workstation & office modules', 'Laminate & veneer pressing substrates'],
    image: '/assets/industry-modular-interiors.jpg',
    imageAlt: 'Modern modular kitchen and interior cabinetry'
  },
  {
    id: 'industrial-packaging',
    index: '05',
    title: 'Industrial Packaging',
    shortDesc:
      'Panel materials for packaging structures, industrial boxes, crates, transport protection and packaging requirements.',
    detail:
      'Delivered through NEOM Packing Grade Plywood—matching panel selection to packaging design, handling conditions and commercial volumes.',
    applications: ['Industrial crates & wooden boxes', 'Machinery & equipment enclosures', 'Transport skids & protective structures', 'Export packaging (subject to requirements)'],
    image: '/assets/packing-plywood-crates.jpg',
    imageAlt: 'Industrial wooden packing crates and logistics warehouse'
  },
  {
    id: 'commercial-institutional',
    index: '06',
    title: 'Commercial & Institutional Projects',
    shortDesc:
      'Materials and supply opportunities for commercial spaces, institutions, offices, hospitality, educational and other project requirements.',
    detail:
      'Structured commercial engagement for offices, hotels, schools, healthcare spaces and institutional fit-outs requiring accountable documentation.',
    applications: ['Corporate offices & boardrooms', 'Hospitality suites & lobbies', 'Educational & institutional facilities', 'Turnkey commercial fit-outs'],
    image: '/assets/industry-commercial-projects.jpg',
    imageAlt: 'Commercial executive interior and boardroom space'
  },
  {
    id: 'project-supply',
    index: '07',
    title: 'Project Supply & Procurement',
    shortDesc:
      'Coordinated engagement for project schedules, quantity requirements, product specifications and supplier/manufacturer alignment.',
    detail:
      'NEOM Panels works alongside procurement teams, builders and contractors to align material selection, product availability and phased project needs.',
    applications: ['Material selection & specification review', 'Quantity & BOQ schedule alignment', 'Procurement & supplier coordination', 'Product availability planning'],
    image: '/assets/hero-architectural-panels.jpg',
    imageAlt: 'Contemporary architectural wood-panelled commercial interior space'
  }
];

export const RESEARCH_CATEGORIES = [
  {
    index: '01',
    title: 'Material Composition',
    description: 'Wood species, veneers, core materials, fibre, particles, adhesives and material composition.'
  },
  {
    index: '02',
    title: 'Panel Construction',
    description: 'Panel layers, core structures, veneer construction, density, composition and bonding.'
  },
  {
    index: '03',
    title: 'Product Characteristics',
    description: 'Weight, density, surface, strength-related properties, dimensional characteristics and moisture-related properties, within properly researched and contextualized content.'
  },
  {
    index: '04',
    title: 'Manufacturing Technology',
    description: 'Manufacturing processes, machinery, technologies, production developments and innovations.'
  },
  {
    index: '05',
    title: 'Application Research',
    description: 'Material selection for furniture, construction, interior, packaging and industrial uses.'
  },
  {
    index: '06',
    title: 'Industry Evolution',
    description: 'New materials, market developments, sustainability, regulations and evolving material technologies.'
  }
];

export const KNOWLEDGE_CATEGORIES = [
  'Plywood Fundamentals',
  'Engineered Panel Basics',
  'Material Comparisons',
  'Manufacturing & Technology',
  'Product Applications',
  'Industry Insights',
  'Interior Materials',
  'Sustainability',
  'Materials & Innovation'
];

export const GROWTH_ROADMAP_PHASES = [
  {
    phase: 'PHASE 1',
    title: 'Brand & Market Foundation',
    status: 'Active Foundation',
    description:
      'Product understanding, brand development, trading and supply, manufacturer relationships, market development and dealer/customer relationships.'
  },
  {
    phase: 'PHASE 2',
    title: 'Contract Manufacturing',
    status: 'Expanding',
    description:
      'Product-specific manufacturing arrangements, private label where viable, grade development and portfolio expansion.'
  },
  {
    phase: 'PHASE 3',
    title: 'Manufacturing Partnerships',
    status: 'Strategic Horizon',
    description:
      'Selective partnerships, capability development, production optimization and product/process collaboration.'
  },
  {
    phase: 'PHASE 4',
    title: 'Scale & Integration',
    status: 'Long-Term Scale',
    description:
      'Strengthening supply, systems, commercial infrastructure and selectively integrating capabilities when justified.'
  },
  {
    phase: 'PHASE 5',
    title: 'India & International Markets',
    status: 'Global Outlook',
    description:
      'Expanding through market validation, suitable partners, compliance, logistics, commercial viability and customer development.'
  }
];

export const MANUFACTURING_PARTNER_CATEGORIES = [
  'Manufacturing partner',
  'Contract manufacturer',
  'Product development partner',
  'Supplier',
  'Raw material partner',
  'Technology partner'
];

export const ARCHITECT_ENGAGEMENT_FEATURES = [
  'Material library (upcoming)',
  'Product sample requests',
  'Specification downloads',
  'Application guides',
  'Product comparisons',
  'Project enquiry desk',
  'Technical resource library'
];

export const FOOTER_COLUMNS = {
  company: [
    { label: 'About NEOM Panels', href: '/about' },
    { label: 'Leadership & Governance', href: '/about#leadership' },
    { label: 'Vision & Mission', href: '/about#vision-mission' },
    { label: 'Expertise', href: '/about#manufacturing' }
  ],
  products: [
    { label: 'Products & Panel Solutions', href: '/products' },
    { label: 'Commercial Plywood', href: '/products#commercial-plywood' },
    { label: 'Hardwood Panels', href: '/products#hardwood-panels' },
    { label: 'Packing Grade Plywood', href: '/products#neom-packing-grade-plywood' },
    { label: 'STARWOOD', href: '/products#starwood' },
    { label: 'Engineered Panel Development', href: '/products#engineered-panel-development' }
  ],
  industries: [
    { label: 'Construction', href: '/industries#construction-building' },
    { label: 'Furniture', href: '/industries#furniture-manufacturing' },
    { label: 'Interiors', href: '/industries#interior-design' },
    { label: 'Modular Furniture', href: '/industries#modular-furniture' },
    { label: 'Industrial Packaging', href: '/industries#industrial-packaging' },
    { label: 'Projects', href: '/industries#project-supply' }
  ],
  explore: [
    { label: 'Insights & Resources', href: '/materials-intelligence' },
    { label: 'Knowledge Centre', href: '/materials-intelligence#knowledge-centre' },
    { label: 'Manufacturing', href: '/about#manufacturing' },
    { label: 'Partnerships & Growth', href: '/partnerships' },
    { label: 'Design Previews', href: '/previews' }
  ],
  connect: [
    { label: 'Contact', href: '/contact' },
    { label: 'Dealer Enquiry', href: '/partnerships#dealer-enquiry' },
    { label: 'Project Enquiry', href: '/contact?category=Project+Supply' },
    { label: 'Manufacturing Partnership', href: '/contact?category=Manufacturing+Partnership' },
    { label: 'Supplier Enquiry', href: '/contact?category=Supplier' }
  ]
};
