const RAW_SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || '').trim().replace(/\/$/, '');
// Always keep canonical SEO signals locked to the official production domain, never a vercel.app preview URL.
export const SITE_URL =
  RAW_SITE_URL && !RAW_SITE_URL.includes('vercel.app')
    ? RAW_SITE_URL
    : 'https://www.neompanels.com';
// Keep all canonical, Open Graph, Twitter, sitemap, robots & structured data locked to the official production domain.
// Once www.neompanels.com is live, /assets/og-neom-3d.jpg (1200x630, 64KB JPEG) serves WhatsApp/social previews directly.
export const OG_ASSET_ORIGIN = SITE_URL;
export const SITE_NAME = 'NEOM Panels';
export const DEFAULT_OG_IMAGE = '/assets/og-neom-3d.jpg';
export const DEFAULT_OG_WIDTH = 1200;
export const DEFAULT_OG_HEIGHT = 630;

export const CORE_SEO_KEYWORDS = [
  'NEOM Panels',
  'plywood manufacturers in India',
  'premium plywood manufacturers',
  'engineered wood panels',
  'marine plywood',
  'BWP plywood',
  'IS 710 plywood',
  'ZEN WOOD ULTRA marine plywood',
  'commercial plywood',
  'shuttering plywood',
  'film face shuttering plywood',
  'pre-laminated particle boards',
  'hardwood plywood',
  'packing grade plywood',
  'STARWOOD plywood',
  'plywood for modular kitchens',
  'plywood for wardrobes',
  'construction plywood',
  'contract manufacturing plywood'
];

export const SITE_NAVIGATION_ITEMS = [
  {
    name: 'Home',
    path: '/',
    description:
      'NEOM Panels — Engineered wood panels, research, product development, panel engineering, manufacturing expertise and commercial solutions.'
  },
  {
    name: 'About NEOM Panels',
    path: '/about',
    description:
      'Company overview, vision, mission, values, leadership & governance, and manufacturing capabilities.'
  },
  {
    name: 'Events & Media Gallery',
    path: '/gallery',
    description:
      'Academic and industry sustainability forums—including the Central University of Kerala National Conference—and manufacturing photography.'
  },
  {
    name: 'Sustainability & Craft',
    path: '/sustainability',
    description:
      'Responsible timber yield explorer, 5-stage cross-laminated craft workflow and UN Sustainable Development Goal alignment.'
  },
  {
    name: 'Products & Panel Solutions',
    path: '/products',
    description:
      'Commercial plywood, hardwood panels, NEOM Packing Grade Plywood, STARWOOD tiers, engineered panel development and contract manufacturing.'
  },
  {
    name: 'Industries & Applications',
    path: '/industries',
    description:
      'Panel solutions across construction, furniture manufacturing, interiors, modular furniture, industrial packaging and project supply.'
  },
  {
    name: 'Materials Intelligence',
    path: '/materials-intelligence',
    description:
      'Research initiative and Knowledge Centre covering engineered wood, plywood fundamentals, material comparisons and manufacturing technology.'
  },
  {
    name: 'Partnerships & Growth',
    path: '/partnerships',
    description:
      'Growth roadmap, dealer and distributor partnerships, manufacturing partnerships, architect engagement and international outlook.'
  },
  {
    name: 'Contact',
    path: '/contact',
    description:
      'Connect with NEOM Panels for product, project, dealer, architect, manufacturing or supplier enquiries.'
  }
];

export function stripBrandSuffix(rawTitle = '') {
  return String(rawTitle)
    .replace(/\s*[|—–-]\s*NEOM Panels\s*$/i, '')
    .trim();
}

export function toAbsoluteAssetUrl(urlOrPath, origin = SITE_URL) {
  if (!urlOrPath) return `${origin}${DEFAULT_OG_IMAGE}`;
  if (urlOrPath.startsWith('http://') || urlOrPath.startsWith('https://')) {
    return urlOrPath;
  }
  const normalizedPath = urlOrPath.startsWith('/') ? urlOrPath : `/${urlOrPath}`;
  return `${origin}${normalizedPath}`;
}

