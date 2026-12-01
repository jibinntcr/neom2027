import { NextResponse } from 'next/server';
import { getWhatsAppHref } from '@/lib/neom-data';
import { saveChatLead, appendChatMessageToLead } from '@/lib/storage';

export const dynamic = 'force-dynamic';

function extractPhoneNumber(text = '') {
  const matches = String(text || '').match(/(?:\+?\d[\d\s\-().]{8,16}\d)/g);
  if (!matches) return null;
  for (const raw of matches) {
    const digits = raw.replace(/\D/g, '');
    if (digits.length >= 10 && digits.length <= 15) {
      return raw.trim();
    }
  }
  return null;
}

function buildAssistantReply(inputText = '') {
  const q = String(inputText || '').toLowerCase().trim();

  // 1. Packing Grade Plywood
  if (q.includes('packing') || q.includes('crate') || q.includes('box') || q.includes('packaging')) {
    return {
      role: 'assistant',
      category: 'Product Assistant',
      text:
        'NEOM Packing Grade Plywood is positioned for industrial packaging and transport applications—including industrial crates, wooden boxes, protective packaging structures, equipment packaging, skids and shipping enclosures.\n\nSelection is guided by your intended packaging design, dimensional requirements, handling conditions and commercial needs. Exact thicknesses, sheet sizes, moisture-resistance options and export compliance requirements are confirmed directly by our team per enquiry.',
      cta: { label: 'Enquire About Packing Grade Plywood', href: '/contact?category=Product+Enquiry&product=NEOM+Packing+Grade+Plywood' },
      whatsapp: { label: 'WhatsApp Packaging Desk', href: getWhatsAppHref('packing') },
      followUps: ['Commercial Plywood Enquiry', 'Project Supply', 'Talk to Our Team']
    };
  }

  // 2. STARWOOD Brand & Tiers
  if (q.includes('starwood') || q.includes('select') || q.includes('signature') || q.includes('supreme')) {
    return {
      role: 'assistant',
      category: 'Product Assistant',
      text:
        'STARWOOD — The Plywood Specialist ("Crafted in layers. Built for purpose. Every Layer Matters.") is a plywood-focused product brand within the NEOM Panels ecosystem.\n\nIts structured product hierarchy includes:\n• STARWOOD SELECT — The Essential Selection for practical furniture, cabinetry, interior and general joinery.\n• STARWOOD SIGNATURE — Elevated Panel Construction for higher-tier furniture, modular interiors and bespoke cabinetry.\n• STARWOOD SUPREME — The Premium Selection positioned around verified material selection, construction and surface characteristics.\n\nVerified grades, dimensions, thicknesses and technical documentation are confirmed by our team against your application.',
      cta: { label: 'View STARWOOD Portfolio', href: '/products#starwood' },
      whatsapp: { label: 'WhatsApp Product Team', href: getWhatsAppHref('product') },
      followUps: ['Explore Panel Products', 'Find the Right Material', 'Become a Dealer']
    };
  }

  // 3. Material Knowledge: Plywood vs MDF vs HDHMR / general education
  if (
    q.includes('mdf') ||
    q.includes('hdhmr') ||
    q.includes('difference') ||
    q.includes('compare') ||
    q.includes('learn about plywood') ||
    q.includes('core construction') ||
    q.includes('find the right material') ||
    q.includes('material')
  ) {
    return {
      role: 'assistant',
      category: 'Material Knowledge Assistant',
      text:
        'General Material Guidance (distinct from verified NEOM product specifications):\n\n• Plywood uses cross-laminated wood veneers, offering strong screw-holding and structural reliability for cabinet carcasses, furniture frames and joinery.\n• MDF (Medium Density Fibreboard) provides a uniform fibre matrix suited for smooth CNC routing and painted dry-interior elements.\n• HDHMR offers higher density and improved moisture resistance compared to standard MDF, commonly evaluated for modular shutters.\n\nNote: Within NEOM Panels’ portfolio, Commercial Plywood, Hardwood Panels, STARWOOD and NEOM Packing Grade Plywood are available; MDF, HDHMR and decorative boards are currently under evaluation / future portfolio categories. You can explore detailed guides in Materials Intelligence.',
      cta: { label: 'Explore Materials Intelligence', href: '/materials-intelligence' },
      whatsapp: { label: 'Discuss Material Selection', href: getWhatsAppHref('product') },
      followUps: ['Explore Panel Products', 'Architect & Designer Support', 'Talk to Our Team']
    };
  }

  // 4. Dealer / Distributor
  if (q.includes('dealer') || q.includes('distributor') || q.includes('distribution') || q.includes('channel')) {
    return {
      role: 'assistant',
      category: 'Dealer Assistant',
      text:
        'NEOM Panels is interested in developing long-term relationships with dealers and distributors aligned with product availability, market requirements and sustainable growth.\n\nTo start a dealer discussion, please share:\n• Your Name & Company\n• City & State\n• Current business & existing distribution network\n• Product interest & expected market coverage\n\nPlease note that all dealership applications are reviewed directly by the NEOM Panels commercial team.',
      cta: { label: 'Open Dealer Enquiry Form', href: '/partnerships#dealer-enquiry' },
      whatsapp: { label: 'WhatsApp Dealer Desk', href: getWhatsAppHref('dealer') },
      followUps: ['Explore Panel Products', 'Explore NEOM Panels', 'Talk to Our Team']
    };
  }

  // 5. Manufacturing & Contract Manufacturing
  if (
    q.includes('manufactur') ||
    q.includes('contract') ||
    q.includes('private label') ||
    q.includes('factory') ||
    q.includes('oem')
  ) {
    return {
      role: 'assistant',
      category: 'Manufacturing Assistant',
      text:
        'NEOM Panels combines product construction understanding, own manufacturing foundations, contract manufacturing arrangements and vetted manufacturing partnerships.\n\nWe explore product-specific manufacturing arrangements across:\n• Contract manufacturing & production coordination\n• Private-label opportunities (where commercially viable)\n• Product construction development & specification alignment\n• Manufacturing & raw-material partner relationships\n\nShare your target specifications and commercial scope with our team to evaluate feasibility.',
      cta: { label: 'Discuss Manufacturing Partnership', href: '/contact?category=Contract+Manufacturing' },
      whatsapp: { label: 'WhatsApp Manufacturing Desk', href: getWhatsAppHref('manufacturing') },
      followUps: ['Explore Panel Products', 'Project Supply', 'Talk to Our Team']
    };
  }

  // 6. Architect & Interior Designer
  if (q.includes('architect') || q.includes('designer') || q.includes('interior') || q.includes('specif')) {
    return {
      role: 'assistant',
      category: 'Architect & Designer Assistant',
      text:
        'NEOM Panels engages architects, interior designers and consultants through material knowledge, verified product information, application understanding and project discussions.\n\nWhether you are evaluating STARWOOD plywood tiers for bespoke cabinetry, reviewing commercial plywood grades, or planning a commercial fit-out specification, our team can share verified product details and coordinate around your project scope.',
      cta: { label: 'Connect as Architect / Designer', href: '/contact?category=Architect%2FDesigner' },
      whatsapp: { label: 'WhatsApp Specification Desk', href: getWhatsAppHref('architect') },
      followUps: ['Find the Right Material', 'Project Supply', 'Explore Panel Products']
    };
  }

  // 7. Project Supply
  if (q.includes('project') || q.includes('builder') || q.includes('contractor') || q.includes('institutional') || q.includes('boq')) {
    return {
      role: 'assistant',
      category: 'Project Assistant',
      text:
        'NEOM Panels engages with project customers, institutional buyers, builders, contractors and furniture manufacturers on structured material supply.\n\nTo help our team review your requirement efficiently, it helps to share:\n• Project type & location\n• Product / material requirement\n• Estimated quantity & timeline\n• Any specific grade or dimensional specifications\n\nWe confirm availability, verified specifications and schedules directly after reviewing your scope.',
      cta: { label: 'Submit Project Requirement', href: '/contact?category=Project+Supply' },
      whatsapp: { label: 'WhatsApp Project Desk', href: getWhatsAppHref('project') },
      followUps: ['Explore Panel Products', 'Commercial Plywood Enquiry', 'Talk to Our Team']
    };
  }

  // 8. Commercial Plywood / Products
  if (q.includes('product') || q.includes('commercial') || q.includes('hardwood') || q.includes('portfolio') || q.includes('price') || q.includes('quote') || q.includes('rate')) {
    return {
      role: 'assistant',
      category: 'Product Assistant',
      text:
        'NEOM Panels’ portfolio spans:\n• Commercial Plywood — for furniture, interiors, joinery and commercial applications\n• Hardwood Panels — selected around wood species, core composition and surface needs\n• STARWOOD (SELECT / SIGNATURE / SUPREME) — our plywood-focused brand family\n• NEOM Packing Grade Plywood — for industrial crates, wooden boxes and transport protection\n• Engineered Panel Development & Contract Manufacturing\n\nBecause pricing, stock and technical specifications depend on verified grade, dimensions and order scope, our team provides accurate quotations directly upon enquiry.',
      cta: { label: 'Explore Products & Panel Solutions', href: '/products' },
      whatsapp: { label: 'Request Product Details on WhatsApp', href: getWhatsAppHref('product') },
      followUps: ['Packing Grade Plywood Enquiry', 'Find the Right Material', 'Become a Dealer']
    };
  }

  // 9. Leadership / About NEOM Panels
  if (q.includes('about') || q.includes('company') || q.includes('leader') || q.includes('team') || q.includes('jibin') || q.includes('muneer') || q.includes('raneef') || q.includes('jabir') || q.includes('vision') || q.includes('mission')) {
    return {
      role: 'assistant',
      category: 'Corporate Assistant',
      text:
        'NEOM Panels Pvt. Ltd. ("Engineered Excellence, Designed for Spaces.") is an India-origin engineered wood panel company built around material research, product development, panel engineering, manufacturing expertise, contract manufacturing and commercial supply.\n\nOur leadership team comprises:\n• Jibin N — Managing Director (Strategy, Vision, Growth, Business Development)\n• Muneer K H — Chief Executive Officer (Operations, Execution, Business Performance)\n• Muhamad Raneef T A — Chief Financial Officer (Financial Discipline, Governance, Organizational Development)\n• Muhammed Jabir — Chief Technology Officer (Technology, Systems, Digital Enablement)',
      cta: { label: 'Explore About & Leadership', href: '/about#leadership' },
      whatsapp: { label: 'Chat on WhatsApp', href: getWhatsAppHref('general') },
      followUps: ['Explore Panel Products', 'Manufacturing & Contract Manufacturing', 'Talk to Our Team']
    };
  }

  // 10. Contact / Talk to team
  if (q.includes('contact') || q.includes('talk') || q.includes('call') || q.includes('phone') || q.includes('email') || q.includes('whatsapp')) {
    return {
      role: 'assistant',
      category: 'Corporate Assistant',
      text:
        'You can connect directly with the NEOM Panels team through:\n• Phone / WhatsApp: +91 97454 50618\n• Email: neompanels@gmail.com\n• Online Enquiry Form: Select your enquiry category (Product, Dealer, Project Supply, Architect/Designer, Manufacturing Partnership, Supplier or General) for structured routing.',
      cta: { label: 'Open Contact Page', href: '/contact' },
      whatsapp: { label: 'Start WhatsApp Chat', href: getWhatsAppHref('general') },
      followUps: ['Explore Panel Products', 'Become a Dealer', 'Project Supply']
    };
  }

  // Default helpful response
  return {
    role: 'assistant',
    category: 'NEOM Assistant',
    text:
      'I can help you explore NEOM Panels’ company overview, leadership, engineered wood panel portfolio (Commercial Plywood, Hardwood Panels, STARWOOD, NEOM Packing Grade Plywood), manufacturing & contract manufacturing capabilities, or connect you with our team for dealer, project or architect enquiries.\n\nWhat would you like to explore?',
    cta: { label: 'Explore Products & Panel Solutions', href: '/products' },
    whatsapp: { label: 'Connect on WhatsApp', href: getWhatsAppHref('general') },
    followUps: [
      'Explore NEOM Panels',
      'Explore Panel Products',
      'Find the Right Material',
      'Become a Dealer',
      'Manufacturing & Contract Manufacturing',
      'Talk to Our Team'
    ]
  };
}

