// Unified Enquiry & Lead Configuration aligned with Section 14 & 23 of NEOM Master Brief

export const ENQUIRY_BRANDS = [
  'General NEOM Panels Enquiry',
  'ZEN WOOD ULTRA',
  'STARWOOD',
  'NEOM Pre-Laminated Particle Board',
  'NEOM Film Face Shuttering Plywood',
  'NEOM Packing Grade Plywood',
  'Commercial & Hardwood Panels',
  'Engineered Panel Development',
  'Help Me Choose'
];

export const ENQUIRY_CATEGORIES = [
  'Product Enquiry',
  'Dealer/Distributor',
  'Project Supply',
  'Architect/Designer',
  'Manufacturing Partnership',
  'Contract Manufacturing',
  'Supplier',
  'Institutional Enquiry',
  'Strategic Partnership',
  'General Enquiry',
  // Legacy compatible categories
  'Industrial Packaging / Packing Plywood',
  'Distribution partnership',
  'Product information',
  'Sample Request',
  'Manufacturing & recurring supply',
  'Project requirement',
  'Institutional & public procurement',
  'Supplier introduction',
  'Other business enquiry'
];

export const PRIMARY_ENQUIRY_TYPES = [
  'Product Enquiry',
  'Dealer/Distributor',
  'Project Supply',
  'Architect/Designer',
  'Manufacturing Partnership',
  'Contract Manufacturing',
  'Supplier',
  'Institutional Enquiry',
  'Strategic Partnership',
  'General Enquiry'
];

export const PRODUCT_INTEREST_OPTIONS = [
  'ZEN WOOD ULTRA Marine Grade Plywood (IS 710 BWP)',
  'NEOM Pre-Laminated Particle Board',
  'NEOM Film Face Shuttering Plywood (12mm / 16mm / 18mm)',
  'Commercial Plywood',
  'Hardwood Panels',
  'NEOM Packing Grade Plywood',
  'STARWOOD SELECT',
  'STARWOOD SIGNATURE',
  'STARWOOD SUPREME',
  'Engineered Panel Development',
  'Contract Manufacturing / Private Label',
  'Multiple / Not Sure Yet'
];

export const STAKEHOLDER_ROLES = [
  'Dealers & Distributors',
  'Architects & Interior Designers',
  'Builders & Contractors',
  'Furniture & Modular Furniture Manufacturers',
  'Industrial Packaging Businesses',
  'Manufacturing & Supply Partners',
  'Institutional & Project Buyers',
  'Other'
];

export const PRODUCT_FAMILIES = [
  'Commercial Plywood',
  'Hardwood Panels',
  'NEOM Packing Grade Plywood',
  'STARWOOD Plywood Series',
  'Engineered Panel Solutions',
  'All / Multiple Categories'
];

export const PACKAGING_APPLICATIONS = [
  'Industrial crates',
  'Wooden boxes',
  'Protective packaging structures',
  'Equipment & transport packaging',
  'Export packaging (subject to requirements)'
];

export const PURCHASE_SCHEDULES = [
  'One-time purchase',
  'Recurring monthly / scheduled supply',
  'Recurring quarterly supply',
  'Phased project delivery'
];

const BRAND_LOOKUP = {
  starwood: 'STARWOOD',
  starwoods: 'STARWOOD',
  'starwood-select': 'STARWOOD',
  'starwood-signature': 'STARWOOD',
  'starwood-supreme': 'STARWOOD',
  'neom-packing-plywood': 'NEOM Packing Grade Plywood',
  'neom-packing-grade-plywood': 'NEOM Packing Grade Plywood',
  'neom packing plywood': 'NEOM Packing Grade Plywood',
  'neom packing grade plywood': 'NEOM Packing Grade Plywood',
  'packing-plywood': 'NEOM Packing Grade Plywood',
  'packing plywood': 'NEOM Packing Grade Plywood',
  general: 'General NEOM Panels Enquiry',
  'neom panels': 'General NEOM Panels Enquiry',
  'help-me-choose': 'Help Me Choose'
};

