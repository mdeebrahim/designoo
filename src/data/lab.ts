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
    heroSub: string;
    heroCtaPrimary: string;
    heroCtaSecondary: string;
    micro1: string;
    micro2: string;
    micro3: string;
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
    ctaTitle: string;
    ctaSub: string;
    ctaBtn: string;
    footerTagline: string;
    copyright: string;
  }
> = {
  en: {
    pageTitle: "Designoo — AI Growth & Infrastructure Lab",
    brandName: "DESIGNOO",
    brandTag: "AI GROWTH LAB",
    navProducts: "Flagship: Maps AI",
    navCapabilities: "Lab Capabilities",
    navProcess: "How We Ship",
    navContact: "Start a Build",
    navFlagshipCta: "Open /maps →",
    heroBadge: "DESIGNOO LAB • AI GROWTH & INFRASTRUCTURE",
    heroH1Prefix: "We Build Autonomous Growth Systems, ",
    heroH1Highlight: "AI Agents & Local Revenue Infrastructure.",
    heroSub:
      "Designoo is an AI Growth & Infrastructure Lab building production systems that capture demand, automate customer conversations, and scale operations—from 48-hour Google Maps + WhatsApp AI engines to custom web apps and browser automation.",
    heroCtaPrimary: "Explore Maps + WhatsApp AI (/maps) →",
    heroCtaSecondary: "View Lab Capabilities ↓",
    micro1: "Production AI Systems",
    micro2: "Bilingual AR / EN Native",
    micro3: "Rapid 48h–7d Deployment",
    spotlightEyebrow: "FLAGSHIP PRODUCT • LIVE IN 48 HOURS",
    spotlightTitle: "Google Maps & Local SEO Engine",
    spotlightDesc:
      "Our flagship front-end product for Gulf & MENA local businesses. 48-hour Arabic + English Google Business Profile overhaul, automated 5-star review velocity, weekly Maps posts, and ChatGPT/Gemini local indexing.",
    spotlightMetrics: [
      { label: "GCC Search Share", value: "96%" },
      { label: "Overhaul Time", value: "48 Hours" },
      { label: "Setup Price", value: "AED/SAR 999" },
    ],
    spotlightCta: "Launch /maps Product Page →",
    capEyebrow: "PRODUCT & LAB MENU",
    capTitle: "Focused products and custom infrastructure under one lab.",
    capSub:
      "Start with Google Maps & Local SEO Dominance on Day 1, then layer on our AI Marketing Chatbot, custom web apps, or workflow automation.",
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
        code: "02 // STANDALONE / UPSELL",
        status: "AI MODULE",
        title: "24/7 WhatsApp & Web AI Chatbot",
        desc: "Turn incoming Maps & ad inquiries into booked appointments automatically with a bilingual Khaleeji Arabic + English AI sales assistant.",
        bullets: [
          "Instant <5s replies on WhatsApp & Web 24/7",
          "Answers prices, location & books calendar slots",
          "Clean human handoff for VIP & custom inquiries",
        ],
      },
      {
        code: "03 // WEB SYSTEMS",
        status: "CUSTOM BUILD",
        title: "AI-Native Web Apps & Conversion Funnels",
        desc: "Ultra-fast Next.js web applications, multilingual booking portals, and high-converting product pages built for speed and clarity.",
        bullets: [
          "Sub-second Next.js & React App Router builds",
          "Native RTL Arabic + LTR English parity",
          "Built-in interactive calculators & lead telemetry",
        ],
      },
      {
        code: "04 // EXTENSIONS & OPS",
        status: "CUSTOM BUILD",
        title: "Chrome Extensions & Workflow Automation",
        desc: "Purpose-built Manifest V3 Chrome extensions, lead-enrichment tools, and API pipelines connecting WhatsApp, CRMs, and calendars.",
        bullets: [
          "Custom Chrome extensions for local prospecting & ops",
          "Automated reminders, follow-ups & CRM sync",
          "Private team tooling with zero bloat",
        ],
      },
    ],
    procEyebrow: "LAB EXECUTION MODEL",
    procTitle: "From architecture spec to live production in days.",
    process: [
      {
        step: "PHASE 01",
        title: "System Audit & Spec",
        desc: "We pinpoint where leads, time, or revenue are leaking and define the exact automation or web architecture.",
      },
      {
        step: "PHASE 02",
        title: "Rapid Engineering",
        desc: "We build, integrate, and stress-test your AI agent, Maps engine, or custom web/extension stack.",
      },
      {
        step: "PHASE 03",
        title: "Live Deployment & Telemetry",
        desc: "Production launch with clean handover, monitoring, and optional ongoing optimization.",
      },
    ],
    ctaTitle: "Need a local growth engine or custom AI system?",
    ctaSub:
      "Start with our flagship 48-hour Google Maps + WhatsApp AI system, or message the lab directly for a custom web, extension, or automation build.",
    ctaBtn: "Message Designoo Lab on WhatsApp →",
    footerTagline:
      "Designoo — AI Growth & Infrastructure Lab building local visibility engines, AI web systems, Chrome extensions, and workflow automation.",
    copyright: "© 2026 Designoo Lab (designoo.xyz). All rights reserved.",
  },
  ar: {
    pageTitle: "دزاينو — مختبر النمو والبنية التحتية بالذكاء الاصطناعي",
    brandName: "دزاينو DESIGNOO",
    brandTag: "مختبر النمو الذكي",
    navProducts: "المنتج الرئيسي: Maps AI",
    navCapabilities: "قدرات المختبر",
    navProcess: "منهجية التنفيذ",
    navContact: "ابدأ مشروعك",
    navFlagshipCta: "افتح /maps ←",
    heroBadge: "DESIGNOO LAB • مختبر النمو والبنية التحتية بالذكاء الاصطناعي",
    heroH1Prefix: "نبني أنظمة نمو ذاتية، ",
    heroH1Highlight: "وكلاء ذكاء اصطناعي وبنية تحويل محلية.",
    heroSub:
      "دزاينو هو مختبر تقني متخصص في بناء أنظمة الذكاء الاصطناعي والنمو—بدءاً من محرك خرائط جوجل وواتساب الجاهز خلال 48 ساعة، وصولاً إلى تطبيقات الويب الذكية وإضافات كروم وأتمتة سير العمل.",
    heroCtaPrimary: "استكشف محرك الخرائط وواتساب (/maps) ←",
    heroCtaSecondary: "تصفح قدرات المختبر ↓",
    micro1: "أنظمة ذكاء اصطناعي إنتاجية",
    micro2: "دعم أصيل للعربية والإنجليزية",
    micro3: "تنفيذ سريع خلال 48 ساعة – 7 أيام",
    spotlightEyebrow: "المنتج الرئيسي • جاهز خلال 48 ساعة",
    spotlightTitle: "محرك خرائط جوجل والسيو المحلي",
    spotlightDesc:
      "منتجنا الرئيسي لأصحاب المشاريع في الخليج: إعادة بناء ملف جوجل التجاري بالعربية والإنجليزية خلال 48 ساعة، أتمتة تقييمات 5 نجوم، منشورات أسبوعية، وظهور في ChatGPT وGemini.",
    spotlightMetrics: [
      { label: "حصة بحث جوجل", value: "96%" },
      { label: "مدة التسليم", value: "48 ساعة" },
      { label: "تكلفة الإعداد", value: "999 درهم/ريال" },
    ],
    spotlightCta: "انتقل لصفحة المنتج /maps ←",
    capEyebrow: "قائمة المنتجات والمختبر",
    capTitle: "منتجات مركزة وبنية تقنية متكاملة تحت مختبر واحد.",
    capSub:
      "ابدأ بتصدر خرائط جوجل والسيو المحلي من اليوم الأول، ثم أضف شات بوت واتساب الذكي أو تطبيقات الويب والأتمتة عند التوسع.",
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
        code: "02 // منتج مستقل / ترقية",
        status: "وحدة ذكاء اصطناعي",
        title: "شات بوت التسويق لواتساب والموقع 24/7",
        desc: "حوّل استفسارات الخرائط والإعلانات إلى مواعيد مؤكدة تلقائياً عبر مساعد ذكي باللهجة الخليجية والإنجليزية.",
        bullets: [
          "ردود فورية بأقل من 5 ثوانٍ على واتساب والموقع",
          "يجيب عن الأسعار والموقع ويحجز المواعيد بالتقويم",
          "تحويل سلس للفريق البشري في الحالات الخاصة",
        ],
      },
      {
        code: "03 // أنظمة الويب",
        status: "بناء مخصص",
        title: "تطبيقات ويب ذكية وصفحات تحويل",
        desc: "تطبيقات Next.js فائقة السرعة، بوابات حجز متعددة اللغات، وصفحات منتجات مصممة للتحويل الفوري.",
        bullets: [
          "تطوير سريع بتقنيات Next.js و React",
          "دعم كامل للغتين العربية RTL والإنجليزية LTR",
          "حاسبات تفاعلية وأدوات قياس مدمجة",
        ],
      },
      {
        code: "04 // الإضافات والأتمتة",
        status: "بناء مخصص",
        title: "إضافات كروم وأتمتة سير العمل",
        desc: "إضافات كروم مخصصة لاستخراج البيانات وتنظيم المبيعات، مع ربط برمجي بين واتساب والتقويم وأنظمة الـ CRM.",
        bullets: [
          "إضافات Chrome Manifest V3 للمبيعات والعمليات",
          "تذكيرات تلقائية ومزامنة فورية مع CRM",
          "أدوات داخلية خفيفة ومخصصة لفريقك",
        ],
      },
    ],
    procEyebrow: "منهجية المختبر",
    procTitle: "من تحديد المتطلبات إلى التشغيل الفعلي خلال أيام.",
    process: [
      {
        step: "المرحلة 01",
        title: "فحص النظام والتخطيط",
        desc: "نحدد مواطن تسرب العملاء أو الوقت ونصمم البنية التقنية الأنسب.",
      },
      {
        step: "المرحلة 02",
        title: "الهندسة السريعة",
        desc: "نبني ونختبر وكيل الذكاء الاصطناعي أو محرك الخرائط أو تطبيق الويب بدقة.",
      },
      {
        step: "المرحلة 03",
        title: "الإطلاق والمتابعة",
        desc: "تشغيل مباشر مع تسليم واضح ومراقبة مستمرة للأداء.",
      },
    ],
    ctaTitle: "تحتاج محرك نمو محلي أو نظام ذكاء اصطناعي مخصص؟",
    ctaSub:
      "ابدأ بمحرك خرائط جوجل وواتساب الجاهز خلال 48 ساعة، أو تواصل مع المختبر مباشرة لبناء تطبيق ويب أو إضافة كروم أو نظام أتمتة.",
    ctaBtn: "تواصل مع مختبر دزاينو عبر واتساب ←",
    footerTagline:
      "دزاينو — مختبر النمو والبنية التحتية بالذكاء الاصطناعي لبناء أنظمة الظهور المحلي، تطبيقات الويب، إضافات كروم، وأتمتة الأعمال.",
    copyright: "© 2026 مختبر دزاينو (designoo.xyz). جميع الحقوق محفوظة.",
  },
};