export function buildPageMetadata({
  title,
  absoluteTitle,
  description,
  path = '/',
  keywords = [],
  ogImage = DEFAULT_OG_IMAGE,
  ogImageAlt = 'NEOM Panels — Engineered Excellence, Designed for Spaces',
  ogImages = [],
  type = 'website'
}) {
  const canonicalUrl = path === '/' ? SITE_URL : `${SITE_URL}${path}`;
  const ogPageUrl = path === '/' ? OG_ASSET_ORIGIN : `${OG_ASSET_ORIGIN}${path}`;
  const mergedKeywords = Array.from(new Set([...keywords, ...CORE_SEO_KEYWORDS]));
  const primaryImageUrl = toAbsoluteAssetUrl(ogImage, OG_ASSET_ORIGIN);
  const cleanTitle = title ? stripBrandSuffix(title) : SITE_NAME;
  const fullOgTitle = absoluteTitle
    ? absoluteTitle
    : cleanTitle === SITE_NAME
      ? `${SITE_NAME} | Engineered Wood Panels & Panel Solutions`
      : `${cleanTitle} | ${SITE_NAME}`;

  const inferMimeType = (url) =>
    /\.png(\?|$)/i.test(url)
      ? 'image/png'
      : /\.webp(\?|$)/i.test(url)
        ? 'image/webp'
        : 'image/jpeg';

  const resolvedOgImages =
    ogImages && ogImages.length > 0
      ? ogImages.map((img) => {
          const absUrl = toAbsoluteAssetUrl(img.url, OG_ASSET_ORIGIN);
          return {
            url: absUrl,
            width: img.width || DEFAULT_OG_WIDTH,
            height: img.height || DEFAULT_OG_HEIGHT,
            type: img.type || inferMimeType(absUrl),
            alt: img.alt || ogImageAlt
          };
        })
      : [
          {
            url: primaryImageUrl,
            width: DEFAULT_OG_WIDTH,
            height: DEFAULT_OG_HEIGHT,
            type: inferMimeType(primaryImageUrl),
            alt: ogImageAlt
          }
        ];

  return {
    ...(absoluteTitle
      ? { title: { absolute: absoluteTitle } }
      : { title: cleanTitle }),
    description,
    keywords: mergedKeywords,
    alternates: {
      canonical: canonicalUrl
    },
    openGraph: {
      title: fullOgTitle,
      description,
      url: ogPageUrl,
      siteName: SITE_NAME,
      locale: 'en_IN',
      type,
      images: resolvedOgImages
    },
    twitter: {
      card: 'summary_large_image',
      title: fullOgTitle,
      description,
      images: resolvedOgImages.map((img) => ({
        url: img.url,
        alt: img.alt || ogImageAlt
      }))
    }
  };
}

export function getOrganizationJsonLd(contact = {}) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'NEOM Panels',
        legalName: 'NEOM Panels Pvt. Ltd.',
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/assets/logo-horizontal.png`,
          width: 970,
          height: 316
        },
        image: [
          `${SITE_URL}/assets/hero-architectural-panels.jpg`,
          `${SITE_URL}/assets/starwoods-brand-showcase.jpg`,
          `${SITE_URL}/assets/packing-plywood-showcase.jpg`
        ],
        slogan: 'Engineered for Excellence',
        description:
          'NEOM Panels Pvt. Ltd. is an engineered wood panel company focused on material research, product development, panel engineering, manufacturing expertise, contract manufacturing and commercial solutions.',
        areaServed: [{ '@type': 'Country', name: 'India' }],
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'IN'
        },
        brand: [
          {
            '@type': 'Brand',
            name: 'ZEN WOOD ULTRA',
            description: 'IS 710 – BWP Premium Marine Grade Plywood by NEOM Panels.',
            url: `${SITE_URL}/products/zen-wood-ultra-marine-plywood`
          },
          {
            '@type': 'Brand',
            name: 'STARWOOD',
            description: 'The Plywood Specialist — SELECT, SIGNATURE and SUPREME tiers.',
            url: `${SITE_URL}/products#starwood`
          },
          {
            '@type': 'Brand',
            name: 'NEOM Packing Grade Plywood',
            description: 'Panel solutions for industrial packaging and transport applications.',
            url: `${SITE_URL}/products/neom-packing-grade-plywood`
          }
        ],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            contactType: 'sales',
            areaServed: 'IN',
            availableLanguage: ['English', 'Hindi', 'Malayalam'],
            url: `${SITE_URL}/contact`,
            email: contact.email || 'neompanels@gmail.com',
            telephone: contact.phone || '+91 97454 50618'
          }
        ]
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'NEOM Panels',
        publisher: {
          '@id': `${SITE_URL}/#organization`
        },
        inLanguage: 'en-IN'
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/#sitenavigation`,
        name: 'NEOM Panels Primary Site Navigation',
        itemListElement: SITE_NAVIGATION_ITEMS.map((nav, index) => ({
          '@type': 'SiteNavigationElement',
          position: index + 1,
          name: nav.name,
          description: nav.description,
          url: nav.path === '/' ? SITE_URL : `${SITE_URL}${nav.path}`
        }))
      }
    ]
  };
}