export async function POST(request) {
  try {
    const body = await request.json();
    const message = String(body.message || '').trim().slice(0, 600);
    const history = Array.isArray(body.history) ? body.history : [];
    const visitorName = String(body.visitorName || '').trim().slice(0, 100);
    const visitorPhone = String(body.visitorPhone || '').trim().slice(0, 24);
    const leadReference = String(body.leadReference || '').trim();
    if (!message) {
      return NextResponse.json(
        { ok: false, error: 'Please enter a message.' },
        { status: 400 }
      );
    }

    const detectedPhone = extractPhoneNumber(message);
    if (detectedPhone) {
      let ref = leadReference;
      if (leadReference) {
        await appendChatMessageToLead(leadReference, {
          message,
          replyCategory: 'Callback Confirmed',
          history: [...history, { role: 'user', text: message }]
        });
      } else {
        const saved = await saveChatLead({
          name: visitorName,
          phone: detectedPhone,
          message,
          history,
          type: 'callback-lead',
          source: 'NEOM Material Assistant Chat'
        });
        ref = saved.reference;
      }

      return NextResponse.json({
        ok: true,
        leadSaved: true,
        reference: ref,
        reply: {
          role: 'assistant',
          category: 'Callback Confirmed',
          reference: ref,
          text: `Thank you${visitorName ? `, ${visitorName}` : ''}! We have safely recorded your phone number (${detectedPhone}) under reference ${ref}.\n\nOur NEOM Panels commercial & specification desk has received your request and will call or WhatsApp you shortly. You can also share your required thickness, quantity or delivery city right here, or reach us immediately on WhatsApp.`,
          cta: { label: 'Track or Submit Full Enquiry', href: '/contact' },
          whatsapp: { label: 'Chat Directly on WhatsApp', href: getWhatsAppHref('general') },
          followUps: ['Explore Panel Products', 'STARWOOD Tiers', 'Packing Grade Plywood Enquiry']
        }
      });
    }

    const reply = buildAssistantReply(message);
    try {
      if (leadReference) {
        await appendChatMessageToLead(leadReference, {
          message,
          replyCategory: reply.category || 'NEOM Assistant',
          history: [...history, { role: 'user', text: message }]
        });
      } else {
        await saveChatLead({
          name: visitorName,
          phone: visitorPhone,
          message,
          history,
          type: visitorPhone ? 'chat-session' : 'chat-query',
          replyCategory: reply.category || 'NEOM Assistant',
          source: 'NEOM Material Assistant Chat'
        });
      }
    } catch (_) {
      // Never block assistant reply if storage fails
    }
    return NextResponse.json({ ok: true, reply });
  } catch (_) {
    return NextResponse.json(
      { ok: false, error: 'Unable to process your question right now.' },
      { status: 500 }
    );
  }
}
