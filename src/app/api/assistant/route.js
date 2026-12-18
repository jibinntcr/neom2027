import { NextResponse } from 'next/server';
import { getWhatsAppHref, COMPANY_INFO } from '@/lib/neom-data';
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

function resolveLanguage(inputText = '', requestedLang = 'en') {
  const text = String(inputText || '');
  // Auto-detect Malayalam or Devanagari script if the visitor types directly in it
  if (/[\u0D00-\u0D7F]/.test(text)) return 'ml';
  if (/[\u0900-\u097F]/.test(text)) return 'hi';
  if (['en', 'hi', 'ml'].includes(requestedLang)) return requestedLang;
  return 'en';
}

function detectIntent(inputText = '') {
  const q = String(inputText || '').toLowerCase().trim();

  if (/^(hi|hello|hey|good morning|good afternoon|good evening|namaste|namaskaram|ഹലോ|നമസ്കാരം|नमस्ते|हेलो)\b/.test(q)) {
    return 'greeting';
  }
  if (
    q.includes('price') || q.includes('rate') || q.includes('cost') || q.includes('quote') ||
    q.includes('kitna') || q.includes('bhav') || q.includes('ethra') || q.includes('vila') ||
    q.includes('വില') || q.includes('റേറ്റ്') || q.includes('दाम') || q.includes('रेट') || q.includes('कीमत')
  ) {
    return 'pricing';
  }
  if (
    q.includes('zen') || q.includes('marine') || q.includes('710') || q.includes('bwp') ||
    q.includes('waterproof') || q.includes('water proof') || q.includes('മറൈൻ') || q.includes('मरीन')
  ) {
    return 'marine_zen';
  }
  if (
    q.includes('particle') || q.includes('pre-lam') || q.includes('prelam') || q.includes('pre lam') ||
    q.includes('പാർട്ടിക്കിൾ') || q.includes('पार्टिकल')
  ) {
    return 'particle_board';
  }
  if (
    q.includes('shutter') || q.includes('formwork') || q.includes('film face') || q.includes('phenolic') ||
    q.includes('concrete') || q.includes('slab') || q.includes('ഷട്ടറിംഗ്') || q.includes('शटरिंग')
  ) {
    return 'shuttering';
  }
  if (
    q.includes('packing') || q.includes('crate') || q.includes('box') || q.includes('packaging') ||
    q.includes('export') || q.includes('പാക്കിംഗ്') || q.includes('पैकिंग')
  ) {
    return 'packing';
  }
  if (
    q.includes('starwood') || q.includes('select') || q.includes('signature') || q.includes('supreme') ||
    q.includes('സ്റ്റാർവുഡ്') || q.includes('स्टारवुड')
  ) {
    return 'starwood';
  }
  if (
    q.includes('hardwood') || q.includes('gurjan') || q.includes('heavy') || q.includes('strong') ||
    q.includes('ഹാർഡ്') || q.includes('हार्डवुड')
  ) {
    return 'hardwood';
  }
  if (
    q.includes('commercial') || q.includes('kitchen') || q.includes('wardrobe') || q.includes('furniture') ||
    q.includes('home') || q.includes('veedu') || q.includes('ghar') || q.includes('cabinet') ||
    q.includes('കിച്ചൺ') || q.includes('അടുക്കള') || q.includes('ഫർണിച്ചർ') || q.includes('വീട്') ||
    q.includes('किचन') || q.includes('फर्नीचर') || q.includes('अलमारी') || q.includes('घर')
  ) {
    return 'commercial_home';
  }
  if (
    q.includes('mdf') || q.includes('hdhmr') || q.includes('compare') || q.includes('difference') ||
    q.includes('which is best') || q.includes('material') || q.includes('ഏതാണ് നല്ലത്') || q.includes('कौन सा अच्छा')
  ) {
    return 'compare';
  }
  if (
    q.includes('dealer') || q.includes('distributor') || q.includes('agency') || q.includes('partner') ||
    q.includes('ഡീലർ') || q.includes('डीलर') || q.includes('डिस्ट्रीब्यूटर')
  ) {
    return 'dealer';
  }
  if (
    q.includes('project') || q.includes('bulk') || q.includes('boq') || q.includes('architect') ||
    q.includes('interior') || q.includes('contract') || q.includes('manufactur') || q.includes('factory') ||
    q.includes('പ്രോജക്ട്') || q.includes('प्रोजेक्ट')
  ) {
    return 'project';
  }
  if (
    q.includes('contact') || q.includes('call') || q.includes('whatsapp') || q.includes('address') ||
    q.includes('location') || q.includes('talk') || q.includes('team') || q.includes('നമ്പർ') ||
    q.includes('ബന്ധപ്പെടാൻ') || q.includes('संपर्क') || q.includes('बात')
  ) {
    return 'contact';
  }
  return 'general';
}