export function getBreadcrumbJsonLd(items = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.path === '/' ? SITE_URL : `${SITE_URL}${item.path}`
    }))
  };
}

export function getProductDetailJsonLd(product) {
  if (!product) return null;
  const productUrl = `${SITE_URL}/products/${product.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        '@id': `${productUrl}#product`,
        name: product.name,
        description: product.description,
        url: productUrl,
        image: [toAbsoluteAssetUrl(product.image)],
        category: product.category,
        material: product.specs?.woodSpecies || 'Engineered Wood Veneer & Panel Core',
        brand: {
          '@type': 'Brand',
          name: product.brand || 'NEOM Panels'
        },
        manufacturer: {
          '@type': 'Organization',
          '@id': `${SITE_URL}/#organization`,
          name: 'NEOM Panels Pvt. Ltd.'
        },
        additionalProperty: [
          product.specs?.grade && {
            '@type': 'PropertyValue',
            name: 'Grade & Standard',
            value: product.specs.grade
          },
          product.specs?.construction && {
            '@type': 'PropertyValue',
            name: 'Construction',
            value: product.specs.construction
          },
          product.specs?.thickness && {
            '@type': 'PropertyValue',
            name: 'Nominal Thickness',
            value: product.specs.thickness
          },
          product.specs?.bonding && {
            '@type': 'PropertyValue',
            name: 'Bonding System',
            value: product.specs.bonding
          }
        ].filter(Boolean)
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Products & Panel Solutions', item: `${SITE_URL}/products` },
          { '@type': 'ListItem', position: 3, name: product.name, item: productUrl }
        ]
      }
    ]
  };
}


export function getExecutiveProfileJsonLd(leader) {
  if (!leader) return null;
  const profileUrl = `${SITE_URL}${leader.profileHref}`;
  const personId = `${profileUrl}#person`;
  const sameAs = Array.from(
    new Set([leader.linkedin, ...(leader.sameAs || [])].filter(Boolean))
  );
  const knowsAbout =
    leader.knowsAbout && leader.knowsAbout.length > 0
      ? leader.knowsAbout
      : leader.responsibilityList || [];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${profileUrl}#profilepage`,
        url: profileUrl,
        name: `${leader.name} — ${leader.role} | NEOM Panels Pvt. Ltd.`,
        description: leader.metaDescription || leader.overviewBio,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': personId }
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: leader.name,
        jobTitle: leader.role,
        description: leader.overviewBio,
        url: profileUrl,
        image: {
          '@type': 'ImageObject',
          url: toAbsoluteAssetUrl(leader.photo),
          caption: leader.photoAlt || `${leader.name}, ${leader.role} of NEOM Panels Pvt. Ltd.`
        },
        worksFor: {
          '@type': 'Organization',
          '@id': `${SITE_URL}/#organization`,
          name: 'NEOM Panels Pvt. Ltd.',
          url: SITE_URL
        },
        ...(leader.phone ? { telephone: leader.phone } : {}),
        ...(sameAs.length > 0 ? { sameAs } : {}),
        ...(knowsAbout.length > 0 ? { knowsAbout } : {}),
        ...(leader.schemaAffiliations?.length ? { affiliation: leader.schemaAffiliations } : {}),
        ...(leader.schemaMemberOf?.length ? { memberOf: leader.schemaMemberOf } : {}),
        nationality: { '@type': 'Country', name: 'India' }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Management & Leadership', item: `${SITE_URL}/leadership` },
          { '@type': 'ListItem', position: 3, name: leader.name, item: profileUrl }
        ]
      }
    ]
  };
}

export function getLeadershipCollectionJsonLd(leaders = []) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/leadership#collection`,
        url: `${SITE_URL}/leadership`,
        name: 'Management & Leadership Team | NEOM Panels Pvt. Ltd.',
        description:
          'Managing committee and executive leadership guiding NEOM Panels Pvt. Ltd. across corporate strategy, operations, finance and technology.',
        about: { '@id': `${SITE_URL}/#organization` }
      },
      {
        '@type': 'ItemList',
        name: 'NEOM Panels Managing Committee & Executive Leadership',
        itemListElement: leaders.map((leader, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          url: `${SITE_URL}${leader.profileHref}`,
          item: {
            '@type': 'Person',
            '@id': `${SITE_URL}${leader.profileHref}#person`,
            name: leader.name,
            jobTitle: leader.role,
            url: `${SITE_URL}${leader.profileHref}`,
            image: toAbsoluteAssetUrl(leader.photo),
            worksFor: { '@id': `${SITE_URL}/#organization` },
            ...(leader.linkedin ? { sameAs: [leader.linkedin, ...(leader.sameAs || [])] } : {})
          }
        }))
      }
    ]
  };
}
