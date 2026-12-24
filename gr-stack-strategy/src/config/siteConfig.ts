import type {
  FaqItem,
  LangMode,
  MotionLevel,
  PricingPlan,
  ProcessNode,
  ProjectItem,
  QuoteAddon,
  TestimonialItem,
  ThemeMode,
} from '../types/brand';

/**
 * GR STACK & STRATEGY — CENTRAL SITE CONFIG
 * ---------------------------------------------------------------------------
 * Edit text, prices, projects, team contact details, and feature flags here
 * instead of hunting through components. Changes reflect instantly site-wide.
 */
export const siteConfig = {
  brand: {
    name: 'GR Stack & Strategy',
    shortName: 'GR',
    tagline: {
      en: 'Be the one they click.',
      hi: 'वही बनो जिस पर लोग क्लिक करें।',
    },
    location: {
      en: 'Jhansi, Uttar Pradesh',
      hi: 'झाँसी, उत्तर प्रदेश',
    },
    handle: '@gr.stats',
    // Replace these with your final verified phone & email before going live.
    phoneDisplay: '+91 98765 43210',
    phoneHref: '+919876543210',
    whatsappNumber: '919876543210',
    email: 'hello@grstack.in',
    callbackPromise: { en: '6 PM today', hi: 'आज शाम 6 बजे तक' },
    foundedYear: 2026,
  },

  teamLead: {
    name: 'Vanshika Gupta',
    role: {
      en: 'Strategy & Client Lead',
      hi: 'रणनीति एवं क्लाइंट लीड',
    },
    handle: '@gr.stats',
    city: 'Jhansi, Uttar Pradesh',
  },

  defaults: {
    theme: 'olive' as ThemeMode,
    language: 'en' as LangMode,
    motion: 'full' as MotionLevel,
    enable3D: true,
    enableCursor: true,
    enableGrain: true,
  },

  palette: {
    olive: '#4A5320',
    butter: '#F8E9A6',
    terracotta: '#E88350',
    sage: '#BBCB7C',
    apricot: '#F6B95C',
    deepOlive: '#2B3010',
    softOlive: '#565A36',
    line: '#E2CF80',
    alertRed: '#A3301B',
  },

  contrastPairs: [
    { label: 'Butter on Olive', bg: '#4A5320', fg: '#F8E9A6', ratio: '6.7:1', pass: true },
    { label: 'Deep Olive on Terracotta', bg: '#E88350', fg: '#2B3010', ratio: '5.1:1', pass: true },
    { label: 'Butter on Deep Olive', bg: '#2B3010', fg: '#F8E9A6', ratio: '11.2:1', pass: true },
    { label: 'White on Olive', bg: '#4A5320', fg: '#FFFFFF', ratio: '8.2:1', pass: true },
    { label: 'Deep Olive on Sage', bg: '#BBCB7C', fg: '#2B3010', ratio: '7.8:1', pass: true },
    { label: 'Deep Olive on Apricot', bg: '#F6B95C', fg: '#2B3010', ratio: '7.8:1', pass: true },
    { label: 'Olive on White', bg: '#FFFFFF', fg: '#4A5320', ratio: '8.2:1', pass: true },
    { label: 'Apricot on Deep Olive', bg: '#2B3010', fg: '#F6B95C', ratio: '7.8:1', pass: true },
    { label: 'Butter on Terracotta', bg: '#E88350', fg: '#F8E9A6', ratio: '2.2:1', pass: false },
    { label: 'Butter on Sage', bg: '#BBCB7C', fg: '#F8E9A6', ratio: '1.4:1', pass: false },
    { label: 'White on Apricot', bg: '#F6B95C', fg: '#FFFFFF', ratio: '1.7:1', pass: false },
    { label: 'Terracotta on Olive', bg: '#4A5320', fg: '#E88350', ratio: '3.1:1', pass: false },
  ],

  marqueeItems: {
    en: [
      'Websites',
      'Apps & CRM',
      'AI Tools',
      'Voice Bots',
      'WhatsApp Orders',
      'Hindi Websites',
      'Jhansi Local First',
      'Clear Pricing',
    ],
    hi: [
      'वेबसाइट्स',
      'ऐप्स और CRM',
      'AI टूल्स',
      'वॉइस बॉट्स',
      'व्हाट्सएप ऑर्डर',
      'हिंदी वेबसाइट',
      'झाँसी लोकल फ़र्स्ट',
      'साफ़ कीमत',
    ],
  },

  pricing: {
    extraPageCost: 2000,
    depositPercent: 50,
    plans: [
      {
        id: 'starter',
        name: { en: 'Starter Shop Site', hi: 'स्टार्टर शॉप साइट' },
        basePrice: 12000,
        yearlyUpkeep: 3500,
        pagesIncluded: 4,
        freeChanges: 2,
        deliveryDays: 7,
        tone: 'sage',
        features: {
          en: [
            '4 clean pages',
            'Works smoothly on phones',
            'Direct WhatsApp button',
            '2 free photo/text changes',
            'Google Map location setup',
          ],
          hi: [
            '4 साफ़ और तेज़ पेज',
            'हर फ़ोन पर आसानी से खुलती है',
            'सीधा व्हाट्सएप बटन',
            '2 बार मुफ़्त फ़ोटो/टेक्स्ट बदलाव',
            'गूगल मैप लोकेशन सेटअप',
          ],
        },
      },
      {
        id: 'growth',
        name: { en: 'Business Growth Site', hi: 'बिज़नेस ग्रोथ साइट' },
        basePrice: 24000,
        yearlyUpkeep: 5500,
        pagesIncluded: 8,
        freeChanges: 4,
        deliveryDays: 14,
        recommended: true,
        tone: 'olive',
        features: {
          en: [
            '8 custom-designed pages',
            'Order & inquiry form + WhatsApp',
            'Hindi & English option',
            '4 free changes after launch',
            'Fast mobile speed & backup',
          ],
          hi: [
            '8 कस्टम डिज़ाइन किए गए पेज',
            'ऑर्डर और पूछताछ फ़ॉर्म + व्हाट्सएप',
            'हिंदी और अंग्रेज़ी दोनों विकल्प',
            'लॉन्च के बाद 4 मुफ़्त बदलाव',
            'तेज़ मोबाइल स्पीड और बैकअप',
          ],
        },
      },
      {
        id: 'suite',
        name: { en: 'App, CRM & AI Desk', hi: 'ऐप, CRM और AI डेस्क' },
        basePrice: 48000,
        yearlyUpkeep: 9000,
        pagesIncluded: 12,
        freeChanges: 6,
        deliveryDays: 24,
        tone: 'butter',
        features: {
          en: [
            'Custom web app + order tracker',
            'Customer list & billing reminders',
            'WhatsApp & website chatbot',
            'Hindi/English voice bot setup',
            'Staff walkthrough in Jhansi',
          ],
          hi: [
            'कस्टम वेब ऐप और ऑर्डर ट्रैकर',
            'ग्राहक सूची और पेमेंट रिमाइंडर',
            'व्हाट्सएप और वेबसाइट चैटबॉट',
            'हिंदी/अंग्रेज़ी वॉइस बॉट सेटअप',
            'स्टाफ़ के लिए आसान ट्रेनिंग',
          ],
        },
      },
    ] satisfies PricingPlan[],
    addons: [
      {
        id: 'online-orders',
        label: { en: 'Online Orders & Menu', hi: 'ऑनलाइन ऑर्डर और मेन्यू' },
        price: 6000,
        extraDays: 4,
        description: {
          en: 'Customers browse items and send orders directly on phone.',
          hi: 'ग्राहक फ़ोन पर सामान देखकर सीधे ऑर्डर भेज सकते हैं।',
        },
      },
      {
        id: 'whatsapp-btn',
        label: { en: 'Smart WhatsApp Button', hi: 'स्मार्ट व्हाट्सएप बटन' },
        price: 1500,
        extraDays: 1,
        description: {
          en: 'Pre-filled message with product name straight to your phone.',
          hi: 'प्रोडक्ट के नाम के साथ सीधा मैसेज आपके व्हाट्सएप पर।',
        },
      },
      {
        id: 'photo-gallery',
        label: { en: 'Clean Photo Gallery', hi: 'फ़ोटो गैलरी' },
        price: 2500,
        extraDays: 2,
        description: {
          en: 'Fast grid for your shop, dishes, clinic, or products.',
          hi: 'दुकान, प्रोडक्ट या काम की साफ़ और तेज़ फ़ोटो गैलरी।',
        },
      },
      {
        id: 'hindi-site',
        label: { en: 'Hindi + English Toggle', hi: 'हिंदी + अंग्रेज़ी विकल्प' },
        price: 3500,
        extraDays: 2,
        description: {
          en: 'Let every customer read your shop details comfortably.',
          hi: 'ताकि हर ग्राहक आपकी जानकारी आराम से अपनी भाषा में पढ़े।',
        },
      },
      {
        id: 'ai-chatbot',
        label: { en: '24/7 Shop Chatbot', hi: '24 घंटे शॉप चैटबॉट' },
        price: 8000,
        extraDays: 5,
        description: {
          en: 'Answers timings, address, and price questions while you sleep.',
          hi: 'दुकान बंद होने पर भी समय, पता और कीमत के जवाब दे।',
        },
      },
      {
        id: 'voice-bot',
        label: { en: 'AI Voice Receptionist', hi: 'AI वॉइस रिसेप्शनिस्ट' },
        price: 12000,
        extraDays: 7,
        description: {
          en: 'Books callbacks and shares directions in clear Hindi or English.',
          hi: 'हिंदी या अंग्रेज़ी में कॉल बैक बुक करे और रास्ता बताए।',
        },
      },
    ] satisfies QuoteAddon[],
  },

  projects: [
    {
      id: 'sadar-mithai',
      category: 'websites',
      status: 'live',
      city: { en: 'Sadar Bazaar, Jhansi', hi: 'सदर बाज़ार, झाँसी' },
      title: { en: 'Brij Sweets & Gajak', hi: 'बृज स्वीट्स एंड गजक' },
      businessType: { en: 'Sweet Shop & Festival Boxes', hi: 'मिठाई की दुकान व गिफ्ट बॉक्स' },
      summary: {
        en: 'Fast festival order catalogue with clear per-kg pricing and one-tap WhatsApp box booking.',
        hi: 'त्योहारी गिफ्ट बॉक्स और किलो के साफ़ भाव वाली तेज़ वेबसाइट, एक टैप में व्हाट्सएप ऑर्डर।',
      },
      outcome: {
        en: 'Diwali bulk orders move off messy calls into one neat sheet.',
        hi: 'दिवाली के बड़े ऑर्डर कॉल की भीड़ की जगह एक साफ़ लिस्ट में आते हैं।',
      },
      deliverables: {
        en: ['5-page mobile site', 'Festival gift catalogue', 'WhatsApp pre-filled checkout', 'Hindi toggle'],
        hi: ['5 पेज की मोबाइल साइट', 'त्योहारी गिफ्ट कैटलॉग', 'व्हाट्सएप चेकआउट', 'हिंदी विकल्प'],
      },
      daysToLaunch: 10,
      previewPalette: { bg: '#F8E9A6', card: '#E88350', accent: '#4A5320', ink: '#2B3010' },
      sampleLabel: 'sample-brij-sweets.jhansi',
      urlSlug: 'brijsweets-demo.in',
    },
    {
      id: 'civil-opticals',
      category: 'apps',
      status: 'done',
      city: { en: 'Civil Lines, Jhansi', hi: 'सिविल लाइन्स, झाँसी' },
      title: { en: 'Nayan Opticals Desk', hi: 'नयन ऑप्टिकल्स डेस्क' },
      businessType: { en: 'Eye Care & Frame Store', hi: 'चश्मे व आई केयर स्टोर' },
      summary: {
        en: 'Simple browser CRM storing frame orders, lens power notes, and pickup SMS reminders.',
        hi: 'चश्मे के ऑर्डर, नंबर और पिकअप रिमाइंडर रखने वाला आसान ब्राउज़र ऐप।',
      },
      outcome: {
        en: 'No more flipping through paper registers when customers walk in.',
        hi: 'ग्राहक के आने पर काग़ज़ के रजिस्टर पलटने की ज़रूरत खत्म।',
      },
      deliverables: {
        en: ['Customer power records', 'Ready-for-pickup status board', 'Daily sales tally', '2 staff logins'],
        hi: ['ग्राहक पावर रिकॉर्ड', 'पिकअप स्टेटस बोर्ड', 'रोज़ की बिक्री का हिसाब', '2 स्टाफ़ लॉगिन'],
      },
      daysToLaunch: 18,
      previewPalette: { bg: '#BBCB7C', card: '#4A5320', accent: '#F6B95C', ink: '#2B3010' },
      sampleLabel: 'sample-nayan-crm.jhansi',
      urlSlug: 'nayanopticals-demo.in',
    },
    {
      id: 'sipri-clinic',
      category: 'ai',
      status: 'live',
      city: { en: 'Sipri Bazaar, Jhansi', hi: 'सीपरी बाज़ार, झाँसी' },
      title: { en: 'Asha Dental Voice Desk', hi: 'आशा डेंटल वॉइस डेस्क' },
      businessType: { en: 'Family Dental Clinic', hi: 'फ़ैमिली डेंटल क्लीनिक' },
      summary: {
        en: 'Hindi + English voice helper that answers clinic hours and collects appointment requests after 8 PM.',
        hi: 'हिंदी और अंग्रेज़ी वॉइस हेल्पर जो रात 8 बजे के बाद समय बताकर अपॉइंटमेंट बुक करे।',
      },
      outcome: {
        en: 'Evening callers stop hanging up when reception is closed.',
        hi: 'क्लीनिक बंद होने पर आने वाले मरीज़ों की कॉल अब खाली नहीं जाती।',
      },
      deliverables: {
        en: ['After-hours voice bot', 'Morning callback WhatsApp digest', 'Clinic timings & directions', 'Hindi voice prompts'],
        hi: ['नाइट वॉइस बॉट', 'सुबह की कॉल-बैक लिस्ट', 'क्लीनिक समय व पता', 'हिंदी वॉइस प्रॉम्प्ट'],
      },
      daysToLaunch: 14,
      previewPalette: { bg: '#E88350', card: '#F8E9A6', accent: '#2B3010', ink: '#2B3010' },
      sampleLabel: 'sample-asha-voice.jhansi',
      urlSlug: 'ashadental-demo.in',
    },
    {
      id: 'orchha-stay',
      category: 'websites',
      status: 'progress',
      city: { en: 'Orchha Road, Jhansi', hi: 'ओरछा रोड, झाँसी' },
      title: { en: 'Betwa Courtyard Stay', hi: 'बेतवा कोर्टयार्ड स्टे' },
      businessType: { en: 'Boutique Heritage Homestay', hi: 'हेरिटेज होमस्टे' },
      summary: {
        en: 'Warm room showcase built around direct bookings instead of paying high portal commissions.',
        hi: 'बिना ज़्यादा कमीशन दिए सीधी रूम बुकिंग लाने वाली साफ़ वेबसाइट।',
      },
      outcome: {
        en: 'Direct family enquiries with room photos and clear weekend rates.',
        hi: 'कमरे की असली फ़ोटो और वीकेंड रेट के साथ सीधी परिवार बुकिंग।',
      },
      deliverables: {
        en: ['Room photo browser frames', 'Weekend tariff table', 'Instant call & WhatsApp bar', 'Google Map route card'],
        hi: ['रूम फ़ोटो विंडो', 'वीकेंड रेट कार्ड', 'तुरंत कॉल व व्हाट्सएप बार', 'गूगल मैप रूट कार्ड'],
      },
      daysToLaunch: 12,
      previewPalette: { bg: '#4A5320', card: '#F6B95C', accent: '#F8E9A6', ink: '#2B3010' },
      sampleLabel: 'sample-betwa-stay.orchha',
      urlSlug: 'betwastay-demo.in',
    },
    {
      id: 'medical-stock',
      category: 'apps',
      status: 'new',
      city: { en: 'Medical Road, Jhansi', hi: 'मेडिकल रोड, झाँसी' },
      title: { en: 'Shree Traders Ledger', hi: 'श्री ट्रेडर्स लेज़र' },
      businessType: { en: 'Wholesale Hardware Supplier', hi: 'होलसेल हार्डवेयर सप्लायर' },
      summary: {
        en: 'Dealer order sheet and payment-due tracker built to replace late-night WhatsApp photo lists.',
        hi: 'रात में आने वाली व्हाट्सएप पर्ची की जगह साफ़ डीलर ऑर्डर और बकाया ट्रैकर।',
      },
      outcome: {
        en: 'Every retailer sees their balance and past order in two taps.',
        hi: 'हर दुकानदार दो टैप में अपना पिछला ऑर्डर और बकाया देख सके।',
      },
      deliverables: {
        en: ['Dealer order web app', 'Payment-due alerts', 'Printable PDF slip', 'Low-stock tags'],
        hi: ['डीलर ऑर्डर वेब ऐप', 'पेमेंट रिमाइंडर अलर्ट', 'प्रिंट स्लिप', 'लो-स्टॉक टैग'],
      },
      daysToLaunch: 22,
      previewPalette: { bg: '#F6B95C', card: '#2B3010', accent: '#BBCB7C', ink: '#F8E9A6' },
      sampleLabel: 'sample-shree-ledger.jhansi',
      urlSlug: 'shreetraders-demo.in',
    },
    {
      id: 'fitness-bot',
      category: 'ai',
      status: 'done',
      city: { en: 'Awas Vikas, Jhansi', hi: 'आवास विकास, झाँसी' },
      title: { en: 'Khel Arena Enquiry Bot', hi: 'खेल अरीना इन्क्वायरी बॉट' },
      businessType: { en: 'Gym & Turf Club', hi: 'जिम व टर्फ़ क्लब' },
      summary: {
        en: 'Instant chat assistant answering membership plans, batch times, and booking free trial passes.',
        hi: 'मेंबरशिप फ़ीस, बैच टाइमिंग बताने और मुफ़्त ट्रायल पास बुक करने वाला चैट असिस्टेंट।',
      },
      outcome: {
        en: 'More walk-ins show up already knowing fees and morning slots.',
        hi: 'अब लोग फ़ीस और समय पहले से जानकर सीधे ट्रायल के लिए आते हैं।',
      },
      deliverables: {
        en: ['Website + WhatsApp chat flow', 'Fee sheet cards', 'Trial slot capture form', 'Owner daily summary'],
        hi: ['वेबसाइट व व्हाट्सएप चैट', 'फ़ीस कार्ड', 'ट्रायल स्लॉट फ़ॉर्म', 'रोज़ की समरी'],
      },
      daysToLaunch: 9,
      previewPalette: { bg: '#2B3010', card: '#E88350', accent: '#F8E9A6', ink: '#2B3010' },
      sampleLabel: 'sample-khel-bot.jhansi',
      urlSlug: 'khelarena-demo.in',
    },
  ] satisfies ProjectItem[],

  processNodes: [
    {
      id: 'talk',
      step: '01',
      title: { en: 'Honest Chat', hi: 'साफ़ बातचीत' },
      subtitle: { en: 'Understand what actually brings sales', hi: 'समझते हैं कि असल में ग्राहक कैसे आएँगे' },
      detail: {
        en: 'We sit with you in Jhansi or hop on a 20-minute call. No technical quiz—just what you sell, who buys, and what slows you down.',
        hi: 'झाँसी में मिलें या 20 मिनट कॉल पर बात करें। कोई कठिन सवाल नहीं—बस आप क्या बेचते हैं और ग्राहक क्या पूछते हैं।',
      },
      dayRange: 'Day 1–2',
      x: 110,
      y: 255,
    },
    {
      id: 'layout',
      step: '02',
      title: { en: 'Sharp Layout', hi: 'साफ़ डिज़ाइन' },
      subtitle: { en: 'Approve the screen before we code', hi: 'कोड से पहले डिज़ाइन स्क्रीन देखें' },
      detail: {
        en: 'You see your real shop name, prices, and mobile preview inside a clean browser window. We fix wording until it sounds like you.',
        hi: 'असली दुकान के नाम, भाव और फ़ोन प्रीव्यू के साथ पूरा डिज़ाइन दिखाते हैं। हर शब्द आपके अंदाज़ में सेट होता है।',
      },
      dayRange: 'Day 3–6',
      x: 340,
      y: 120,
    },
    {
      id: 'build',
      step: '03',
      title: { en: 'Fast Build', hi: 'तेज़ निर्माण' },
      subtitle: { en: 'Built clean for Indian phones & 4G', hi: 'हर फ़ोन और सामान्य इंटरनेट पर तेज़' },
      detail: {
        en: 'Buttons wired straight to WhatsApp, readable fonts in English or Hindi, and forms that actually send without breaking.',
        hi: 'सीधे व्हाट्सएप से जुड़े बटन, पढ़ने में आसान हिंदी/अंग्रेज़ी फ़ॉन्ट, और बिना अटके काम करने वाले फ़ॉर्म।',
      },
      dayRange: 'Day 7–12',
      x: 615,
      y: 235,
    },
    {
      id: 'live',
      step: '04',
      title: { en: 'Go Live & Care', hi: 'लाइव और साथ' },
      subtitle: { en: 'Launch, handover, and real support', hi: 'लॉन्च, आसान ट्रेनिंग और आगे भी साथ' },
      detail: {
        en: 'We connect your domain, test every phone size, show your staff how to use it, and stay on call for updates and upkeep.',
        hi: 'डोमेन जोड़कर हर फ़ोन पर टेस्ट करते हैं, स्टाफ़ को समझाते हैं, और आगे भी अपडेट के लिए उपलब्ध रहते हैं।',
      },
      dayRange: 'Day 13–14',
      x: 880,
      y: 105,
    },
  ] satisfies ProcessNode[],

  testimonials: [
    {
      id: 't1',
      quote: {
        en: 'People used to call ten times just to ask our shop timings and box prices. Now I send one link and the order lands neatly on WhatsApp.',
        hi: 'पहले लोग सिर्फ़ समय और बॉक्स का भाव पूछने के लिए दस बार कॉल करते थे। अब एक लिंक भेजता हूँ और ऑर्डर व्हाट्सएप पर आ जाता है।',
      },
      name: 'Rajesh Verma',
      shop: { en: 'Sweet Shop Owner (Sample)', hi: 'मिठाई दुकान मालिक (सैंपल)' },
      area: 'Sadar Bazaar, Jhansi',
      service: { en: 'Website', hi: 'वेबसाइट' },
    },
    {
      id: 't2',
      quote: {
        en: 'They never talked in confusing computer words. They gave me an exact price, finished on the promised date, and showed my nephew how to update photos.',
        hi: 'उन्होंने कोई उलझाने वाली कंप्यूटर भाषा नहीं बोली। साफ़ दाम बताया, तय तारीख़ पर काम पूरा किया और मेरे भतीजे को फ़ोटो बदलना भी सिखा दिया।',
      },
      name: 'Dr. Kavita Saxena',
      shop: { en: 'Clinic Partner (Sample)', hi: 'क्लीनिक पार्टनर (सैंपल)' },
      area: 'Sipri Bazaar, Jhansi',
      service: { en: 'AI Voice Desk', hi: 'AI वॉइस डेस्क' },
    },
    {
      id: 't3',
      quote: {
        en: 'Checking pending payments used to take an hour every evening. Having all dealers and bills inside one clean screen saved my team daily headaches.',
        hi: 'रोज़ शाम को बकाया चेक करने में एक घंटा लगता था। अब सारे डीलर और बिल एक स्क्रीन पर हैं, रोज़ की झंझट खत्म हो गई।',
      },
      name: 'Ankit Agrawal',
      shop: { en: 'Wholesale Supplier (Sample)', hi: 'होलसेल सप्लायर (सैंपल)' },
      area: 'Medical Road, Jhansi',
      service: { en: 'Apps & CRM', hi: 'ऐप और CRM' },
    },
  ] satisfies TestimonialItem[],

  faqs: [
    {
      id: 'f1',
      q: { en: 'How long does a website take?', hi: 'एक वेबसाइट बनने में कितना समय लगता है?' },
      a: {
        en: 'A clean 4-page shop website usually takes 7 to 10 days after we receive your photos and text. Bigger apps, CRMs, or custom voice bots take 2 to 4 weeks. We tell you the exact day count before you pay a rupee.',
        hi: 'फ़ोटो और जानकारी मिलने के बाद एक साफ़ 4 पेज की वेबसाइट आमतौर पर 7 से 10 दिन में तैयार होती है। बड़े ऐप या वॉइस बॉट में 2 से 4 हफ़्ते लगते हैं। भुगतान से पहले हम आपको पक्के दिन बता देते हैं।',
      },
    },
    {
      id: 'f2',
      q: { en: 'Can I change photos and prices myself later?', hi: 'क्या मैं बाद में फ़ोटो और दाम खुद बदल सकता हूँ?' },
      a: {
        en: 'Yes. Every plan includes free changes from our team during upkeep, and if you want to edit items yourself, we add a simple phone-friendly dashboard—no coding needed.',
        hi: 'हाँ। हर प्लान में हमारी टीम की तरफ़ से मुफ़्त बदलाव शामिल हैं। अगर आप खुद बदलना चाहें, तो हम बिना कोडिंग वाला आसान डैशबोर्ड जोड़ देते हैं।',
      },
    },
    {
      id: 'f3',
      q: { en: 'Do you promise #1 rank on Google?', hi: 'क्या आप गूगल पर नंबर 1 रैंक का वादा करते हैं?' },
      a: {
        en: 'No—and be careful of anyone who does. We build fast, clean websites with proper local details, Google Map setup, and clear headlines so real customers find and trust you.',
        hi: 'नहीं—और ऐसे वादे से बचिए भी। हम साफ़ और तेज़ वेबसाइट बनाते हैं, सही लोकल जानकारी व गूगल मैप के साथ, ताकि असली ग्राहक आपको ढूँढें और भरोसा करें।',
      },
    },
    {
      id: 'f4',
      q: { en: 'Can my website be in Hindi too?', hi: 'क्या मेरी वेबसाइट हिंदी में भी बन सकती है?' },
      a: {
        en: 'Yes! You can switch this very site between English and Hindi right now using the toggle at the top. We can do the exact same thing for your shop website.',
        hi: 'बिलकुल! आप इसी वेबसाइट को ऊपर के बटन से अभी हिंदी और अंग्रेज़ी में बदलकर देख सकते हैं। यही सुविधा हम आपकी वेबसाइट में भी देते हैं।',
      },
    },
    {
      id: 'f5',
      q: { en: 'How do payments work?', hi: 'पेमेंट कैसे होता है?' },
      a: {
        en: '50% to start after you approve the written quotation slip, and the remaining 50% right before your website goes live. Yearly domain, hosting, and upkeep are clearly listed upfront.',
        hi: 'लिखित कोटेशन पसंद आने पर 50% शुरू में और बाकी 50% वेबसाइट लाइव होने से ठीक पहले। सालाना डोमेन, होस्टिंग और देखरेख का खर्च पहले से साफ़ लिखा रहता है।',
      },
    },
    {
      id: 'f6',
      q: { en: 'I only sell in Jhansi. Do I still need a website?', hi: 'मेरा काम सिर्फ़ झाँसी में है, क्या मुझे वेबसाइट चाहिए?' },
      a: {
        en: 'Even local customers check your phone photo, ratings, timings, and prices online before visiting. A sharp website makes your shop look bigger, open 24/7, and easier to click than the shop next door.',
        hi: 'आजकल लोकल ग्राहक भी दुकान आने से पहले ऑनलाइन फ़ोटो, समय और रेट देखते हैं। एक साफ़ वेबसाइट आपकी दुकान को भरोसेमंद बनाती है और 24 घंटे खुली रखती है।',
      },
    },
  ] satisfies FaqItem[],

  positioning: {
    commoditized: {
      en: [
        'Template-based websites that look like every other shop',
        'No-code drag builders that break on older phones',
        'Cheap global freelancers who disappear after handover',
        'AI-generated boilerplate packed with hollow buzzwords',
      ],
      hi: [
        'एक जैसी दिखने वाली टेम्पलेट वेबसाइटें',
        'पुराने फ़ोन पर अटकने वाले नो-कोड बिल्डर',
        'काम खत्म होते ही गायब हो जाने वाले सस्ते फ़्रीलांसर',
        'खोखले शब्दों से भरी कॉपी-पेस्ट वेबसाइटें',
      ],
    },
    notCommoditized: {
      en: [
        'Honest judgment on what your business actually needs',
        'Speed of delivery with clear dates—never vague ASAPs',
        'Trust, Jhansi face-to-face support, and plain talk',
        'A sharp position built so customers pick you first',
      ],
      hi: [
        'सही सलाह कि आपके बिज़नेस को असल में क्या चाहिए',
        'तय तारीख़ पर तेज़ डिलीवरी—कोई गोलमोल बात नहीं',
        'भरोसा, झाँसी में सीधी बातचीत और साफ़ भाषा',
        'ऐसी अलग पहचान जिससे ग्राहक सबसे पहले आपको चुनें',
      ],
    },
  },
} as const;