const CATEGORY_LOOKUP = {
  'product-enquiry': 'Product Enquiry',
  'product enquiry': 'Product Enquiry',
  product: 'Product Enquiry',
  'dealer-distributor': 'Dealer/Distributor',
  'dealer/distributor': 'Dealer/Distributor',
  dealer: 'Dealer/Distributor',
  distributor: 'Dealer/Distributor',
  distribution: 'Dealer/Distributor',
  'distribution partnership': 'Dealer/Distributor',
  'project-supply': 'Project Supply',
  'project supply': 'Project Supply',
  project: 'Project Supply',
  projects: 'Project Supply',
  'architect-designer': 'Architect/Designer',
  'architect/designer': 'Architect/Designer',
  architect: 'Architect/Designer',
  designer: 'Architect/Designer',
  'manufacturing-partnership': 'Manufacturing Partnership',
  'manufacturing partnership': 'Manufacturing Partnership',
  manufacturing: 'Manufacturing Partnership',
  'contract-manufacturing': 'Contract Manufacturing',
  'contract manufacturing': 'Contract Manufacturing',
  'private-label': 'Contract Manufacturing',
  supplier: 'Supplier',
  'supplier-enquiry': 'Supplier',
  'supplier introduction': 'Supplier',
  'institutional-enquiry': 'Institutional Enquiry',
  'institutional enquiry': 'Institutional Enquiry',
  institutional: 'Institutional Enquiry',
  'strategic-partnership': 'Strategic Partnership',
  'strategic partnership': 'Strategic Partnership',
  partnership: 'Strategic Partnership',
  'general-enquiry': 'General Enquiry',
  'general enquiry': 'General Enquiry',
  general: 'General Enquiry',
  'industrial-packaging': 'Product Enquiry',
  'packing-plywood': 'Product Enquiry'
};

const FAMILY_LOOKUP = {
  'commercial plywood': 'Commercial Plywood',
  'hardwood panels': 'Hardwood Panels',
  'neom packing grade plywood': 'NEOM Packing Grade Plywood',
  'packing grade plywood': 'NEOM Packing Grade Plywood',
  'starwood select': 'STARWOOD SELECT',
  'starwood signature': 'STARWOOD SIGNATURE',
  'starwood supreme': 'STARWOOD SUPREME',
  starwood: 'STARWOOD SELECT',
  'engineered panel development': 'Engineered Panel Development',
  'contract manufacturing': 'Contract Manufacturing / Private Label'
};

export function normalizeBrandParam(raw) {
  if (!raw || typeof raw !== 'string') return '';
  const cleaned = raw.trim().toLowerCase().replace(/\s+/g, ' ');
  return BRAND_LOOKUP[cleaned] || '';
}

export function normalizeCategoryParam(raw) {
  if (!raw || typeof raw !== 'string') return '';
  const cleaned = raw.trim().toLowerCase().replace(/\s+/g, ' ');
  return CATEGORY_LOOKUP[cleaned] || '';
}

export function normalizeFamilyParam(raw) {
  if (!raw || typeof raw !== 'string') return '';
  const cleaned = raw.trim().toLowerCase().replace(/\s+/g, ' ');
  return FAMILY_LOOKUP[cleaned] || raw.trim();
}

export function normalizeRoleParam(raw) {
  if (!raw || typeof raw !== 'string') return '';
  return raw.trim();
}

export function sanitizeQueryText(raw, maxLength = 120) {
  if (!raw || typeof raw !== 'string') return '';
  const cleaned = raw
    .replace(/[\u0000-\u001F\u007F<>`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleaned || cleaned.length > maxLength) return '';
  return cleaned;
}

export function normalizePurchaseScheduleParam(raw) {
  if (!raw || typeof raw !== 'string') return '';
  const lower = raw.trim().toLowerCase();
  if (lower.includes('one-time')) return 'One-time purchase';
  if (lower.includes('monthly') || lower.includes('recurring'))
    return 'Recurring monthly / scheduled supply';
  if (lower.includes('quarterly')) return 'Recurring quarterly supply';
  if (lower.includes('project') || lower.includes('phased')) return 'Phased project delivery';
  return '';
}
