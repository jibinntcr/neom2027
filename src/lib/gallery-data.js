// Structured Events, Academic Forums & Visual Archive for NEOM Panels Pvt. Ltd.

export const FEATURED_CONFERENCE_EVENT = {
  id: 'cuk-national-conference-dec-2026',
  badge: 'NATIONAL CONFERENCE · LEADERSHIP FORUM',
  conferenceTitle: 'Transforming Business for a Sustainable Future',
  conferenceType: 'Two-Day National Conference (15–16 December 2026)',
  sessionTitle: 'Panel Discussion: "The Future of Business in a Disruptive World"',
  sessionSubtitle: 'Integrating AI, Sustainability, Innovation and Responsible Leadership',
  dateDisplay: '15 December 2026',
  timeDisplay: '02:30 PM – 03:30 PM',
  hostInstitution: 'Central University of Kerala (NAAC Accredited ‘A’ Grade)',
  organiser: 'School of Business Studies, Central University of Kerala (CUK)',
  venue: 'Central Library Hall, Tejaswini Hills, Periye, Kasaragod, Kerala – 671325',
  neomSpeaker: 'Mr. Muneer K H',
  neomSpeakerRole: 'Chief Executive Officer, NEOM Panels Pvt. Ltd.',
  neomSpeakerHref: '/team/muneer-k-h',
  summary:
    'Representing NEOM Panels Pvt. Ltd. at the Two-Day National Conference hosted by the School of Business Studies, Central University of Kerala, Mr. Muneer K H joined distinguished academicians and industry leaders to discuss sustainable manufacturing, AI-enabled operations, material innovation and responsible corporate leadership.',
  highlights: [
    'Invited industry panellist on "The Future of Business in a Disruptive World"',
    'Shared practical B2B manufacturing perspectives on sustainable timber utilization & responsible growth',
    'Honoured on stage with the official Central University of Kerala conference memento & certificate'
  ],
  photos: [
    {
      id: 'cuk-01-felicitation',
      code: 'EVENT 01',
      category: 'events',
      categoryLabel: 'Events & Conferences',
      title: 'Stage Felicitation & Memento Presentation',
      caption:
        'Mr. Muneer K H (NEOM Panels Pvt. Ltd.) receiving the official conference memento and certificate of appreciation during the Panel Discussion at Central Library Hall, Central University of Kerala.',
      date: '15 Dec 2026',
      location: 'Central University of Kerala, Kasaragod',
      src: '/assets/gallery/cuk-2026-felicitation.jpg',
      alt: 'Mr. Muneer K H of NEOM Panels receiving memento and certificate on stage at Central University of Kerala National Conference',
      featuredSpan: 'wide'
    },
    {
      id: 'cuk-02-panel-discussion',
      code: 'EVENT 02',
      category: 'events',
      categoryLabel: 'Events & Conferences',
      title: 'Panel Dialogue on Sustainability & Innovation',
      caption:
        'Mr. Muneer K H addressing the plenary audience during the panel discussion "The Future of Business in a Disruptive World — Integrating AI, Sustainability, Innovation and Responsible Leadership".',
      date: '15 Dec 2026 · 02:30 PM',
      location: 'Central Library Hall, Periye',
      src: '/assets/gallery/cuk-2026-panel-discussion.jpg',
      alt: 'Mr. Muneer K H speaking with microphone during the panel discussion at Central University of Kerala'
    },
    {
      id: 'cuk-03-podium-address',
      code: 'EVENT 03',
      category: 'events',
      categoryLabel: 'Events & Conferences',
      title: 'Address from the School of Business Studies Podium',
      caption:
        'Sharing industry insights on responsible manufacturing and sustainable business transformation at the Two-Day National Conference organised by the School of Business Studies, CUK.',
      date: '15 Dec 2026',
      location: 'School of Business Studies, CUK',
      src: '/assets/gallery/cuk-2026-podium-address.jpg',
      alt: 'Mr. Muneer K H speaking from the School of Business Studies Central University of Kerala podium'
    },
    {
      id: 'cuk-04-plenary-stage',
      code: 'EVENT 04',
      category: 'events',
      categoryLabel: 'Events & Conferences',
      title: 'Distinguished Panel Lineup at Central Library Hall',
      caption:
        'Full plenary stage bringing together academic moderators, university professors and industry leadership for the National Conference on "Transforming Business for a Sustainable Future".',
      date: '15 Dec 2026',
      location: 'Tejaswini Hills, Kasaragod, Kerala',
      src: '/assets/gallery/cuk-2026-plenary-stage.jpg',
      alt: 'Distinguished panellists seated on stage in front of the Transforming Business for a Sustainable Future conference backdrop'
    }
  ]
};

export const FACILITY_ARCHIVE_PHOTOS = [
  {
    id: 'fac-01-overview',
    code: 'PLANT 01',
    category: 'facility',
    categoryLabel: 'Manufacturing & Products',
    title: 'Conditioned Veneer & Panel Production Hall',
    caption:
      'Organized production floor and flat-skid panel staging supporting commercial, marine BWP and packaging lines in India.',
    date: 'India Facility',
    location: 'Manufacturing Foundation',
    src: '/assets/neom-real/neom-facility-overview.jpg',
    alt: 'NEOM Panels manufacturing hall with organized wood panel bundles'
  },
  {
    id: 'fac-02-hot-press',
    code: 'PLANT 02',
    category: 'facility',
    categoryLabel: 'Manufacturing & Products',
    title: 'Multi-Daylight Hydraulic Hot-Pressing Line',
    caption:
      'Controlled platen temperature and hydraulic pressure curing cross-laminated veneer bonds for long-cycle structural stability.',
    date: 'Thermal Cure',
    location: 'Pressing Hall',
    src: '/assets/neom-real/neom-hot-press-machinery.jpg',
    alt: 'Multi-daylight hydraulic hot press machinery inside NEOM manufacturing facility'
  },
  {
    id: 'fac-03-zen-wood',
    code: 'PRODUCT 03',
    category: 'facility',
    categoryLabel: 'Manufacturing & Products',
    title: 'ZEN WOOD ULTRA — IS 710 BWP Marine Plywood',
    caption:
      'Boiling Water Proof (IS 710 – BWP) high-density hardwood marine plywood engineered for modular kitchens, wet zones and marine joinery.',
    date: 'IS 710 – BWP',
    location: 'Product Showcase',
    src: '/assets/neom-products/zen-wood-ultra-marine-plywood.jpg',
    alt: 'ZEN WOOD ULTRA IS 710 BWP Marine Grade Plywood sheets and water-beading block'
  },
  {
    id: 'fac-04-shuttering',
    code: 'PRODUCT 04',
    category: 'facility',
    categoryLabel: 'Manufacturing & Products',
    title: 'NEOM Film Face Shuttering Plywood Staging',
    caption:
      'Phenolic Film (PF) coated structural formwork sheets (12 mm, 16 mm & 18 mm) strapped on level skids for construction dispatch.',
    date: '12 / 16 / 18 mm',
    location: 'Dispatch Bay',
    src: '/assets/neom-products/neom-film-face-shuttering-plywood.jpg',
    alt: 'Strapped bundles of NEOM Film Face Shuttering Plywood in warehouse bay'
  }
];

export const ALL_GALLERY_ITEMS = [
  ...FEATURED_CONFERENCE_EVENT.photos,
  ...FACILITY_ARCHIVE_PHOTOS
];
