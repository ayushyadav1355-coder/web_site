import type { LangMode } from '../types/brand';

export const copy: Record<LangMode, {
  nav: { services: string; work: string; pricing: string; faq: string; contact: string; cta: string; studio: string };
  preloader: string;
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    scrollCue: string;
    stat1Label: string;
    stat1Val: string;
    stat2Label: string;
    stat2Val: string;
    stat3Label: string;
    stat3Val: string;
  };
  chapters: {
    label: string;
    heading: string;
    items: {
      tag: string;
      title: string;
      desc: string;
      point: string;
      bg: string;
      accent: string;
      mockTitle: string;
      mockLine1: string;
      mockLine2: string;
      mockAction: string;
    }[];
  };
  bento: {
    eyebrow: string;
    heading: string;
    subheading: string;
    webTitle: string;
    webDesc: string;
    webHint: string;
    appTitle: string;
    appDesc: string;
    voiceTitle: string;
    voiceDesc: string;
    voicePlay: string;
    voiceStop: string;
    voiceSample: string;
    chatTitle: string;
    chatDesc: string;
    chatPrompt1: string;
    chatReply1: string;
    chatPrompt2: string;
    chatReply2: string;
    chatPrompt3: string;
    chatReply3: string;
  };
  positioning: {
    eyebrow: string;
    headline1: string;
    headline2: string;
    note: string;
    leftTitle: string;
    rightTitle: string;
    oceanTitle: string;
    oceanSub: string;
  };
  work: {
    eyebrow: string;
    heading: string;
    sampleNote: string;
    tabs: { all: string; websites: string; apps: string; ai: string };
    desktopBtn: string;
    mobileBtn: string;
    viewBtn: string;
    daysLabel: string;
    deliverablesLabel: string;
    outcomeLabel: string;
    closeBtn: string;
    wantSimilar: string;
  };
  process: {
    eyebrow: string;
    heading: string;
    sub: string;
    hint: string;
  };
  pricing: {
    eyebrow: string;
    heading: string;
    sub: string;
    oneTime: string;
    yearWord: string;
    recommended: string;
    pagesWord: string;
    changesWord: string;
    getQuote: string;
    builderTitle: string;
    builderSub: string;
    pagesSlider: string;
    addonsTitle: string;
    clientLabel: string;
    clientPlaceholder: string;
    shopLabel: string;
    shopPlaceholder: string;
    totalLabel: string;
    depositLabel: string;
    timelineLabel: string;
    daysWord: string;
    printBtn: string;
    whatsappBtn: string;
    slipTitle: string;
    slipFor: string;
    slipPayment: string;
    slipValidNote: string;
  };
  testimonials: {
    eyebrow: string;
    heading: string;
    note: string;
  };
  brandProof: {
    eyebrow: string;
    heading: string;
    sub: string;
    tabColors: string;
    tabLogo: string;
    tabStationery: string;
    dotSliderLabel: string;
    dotsVisible: string;
    dotsHidden: string;
    dosTitle: string;
    dontsTitle: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    sub: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phoneHint: string;
    emailLabel: string;
    emailError: string;
    emailOk: string;
    needLabel: string;
    needOptions: { id: string; label: string }[];
    typeLabel: string;
    typeNew: string;
    typeFix: string;
    detailsLabel: string;
    detailsPlaceholder: string;
    updatesToggle: string;
    hindiToggle: string;
    sendBtn: string;
    sentTitle: string;
    sentMsg: string;
    errTitle: string;
    errMsg: string;
    callTitle: string;
    locationLabel: string;
  };
  faq: {
    eyebrow: string;
    heading: string;
  };
  footer: {
    desc: string;
    backToTop: string;
    rights: string;
  };
  customizer: {
    title: string;
    subtitle: string;
    themeLabel: string;
    langLabel: string;
    motionLabel: string;
    effectsLabel: string;
    effect3d: string;
    effectCursor: string;
    effectGrain: string;
    copyConfig: string;
    copied: string;
    note: string;
  };
}> = {
  en: {
    nav: {
      services: 'Services',
      work: 'Work',
      pricing: 'Prices',
      faq: 'FAQ',
      contact: 'Contact',
      cta: 'Start a project',
      studio: 'GR Studio',
    },
    preloader: 'Opening browser window...',
    hero: {
      eyebrow: 'Jhansi, Uttar Pradesh · @gr.stats',
      titleLine1: 'Be the one',
      titleLine2: 'they click.',
      subtitle: 'Websites, simple apps, and helpful AI tools that bring local businesses more customers. Plain talk, clear ₹ prices, zero jargon.',
      primaryCta: 'Start a project',
      secondaryCta: 'See our work',
      scrollCue: 'Scroll to open',
      stat1Val: '7–14',
      stat1Label: 'days typical launch',
      stat2Val: '₹12k+',
      stat2Label: 'clear starting price',
      stat3Val: 'EN / हिं',
      stat3Label: 'bilingual ready',
    },
    chapters: {
      label: 'Inside the window',
      heading: 'Three clear things we build.',
      items: [
        {
          tag: '01 · Websites',
          title: 'Your shop, open online all night.',
          desc: 'Fast mobile sites framed clearly so customers see your products, trust your name, and reach you on WhatsApp in one tap.',
          point: 'No messy templates. Built for Indian phones and 4G.',
          bg: '#F8E9A6',
          accent: '#4A5320',
          mockTitle: 'sadar-bazaar-shop.in',
          mockLine1: 'Open today · 9 AM – 9 PM',
          mockLine2: 'Direct price list + photo gallery ready.',
          mockAction: 'Order on WhatsApp',
        },
        {
          tag: '02 · Apps & CRM',
          title: 'Orders and customers in one place.',
          desc: 'Replace scattered paper registers and midnight WhatsApp lists with one clean screen for orders, balances, and pickup alerts.',
          point: 'Staff learn it in ten minutes—zero tech stress.',
          bg: '#BBCB7C',
          accent: '#2B3010',
          mockTitle: 'orders.myshop.in',
          mockLine1: 'Today: 18 orders · 4 ready for pickup',
          mockLine2: 'Reminder sent to 3 pending accounts.',
          mockAction: 'Mark order done',
        },
        {
          tag: '03 · AI Tools',
          title: 'Voice bots that never miss a call.',
          desc: 'Friendly Hindi and English chat and voice helpers that share timings, answer common questions, and capture callback numbers after closing.',
          point: 'Practical automation that saves your evening.',
          bg: '#E88350',
          accent: '#2B3010',
          mockTitle: 'voice-desk.myshop.in',
          mockLine1: 'After-hours caller handled at 9:42 PM',
          mockLine2: 'Summary waiting on WhatsApp each morning.',
          mockAction: 'Play greeting',
        },
      ],
    },
    bento: {
      eyebrow: 'Try them live',
      heading: 'Not static slides. Working demos.',
      subheading: 'Slide, click, and test how our websites, apps, and AI tools feel to an everyday customer.',
      webTitle: 'Websites',
      webDesc: 'Design, build, and upkeep from one team. Drag to preview how smoothly a shop page adapts from laptop to phone.',
      webHint: 'Drag viewport width',
      appTitle: 'Apps & CRM',
      appDesc: 'Orders, customer names, and payment-due reminders neatly tracked without notebooks.',
      voiceTitle: 'AI Voice Bots',
      voiceDesc: 'Friendly automated reception that speaks clear Hindi or English when you are busy.',
      voicePlay: 'Test greeting',
      voiceStop: 'Stop preview',
      voiceSample: '“Namaste! Shop opens at 10 AM. Share your number and we will call back.”',
      chatTitle: 'WhatsApp & Web Chat',
      chatDesc: 'Answers the top three customer questions automatically. Tap a question below:',
      chatPrompt1: 'Timings?',
      chatReply1: 'We are open daily from 10:00 AM to 8:30 PM at Sadar Bazaar.',
      chatPrompt2: 'Home delivery?',
      chatReply2: 'Yes—same-day delivery across Jhansi on orders above ₹499.',
      chatPrompt3: 'Today’s rate?',
      chatReply3: 'Starter boxes start at ₹450. Tap below to book on WhatsApp!',
    },
    positioning: {
      eyebrow: 'Market reality',
      headline1: 'Web development is dead.',
      headline2: 'Positioning isn’t.',
      note: 'Anyone can buy a cheap template. Real growth comes from clear words, honest trust, and knowing what to actually build.',
      leftTitle: 'Commoditized',
      rightTitle: 'What GR brings',
      oceanTitle: 'The Ocean, Not the Drop',
      oceanSub: 'Simple positioning for local businesses that want to stand out.',
    },
    work: {
      eyebrow: 'Selected layouts',
      heading: 'Every screen goes in a window.',
      sampleNote: 'Editable preview layouts mapped to real Jhansi business types. Swap details anytime in src/config/siteConfig.ts.',
      tabs: { all: 'All', websites: 'Websites', apps: 'Apps', ai: 'AI Tools' },
      desktopBtn: 'Desktop',
      mobileBtn: 'Phone',
      viewBtn: 'Open case',
      daysLabel: 'Launch time',
      deliverablesLabel: 'What was built',
      outcomeLabel: 'Real result',
      closeBtn: 'Close',
      wantSimilar: 'Quote something like this',
    },
    process: {
      eyebrow: 'How we work',
      heading: 'Four steps. Zero surprises.',
      sub: 'Watch the line connect as you scroll. Click any star to see exactly what happens.',
      hint: 'Tap any step',
    },
    pricing: {
      eyebrow: 'Transparent pricing',
      heading: 'Clear ₹ numbers before we start.',
      sub: 'Pick a plan or mix your exact needs below to print a real GR quotation slip.',
      oneTime: 'One time, then',
      yearWord: 'a year',
      recommended: 'Most picked',
      pagesWord: 'pages',
      changesWord: 'free changes',
      getQuote: 'Use in calculator',
      builderTitle: 'Build your live quotation slip',
      builderSub: 'Slide pages and tick what your shop needs. Total updates live.',
      pagesSlider: 'Number of pages',
      addonsTitle: 'Extra features',
      clientLabel: 'Your name',
      clientPlaceholder: 'Full name',
      shopLabel: 'Shop or business name',
      shopPlaceholder: 'e.g. Verma Sweets, Jhansi',
      totalLabel: 'Estimated total',
      depositLabel: 'to start, rest before launch',
      timelineLabel: 'Estimated delivery',
      daysWord: 'days',
      printBtn: 'Print / Save Quotation Slip',
      whatsappBtn: 'Send Slip on WhatsApp',
      slipTitle: 'Quotation',
      slipFor: 'Prepared for',
      slipPayment: 'Payment terms',
      slipValidNote: 'Estimate prepared from GR live calculator. Final scope confirmed after our chat.',
    },
    testimonials: {
      eyebrow: 'Shop owner voices',
      heading: 'Clear work speaks for itself.',
      note: 'Sample review cards styled to the brand kit—replace with verified client quotes in siteConfig.ts.',
    },
    brandProof: {
      eyebrow: 'Built strictly to kit',
      heading: 'Every pixel obeys the GR Brand Kit.',
      sub: 'Inspect live contrast pairs, the auto-dot-dropping logo rule, and print stationery previews.',
      tabColors: 'Colors & Contrast',
      tabLogo: 'Logo Rules',
      tabStationery: 'Card & Certificate',
      dotSliderLabel: 'Preview logo width',
      dotsVisible: 'Dots ON (80 px or wider)',
      dotsHidden: 'Dots OFF (below 80 px per kit rule)',
      dosTitle: 'Always keep',
      dontsTitle: 'Never do',
    },
    contact: {
      eyebrow: 'Start a project',
      heading: 'Tell us about your shop.',
      sub: 'We will read it carefully and call you by 6 PM today—no pushy sales calls.',
      nameLabel: 'Your name',
      namePlaceholder: 'Full name',
      phoneLabel: 'Phone number',
      phoneHint: 'We will only call about your project.',
      emailLabel: 'Email address',
      emailError: 'Please write the full email, like name@gmail.com',
      emailOk: 'Looks good.',
      needLabel: 'What do you need?',
      needOptions: [
        { id: 'orders', label: 'Online orders' },
        { id: 'whatsapp', label: 'WhatsApp button' },
        { id: 'gallery', label: 'Photo gallery' },
      ],
      typeLabel: 'Project type',
      typeNew: 'New website',
      typeFix: 'Fix my old website',
      detailsLabel: 'Tell us about your business',
      detailsPlaceholder: 'What you sell, and to whom',
      updatesToggle: 'Send me updates',
      hindiToggle: 'Hindi website (switches preview live!)',
      sendBtn: 'Send',
      sentTitle: 'Message sent',
      sentMsg: 'We will call you by 6 PM today.',
      errTitle: 'Could not send',
      errMsg: 'Please check your email and name, then try again.',
      callTitle: 'Prefer to call or visit?',
      locationLabel: 'Jhansi, Uttar Pradesh',
    },
    faq: {
      eyebrow: 'Common questions',
      heading: 'Straight answers.',
    },
    footer: {
      desc: 'Websites, simple apps, and practical AI tools built for local businesses in Jhansi, Uttar Pradesh.',
      backToTop: 'Back to top',
      rights: 'GR Stack & Strategy · Jhansi',
    },
    customizer: {
      title: 'GR Studio Controls',
      subtitle: 'Live theme, language & motion sandbox',
      themeLabel: 'Surface palette',
      langLabel: 'Language',
      motionLabel: 'Motion level',
      effectsLabel: 'Visual layers',
      effect3d: 'Extruded 3D GR mark',
      effectCursor: 'R-arrow custom cursor',
      effectGrain: 'Subtle paper grain',
      copyConfig: 'Copy preset config',
      copied: 'Copied to clipboard!',
      note: 'All defaults can be locked permanently in src/config/siteConfig.ts.',
    },
  },
  hi: {
    nav: {
      services: 'सेवाएँ',
      work: 'काम',
      pricing: 'दाम',
      faq: 'सवाल',
      contact: 'संपर्क',
      cta: 'प्रोजेक्ट शुरू करें',
      studio: 'GR स्टूडियो',
    },
    preloader: 'ब्राउज़र विंडो खुल रही है...',
    hero: {
      eyebrow: 'झाँसी, उत्तर प्रदेश · @gr.stats',
      titleLine1: 'वही बनो जिस पर',
      titleLine2: 'लोग क्लिक करें।',
      subtitle: 'झाँसी और आसपास के व्यापारों के लिए साफ़ वेबसाइट, आसान ऐप और काम के AI टूल्स। सीधी बात, साफ़ ₹ दाम, कोई उलझाने वाली भाषा नहीं।',
      primaryCta: 'प्रोजेक्ट शुरू करें',
      secondaryCta: 'हमारा काम देखें',
      scrollCue: 'आगे देखने के लिए स्क्रॉल करें',
      stat1Val: '7–14',
      stat1Label: 'दिन में आम लॉन्च',
      stat2Val: '₹12k+',
      stat2Label: 'साफ़ शुरुआती दाम',
      stat3Val: 'EN / हिं',
      stat3Label: 'दोनों भाषाओं में',
    },
    chapters: {
      label: 'विंडो के अंदर',
      heading: 'तीन साफ़ चीज़ें जो हम बनाते हैं।',
      items: [
        {
          tag: '01 · वेबसाइट्स',
          title: 'आपकी दुकान, रात भर ऑनलाइन खुली।',
          desc: 'तेज़ मोबाइल वेबसाइट ताकि ग्राहक आपके प्रोडक्ट देख सकें, भरोसा करें और एक टैप में व्हाट्सएप पर संपर्क करें।',
          point: 'कोई बेकार टेम्पलेट नहीं। भारतीय फ़ोन और इंटरनेट के लिए तेज़।',
          bg: '#F8E9A6',
          accent: '#4A5320',
          mockTitle: 'sadar-bazaar-shop.in',
          mockLine1: 'आज खुला · सुबह 9 – रात 9',
          mockLine2: 'सीधी रेट लिस्ट और फ़ोटो गैलरी तैयार।',
          mockAction: 'व्हाट्सएप पर ऑर्डर करें',
        },
        {
          tag: '02 · ऐप्स और CRM',
          title: 'सारे ऑर्डर और ग्राहक एक जगह।',
          desc: 'काग़ज़ के रजिस्टर और व्हाट्सएप लिस्ट की झंझट खत्म। ऑर्डर, बकाया हिसाब और पिकअप रिमाइंडर एक साफ़ स्क्रीन पर।',
          point: 'स्टाफ़ दस मिनट में सीख लेता है—कोई झंझट नहीं।',
          bg: '#BBCB7C',
          accent: '#2B3010',
          mockTitle: 'orders.myshop.in',
          mockLine1: 'आज: 18 ऑर्डर · 4 पिकअप के लिए तैयार',
          mockLine2: '3 बकाया खातों को रिमाइंडर भेजा गया।',
          mockAction: 'ऑर्डर पूरा करें',
        },
        {
          tag: '03 · AI टूल्स',
          title: 'वॉइस बॉट जो कोई कॉल न छोड़े।',
          desc: 'आसान हिंदी और अंग्रेज़ी में चैट व वॉइस हेल्पर जो समय बताए, आम सवालों के जवाब दे और दुकान बंद होने पर नंबर नोट करे।',
          point: 'शाम की भागदौड़ कम करने वाला आसान ऑटोमेशन।',
          bg: '#E88350',
          accent: '#2B3010',
          mockTitle: 'voice-desk.myshop.in',
          mockLine1: 'रात 9:42 बजे की कॉल अपने आप नोट हुई',
          mockLine2: 'हर सुबह व्हाट्सएप पर पूरी समरी तैयार।',
          mockAction: 'आवाज़ सुनें',
        },
      ],
    },
    bento: {
      eyebrow: 'खुद चलाकर देखें',
      heading: 'सिर्फ़ तस्वीरें नहीं, चलता हुआ डेमो।',
      subheading: 'स्लाइड करें, क्लिक करें और देखें कि एक आम ग्राहक को हमारी वेबसाइट और AI टूल्स कैसे लगते हैं।',
      webTitle: 'वेबसाइट्स',
      webDesc: 'डिज़ाइन, बनाना और देखरेख सब एक टीम से। स्लाइडर खींचकर देखें कि पेज लैपटॉप से फ़ोन पर कैसे ढलता है।',
      webHint: 'स्क्रीन चौड़ाई बदलें',
      appTitle: 'ऐप्स और CRM',
      appDesc: 'ऑर्डर, ग्राहक का नाम और पेमेंट रिमाइंडर बिना कॉपी-पेन के एक साफ़ लिस्ट में।',
      voiceTitle: 'AI वॉइस बॉट्स',
      voiceDesc: 'व्यस्त होने पर या दुकान बंद होने पर साफ़ हिंदी/अंग्रेज़ी में बात करने वाला असिस्टेंट।',
      voicePlay: 'डेमो सुनें',
      voiceStop: 'डेमो रोकें',
      voiceSample: '“नमस्ते! दुकान सुबह 10 बजे खुलती है। अपना नंबर बताइए, हम वापस कॉल करेंगे।”',
      chatTitle: 'व्हाट्सएप व वेब चैट',
      chatDesc: 'ग्राहकों के सबसे आम तीन सवालों के तुरंत जवाब। नीचे टैप करें:',
      chatPrompt1: 'दुकान का समय?',
      chatReply1: 'हम सदर बाज़ार में रोज़ सुबह 10:00 से रात 8:30 बजे तक खुले रहते हैं।',
      chatPrompt2: 'होम डिलीवरी?',
      chatReply2: 'जी हाँ—झाँसी में ₹499 से ऊपर के ऑर्डर पर उसी दिन डिलीवरी।',
      chatPrompt3: 'आज का भाव?',
      chatReply3: 'स्टार्टर बॉक्स ₹450 से शुरू। व्हाट्सएप पर बुक करने के लिए टैप करें!',
    },
    positioning: {
      eyebrow: 'बाज़ार की हक़ीक़त',
      headline1: 'सिर्फ़ वेबसाइट बनाना पुराना है।',
      headline2: 'सही पहचान बनाना नहीं।',
      note: 'सस्ता टेम्पलेट कोई भी ले सकता है। असली फ़र्क़ साफ़ भाषा, भरोसे और सही सलाह से पड़ता है।',
      leftTitle: 'आम हो चुका काम',
      rightTitle: 'GR क्या देता है',
      oceanTitle: 'बूँद नहीं, पूरा समंदर',
      oceanSub: 'उन लोकल बिज़नेस के लिए जो भीड़ से अलग दिखना चाहते हैं।',
    },
    work: {
      eyebrow: 'चुने हुए लेआउट',
      heading: 'हर स्क्रीन एक विंडो के अंदर।',
      sampleNote: 'झाँसी के असली व्यापार प्रकारों पर आधारित सैंपल लेआउट। इसे src/config/siteConfig.ts में कभी भी बदलें।',
      tabs: { all: 'सभी', websites: 'वेबसाइट्स', apps: 'ऐप्स', ai: 'AI टूल्स' },
      desktopBtn: 'डेस्कटॉप',
      mobileBtn: 'फ़ोन',
      viewBtn: 'पूरा देखें',
      daysLabel: 'तैयार होने का समय',
      deliverablesLabel: 'क्या-क्या बनाया गया',
      outcomeLabel: 'असली फ़ायदा',
      closeBtn: 'बंद करें',
      wantSimilar: 'ऐसा कोटेशन बनाएँ',
    },
    process: {
      eyebrow: 'हम कैसे काम करते हैं',
      heading: 'चार साफ़ कदम। कोई झंझट नहीं।',
      sub: 'स्क्रॉल करते ही लाइन जुड़ती हुई देखें। किसी भी बिंदु पर क्लिक करें।',
      hint: 'किसी भी स्टेप पर टैप करें',
    },
    pricing: {
      eyebrow: 'साफ़ कीमतें',
      heading: 'शुरू करने से पहले पक्का ₹ हिसाब।',
      sub: 'कोई प्लान चुनें या अपनी ज़रूरत टिक करें और तुरंत GR कोटेशन स्लिप प्रिंट करें।',
      oneTime: 'एक बार, फिर',
      yearWord: 'सालाना',
      recommended: 'सबसे पसंद',
      pagesWord: 'पेज',
      changesWord: 'मुफ़्त बदलाव',
      getQuote: 'कैलकुलेटर में चुनें',
      builderTitle: 'अपना लाइव कोटेशन बनाएँ',
      builderSub: 'पेज संख्या बदलें और ज़रूरी फ़ीचर चुनें। कुल खर्च तुरंत अपडेट होगा।',
      pagesSlider: 'पेज की संख्या',
      addonsTitle: 'अतिरिक्त सुविधाएँ',
      clientLabel: 'आपका नाम',
      clientPlaceholder: 'पूरा नाम',
      shopLabel: 'दुकान या बिज़नेस का नाम',
      shopPlaceholder: 'जैसे: वर्मा स्वीट्स, झाँसी',
      totalLabel: 'अनुमानित कुल खर्च',
      depositLabel: 'शुरू में, बाकी लाइव से पहले',
      timelineLabel: 'अनुमानित समय',
      daysWord: 'दिन',
      printBtn: 'कोटेशन स्लिप प्रिंट / PDF करें',
      whatsappBtn: 'व्हाट्सएप पर भेजें',
      slipTitle: 'कोटेशन',
      slipFor: 'तैयार किया गया',
      slipPayment: 'भुगतान शर्तें',
      slipValidNote: 'यह GR लाइव कैलकुलेटर का अनुमान है। बातचीत के बाद अंतिम राशि पक्की होगी।',
    },
    testimonials: {
      eyebrow: 'व्यापारियों की राय',
      heading: 'साफ़ काम खुद बोलता है।',
      note: 'ब्रांड किट के अनुसार सैंपल कार्ड—असली क्लाइंट रिव्यू siteConfig.ts में बदलें।',
    },
    brandProof: {
      eyebrow: 'किट के हर नियम का पालन',
      heading: 'हर पिक्सेल GR ब्रांड किट के मुताबिक़।',
      sub: 'सही कलर कॉन्ट्रास्ट, 80px से नीचे डॉट्स हटाने का लोगो नियम और प्रिंट कार्ड देखें।',
      tabColors: 'रंग व कॉन्ट्रास्ट',
      tabLogo: 'लोगो नियम',
      tabStationery: 'कार्ड और सर्टिफ़िकेट',
      dotSliderLabel: 'लोगो चौड़ाई बदलें',
      dotsVisible: 'डॉट्स चालू (80 px या ज़्यादा)',
      dotsHidden: 'डॉट्स बंद (80 px से नीचे किट नियम)',
      dosTitle: 'हमेशा रखें',
      dontsTitle: 'कभी न करें',
    },
    contact: {
      eyebrow: 'प्रोजेक्ट शुरू करें',
      heading: 'अपनी दुकान के बारे में बताएँ।',
      sub: 'हम इसे ध्यान से पढ़कर आज शाम 6 बजे तक कॉल करेंगे—कोई ज़बरदस्ती नहीं।',
      nameLabel: 'आपका नाम',
      namePlaceholder: 'पूरा नाम',
      phoneLabel: 'फ़ोन नंबर',
      phoneHint: 'हम सिर्फ़ आपके प्रोजेक्ट के लिए कॉल करेंगे।',
      emailLabel: 'ईमेल पता',
      emailError: 'कृपया पूरा ईमेल लिखें, जैसे name@gmail.com',
      emailOk: 'सही है।',
      needLabel: 'आपको क्या चाहिए?',
      needOptions: [
        { id: 'orders', label: 'ऑनलाइन ऑर्डर' },
        { id: 'whatsapp', label: 'व्हाट्सएप बटन' },
        { id: 'gallery', label: 'फ़ोटो गैलरी' },
      ],
      typeLabel: 'प्रोजेक्ट का प्रकार',
      typeNew: 'नई वेबसाइट',
      typeFix: 'पुरानी वेबसाइट सुधारें',
      detailsLabel: 'अपने काम के बारे में लिखें',
      detailsPlaceholder: 'आप क्या बेचते हैं और किसे बेचते हैं',
      updatesToggle: 'मुझे अपडेट भेजें',
      hindiToggle: 'हिंदी वेबसाइट (अभी भाषा बदलकर देखें!)',
      sendBtn: 'भेजें',
      sentTitle: 'मैसेज पहुँच गया',
      sentMsg: 'हम आपको आज शाम 6 बजे तक कॉल करेंगे।',
      errTitle: 'मैसेज नहीं गया',
      errMsg: 'कृपया नाम और सही ईमेल जाँचकर दोबारा कोशिश करें।',
      callTitle: 'सीधे कॉल या मुलाक़ात करना चाहें?',
      locationLabel: 'झाँसी, उत्तर प्रदेश',
    },
    faq: {
      eyebrow: 'आम सवाल',
      heading: 'सीधे और साफ़ जवाब।',
    },
    footer: {
      desc: 'झाँसी और आसपास के व्यापारों के लिए साफ़ वेबसाइट, आसान ऐप और काम के AI टूल्स।',
      backToTop: 'ऊपर जाएँ',
      rights: 'GR Stack & Strategy · झाँसी',
    },
    customizer: {
      title: 'GR स्टूडियो कंट्रोल्स',
      subtitle: 'लाइव थीम, भाषा और मोशन सेटिंग्स',
      themeLabel: 'मुख्य रंग थीम',
      langLabel: 'भाषा',
      motionLabel: 'मोशन स्पीड',
      effectsLabel: 'विज़ुअल लेयर्स',
      effect3d: '3D GR लोगो मॉडल',
      effectCursor: 'R-ऐरो कस्टम कर्सर',
      effectGrain: 'हल्का पेपर टेक्सचर',
      copyConfig: 'प्रीसेट कॉन्फ़िग कॉपी करें',
      copied: 'क्लिपबोर्ड में कॉपी हुआ!',
      note: 'ये सभी सेटिंग्स src/config/siteConfig.ts में स्थायी रूप से बदल सकते हैं।',
    },
  },
};
