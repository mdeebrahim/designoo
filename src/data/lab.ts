import type { Lang } from "@/data/i18n";

export const LAB_I18N: Record<
  Lang,
  {
    pageTitle: string;
    brandName: string;
    brandTag: string;
    navProducts: string;
    navCapabilities: string;
    navProcess: string;
    navContact: string;
    navFlagshipCta: string;
    heroBadge: string;
    heroH1Prefix: string;
    heroH1Highlight: string;
    heroLeadTitle: string;
    heroLeadDesc: string;
    heroLeadBold: string;
    heroIntroducing: string;
    heroCtaPrimary: string;
    heroCtaSecondary: string;
    researchStats: { source: string; text: string }[];
    spotlightEyebrow: string;
    spotlightTitle: string;
    spotlightDesc: string;
    spotlightMetrics: { label: string; value: string }[];
    spotlightCta: string;
    capEyebrow: string;
    capTitle: string;
    capSub: string;
    capabilities: {
      code: string;
      status: string;
      title: string;
      desc: string;
      bullets: string[];
      href?: string;
      cta?: string;
    }[];
    procEyebrow: string;
    procTitle: string;
    process: { step: string; title: string; desc: string }[];
    faqEyebrow: string;
    faqTitle: string;
    faqs: { q: string; a: string }[];
    ctaTitle: string;
    ctaSub: string;
    ctaBtn: string;
    footerTagline: string;
    footerProducts: { label: string; href: string }[];
    footerSolutions: { label: string; href: string }[];
    footerLocations: string[];
    footerCompany: { label: string; href: string }[];
    copyright: string;
  }