function buildTrilingualReply(intent, lang, name = '') {
  const firstName = name ? name.split(' ')[0] : '';
  const hiName = firstName ? `${firstName} जी` : '';
  const mlName = firstName ? `${firstName}` : '';

  const FOLLOW_UPS = {
    en: {
      default: ['ZEN WOOD ULTRA (Marine BWP)', 'Pre-Lam Particle Board', 'Film Face Shuttering', 'STARWOOD Tiers', 'Get a Price Quote'],
      quote: ['Project Supply Enquiry', 'WhatsApp Sales Team', 'Compare Panel Grades']
    },
    hi: {
      default: ['ZEN WOOD ULTRA (मरीन BWP)', 'प्री-लैम पार्टिकल बोर्ड', 'फिल्म फेस शटरिंग प्लाई', 'STARWOOD रेंज', 'रेट / कोटेशन जानें'],
      quote: ['प्रोजेक्ट सप्लाई पूछताछ', 'व्हाट्सएप पर बात करें', 'कौन सा प्लाईवुड बेहतर है?']
    },
    ml: {
      default: ['ZEN WOOD ULTRA (മറൈൻ BWP)', 'പ്രീ-ലാം പാർട്ടിക്കിൾ ബോർഡ്', 'ഷട്ടറിംഗ് പ്ലൈവുഡ്', 'STARWOOD ശ്രേണി', 'വില / കൊട്ടേഷൻ'],
      quote: ['പ്രോജക്ട് സപ്ലൈ', 'വാട്സ്ആപ്പിൽ ബന്ധപ്പെടാം', 'ഏത് പ്ലൈവുഡ് ആണ് നല്ലത്?']
    }
  };

  if (lang === 'hi') {
    switch (intent) {
      case 'greeting':
        return {
          role: 'assistant',
          category: 'NEOM सहायक',
          text: `नमस्ते${hiName ? ` ${hiName}` : ''}! NEOM Panels में आपका स्वागत है। बताइए, आप घर के फर्नीचर, मॉड्यूलर किचन, प्रोजेक्ट सप्लाई या पैकिंग प्लाईवुड के बारे में जानना चाहते हैं? मैं आपकी पूरी मदद करूँगा।`,
          followUps: FOLLOW_UPS.hi.default
        };
      case 'pricing':
        return {
          role: 'assistant',
          category: 'रेट और कोटेशन',
          text: `प्लाईवुड का सही रेट थिकनेस (6mm, 12mm, 16mm, 18mm, 19mm), ग्रेड (Commercial, Hardwood, STARWOOD या Packing Grade) और आपकी क्वांटिटी व डिलीवरी शहर पर निर्भर करता है।\n\nअगर आप अपनी ज़रूरी थिकनेस और शीट्स की संख्या बता दें, तो हमारी सेल्स टीम तुरंत आपको सही कोटेशन भेज देगी।`,
          cta: { label: 'तुरंत कोटेशन फॉर्म भरें', href: '/contact?category=Product+Enquiry' },
          whatsapp: { label: 'व्हाट्सएप पर रेट पूछें', href: getWhatsAppHref('product') },
          followUps: FOLLOW_UPS.hi.quote
        };
      case 'marine_zen':
        return {
          role: 'assistant',
          category: 'ZEN WOOD ULTRA · IS 710 BWP',
          text: `ZEN WOOD ULTRA हमारा प्रीमियम मरीन ग्रेड प्लाईवुड (IS 710 – BWP) है। यह बेहतरीन मजबूती, टिकाऊपन और वॉटरप्रूफ सुरक्षा देता है — मॉड्यूलर किचन, वार्डरोब, प्रीमियम फर्नीचर और मरीन उपयोग के लिए बिल्कुल उपयुक्त।`,
          cta: { label: 'ZEN WOOD ULTRA देखें', href: '/products/zen-wood-ultra-marine-plywood' },
          whatsapp: { label: 'WhatsApp पर रेट पूछें', href: getWhatsAppHref('product') },
          followUps: FOLLOW_UPS.hi.quote
        };
      case 'particle_board':
        return {
          role: 'assistant',
          category: 'प्री-लैमिनेटेड पार्टिकल बोर्ड',
          text: `NEOM Pre-Laminated Particle Board फैक्ट्री-लैमिनेटेड डेकोरेटिव फिनिश के साथ आता है। मॉड्यूलर किचन, वार्डरोब, ऑफिस फर्नीचर, कैबिनेट और शेल्व्स के लिए यह स्मूथ, आसान प्रोसेसिंग और किफायती समाधान है।`,
          cta: { label: 'Pre-Lam Particle Board देखें', href: '/products/pre-laminated-particle-board' },
          whatsapp: { label: 'WhatsApp पूछताछ', href: getWhatsAppHref('product') },
          followUps: FOLLOW_UPS.hi.quote
        };
      case 'shuttering':
        return {
          role: 'assistant',
          category: 'फिल्म फेस शटरिंग प्लाईवुड',
          text: `NEOM Film Face Shuttering Plywood पर मजबूत Phenolic Film (PF) कोटिंग होती है, जो कंक्रीट फॉर्मवर्क (स्लैब, बीम, कॉलम और वॉल शटरिंग) और बार-बार उपयोग के लिए बनाया गया है।\n• उपलब्ध थिकनेस: 12 mm, 16 mm और 18 mm (कई शीट साइज़ उपलब्ध)।`,
          cta: { label: 'Shuttering Plywood देखें', href: '/products/film-face-shuttering-plywood' },
          whatsapp: { label: 'प्रोजेक्ट कोटेशन (WhatsApp)', href: getWhatsAppHref('project') },
          followUps: FOLLOW_UPS.hi.quote
        };
      case 'commercial_home':
        return {
          role: 'assistant',
          category: 'फर्नीचर और इंटीरियर गाइड',
          text: `घर के फर्नीचर, अलमारी और इंटीरियर के लिए NEOM Commercial Plywood और STARWOOD (SELECT / SIGNATURE / SUPREME) सबसे बेहतरीन विकल्प हैं।\n\n• अलमारी और सामान्य फर्नीचर: Commercial Plywood या STARWOOD SELECT\n• मॉड्यूलर किचन और प्रीमियम इंटीरियर: STARWOOD SIGNATURE / SUPREME (बेहतर कैलिब्रेशन और मजबूती के साथ)\n\nक्या आप बता सकते हैं कि आपको कितनी शीट्स और कौन सी थिकनेस चाहिए?`,
          cta: { label: 'Commercial Plywood देखें', href: '/products/commercial-plywood' },
          whatsapp: { label: 'व्हाट्सएप पर सलाह लें', href: getWhatsAppHref('product') },
          followUps: FOLLOW_UPS.hi.quote
        };
      case 'hardwood':
        return {
          role: 'assistant',
          category: 'हार्डवुड पैनल्स',
          text: `NEOM Hardwood Panels उच्च घनत्व (high-density) वाली मजबूत लकड़ी की परतों से बने होते हैं। भारी फर्नीचर, स्क्रू होल्डिंग और लंबे समय तक टिकाऊ जॉइनरी के लिए यह शानदार चुनाव है।`,
          cta: { label: 'Hardwood Panels देखें', href: '/products/hardwood-panels' },
          whatsapp: { label: 'हार्डवुड पूछताछ (WhatsApp)', href: getWhatsAppHref('product') },
          followUps: FOLLOW_UPS.hi.default
        };
      case 'starwood':
        return {
          role: 'assistant',
          category: 'STARWOOD कलेक्शन',
          text: `STARWOOD, NEOM Panels का प्रमुख प्लाईवुड ब्रांड है, जो 3 श्रेणियों में आता है:\n\n• STARWOOD SELECT — रोज़मर्रा के फर्नीचर और कैबिनेट के लिए\n• STARWOOD SIGNATURE — मॉड्यूलर इंटीरियर और हाई-ग्रेड फर्नीचर के लिए\n• STARWOOD SUPREME — आर्किटेक्चरल और प्रीमियम प्रोजेक्ट्स के लिए टॉप-टियर कैलिब्रेटेड प्लाईवुड।`,
          cta: { label: 'STARWOOD रेंज देखें', href: '/products#starwood' },
          whatsapp: { label: 'STARWOOD के लिए WhatsApp करें', href: getWhatsAppHref('product') },
          followUps: FOLLOW_UPS.hi.quote
        };
      case 'packing':
        return {
          role: 'assistant',
          category: 'पैकिंग ग्रेड प्लाईवुड',
          text: `NEOM Packing Grade Plywood खासतौर पर इंडस्ट्रियल क्रेट्स, लकड़ी के बॉक्स, मशीनरी पैकिंग और ट्रांसपोर्ट शिपिंग के लिए तैयार किया जाता है। इसमें मजबूत नेल-होल्डिंग और झटका सहने की क्षमता होती है।`,
          cta: { label: 'Packing Plywood विवरण देखें', href: '/products/neom-packing-grade-plywood' },
          whatsapp: { label: 'पैकिंग डेस्क (WhatsApp)', href: getWhatsAppHref('packing') },
          followUps: FOLLOW_UPS.hi.quote
        };
      case 'compare':
        return {
          role: 'assistant',
          category: 'मटेरियल तुलना',
          text: `सरल शब्दों में अंतर समझें:\n\n• Plywood — असली लकड़ी की क्रॉस-लेमिनेटेड परतों से बनता है, सबसे मजबूत स्क्रू-होल्डिंग और लोड सहने की ताकत (कैबिनेट बॉडी और फर्नीचर के लिए बेस्ट)।\n• MDF — स्मूथ CNC डिज़ाइन और पेंटिंग के लिए, लेकिन भारी लोड या नमी के लिए नहीं।\n• HDHMR — स्टैंडर्ड MDF से ज्यादा घना और नमी प्रतिरोधी।\n\nNEOM वर्तमान में Commercial, Hardwood, STARWOOD और Packing Grade Plywood सप्लाई करता है।`,
          cta: { label: 'पूरी प्लाईवुड गाइड पढ़ें', href: '/materials-intelligence' },
          followUps: FOLLOW_UPS.hi.default
        };
      case 'dealer':
        return {
          role: 'assistant',
          category: 'डीलर / डिस्ट्रीब्यूटर',
          text: `NEOM Panels पूरे भारत में डीलर्स और डिस्ट्रीब्यूटर्स के साथ दीर्घकालिक साझेदारी कर रहा है। आप अपना शहर और मौजूदा व्यवसाय का विवरण साझा करें — हमारी कमर्शियल टीम सीधे आपसे संपर्क करेगी।`,
          cta: { label: 'डीलरशिप फॉर्म खोलें', href: '/partnerships#dealer-enquiry' },
          whatsapp: { label: 'डीलर डेस्क (WhatsApp)', href: getWhatsAppHref('dealer') },
          followUps: FOLLOW_UPS.hi.default
        };
      case 'project':
        return {
          role: 'assistant',
          category: 'प्रोजेक्ट सप्लाई और कॉन्ट्रैक्ट मैन्युफैक्चरिंग',
          text: `हम बिल्डर्स, इंटीरियर कॉन्ट्रैक्टर्स, आर्किटेक्ट्स और OEM फर्नीचर फैक्ट्रियों के लिए बल्क प्रोजेक्ट सप्लाई और कॉन्ट्रैक्ट मैन्युफैक्चरिंग प्रदान करते हैं। आप अपना BOQ या प्रोजेक्ट डिटेल्स यहाँ भेज सकते हैं।`,
          cta: { label: 'प्रोजेक्ट पूछताछ भेजें', href: '/contact?category=Project+Supply' },
          whatsapp: { label: 'प्रोजेक्ट टीम से बात करें', href: getWhatsAppHref('project') },
          followUps: FOLLOW_UPS.hi.default
        };
      case 'contact':
        return {
          role: 'assistant',
          category: 'सीधा संपर्क',
          text: `आप हमारी NEOM Panels टीम से सीधे जुड़ सकते हैं:\n• फ़ोन / WhatsApp: ${COMPANY_INFO.phoneDisplay}\n• ईमेल: ${COMPANY_INFO.email}\n\nहमने आपका नंबर सेव कर लिया है — आप चाहें तो अभी सीधे WhatsApp पर भी मैसेज कर सकते हैं।`,
          cta: { label: 'संपर्क पेज खोलें', href: '/contact' },
          whatsapp: { label: 'WhatsApp पर चैट करें', href: getWhatsAppHref('general') },
          followUps: FOLLOW_UPS.hi.default
        };
      default:
        return {
          role: 'assistant',
          category: 'NEOM सहायक',
          text: `धन्यवाद${hiName ? ` ${hiName}` : ''}! मैंने आपका संदेश नोट कर लिया है। NEOM Panels Commercial Plywood, Hardwood Panels, STARWOOD और Packing Grade Plywood बनाता है।\n\nबेहतर मदद के लिए नीचे दिए किसी विकल्प को चुनें या बताएं कि आपको किस काम के लिए प्लाईवुड चाहिए।`,
          cta: { label: 'सभी प्रोडक्ट्स देखें', href: '/products' },
          whatsapp: { label: 'WhatsApp पर बात करें', href: getWhatsAppHref('general') },
          followUps: FOLLOW_UPS.hi.default
        };
    }
  }

  if (lang === 'ml') {
    switch (intent) {
      case 'greeting':
        return {
          role: 'assistant',
          category: 'NEOM അസിസ്റ്റന്റ്',
          text: `നമസ്കാരം${mlName ? ` ${mlName}` : ''}! NEOM Panels-ലേക്ക് സ്വാഗതം. വീടിന്റെ ഫർണിച്ചർ, കിച്ചൺ ക്യാബിനറ്റ്, പ്രോജക്ട് സപ്ലൈ, അല്ലെങ്കിൽ പാക്കിംഗ് പ്ലൈവുഡ് എന്നിവയിൽ ഏതിനെക്കുറിച്ചാണ് അറിയേണ്ടത്?`,
          followUps: FOLLOW_UPS.ml.default
        };
      case 'pricing':
        return {
          role: 'assistant',
          category: 'വിലയും കൊട്ടേഷനും',
          text: `പ്ലൈവുഡിന്റെ കൃത്യമായ വില കനം (6mm, 12mm, 16mm, 18mm, 19mm), ഗ്രേഡ് (Commercial, Hardwood, STARWOOD, Packing Grade), ആവശ്യമായ എണ്ണം, ഡെലിവറി സ്ഥലം എന്നിവയെ ആശ്രയിച്ചിരിക്കും.\n\nനിങ്ങൾക്ക് ആവശ്യമുള്ള കനവും ഷീറ്റുകളുടെ എണ്ണവും പങ്കുവെച്ചാൽ ഞങ്ങളുടെ ടീം ഉടൻ തന്നെ കൃത്യമായ കൊട്ടേഷൻ അയച്ചുതരും.`,
          cta: { label: 'കൊട്ടേഷൻ ഫോം പൂരിപ്പിക്കാം', href: '/contact?category=Product+Enquiry' },
          whatsapp: { label: 'വാട്സ്ആപ്പിൽ വില ചോദിക്കാം', href: getWhatsAppHref('product') },
          followUps: FOLLOW_UPS.ml.quote
        };
      case 'marine_zen':
        return {
          role: 'assistant',
          category: 'ZEN WOOD ULTRA · IS 710 BWP',
          text: `ZEN WOOD ULTRA ഞങ്ങളുടെ പ്രീമിയം മറൈൻ ഗ്രേഡ് പ്ലൈവുഡ് (IS 710 – BWP) ആണ്. ഉയർന്ന കരുത്തും ഈർപ്പ പ്രതിരോധവും (Boiling Water Proof) ഉള്ളതിനാൽ മോഡുലാർ കിച്ചൺ, വാർഡ്രോബ്, പ്രീമിയം ഫർണിച്ചർ, മറൈൻ ആവശ്യങ്ങൾ എന്നിവയ്ക്ക് ഏറ്റവും അനുയോജ്യമാണ്.`,
          cta: { label: 'ZEN WOOD ULTRA കാണാം', href: '/products/zen-wood-ultra-marine-plywood' },
          whatsapp: { label: 'വാട്സ്ആപ്പിൽ വില ചോദിക്കാം', href: getWhatsAppHref('product') },
          followUps: FOLLOW_UPS.ml.quote
        };
      case 'particle_board':
        return {
          role: 'assistant',
          category: 'പ്രീ-ലാമിനേറ്റഡ് പാർട്ടിക്കിൾ ബോർഡ്',
          text: `ഫാക്ടറിയിൽ തന്നെ ഡെക്കറേറ്റീവ് ലാമിനേറ്റ് ഫിനിഷ് നൽകിയ എഞ്ചിനീയേർഡ് ബോർഡാണ് NEOM Pre-Laminated Particle Board. മോഡുലാർ കിച്ചൺ, വാർഡ്രോബ്, ഓഫീസ് ഫർണിച്ചർ, ക്യാബിനറ്റുകൾ, ഷെൽഫുകൾ എന്നിവയ്ക്ക് ലാഭകരവും മികച്ചതുമായ പരിഹാരമാണിത്.`,
          cta: { label: 'Pre-Lam Particle Board കാണാം', href: '/products/pre-laminated-particle-board' },
          whatsapp: { label: 'വാട്സ്ആപ്പ് എൻക്വയറി', href: getWhatsAppHref('product') },
          followUps: FOLLOW_UPS.ml.quote
        };
      case 'shuttering':
        return {
          role: 'assistant',
          category: 'ഫിലിം ഫേസ് ഷട്ടറിംഗ് പ്ലൈവുഡ്',
          text: `കോൺക്രീറ്റ് ഫോംവർക്കുകൾക്കും നിർമ്മാണ പ്രോജക്ടുകൾക്കുമായി Phenolic Film (PF) കോട്ടിംഗോട് കൂടി നിർമ്മിച്ചതാണ് NEOM Film Face Shuttering Plywood.\n• ലഭ്യമായ കനം: 12 mm, 16 mm, 18 mm (വിവിധ ഷീറ്റ് സൈസുകളിൽ ലഭ്യമാണ്).\n• സ്ലാബ്, ബീം, കോളം, വാൾ ഷട്ടറിംഗുകൾക്ക് ആവർത്തിച്ച് ഉപയോഗിക്കാം.`,
          cta: { label: 'Shuttering Plywood കാണാം', href: '/products/film-face-shuttering-plywood' },
          whatsapp: { label: 'പ്രോജക്ട് ഡെസ്ക് (WhatsApp)', href: getWhatsAppHref('project') },
          followUps: FOLLOW_UPS.ml.quote
        };
      case 'commercial_home':
        return {
          role: 'assistant',
          category: 'ഫർണിച്ചർ & ഇന്റീരിയർ ഗൈഡ്',
          text: `വീടിന്റെ ഇന്റീരിയർ, വാർഡ്രോബ്, ഫർണിച്ചർ എന്നിവയ്ക്ക് NEOM Commercial Plywood-ഉം STARWOOD (SELECT / SIGNATURE / SUPREME) ശ്രേണിയും ഏറ്റവും മികച്ചതാണ്.\n\n• വാർഡ്രോബ് & സാധാരണ ഫർണിച്ചർ: Commercial Plywood അല്ലെങ്കിൽ STARWOOD SELECT\n• മോഡുലാർ കിച്ചൺ & പ്രീമിയം ഇന്റീരിയർ: STARWOOD SIGNATURE / SUPREME (കൃത്യമായ കാലിബ്രേഷനും ഈടും).\n\nനിങ്ങൾക്ക് ഏത് കനത്തിലുള്ള ഷീറ്റുകളാണ് വേണ്ടത്?`,
          cta: { label: 'Commercial Plywood കാണാം', href: '/products/commercial-plywood' },
          whatsapp: { label: 'വാട്സ്ആപ്പിൽ സംസാരിക്കാം', href: getWhatsAppHref('product') },
          followUps: FOLLOW_UPS.ml.quote
        };
      case 'hardwood':
        return {
          role: 'assistant',
          category: 'ഹാർഡ്‌വുഡ് പാനലുകൾ',
          text: `NEOM Hardwood Panels ഉയർന്ന സാന്ദ്രതയുള്ള (high-density) ഹാർഡ്‌വുഡ് പാളികൾ ഉപയോഗിച്ച് നിർമ്മിച്ചതാണ്. ഭാരമേറിയ ഫർണിച്ചറുകൾക്കും മികച്ച സ്ക്രൂ ഹോൾഡിംഗിനും ദീർഘകാല ഈടിനും ഇത് അത്യുത്തമമാണ്.`,
          cta: { label: 'Hardwood Panels കാണാം', href: '/products/hardwood-panels' },
          whatsapp: { label: 'വാട്സ്ആപ്പ് എൻക്വയറി', href: getWhatsAppHref('product') },
          followUps: FOLLOW_UPS.ml.default
        };
      case 'starwood':
        return {
          role: 'assistant',
          category: 'STARWOOD ശ്രേണി',
          text: `STARWOOD എന്നത് NEOM Panels-ന്റെ പ്രധാന പ്ലൈവുഡ് ബ്രാൻഡാണ്. ഇത് 3 വിഭാഗങ്ങളിലായി ലഭ്യമാണ്:\n\n• STARWOOD SELECT — സാധാരണ ഫർണിച്ചറുകൾക്കും ക്യാബിനറ്റുകൾക്കും\n• STARWOOD SIGNATURE — മോഡുലാർ ഇന്റീരിയറിനും ഉയർന്ന നിലവാരമുള്ള ഫർണിച്ചറുകൾക്കും\n• STARWOOD SUPREME — ആർക്കിടെക്ചറൽ, പ്രീമിയം പ്രോജക്ടുകൾക്കായുള്ള ഫ്ലാഗ്ഷിപ്പ് കാലിബ്രേറ്റഡ് പ്ലൈവുഡ്.`,
          cta: { label: 'STARWOOD വിവരങ്ങൾ കാണാം', href: '/products#starwood' },
          whatsapp: { label: 'STARWOOD വാട്സ്ആപ്പ്', href: getWhatsAppHref('product') },
          followUps: FOLLOW_UPS.ml.quote
        };
      case 'packing':
        return {
          role: 'assistant',
          category: 'പാക്കിംഗ് ഗ്രേഡ് പ്ലൈവുഡ്',
          text: `ഇൻഡസ്ട്രിയൽ ക്രെയിറ്റുകൾ, മരപ്പെട്ടികൾ, മെഷിനറി പാക്കിംഗ്, എക്സ്പോർട്ട് ഷിപ്പിംഗ് എന്നിവയ്ക്കായി പ്രത്യേകം നിർമ്മിച്ചതാണ് NEOM Packing Grade Plywood. മികച്ച നെയിൽ-ഹോൾഡിംഗും ഷോക്ക് റെസിസ്റ്റൻസും ഇതിനുണ്ട്.`,
          cta: { label: 'Packing Plywood കാണാം', href: '/products/neom-packing-grade-plywood' },
          whatsapp: { label: 'പാക്കിംഗ് ഡെസ്ക് (WhatsApp)', href: getWhatsAppHref('packing') },
          followUps: FOLLOW_UPS.ml.quote
        };
      case 'compare':
        return {
          role: 'assistant',
          category: 'മെറ്റീരിയൽ താരതമ്യം',
          text: `ലളിതമായി വ്യത്യാസം മനസ്സിലാക്കാം:\n\n• Plywood — ക്രോസ്-ലാമിനേറ്റഡ് തടി പാളികൾ; ഏറ്റവും മികച്ച സ്ക്രൂ ഹോൾഡിംഗും ഉറപ്പും (ക്യാബിനറ്റുകൾക്കും ഫർണിച്ചറുകൾക്കും ബെസ്റ്റ്).\n• MDF — സ്മൂത്ത് CNC വർക്കിനും പെയിന്റിംഗിനും അനുയോജ്യം, പക്ഷേ ഈർപ്പമുള്ള ഇടങ്ങൾക്ക് യോജിച്ചതല്ല.\n• HDHMR — സാധാരണ MDF-നേക്കാൾ സാന്ദ്രതയും ഈർപ്പ പ്രതിരോധവും കൂടുതലാണ്.\n\nNEOM നിലവിൽ Commercial, Hardwood, STARWOOD, Packing Grade പ്ലൈവുഡുകൾ വിതരണം ചെയ്യുന്നു.`,
          cta: { label: 'പൂർണ്ണ പ്ലൈവുഡ് ഗൈഡ് വായിക്കാം', href: '/materials-intelligence' },
          followUps: FOLLOW_UPS.ml.default
        };
      case 'dealer':
        return {
          role: 'assistant',
          category: 'ഡീലർ / ഡിസ്ട്രിബ്യൂട്ടർ',
          text: `ഇന്ത്യയിലുടനീളം പുതിയ ഡീലർമാരുമായും ഡിസ്ട്രിബ്യൂട്ടർമാരുമായും ദീർഘകാല പങ്കാളിത്തത്തിന് NEOM Panels തയ്യാറാണ്. നിങ്ങളുടെ സ്ഥലവും ബിസിനസ്സ് വിവരങ്ങളും പങ്കുവെച്ചാൽ ഞങ്ങളുടെ കൊമേഴ്‌സ്യൽ ടീം ഉടൻ ബന്ധപ്പെടും.`,
          cta: { label: 'ഡീലർഷിപ്പ് ഫോം തുറക്കാം', href: '/partnerships#dealer-enquiry' },
          whatsapp: { label: 'ഡീലർ ഡെസ്ക് (WhatsApp)', href: getWhatsAppHref('dealer') },
          followUps: FOLLOW_UPS.ml.default
        };
      case 'project':
        return {
          role: 'assistant',
          category: 'പ്രോജക്ട് സപ്ലൈ & കോൺട്രാക്ട് മാനുഫാക്ചറിംഗ്',
          text: `ബിൽഡർമാർ, ഇന്റീരിയർ കോൺട്രാക്ടർമാർ, ആർക്കിടെക്റ്റുകൾ, ഫർണിച്ചർ ഫാക്ടറികൾ എന്നിവർക്കായി ബൾക്ക് പ്രോജക്ട് സപ്ലൈയും കോൺട്രാക്ട് മാനുഫാക്ചറിംഗും ഞങ്ങൾ നൽകുന്നു. നിങ്ങളുടെ BOQ അല്ലെങ്കിൽ ആവശ്യകതകൾ ഇവിടെ പങ്കുവെക്കാം.`,
          cta: { label: 'പ്രോജക്ട് എൻക്വയറി അയയ്ക്കാം', href: '/contact?category=Project+Supply' },
          whatsapp: { label: 'പ്രോജക്ട് ടീം (WhatsApp)', href: getWhatsAppHref('project') },
          followUps: FOLLOW_UPS.ml.default
        };
      case 'contact':
        return {
          role: 'assistant',
          category: 'നേരിട്ട് ബന്ധപ്പെടാം',
          text: `ഞങ്ങളുടെ NEOM Panels ടീമുമായി നേരിട്ട് സംസാരിക്കാം:\n• ഫോൺ / WhatsApp: ${COMPANY_INFO.phoneDisplay}\n• ഇമെയിൽ: ${COMPANY_INFO.email}\n\nനിങ്ങളുടെ വിവരങ്ങൾ ഞങ്ങളുടെ സിസ്റ്റത്തിൽ സേവ് ചെയ്തിട്ടുണ്ട്. വേണമെങ്കിൽ ഇപ്പോൾ തന്നെ വാട്സ്ആപ്പിൽ മെസ്സേജ് അയയ്ക്കാം.`,
          cta: { label: 'കോൺടാക്ട് പേജ് തുറക്കാം', href: '/contact' },
          whatsapp: { label: 'വാട്സ്ആപ്പിൽ ചാറ്റ് ചെയ്യാം', href: getWhatsAppHref('general') },
          followUps: FOLLOW_UPS.ml.default
        };
      default:
        return {
          role: 'assistant',
          category: 'NEOM അസിസ്റ്റന്റ്',
          text: `നന്ദി${mlName ? ` ${mlName}` : ''}! നിങ്ങളുടെ സന്ദേശം ഞാൻ രേഖപ്പെടുത്തിയിട്ടുണ്ട്. NEOM Panels കൊമേഴ്‌സ്യൽ പ്ലൈവുഡ്, ഹാർഡ്‌വുഡ് പാനലുകൾ, STARWOOD, പാക്കിംഗ് ഗ്രേഡ് പ്ലൈവുഡ് എന്നിവ നിർമ്മിക്കുന്നു.\n\nതാഴെ കാണുന്നവയിൽ ഒന്ന് തിരഞ്ഞെടുക്കുകയോ നിങ്ങളുടെ ആവശ്യം വിശദമായി എഴുതുകയോ ചെയ്യാം.`,
          cta: { label: 'എല്ലാ പ്രോഡക്റ്റുകളും കാണാം', href: '/products' },
          whatsapp: { label: 'വാട്സ്ആപ്പിൽ സംസാരിക്കാം', href: getWhatsAppHref('general') },
          followUps: FOLLOW_UPS.ml.default
        };
    }
  }

  // Natural English replies
  switch (intent) {
    case 'greeting':
      return {
        role: 'assistant',
        category: 'NEOM Assistant',
        text: `Hi${firstName ? ` ${firstName}` : ''}! Great to connect with you. Whether you're planning wardrobes, a modular kitchen, commercial interiors, or industrial packing crates, I can help you pick the right NEOM panel. What are you working on?`,
        followUps: FOLLOW_UPS.en.default
      };
    case 'pricing':
      return {
        role: 'assistant',
        category: 'Pricing & Quotation',
        text: `Panel pricing depends on thickness (6mm, 12mm, 16mm, 18mm, 19mm), grade (Commercial, Hardwood, STARWOOD, or Packing Grade), sheet quantity, and your delivery city.\n\nJust share your approximate sheet count and thickness here — or tap below — and our commercial desk will send a tailored quotation right away.`,
        cta: { label: 'Request a Quick Quote', href: '/contact?category=Product+Enquiry' },
        whatsapp: { label: 'Get Quote on WhatsApp', href: getWhatsAppHref('product') },
        followUps: FOLLOW_UPS.en.quote
      };
    case 'marine_zen':
      return {
        role: 'assistant',
        category: 'ZEN WOOD ULTRA · IS 710 BWP',
        text: `ZEN WOOD ULTRA is our Premium Marine Grade Plywood (Grade: IS 710 – BWP) engineered for superior strength, strong PF bonding, and boiling-water-proof moisture resistance — ideal for modular kitchens, wet-zone wardrobes, premium furniture, and marine applications.`,
        cta: { label: 'View ZEN WOOD ULTRA', href: '/products/zen-wood-ultra-marine-plywood' },
        whatsapp: { label: 'Get Quote on WhatsApp', href: getWhatsAppHref('product') },
        followUps: FOLLOW_UPS.en.quote
      };
    case 'particle_board':
      return {
        role: 'assistant',
        category: 'Pre-Laminated Particle Board',
        text: `NEOM Pre-Laminated Particle Board features a smooth factory-applied decorative laminate finish over a uniform engineered core — offering easy CNC/saw processing and cost-effective production for modular kitchens, wardrobes, office furniture, cabinets, and shelves.`,
        cta: { label: 'View Pre-Lam Particle Board', href: '/products/pre-laminated-particle-board' },
        whatsapp: { label: 'WhatsApp Product Desk', href: getWhatsAppHref('product') },
        followUps: FOLLOW_UPS.en.quote
      };
    case 'shuttering':
      return {
        role: 'assistant',
        category: 'Film Face Shuttering Plywood',
        text: `NEOM Film Face Shuttering Plywood combines a protective Phenolic Film (PF) coating with a high-strength plywood core for concrete formwork and repeated site cycles.\n• Available Thicknesses: 12 mm, 16 mm & 18 mm (multiple sheet sizes)\n• Applications: Slab shuttering, beam & column formwork, and wall formwork.`,
        cta: { label: 'View Shuttering Plywood', href: '/products/film-face-shuttering-plywood' },
        whatsapp: { label: 'WhatsApp Project Desk', href: getWhatsAppHref('project') },
        followUps: FOLLOW_UPS.en.quote
      };
    case 'commercial_home':
      return {
        role: 'assistant',
        category: 'Furniture & Interiors',
        text: `For home furniture, wardrobes, and interior fit-outs, our most popular choices are:\n\n• Wardrobes & everyday cabinetry: NEOM Commercial Plywood or STARWOOD SELECT (smooth sanded face, balanced 6-ply core)\n• Modular kitchens & premium interiors: STARWOOD SIGNATURE or SUPREME (calibrated thickness and stronger moisture stability)\n\nLet me know your thickness or room requirement and I can narrow it down for you.`,
        cta: { label: 'Explore Commercial Plywood', href: '/products/commercial-plywood' },
        whatsapp: { label: 'Ask Our Team on WhatsApp', href: getWhatsAppHref('product') },
        followUps: FOLLOW_UPS.en.quote
      };
    case 'hardwood':
      return {
        role: 'assistant',
        category: 'Hardwood Panels',
        text: `NEOM Hardwood Panels are built with a dense 7-ply hardwood core for heavy load-bearing furniture, architectural joinery, and superior screw-holding strength. Ideal wherever extra rigidity matters.`,
        cta: { label: 'View Hardwood Panels', href: '/products/hardwood-panels' },
        whatsapp: { label: 'WhatsApp Product Desk', href: getWhatsAppHref('product') },
        followUps: FOLLOW_UPS.en.default
      };
    case 'starwood':
      return {
        role: 'assistant',
        category: 'STARWOOD Collection',
        text: `STARWOOD is NEOM Panels' flagship plywood brand across three clear tiers:\n\n• STARWOOD SELECT — Dependable everyday furniture & cabinetry\n• STARWOOD SIGNATURE — Elevated construction for modular interiors & bespoke joinery\n• STARWOOD SUPREME — Flagship calibrated plywood for precision CNC millwork & luxury finishes`,
        cta: { label: 'Explore STARWOOD Tiers', href: '/products#starwood' },
        whatsapp: { label: 'Enquire on WhatsApp', href: getWhatsAppHref('product') },
        followUps: FOLLOW_UPS.en.quote
      };
    case 'packing':
      return {
        role: 'assistant',
        category: 'Packing Grade Plywood',
        text: `NEOM Packing Grade Plywood is built specifically for industrial crates, wooden boxes, machinery skids, and export transit — featuring thick 5-ply impact resistance and strong pneumatic nail retention.`,
        cta: { label: 'View Packing Grade Plywood', href: '/products/neom-packing-grade-plywood' },
        whatsapp: { label: 'WhatsApp Packaging Desk', href: getWhatsAppHref('packing') },
        followUps: FOLLOW_UPS.en.quote
      };
    case 'compare':
      return {
        role: 'assistant',
        category: 'Material Comparison',
        text: `Here's the simple difference:\n\n• Plywood — Cross-laminated real wood veneers; strongest screw-holding and structural durability (best for cabinet bodies & furniture frames).\n• MDF — Smooth engineered fibreboard for CNC routing & painted dry panels, less suited to heavy load or moisture.\n• HDHMR — Denser and more moisture-resistant than standard MDF.\n\nNEOM currently supplies Commercial Plywood, Hardwood Panels, STARWOOD, and Packing Grade Plywood.`,
        cta: { label: 'Read Materials Intelligence Guide', href: '/materials-intelligence' },
        followUps: FOLLOW_UPS.en.default
      };
    case 'dealer':
      return {
        role: 'assistant',
        category: 'Dealer & Distributor Desk',
        text: `We're actively building long-term partnerships with dealers and distributors across India. Share your city and current business profile, and our commercial team will connect with you directly.`,
        cta: { label: 'Open Dealer Application', href: '/partnerships#dealer-enquiry' },
        whatsapp: { label: 'WhatsApp Dealer Desk', href: getWhatsAppHref('dealer') },
        followUps: FOLLOW_UPS.en.default
      };
    case 'project':
      return {
        role: 'assistant',
        category: 'Project Supply & Manufacturing',
        text: `NEOM supports builders, architects, interior contractors, and OEM furniture factories with bulk Project Supply, specification coordination, and Contract Manufacturing. You can share your BOQ or project scope directly with our desk.`,
        cta: { label: 'Submit Project Requirement', href: '/contact?category=Project+Supply' },
        whatsapp: { label: 'WhatsApp Project Desk', href: getWhatsAppHref('project') },
        followUps: FOLLOW_UPS.en.default
      };
    case 'contact':
      return {
        role: 'assistant',
        category: 'Direct Contact',
        text: `You can reach the NEOM Panels desk directly anytime:\n• Phone / WhatsApp: ${COMPANY_INFO.phoneDisplay}\n• Email: ${COMPANY_INFO.email}\n\nWe already have your details saved from this chat, so our team can also reach out to you directly.`,
        cta: { label: 'Open Contact Page', href: '/contact' },
        whatsapp: { label: 'Chat on WhatsApp Now', href: getWhatsAppHref('general') },
        followUps: FOLLOW_UPS.en.default
      };
    default:
      return {
        role: 'assistant',
        category: 'NEOM Assistant',
        text: `Got it${firstName ? `, ${firstName}` : ''}! I've noted your message for our team. Feel free to tap any topic below — or tell me your panel thickness, project type, or delivery city and I'll guide you straight to the right NEOM solution.`,
        cta: { label: 'Explore Panel Solutions', href: '/products' },
        whatsapp: { label: 'Chat on WhatsApp', href: getWhatsAppHref('general') },
        followUps: FOLLOW_UPS.en.default
      };
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const message = String(body.message || '').trim().slice(0, 600);
    const history = Array.isArray(body.history) ? body.history : [];
    const visitorName = String(body.visitorName || '').trim().slice(0, 100);
    const visitorPhone = String(body.visitorPhone || '').trim().slice(0, 24);
    const leadReference = String(body.leadReference || '').trim();
    const lang = resolveLanguage(message, body.language || 'en');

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
          language: lang,
          message,
          history,
          type: 'callback-lead',
          source: 'NEOM Material Assistant Chat'
        });
        ref = saved.reference;
      }

      const confirmText =
        lang === 'hi'
          ? `धन्यवाद${visitorName ? ` ${visitorName} जी` : ''}! आपका नंबर (${detectedPhone}) रेफरेंस ${ref} के तहत सेव हो गया है। हमारी NEOM Panels टीम जल्द ही आपसे संपर्क करेगी।`
          : lang === 'ml'
            ? `നന്ദി${visitorName ? ` ${visitorName}` : ''}! നിങ്ങളുടെ നമ്പർ (${detectedPhone}) റഫറൻസ് ${ref} ആയി സേവ് ചെയ്തിട്ടുണ്ട്. ഞങ്ങളുടെ NEOM Panels ടീം ഉടൻ നിങ്ങളെ ബന്ധപ്പെടും.`
            : `Thank you${visitorName ? `, ${visitorName}` : ''}! We've recorded your number (${detectedPhone}) under reference ${ref}. Our NEOM Panels team will call or WhatsApp you shortly.`;

      return NextResponse.json({
        ok: true,
        leadSaved: true,
        reference: ref,
        language: lang,
        reply: {
          role: 'assistant',
          category: 'Callback Confirmed',
          reference: ref,
          text: confirmText,
          cta: { label: lang === 'hi' ? 'पूरी पूछताछ भेजें' : lang === 'ml' ? 'പൂർണ്ണ എൻക്വയറി അയയ്ക്കാം' : 'Submit Full Enquiry', href: '/contact' },
          whatsapp: { label: 'WhatsApp', href: getWhatsAppHref('general') },
          followUps: lang === 'hi'
            ? ['कमर्शियल प्लाईवुड', 'STARWOOD रेंज', 'पैकिंग ग्रेड प्लाईवुड']
            : lang === 'ml'
              ? ['കൊമേഴ്‌സ്യൽ പ്ലൈവുഡ്', 'STARWOOD ശ്രേണി', 'പാക്കിംഗ് ഗ്രേഡ് പ്ലൈവുഡ്']
              : ['Commercial Plywood', 'STARWOOD Tiers', 'Packing Grade Plywood']
        }
      });
    }

    const intent = detectIntent(message);
    const reply = buildTrilingualReply(intent, lang, visitorName);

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
          language: lang,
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

    return NextResponse.json({ ok: true, language: lang, reply });
  } catch (_) {
    return NextResponse.json(
      { ok: false, error: 'Unable to process your question right now.' },
      { status: 500 }
    );
  }
}