> = {
  en: {
    pageTitle: "Designoo — AI growth studio for local businesses",
    brandName: "DESIGNOO",
    brandTag: "AI GROWTH STUDIO",
    navProducts: "Flagship: Maps AI",
    navCapabilities: "Solutions",
    navProcess: "How We Work",
    navContact: "Contact Us",
    navFlagshipCta: "Open /maps →",
    heroBadge: "DESIGNOO — AI GROWTH STUDIO FOR LOCAL BUSINESSES",
    heroH1Prefix: "Websites That Think, ",
    heroH1Highlight: "Adapt, and Convert.",
    heroLeadTitle: "Digital Agencies Are Dead.",
    heroLeadDesc:
      "Designoo is the AI growth studio local and Gulf businesses trust for 3x faster delivery and 60% lower costs. We build Google Maps & Local SEO dominance, AI-powered websites, paid ad campaigns, content engines, and workflow automation for CEOs, founders, and growth leaders across the GCC and MENA.",
    heroLeadBold:
      "Once again, We are The FIRST. Traditional consultancy. Outdated playbooks. Guesswork disguised as strategy. Are GONE.",
    heroIntroducing:
      "Introducing Designoo — The AI-driven growth studio built for what comes next.",
    heroCtaPrimary: "Explore Designoo Maps (/maps) →",
    heroCtaSecondary: "Talk to Us ↓",
    researchStats: [
      {
        source: "McKinsey (2024)",
        text: "72% of companies now use AI in at least one business function, with marketing being the fastest-growing adoption area.",
      },
      {
        source: "Salesforce State of Marketing (2025)",
        text: "75% of marketers have adopted AI tools, reporting a 41% average increase in revenue.",
      },
    ],
    spotlightEyebrow: "FLAGSHIP PRODUCT • LIVE IN 48 HOURS",
    spotlightTitle: "Google Maps & Local SEO Engine",
    spotlightDesc:
      "Designoo's flagship front-end product for Gulf & MENA local businesses. 48-hour Arabic + English Google Business Profile overhaul, automated 5-star review velocity, weekly Maps posts, and ChatGPT/Gemini local indexing.",
    spotlightMetrics: [
      { label: "Faster Delivery", value: "3x" },
      { label: "Lower Cost", value: "60%" },
      { label: "Maps Overhaul", value: "48h" },
    ],
    spotlightCta: "Launch /maps Product Page →",
    capEyebrow: "THE DESIGNOO AI GROWTH ENGINE",
    capTitle: "Six AI-native growth & infrastructure tracks under Designoo.",
    capSub:
      "Designoo embeds AI directly into local search, websites, paid ads, and operations—3x faster and 60% lower cost than traditional retainers.",
    capabilities: [
      {
        code: "01 // CORE OFFER (LIVE)",
        status: "48H DELIVERY",
        title: "Google Maps & Local SEO Dominance",
        desc: "Rank in the Google Maps Top 3 across your neighborhood with bilingual GBP optimization, 300-char keyword services, and ChatGPT/Gemini indexing.",
        bullets: [
          "Arabic + English Google Business Profile overhaul",
          "Automated 5-star review velocity + bilingual replies",
          "Weekly Maps posts + monthly geo-grid rank report",
        ],
        href: "/maps",
        cta: "Open designoo.xyz/maps →",
      },
      {
        code: "02 // WEB SYSTEMS",
        status: "100 VITALS",
        title: "AI-Powered Websites",
        desc: "Lightning-fast Next.js websites that think, adapt, and convert—built with bilingual RTL/LTR parity and guaranteed top-tier Core Web Vitals.",
        bullets: [
          "Sub-second Next.js & React App Router builds",
          "Native RTL Arabic + LTR English parity",
          "Built-in interactive calculators & lead telemetry",
        ],
      },
      {
        code: "03 // PAID MEDIA",
        status: "AI OPTIMIZED",
        title: "AI-Driven Paid Ads",
        desc: "Cross-platform Google, Meta, TikTok, and Snapchat campaigns backed by real-time bidding and click-to-WhatsApp conversion funnels.",
        bullets: [
          "Click-to-WhatsApp local lead generation",
          "Automated budget allocation & creative testing",
          "Direct attribution to booked appointments",
        ],
      },
      {
        code: "04 // CONTENT & GEO",
        status: "AI SEARCH",
        title: "AI Content Engine & GEO",
        desc: "Generative Engine Optimization (GEO) and local authority content so ChatGPT, Gemini, and Google AI Overviews cite Designoo clients first.",
        bullets: [
          "ChatGPT & Gemini local citation engineering",
          "Bilingual Arabic + English SEO content",
          "Structured schema & local directory authority",
        ],
      },
      {
        code: "05 // CONVERSATIONAL AI",
        status: "24/7 AGENT",
        title: "AI Marketing Chatbots",
        desc: "Turn incoming Maps & ad inquiries into booked appointments automatically with a bilingual Khaleeji Arabic + English AI sales assistant.",
        bullets: [
          "Instant <5s replies on WhatsApp & Web 24/7",
          "Answers prices, location & books calendar slots",
          "Clean human handoff for VIP & custom inquiries",
        ],
      },
      {
        code: "06 // OPERATIONS",
        status: "AUTOMATION",
        title: "AI Workflow & Chrome Extensions",
        desc: "Replace manual processes with intelligent CRM pipelines, Manifest V3 Chrome extensions, and automated WhatsApp/calendar workflows.",
        bullets: [
          "Custom Chrome extensions for local prospecting & ops",
          "Automated reminders, follow-ups & CRM sync",
          "Private team tooling with zero bloat",
        ],
      },
    ],
    procEyebrow: "HOW DESIGNOO WORKS",
    procTitle: "From architecture spec to live production in days.",
    process: [
      {
        step: "PHASE 01",
        title: "System Audit & Spec",
        desc: "Designoo pinpoints where leads, time, or revenue are leaking and maps the exact AI growth or Google Maps architecture.",
      },
      {
        step: "PHASE 02",
        title: "Rapid AI Engineering",
        desc: "We build, integrate, and stress-test your Google Maps profile, AI website, chatbot, or workflow automation in 48h–7d.",
      },
      {
        step: "PHASE 03",
        title: "Live Deployment & Telemetry",
        desc: "Production launch with clean handover, measurable ranking and lead tracking, and optional ongoing optimization.",
      },
    ],
    faqEyebrow: "FREQUENTLY ASKED QUESTIONS",
    faqTitle: "Everything founders ask about Designoo.",
    faqs: [
      {
        q: "What does Designoo do?",
        a: "Designoo is an AI growth studio for local businesses. We build Google Maps & Local SEO dominance (48-hour setup), AI-powered websites, paid ads, content & GEO engines, AI marketing chatbots, and workflow automation—delivering 3x faster at 60% less cost than traditional agencies.",
      },
      {
        q: "What industries does Designoo serve?",
        a: "Designoo serves salons, medical & dental clinics, real estate, restaurants & cafés, luxury retail, hospitality, auto detailing, and SaaS/service businesses across the GCC (UAE, Saudi Arabia, Qatar, Bahrain, Kuwait, Oman) and MENA.",
      },
      {
        q: "How is Designoo different from traditional marketing agencies?",
        a: "Unlike traditional agencies that rely on slow manual retainers and guesswork, Designoo embeds AI at every layer—from bilingual Google Maps engineering and GEO citations to automated chatbots and workflow pipelines.",
      },
      {
        q: "Where does Designoo operate?",
        a: "Designoo serves clients remotely and on-demand across Dubai, Abu Dhabi, Riyadh, Jeddah, Doha, Kuwait City, Manama, Muscat, and broader MENA markets.",
      },
      {
        q: "How much does Designoo cost?",
        a: "Our flagship Google Maps & Local SEO overhaul is a flat AED / SAR 999 one-time setup (+ optional AED / SAR 349/month care, cancel anytime). Custom AI websites, chatbots, and automation systems are scoped transparently after a free strategy check.",
      },
      {
        q: "Does Designoo work with local businesses and startups?",
        a: "Yes. Designoo is built specifically for single-location local businesses, multi-branch clinics/salons, and fast-moving startups that want enterprise-grade AI growth infrastructure without agency bloat.",
      },
      {
        q: "What results can I expect from Designoo?",
        a: "Typical outcomes include 48-hour Google Maps overhaul, Top-3 local pack visibility, 3x faster execution, 60% lower cost compared to traditional agencies, and measurable call and booking growth.",
      },
      {
        q: "What services does Designoo provide?",
        a: "Core services include Google Maps & Local SEO (/maps), AI-powered websites, AI-driven paid ads, AI content & GEO (ChatGPT/Gemini citations), AI marketing chatbots, Chrome extensions, and workflow automation.",
      },
    ],
    ctaTitle: "Ready to replace slow agency retainers with Designoo?",
    ctaSub:
      "Start with our 48-hour Google Maps & Local SEO overhaul (/maps), or message Designoo directly to scope a custom AI website, chatbot, or automation system.",
    ctaBtn: "Talk to Designoo on WhatsApp →",
    footerTagline:
      "Designoo — AI growth studio for local businesses building Google Maps dominance, AI websites, chatbots, and workflow automation.",
    footerProducts: [
      { label: "Google Maps & Local SEO (/maps)", href: "/maps" },
      { label: "AI Powered Websites", href: "#capabilities" },
      { label: "AI-Driven Paid Ads", href: "#capabilities" },
      { label: "AI Content Engine & GEO", href: "#capabilities" },
      { label: "AI Marketing Chatbot", href: "#capabilities" },
      { label: "AI Workflow & Extensions", href: "#capabilities" },
    ],
    footerSolutions: [
      { label: "Google Maps Top-3 Audit", href: "/maps#maps-check" },
      { label: "GEO: ChatGPT & Gemini", href: "/maps" },
      { label: "Click-to-WhatsApp Funnels", href: "#capabilities" },
      { label: "All Solutions", href: "#capabilities" },
    ],
    footerLocations: [
      "Dubai",
      "Abu Dhabi",
      "Riyadh",
      "Jeddah",
      "Doha",
      "Kuwait City",
      "Manama",
      "Muscat",
    ],
    footerCompany: [
      { label: "Why Designoo", href: "#capabilities" },
      { label: "How We Work", href: "#process" },
      { label: "FAQ", href: "#faq" },
      { label: "Contact Us", href: "#contact" },
    ],
    copyright: "© 2026 Designoo (designoo.xyz). All rights reserved.",
  },
  ar: {
    pageTitle: "دزاينو — استوديو النمو بالذكاء الاصطناعي للمشاريع المحلية",
    brandName: "دزاينو DESIGNOO",
    brandTag: "استوديو النمو الذكي",
    navProducts: "المنتج الرئيسي: Maps",
    navCapabilities: "الحلول",
    navProcess: "منهجيتنا",
    navContact: "تواصل معنا",
    navFlagshipCta: "افتح /maps ←",
    heroBadge: "دزاينو — استوديو النمو بالذكاء الاصطناعي للمشاريع المحلية",
    heroH1Prefix: "مواقع تفكّر، تتكيّف، ",
    heroH1Highlight: "وتحقّق التحويل.",
    heroLeadTitle: "الوكالات الرقمية التقليدية انتهت.",
    heroLeadDesc:
      "دزاينو هو استوديو النمو بالذكاء الاصطناعي الذي تثق به المشاريع في الخليج لتنفيذ أسرع 3 مرات وتكلفة أقل بـ 60%. نبني صدارة خرائط جوجل والسيو المحلي، والمواقع الذكية، والحملات الإعلانية، وأتمتة سير العمل.",
    heroLeadBold:
      "مرة أخرى، نحن الأوائل. الاستشارات التقليدية والخطط البطيئة انتهت.",
    heroIntroducing:
      "نقدم دزاينو — استوديو النمو المدعوم بالذكاء الاصطناعي لما هو قادم.",
    heroCtaPrimary: "استكشف خرائط دزاينو (/maps) ←",
    heroCtaSecondary: "تحدث معنا ↓",
    researchStats: [
      {
        source: "ماكنزي (2024)",
        text: "72% من الشركات تستخدم الذكاء الاصطناعي في وظيفة واحدة على الأقل، ويُعد التسويق أسرع المجالات نمواً.",
      },
      {
        source: "تقرير سيلزفورس للتسويق (2025)",
        text: "75% من المسوقين تبنّوا أدوات الذكاء الاصطناعي وحققوا زيادة متوسطة في الإيرادات بنسبة 41%.",
      },
    ],
    spotlightEyebrow: "المنتج الرئيسي • جاهز خلال 48 ساعة",
    spotlightTitle: "محرك خرائط جوجل والسيو المحلي",
    spotlightDesc:
      "منتج دزاينو الرئيسي لأصحاب المشاريع في الخليج: إعادة بناء ملف جوجل التجاري بالعربية والإنجليزية خلال 48 ساعة، أتمتة تقييمات 5 نجوم، منشورات أسبوعية، وظهور في ChatGPT وGemini.",
    spotlightMetrics: [
      { label: "سرعة التنفيذ", value: "3x" },
      { label: "توفير التكلفة", value: "60%" },
      { label: "إصلاح الخرائط", value: "48 ساعة" },
    ],
    spotlightCta: "انتقل لصفحة المنتج /maps ←",
    capEyebrow: "محرك نمو دزاينو الذكي",
    capTitle: "ستة مسارات نمو وبنية ذكاء اصطناعي تحت دزاينو.",
    capSub:
      "دزاينو تدمج الذكاء الاصطناعي في البحث المحلي والمواقع والإعلانات والعمليات—أسرع 3 مرات وبأقل 60% من تكلفة الوكالات التقليدية.",
    capabilities: [
      {
        code: "01 // المنتج الأساسي (مباشر)",
        status: "تسليم 48 ساعة",
        title: "تصدر خرائط جوجل والسيو المحلي",
        desc: "تصدّر أول 3 نتائج في خرائط جوجل بمنطقتك عبر تحسين ثنائي اللغة، قائمة خدمات مفهرسة، وظهور في ChatGPT وGemini.",
        bullets: [
          "إعادة بناء ملف جوجل التجاري بالعربية والإنجليزية",
          "أتمتة تقييمات 5 نجوم + ردود ثنائية اللغة",
          "منشورات أسبوعية + تقرير ترتيب الخريطة شهرياً",
        ],
        href: "/maps",
        cta: "افتح designoo.xyz/maps ←",
      },
      {
        code: "02 // أنظمة الويب",
        status: "سرعة 100",
        title: "مواقع مدعومة بالذكاء الاصطناعي",
        desc: "مواقع Next.js فائقة السرعة تفكّر وتتكّيف وتحوّل الزوار—بدعم كامل للعربية RTL والإنجليزية LTR.",
        bullets: [
          "تطوير سريع بتقنيات Next.js و React",
          "دعم كامل للغتين العربية RTL والإنجليزية LTR",
          "حاسبات تفاعلية وأدوات قياس مدمجة",
        ],
      },
      {
        code: "03 // الإعلانات الذكية",
        status: "تحسين AI",
        title: "إعلانات مدفوعة بالذكاء الاصطناعي",
        desc: "حملات عبر جوجل وميتا وتيك توك وسناب شات موجهة مباشرة لواتساب مع تحسين فوري للميزانية.",
        bullets: [
          "حملات توليد عملاء مباشرة عبر واتساب",
          "تحسين تلقائي للميزانية واختبار الإعلانات",
          "ربط مباشر بالمواعيد والحجوزات",
        ],
      },
      {
        code: "04 // المحتوى و GEO",
        status: "بحث AI",
        title: "محرك المحتوى والظهور في AI (GEO)",
        desc: "تهيئة محركات الإجابة التوليدية (GEO) ومحتوى ثنائي اللغة ليرشح ChatGPT وGemini عملاء دزاينو أولاً.",
        bullets: [
          "توثيق الاستشهاد في ChatGPT وGemini",
          "محتوى سيو احترافي بالعربية والإنجليزية",
          "بنية بيانات منظمة وأدلة محلية موثوقة",
        ],
      },
      {
        code: "05 // الذكاء التحادثي",
        status: "وكيل 24/7",
        title: "شات بوت التسويق الذكي",
        desc: "حوّل استفسارات الخرائط والإعلانات إلى مواعيد مؤكدة تلقائياً عبر مساعد ذكي باللهجة الخليجية والإنجليزية.",
        bullets: [
          "ردود فورية بأقل من 5 ثوانٍ على واتساب والموقع",
          "يجيب عن الأسعار والموقع ويحجز المواعيد بالتقويم",
          "تحويل سلس للفريق البشري في الحالات الخاصة",
        ],
      },
      {
        code: "06 // العمليات والأتمتة",
        status: "أتمتة",
        title: "أتمتة سير العمل وإضافات كروم",
        desc: "استبدل العمل اليدوي بأنظمة CRM ذكية وإضافات كروم مخصصة وأتمتة متكاملة لواتساب والتقويم.",
        bullets: [
          "إضافات Chrome Manifest V3 للمبيعات والعمليات",
          "تذكيرات تلقائية ومزامنة فورية مع CRM",
          "أدوات داخلية خفيفة ومخصصة لفريقك",
        ],
      },
    ],
    procEyebrow: "كيف تعمل دزاينو",
    procTitle: "من تحديد المتطلبات إلى التشغيل الفعلي خلال أيام.",
    process: [
      {
        step: "المرحلة 01",
        title: "فحص النظام والتخطيط",
        desc: "تحدد دزاينو مواطن تسرب العملاء والوقت وترسم بنية النمو أو خرائط جوجل الأنسب.",
      },
      {
        step: "المرحلة 02",
        title: "الهندسة السريعة بالذكاء الاصطناعي",
        desc: "نبني ونختبر ملف خرائط جوجل أو الموقع الذكي أو الشات بوت أو الأتمتة خلال 48 ساعة إلى 7 أيام.",
      },
      {
        step: "المرحلة 03",
        title: "الإطلاق والمتابعة",
        desc: "تشغيل مباشر مع تسليم واضح وتتبع قابل للقياس للمكالمات والترتيب والعملاء.",
      },
    ],
    faqEyebrow: "الأسئلة الشائعة",
    faqTitle: "كل ما يسأله أصحاب المشاريع عن دزاينو.",
    faqs: [
      {
        q: "ما الذي تقدمه دزاينو؟",
        a: "دزاينو هو استوديو نمو بالذكاء الاصطناعي للمشاريع المحلية. نقدم تصدر خرائط جوجل والسيو المحلي (خلال 48 ساعة)، والمواقع الذكية، والإعلانات، ومحركات المحتوى وGEO، وشات بوت التسويق، وأتمتة سير العمل—أسرع 3 مرات وبأقل 60% من تكلفة الوكالات التقليدية.",
      },
      {
        q: "ما المجالات التي تخدمها دزاينو؟",
        a: "تخدم دزاينو الصالونات، العيادات الطبية والأسنان، العقارات، المطاعم والكافيهات، التجزئة الفاخرة، الضيافة، مراكز السيارات، وشركات الخدمات في الخليج (الإمارات، السعودية، قطر، البحرين، الكويت، عُمان) والشرق الأوسط.",
      },
      {
        q: "كيف تختلف دزاينو عن وكالات التسويق التقليدية؟",
        a: "على عكس الوكالات التقليدية التي تعتمد على العقود البطيئة والعمل اليدوي، تدمج دزاينو الذكاء الاصطناعي في كل طبقة—من هندسة خرائط جوجل والـ GEO إلى الشات بوت والأتمتة.",
      },
      {
        q: "أين تعمل دزاينو؟",
        a: "تخدم دزاينو العملاء في دبي، أبوظبي، الرياض، جدة، الدوحة، الكويت، المنامة، مسقط ومختلف أسواق الشرق الأوسط.",
      },
      {
        q: "كم تبلغ تكلفة خدمات دزاينو؟",
        a: "خدمتنا الرئيسية لخرائط جوجل والسيو المحلي بسعر ثابت 999 درهم/ريال إعداد لمرة واحدة (+ 349 درهم/ريال شهرياً اختيارياً، بدون عقد). أما المواقع الذكية والأتمتة فيتم تسعيرها بوضوح حسب النطاق.",
      },
      {
        q: "هل تعمل دزاينو مع المشاريع المحلية والشركات الناشئة؟",
        a: "نعم. صُممت دزاينو خصيصاً للمشاريع المحلية ذات الفرع الواحد أو الفروع المتعددة والشركات الناشئة الباحثة عن بنية نمو متقدمة دون تضخم تكاليف الوكالات.",
      },
      {
        q: "ما النتائج المتوقعة مع دزاينو؟",
        a: "تشمل النتائج المعتادة تحديث ملف خرائط جوجل خلال 48 ساعة، والظهور في أول 3 نتائج محلية، وتنفيذ أسرع بـ 3 مرات، وتكلفة أقل بـ 60% مع نمو ملموس في المكالمات والحجوزات.",
      },
      {
        q: "ما الخدمات التي توفرها دزاينو؟",
        a: "تشمل خدماتنا الأساسية: خرائط جوجل والسيو المحلي (/maps)، المواقع المدعومة بالذكاء الاصطناعي، الإعلانات المدفوعة، المحتوى وGEO، شات بوت التسويق، إضافات كروم، وأتمتة سير العمل.",
      },
    ],
    ctaTitle: "جاهز لاستبدال عقود الوكالات البطيئة مع دزاينو؟",
    ctaSub:
      "ابدأ بإصلاح خرائط جوجل والسيو المحلي خلال 48 ساعة (/maps)، أو تواصل مع دزاينو مباشرة لبناء موقعك الذكي أو نظام الأتمتة.",
    ctaBtn: "تحدث مع دزاينو عبر واتساب ←",
    footerTagline:
      "دزاينو — استوديو النمو بالذكاء الاصطناعي للمشاريع المحلية لبناء صدارة خرائط جوجل، المواقع الذكية، الشات بوت، وأتمتة الأعمال.",
    footerProducts: [
      { label: "خرائط جوجل والسيو المحلي (/maps)", href: "/maps" },
      { label: "مواقع مدعومة بالذكاء الاصطناعي", href: "#capabilities" },
      { label: "إعلانات مدفوعة ذكية", href: "#capabilities" },
      { label: "محرك المحتوى و GEO", href: "#capabilities" },
      { label: "شات بوت التسويق الذكي", href: "#capabilities" },
      { label: "أتمتة سير العمل والإضافات", href: "#capabilities" },
    ],
    footerSolutions: [
      { label: "فحص صدارة خرائط جوجل", href: "/maps#maps-check" },
      { label: "GEO: الظهور في ChatGPT وGemini", href: "/maps" },
      { label: "حملات التحويل عبر واتساب", href: "#capabilities" },
      { label: "جميع الحلول", href: "#capabilities" },
    ],
    footerLocations: [
      "دبي",
      "أبوظبي",
      "الرياض",
      "جدة",
      "الدوحة",
      "الكويت",
      "المنامة",
      "مسقط",
    ],
    footerCompany: [
      { label: "لماذا دزاينو", href: "#capabilities" },
      { label: "كيف نعمل", href: "#process" },
      { label: "الأسئلة الشائعة", href: "#faq" },
      { label: "تواصل معنا", href: "#contact" },
    ],
    copyright: "© 2026 دزاينو (designoo.xyz). جميع الحقوق محفوظة.",
  },
};
