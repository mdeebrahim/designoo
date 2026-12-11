"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  ChevronDown,
  Clock,
  MapPin,
  Phone,
  Sparkles,
  X,
} from "lucide-react";
import type { Lang } from "@/data/i18n";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";

interface SavedCheck {
  id: string;
  businessName: string;
  mapsLink: string;
  whatsapp: string;
  city: string;
  businessType: string;
  submittedAt: string;
}

const CITIES = ["Dubai", "Riyadh", "Abu Dhabi", "Jeddah", "Doha", "Other"];
const TYPES = ["Salon", "Real Estate", "Clinic", "Restaurant", "Other"];

const COPY = {
  en: {
    pageTitle: "Designoo Maps — Be Found First on Google Maps",
    navMaps: "Maps Service",
    navPricing: "Pricing",
    navCta: "Free Maps Check ↗",
    heroBadge: "The Future of Visibility",
    heroH1a: "Digital Agencies",
    heroH1b: "Are Dead. ",
    heroH1c: "We Are",
    heroH1d: "Not One.",
    heroSub:
      "Designoo Maps is not an agency. We are a visibility studio for one thing: Google Maps / Local SEO. We engineer your business to be found first on Maps in 48 hours, in Arabic + English. No meetings. No retainers.",
    heroAr: "لسنا وكالة تسويق. نحن استوديو ظهور.",
    heroCta1: "Get Free Maps Check",
    heroCta2: "See Maps Service",
    heroMeta: "designoo.xyz  ·  Dubai + Riyadh first",
    asideEyebrow: "Style & Focus",
    asideTitle: "Google Maps & Local AI Search Dominance",
    asideDesc:
      "Big type, sharp contrast, zero agency fluff. Built specifically for salons, clinics, restaurants, and local services in the GCC.",
    asideLink: "Explore all Designoo AI solutions",
    asideFootTitle: "Be found first.",
    asideFootSub: "Maps is the work. Start below.",
    stats: [
      ["48 Hours", "to fix Maps"],
      ["Top 3", "on Maps"],
      ["AED 999", "Setup"],
      ["عربي + EN", "Arabic + English"],
    ],
    pillStart: "Start here · The working service",
    pillSub: "Local SEO, done-for-you",
    secTitle1: "Designoo Maps —",
    secTitle2: "Be Found First",
    secTitle3: "on Google Maps",
    secSide: "Local SEO, but done-for-you. Not a report. Not an audit PDF.",
    secSideBold: "We fix it.",
    secSideAr: "نصلح ظهورك على خرائط قوقل.",
    whatTitle: "What you get",
    whatList: [
      "Google Business Profile fix + categories + services",
      "Arabic + English description + Maps posts",
      "Photos + cover optimized for Maps",
      "Reviews setup + reply templates for Maps",
      "Maps ranking keywords for your area + service",
      "WhatsApp button + booking link on Maps profile",
    ],
    beforeTag: "Before",
    beforeTitle: "Not found.",
    beforeList: [
      "Not found",
      "Wrong category",
      "No reviews",
      "No WhatsApp button on Maps",
    ],
    afterTag: "After · 48 hours",
    afterTitle1: "Top 3",
    afterTitle2: "in Maps.",
    afterList: [
      "Top 3 in Maps",
      "Correct category",
      "Reviews flowing",
      "WhatsApp button on Maps",
    ],
    violetTitle: "Your customer searches. You show up on Maps.",
    violetCta: "Check my Maps →",
    howTitle: "How it works",
    howSteps: [
      [
        "1",
        "Free Maps Check",
        "Send your Maps link on WhatsApp. We check what is wrong and what is missing.",
      ],
      [
        "2",
        "We fix in 48 hours",
        "Profile, categories, photos, Arabic + English copy, reviews setup, WhatsApp button on Maps profile.",
      ],
      [
        "3",
        "You get found on Maps",
        "You show up in your area on Google Maps, with the right category, photos, reviews and Maps profile.",
      ],
    ],
    priceTag: "Maps pricing · Fixed, no surprise",
    priceNum: "AED 999",
    pricePeriod: "one-time setup",
    priceMonthly: "+ AED 349",
    priceMonthlySub: "/ month care",
    priceMonthlyDesc: "Maps posts, reviews, ranking.",
    priceBullets: [
      "No contract, cancel anytime",
      "Pay via Payoneer / bank",
      "Arabic + English included",
    ],
    priceCta: "Start with Free Maps Check",
    priceNote: "Setup done in 48 hours after we receive your details.",
    formTitle: "Free Maps Check",
    formSub: "We check your Maps presence and reply on WhatsApp.",
    formBadge: "24 hrs · Free",
    lblBiz: "Business Name *",
    phBiz: "e.g. Noor Beauty Salon",
    lblLink: "Google Maps Link *",
    phLink: "Paste your Google Maps link",
    lblWa: "WhatsApp Number *",
    phWa: "+971 50 000 0000",
    lblCity: "City",
    lblType: "Business Type",
    formErr: "Add your business name, Google Maps link and WhatsApp number.",
    formOk: "Saved & opened WhatsApp! We will send your Maps Check within 24 hours.",
    formBtn: "Get My Free Maps Check",
    formNote: "Opens WhatsApp with your details ready & saves locally. No spam.",
    savedTitle: "Saved checks · Owner list",
    savedEmpty: "No checks yet.",
    whyTitle: "Why not an agency?",
    tableHead: ["", "Traditional Agency", "Designoo"],
    tableRows: [
      ["Price", "$5,000 website", "AED 999, fixed price"],
      ["Ongoing cost", "Monthly retainer", "AED 349/mo Maps care, optional"],
      ["How customers find you", "Website + ads", "Google Maps first"],
      ["Speed", "30 days", "48 hours"],
    ],
    sumTag: "Pricing summary",
    sumTitle1: "One price.",
    sumTitle2: "No retainer trap.",
    sumDesc:
      "AED 999 setup. AED 349/month Maps care if you want Maps posts, reviews and ranking handled. No contract. Cancel anytime. Pay via Payoneer / bank.",
    sumBoxTitle: "Still deciding?",
    sumBoxSub: "The check is free. See what is broken first.",
    sumBoxBtn: "Free Maps Check",
    faqTitle: "Questions",
    faqs: [
      {
        q: "Is Designoo an agency?",
        a: "No. We are a visibility studio for Google Maps / Local SEO only. No retainers, no account managers, no 30-day decks. We fix your Maps profile, you get found.",
      },
      {
        q: "How fast is it?",
        a: "48 hours for the Maps setup. Your Free Maps Check arrives on WhatsApp within 24 hours.",
      },
      {
        q: "Do I need a website?",
        a: "No. Maps is enough to start. People search, find you on Maps, and reach you from your Maps profile.",
      },
      {
        q: "How do I pay from UAE / Saudi?",
        a: "Payoneer or bank transfer. AED / SAR 999 one-time setup, then AED / SAR 349/month for Maps care if you want it. No contract. Cancel anytime.",
      },
    ],
    footTitle: "Designoo Maps",
    footSub: "We engineer your business to be found first on Maps.",
    footAr: "لسنا وكالة تسويق. نحن استوديو ظهور.",
    footAll: "All AI Solutions",
  },
  ar: {
    pageTitle: "دزاينو مابس — تصدّر النتائج الأولى على خرائط جوجل",
    navMaps: "خدمة الخرائط",
    navPricing: "الأسعار",
    navCta: "فحص مجاني ↗",
    heroBadge: "مستقبل الظهور المحلي",
    heroH1a: "الوكالات التقليدية",
    heroH1b: "انتهت. ",
    heroH1c: "ونحن",
    heroH1d: "لسنا وكالة.",
    heroSub:
      "دزاينو مابس ليست وكالة تسويق. نحن استوديو متخصص في شيء واحد: خرائط جوجل والسيو المحلي. نُهيئ نشاطك ليظهر أولاً خلال 48 ساعة بالعربية والإنجليزية. بلا اجتماعات. بلا التزامات.",
    heroAr: "لسنا وكالة تسويق. نحن استوديو ظهور.",
    heroCta1: "احصل على فحص مجاني",
    heroCta2: "شاهد خدمة الخرائط",
    heroMeta: "designoo.xyz  ·  دبي + الرياض أولاً",
    asideEyebrow: "الأسلوب والتركيز",
    asideTitle: "تصدر خرائط جوجل والبحث المحلي",
    asideDesc:
      "تباين حاد، وضوح مباشر، وبلا تعقيد الوكالات. مصمم للصالونات، العيادات، المطاعم، والخدمات المحلية في الخليج.",
    asideLink: "استكشف جميع حلول دزاينو",
    asideFootTitle: "كن الخيار الأول.",
    asideFootSub: "الخرائط هي الأساس. ابدأ من هنا.",
    stats: [
      ["48 ساعة", "لإصلاح الخرائط"],
      ["أول 3", "في الخرائط"],
      ["999 د.إ/ر.س", "إعداد لمرة واحدة"],
      ["عربي + EN", "باللغتين معاً"],
    ],
    pillStart: "ابدأ هنا · الخدمة الجاهزة",
    pillSub: "سيو محلي منفذ بالكامل",
    secTitle1: "دزاينو مابس —",
    secTitle2: "تصدّر النتائج الأولى",
    secTitle3: "على خرائط جوجل",
    secSide: "سيو محلي جاهز بالكامل. ليس مجرد تقرير. وليس ملف PDF.",
    secSideBold: "نحن نصلحه.",
    secSideAr: "نصلح ظهورك على خرائط قوقل.",
    whatTitle: "ما الذي تحصل عليه",
    whatList: [
      "إصلاح ملف جوجل التجاري + الفئات + قائمة الخدمات",
      "وصف احترافي بالعربية والإنجليزية + منشورات الخرائط",
      "تحسين الصور والغلاف لخرائط جوجل",
      "تجهيز نظام التقييمات + قوالب الردود",
      "كلمات مفتاحية للترتيب في منطقتك ومجالك",
      "زر واتساب + رابط الحجز المباشر في الخريطة",
    ],
    beforeTag: "قبل",
    beforeTitle: "غير ظاهر.",
    beforeList: [
      "غير ظاهر بالنتائج",
      "فئة نشاط خاطئة",
      "لا توجد تقييمات حديثة",
      "لا يوجد زر واتساب بالخريطة",
    ],
    afterTag: "بعد · 48 ساعة",
    afterTitle1: "أول 3",
    afterTitle2: "بالخرائط.",
    afterList: [
      "ضمن أول 3 نتائج",
      "الفئة الصحيحة 100%",
      "تدفق مستمر للتقييمات",
      "زر واتساب مباشر بالخريطة",
    ],
    violetTitle: "عميلك يبحث. وأنت تظهر أولاً على الخرائط.",
    violetCta: "افحص خريطتي ←",
    howTitle: "كيف يعمل النظام",
    howSteps: [
      [
        "1",
        "فحص مجاني للخرائط",
        "أرسل رابط خريطتك عبر واتساب. نفحص الأخطاء والنواقص الحالية.",
      ],
      [
        "2",
        "نصلح كل شيء خلال 48 ساعة",
        "الملف، الفئات، الصور، المحتوى العربي والإنجليزي، التقييمات، وزر واتساب.",
      ],
      [
        "3",
        "تتصدر في منطقتك",
        "تظهر لعملائك القريبين على خرائط جوجل بالفئة الصحيحة والصور والتقييمات.",
      ],
    ],
    priceTag: "الأسعار · ثابتة بدون مفاجآت",
    priceNum: "999 درهم / ريال",
    pricePeriod: "إعداد لمرة واحدة",
    priceMonthly: "+ 349",
    priceMonthlySub: "/ شهرياً للعناية",
    priceMonthlyDesc: "منشورات الخرائط، التقييمات، والترتيب.",
    priceBullets: [
      "بدون عقود، إلغاء بأي وقت",
      "الدفع عبر Payoneer أو تحويل بنكي",
      "يشمل العربية والإنجليزية",
    ],
    priceCta: "ابدأ بالفحص المجاني",
    priceNote: "يتم الإعداد خلال 48 ساعة بعد استلام بياناتك.",
    formTitle: "فحص مجاني للخرائط",
    formSub: "نفحص حضورك على الخرائط ونرد عليك عبر واتساب.",
    formBadge: "24 ساعة · مجاني",
    lblBiz: "اسم النشاط التجاري *",
    phBiz: "مثال: صالون نور للتجميل",
    lblLink: "رابط خرائط جوجل *",
    phLink: "الصق رابط نشاطك على خرائط جوجل",
    lblWa: "رقم واتساب *",
    phWa: "+971 50 000 0000",
    lblCity: "المدينة",
    lblType: "مجال النشاط",
    formErr: "أدخل اسم النشاط، رابط خرائط جوجل، ورقم الواتساب.",
    formOk: "تم الحفظ وفتح واتساب! سنرسل لك فحص الخرائط خلال 24 ساعة.",
    formBtn: "احصل على فحص الخرائط المجاني",
    formNote: "يفتح واتساب برسالتك الجاهزة ويحفظ الطلب محلياً. بلا إزعاج.",
    savedTitle: "الطلبات المحفوظة · قائمة المالك",
    savedEmpty: "لا توجد طلبات بعد.",
    whyTitle: "لماذا نحن ولسنا وكالة؟",
    tableHead: ["", "الوكالة التقليدية", "دزاينو"],
    tableRows: [
      ["التكلفة", "موقع بـ $5,000", "999 درهم/ريال سعر ثابت"],
      ["التكلفة الشهرية", "عقد شهري ملزم", "349/شهر للعناية، اختياري"],
      ["كيف يجدك العملاء", "موقع + إعلانات", "خرائط جوجل أولاً"],
      ["السرعة", "30 يوماً", "48 ساعة"],
    ],
    sumTag: "ملخص الأسعار",
    sumTitle1: "سعر واحد.",
    sumTitle2: "بلا فخ العقود.",
    sumDesc:
      "999 إعداد لمرة واحدة. و349 شهرياً للعناية إذا رغبت بإدارة المنشورات والتقييمات والترتيب. بلا عقد. إلغاء في أي وقت.",
    sumBoxTitle: "ما زلت تفكر؟",
    sumBoxSub: "الفحص مجاني. اكتشف ما ينقص ملفك أولاً.",
    sumBoxBtn: "فحص مجاني",
    faqTitle: "الأسئلة الشائعة",
    faqs: [
      {
        q: "هل دزاينو وكالة تسويق؟",
        a: "لا. نحن استوديو متخصص في خرائط جوجل والسيو المحلي فقط. بلا عقود طويلة أو اجتماعات. نصلح ملفك لتظهر أولاً.",
      },
      {
        q: "ما مدى سرعة التنفيذ؟",
        a: "48 ساعة لإعداد الخرائط بالكامل. ويصلك الفحص المجاني عبر واتساب خلال 24 ساعة.",
      },
      {
        q: "هل أحتاج إلى موقع إلكتروني؟",
        a: "لا. خرائط جوجل كافية للبداية. يبحث العميل، يجدك على الخريطة، ويتواصل معك مباشرة.",
      },
      {
        q: "كيف أدفع من الإمارات أو السعودية؟",
        a: "عبر Payoneer أو تحويل بنكي. 999 درهم/ريال لمرة واحدة، و349 شهرياً اختيارية.",
      },
    ],
    footTitle: "دزاينو مابس",
    footSub: "نُهيئ نشاطك ليظهر أولاً على خرائط جوجل.",
    footAr: "لسنا وكالة تسويق. نحن استوديو ظهور.",
    footAll: "جميع حلول الذكاء الاصطناعي",
  },
} as const;

export function DesignooLanding() {
  const [lang, setLang] = useState<Lang>("en");
  const [businessName, setBusinessName] = useState("");
  const [mapsLink, setMapsLink] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [city, setCity] = useState("Dubai");
  const [businessType, setBusinessType] = useState("Salon");
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState(false);
  const [records, setRecords] = useState<SavedCheck[]>([]);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const t = COPY[lang];

  useEffect(() => {
    const urlLang = new URLSearchParams(window.location.search).get("lang");
    const savedLang = window.localStorage.getItem("designoo_lang");
    if (urlLang === "ar" || savedLang === "ar") {
      setLang("ar");
    }
    try {
      const raw = window.localStorage.getItem("designoo_maps_checks");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setRecords(parsed);
      }
    } catch {
      // ignore invalid storage
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = COPY[lang].pageTitle;
    window.localStorage.setItem("designoo_lang", lang);
  }, [lang]);

  function persistRecords(next: SavedCheck[]) {
    setRecords(next);
    try {
      window.localStorage.setItem("designoo_maps_checks", JSON.stringify(next));
    } catch {
      // ignore quota errors
    }
  }

  function submitCheck(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(false);

    if (!businessName.trim() || !mapsLink.trim() || !whatsapp.trim()) {
      setFormError(t.formErr);
      return;
    }

    const entry: SavedCheck = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      businessName: businessName.trim(),
      mapsLink: mapsLink.trim(),
      whatsapp: whatsapp.trim(),
      city,
      businessType,
      submittedAt: new Date().toISOString(),
    };

    persistRecords([entry, ...records]);
    setFormSuccess(true);

    const waMsg =
      lang === "ar"
        ? `مرحباً دزاينو! أطلب فحص الخرائط المجاني:\n• النشاط: ${entry.businessName}\n• المدينة: ${entry.city}\n• المجال: ${entry.businessType}\n• رقمي: ${entry.whatsapp}\n• رابط الخريطة: ${entry.mapsLink}`
        : `Hi Designoo! I'd like my Free Google Maps Check:\n• Business: ${entry.businessName}\n• City: ${entry.city}\n• Type: ${entry.businessType}\n• WhatsApp: ${entry.whatsapp}\n• Maps Link: ${entry.mapsLink}`;

    window.open(buildWhatsAppUrl(waMsg), "_blank", "noopener,noreferrer");

    setBusinessName("");
    setMapsLink("");
    setWhatsapp("");
    setCity("Dubai");
    setBusinessType("Salon");
  }

  function deleteCheck(id: string) {
    persistRecords(records.filter((r) => r.id !== id));
  }

  return (
    <div className="maps-root">
      {/* NAV */}
      <header className="maps-nav">
        <div className="maps-container maps-nav-inner">
          <Link href="/" className="maps-brand maps-display">
            <img
              src="/designoo-logo.png"
              alt="Designoo"
              style={{
                height: "54px",
                width: "185px",
                objectFit: "cover",
                objectPosition: "center",
                filter: "brightness(0)",
                display: "block",
              }}
            />
          </Link>

          <nav className="maps-nav-links" aria-label="Maps navigation">
            <a href="#maps">{t.navMaps}</a>
            <a href="#pricing">{t.navPricing}</a>
            <Link href="/">{t.footAll}</Link>
          </nav>

          <div className="maps-nav-actions">
            <button
              type="button"
              className="maps-lang-btn"
              onClick={() => setLang(lang === "en" ? "ar" : "en")}
            >
              {lang === "en" ? "العربية" : "English"}
            </button>
            <a href="#maps-check" className="maps-cta-pill">
              {t.navCta}
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* DARK HERO */}
        <section className="maps-dark-hero">
          <div className="maps-container maps-hero-grid">
            <div>
              <div className="maps-hero-badge">
                <Sparkles size={14} style={{ color: "var(--accent)" }} />
                <span>{t.heroBadge}</span>
              </div>

              <h1 className="maps-hero-title maps-display">
                {t.heroH1a}
                <br />
                {t.heroH1b}
                <span style={{ color: "var(--accent)" }}>
                  {t.heroH1c}
                  <br />
                  {t.heroH1d}
                </span>
              </h1>

              <p className="maps-hero-sub">{t.heroSub}</p>
              <p className="maps-hero-ar">{t.heroAr}</p>

              <div className="maps-hero-btns">
                <a href="#maps-check" className="maps-btn-accent">
                  <span>{t.heroCta1}</span>
                  <ArrowRight size={18} />
                </a>
                <a href="#maps" className="maps-btn-outline-dark">
                  {t.heroCta2}
                </a>
              </div>

              <p style={{ marginTop: "16px", fontSize: "14px", color: "rgba(255,255,255,0.6)" }}>
                {t.heroMeta}
              </p>
            </div>

            <aside className="maps-aside-card">
              <p
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#71717a",
                }}
              >
                {t.asideEyebrow}
              </p>
              <p
                className="maps-display"
                style={{
                  marginTop: "12px",
                  fontWeight: 900,
                  fontSize: "24px",
                  lineHeight: 1.15,
                  letterSpacing: "-0.02em",
                }}
              >
                {t.asideTitle}
              </p>
              <p
                style={{
                  marginTop: "12px",
                  fontSize: "14px",
                  lineHeight: 1.6,
                  color: "#52525b",
                }}
              >
                {t.asideDesc}
              </p>
              <Link
                href="/"
                style={{
                  marginTop: "16px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  fontWeight: 700,
                  color: "var(--violet)",
                  textDecoration: "none",
                }}
              >
                <span>{t.asideLink}</span>
                <ArrowUpRight size={17} />
              </Link>
              <div
                style={{
                  marginTop: "20px",
                  paddingTop: "20px",
                  borderTop: "1px solid #e4e4e7",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <span
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "999px",
                    background: "var(--accent)",
                    display: "grid",
                    placeItems: "center",
                    flexShrink: 0,
                  }}
                >
                  <MapPin size={22} />
                </span>
                <div>
                  <p style={{ fontWeight: 700, lineHeight: 1.2 }}>{t.asideFootTitle}</p>
                  <p style={{ fontSize: "14px", color: "#71717a" }}>{t.asideFootSub}</p>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* ACID-LIME STATS STRIP */}
        <section className="maps-stats-strip">
          <div className="maps-container maps-stats-grid" style={{ padding: 0 }}>
            {t.stats.map(([num, label]) => (
              <div key={label} className="maps-stat-cell">
                <p className="maps-big-number maps-display">{num}</p>
                <p style={{ fontWeight: 700, marginTop: "6px" }}>{label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* MAIN MAPS SECTION */}
        <section id="maps" className="maps-section">
          <div className="maps-container">
            <div className="maps-tag-row">
              <span className="maps-pill-black">{t.pillStart}</span>
              <span className="maps-pill-white">{t.pillSub}</span>
            </div>

            <div className="maps-split-head">
              <h2 className="maps-section-title maps-display">
                {t.secTitle1}
                <br />
                {t.secTitle2}
                <br />
                {t.secTitle3}
              </h2>
              <p style={{ fontSize: "18px", lineHeight: 1.6, color: "#52525b" }}>
                {t.secSide}{" "}
                <strong style={{ color: "var(--ink)" }}>{t.secSideBold}</strong>
                <br />
                <span style={{ fontWeight: 700, color: "var(--ink)" }}>
                  {t.secSideAr}
                </span>
              </p>
            </div>

            {/* WHAT YOU GET + BEFORE/AFTER */}
            <div className="maps-what-grid">
              <div className="maps-brutal-card">
                <p className="maps-display" style={{ fontWeight: 900, fontSize: "22px" }}>
                  {t.whatTitle}
                </p>
                <ul
                  style={{
                    marginTop: "20px",
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                  }}
                >
                  {t.whatList.map((item) => (
                    <li
                      key={item}
                      style={{
                        display: "flex",
                        gap: "12px",
                        fontSize: "16px",
                        lineHeight: 1.4,
                      }}
                    >
                      <span className="maps-check-circle">
                        <Check size={15} strokeWidth={3} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="maps-ba-grid">
                <div className="maps-before-card">
                  <p
                    style={{
                      fontSize: "12px",
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "#71717a",
                    }}
                  >
                    {t.beforeTag}
                  </p>
                  <p
                    className="maps-display"
                    style={{
                      fontWeight: 900,
                      fontSize: "28px",
                      marginTop: "8px",
                      lineHeight: 1,
                    }}
                  >
                    {t.beforeTitle}
                  </p>
                  <ul
                    style={{
                      marginTop: "20px",
                      listStyle: "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px",
                      fontSize: "15px",
                      fontWeight: 500,
                    }}
                  >
                    {t.beforeList.map((x) => (
                      <li key={x} style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                        <X size={18} style={{ color: "#dc2626", flexShrink: 0 }} />
                        <span>{x}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="maps-after-card">
                  <p
                    style={{
                      fontSize: "12px",
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "var(--accent)",
                    }}
                  >
                    {t.afterTag}
                  </p>
                  <p
                    className="maps-display"
                    style={{
                      fontWeight: 900,
                      fontSize: "28px",
                      marginTop: "8px",
                      lineHeight: 1.05,
                    }}
                  >
                    {t.afterTitle1}
                    <br />
                    {t.afterTitle2}
                  </p>
                  <ul
                    style={{
                      marginTop: "20px",
                      listStyle: "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px",
                      fontSize: "15px",
                      fontWeight: 500,
                    }}
                  >
                    {t.afterList.map((x) => (
                      <li key={x} style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                        <BadgeCheck size={18} style={{ color: "var(--accent)", flexShrink: 0 }} />
                        <span>{x}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="maps-violet-banner">
                  <p
                    className="maps-display"
                    style={{ fontWeight: 900, fontSize: "20px", lineHeight: 1.2 }}
                  >
                    {t.violetTitle}
                  </p>
                  <a
                    href="#maps-check"
                    style={{
                      background: "#ffffff",
                      color: "#000000",
                      borderRadius: "999px",
                      padding: "12px 20px",
                      fontWeight: 700,
                      textDecoration: "none",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {t.violetCta}
                  </a>
                </div>
              </div>
            </div>

            {/* HOW IT WORKS */}
            <div style={{ marginTop: "64px" }}>
              <p className="maps-display" style={{ fontWeight: 900, fontSize: "34px" }}>
                {t.howTitle}
              </p>
              <div className="maps-how-grid">
                {t.howSteps.map(([num, title, desc]) => (
                  <div key={num} className="maps-how-card">
                    <span className="maps-how-num maps-display">{num}</span>
                    <p
                      className="maps-display"
                      style={{ fontWeight: 900, fontSize: "22px", marginTop: "12px" }}
                    >
                      {title}
                    </p>
                    <p style={{ color: "#52525b", marginTop: "8px", lineHeight: 1.6 }}>
                      {desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* PRICING + FORM */}
            <div className="maps-pf-grid">
              <div id="pricing" className="maps-pricing-card">
                <p
                  style={{
                    fontSize: "12px",
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "var(--accent)",
                  }}
                >
                  {t.priceTag}
                </p>
                <p
                  className="maps-display"
                  style={{
                    fontWeight: 900,
                    fontSize: "48px",
                    lineHeight: 1,
                    marginTop: "16px",
                  }}
                >
                  {t.priceNum}
                </p>
                <p style={{ color: "rgba(255,255,255,0.7)", marginTop: "6px" }}>
                  {t.pricePeriod}
                </p>

                <p style={{ fontSize: "22px", fontWeight: 700, marginTop: "20px" }}>
                  {t.priceMonthly}{" "}
                  <span style={{ fontSize: "16px", fontWeight: 400, color: "rgba(255,255,255,0.7)" }}>
                    {t.priceMonthlySub}
                  </span>
                </p>
                <p style={{ color: "rgba(255,255,255,0.7)", marginTop: "4px" }}>
                  {t.priceMonthlyDesc}
                </p>

                <ul
                  style={{
                    marginTop: "20px",
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    fontSize: "15px",
                  }}
                >
                  {t.priceBullets.map((b) => (
                    <li key={b} style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                      <Check size={18} style={{ color: "var(--accent)", flexShrink: 0 }} />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#maps-check"
                  className="maps-btn-accent"
                  style={{ width: "100%", justifyContent: "center", marginTop: "24px" }}
                >
                  {t.priceCta}
                </a>

                <p
                  style={{
                    marginTop: "16px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "14px",
                    color: "rgba(255,255,255,0.62)",
                  }}
                >
                  <Clock size={16} />
                  <span>{t.priceNote}</span>
                </p>
              </div>

              {/* FREE MAPS CHECK FORM */}
              <div id="maps-check" className="maps-brutal-card">
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    gap: "12px",
                  }}
                >
                  <div>
                    <p
                      className="maps-display"
                      style={{ fontWeight: 900, fontSize: "28px", lineHeight: 1.15 }}
                    >
                      {t.formTitle}
                    </p>
                    <p style={{ color: "#52525b", marginTop: "4px" }}>{t.formSub}</p>
                  </div>
                  <span
                    style={{
                      flexShrink: 0,
                      background: "var(--mint)",
                      borderRadius: "999px",
                      padding: "6px 12px",
                      fontSize: "12px",
                      fontWeight: 700,
                    }}
                  >
                    {t.formBadge}
                  </span>
                </div>

                <form
                  onSubmit={submitCheck}
                  style={{
                    marginTop: "24px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                  }}
                >
                  <label style={{ display: "block" }}>
                    <span style={{ fontWeight: 700, fontSize: "14px" }}>{t.lblBiz}</span>
                    <input
                      required
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder={t.phBiz}
                      className="maps-input"
                    />
                  </label>

                  <label style={{ display: "block" }}>
                    <span style={{ fontWeight: 700, fontSize: "14px" }}>{t.lblLink}</span>
                    <input
                      required
                      type="url"
                      value={mapsLink}
                      onChange={(e) => setMapsLink(e.target.value)}
                      placeholder={t.phLink}
                      className="maps-input"
                    />
                  </label>

                  <label style={{ display: "block" }}>
                    <span style={{ fontWeight: 700, fontSize: "14px" }}>{t.lblWa}</span>
                    <input
                      required
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder={t.phWa}
                      className="maps-input"
                    />
                  </label>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                      gap: "14px",
                    }}
                  >
                    <label style={{ display: "block" }}>
                      <span style={{ fontWeight: 700, fontSize: "14px" }}>{t.lblCity}</span>
                      <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="maps-input"
                      >
                        {CITIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label style={{ display: "block" }}>
                      <span style={{ fontWeight: 700, fontSize: "14px" }}>{t.lblType}</span>
                      <select
                        value={businessType}
                        onChange={(e) => setBusinessType(e.target.value)}
                        className="maps-input"
                      >
                        {TYPES.map((tp) => (
                          <option key={tp} value={tp}>
                            {tp}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  {formError ? (
                    <p
                      role="alert"
                      style={{
                        background: "#fef2f2",
                        border: "2px solid #fecaca",
                        color: "#991b1b",
                        borderRadius: "12px",
                        padding: "12px 14px",
                        fontSize: "14px",
                        fontWeight: 600,
                      }}
                    >
                      {formError}
                    </p>
                  ) : null}

                  {formSuccess ? (
                    <p
                      role="status"
                      style={{
                        background: "var(--mint)",
                        border: "2px solid var(--ink)",
                        borderRadius: "12px",
                        padding: "12px 14px",
                        fontSize: "14px",
                        fontWeight: 700,
                      }}
                    >
                      {t.formOk}
                    </p>
                  ) : null}

                  <button type="submit" className="maps-submit-btn">
                    <span>{t.formBtn}</span>
                    <ArrowRight size={18} />
                  </button>

                  <p style={{ fontSize: "13px", color: "#71717a" }}>{t.formNote}</p>
                </form>

                {/* SAVED CHECKS LIST */}
                <div
                  style={{
                    marginTop: "28px",
                    paddingTop: "22px",
                    borderTop: "2px dashed var(--ink)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "12px",
                    }}
                  >
                    <p className="maps-display" style={{ fontWeight: 900, fontSize: "18px" }}>
                      {t.savedTitle}
                    </p>
                    <span
                      style={{
                        fontSize: "12px",
                        fontWeight: 700,
                        background: "var(--paper)",
                        border: "1px solid var(--ink)",
                        borderRadius: "999px",
                        padding: "4px 10px",
                      }}
                    >
                      {records.length}
                    </span>
                  </div>

                  {records.length === 0 ? (
                    <p style={{ marginTop: "10px", fontSize: "14px", color: "#71717a" }}>
                      {t.savedEmpty}
                    </p>
                  ) : (
                    <ul
                      style={{
                        marginTop: "14px",
                        listStyle: "none",
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px",
                      }}
                    >
                      {records.map((r) => (
                        <li
                          key={r.id}
                          style={{
                            border: "2px solid var(--ink)",
                            borderRadius: "16px",
                            padding: "14px",
                            background: "var(--paper)",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              alignItems: "flex-start",
                              justifyContent: "space-between",
                              gap: "12px",
                            }}
                          >
                            <div style={{ minWidth: 0 }}>
                              <p style={{ fontWeight: 700 }}>{r.businessName}</p>
                              <p style={{ fontSize: "13px", color: "#52525b" }}>
                                {r.businessType} · {r.city}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => deleteCheck(r.id)}
                              style={{
                                background: "none",
                                border: "none",
                                fontSize: "13px",
                                fontWeight: 700,
                                textDecoration: "underline",
                                cursor: "pointer",
                              }}
                            >
                              Remove
                            </button>
                          </div>
                          <p style={{ marginTop: "6px", fontSize: "13px" }}>
                            <strong>WhatsApp:</strong> {r.whatsapp}
                          </p>
                          <a
                            href={r.mapsLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              display: "inline-block",
                              marginTop: "4px",
                              fontSize: "13px",
                              fontWeight: 700,
                              color: "var(--violet)",
                              textDecoration: "underline",
                            }}
                          >
                            Open Maps link ↗
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WHY NOT AN AGENCY TABLE */}
        <section className="maps-section" style={{ paddingTop: "20px" }}>
          <div className="maps-container">
            <h2 className="maps-section-title maps-display">{t.whyTitle}</h2>
            <div className="maps-table-wrap">
              <table className="maps-table">
                <thead>
                  <tr>
                    <th className="maps-display" style={{ fontWeight: 900 }}>
                      {t.tableHead[0]}
                    </th>
                    <th className="maps-display" style={{ fontWeight: 900 }}>
                      {t.tableHead[1]}
                    </th>
                    <th
                      className="maps-display maps-col-accent-head"
                      style={{ fontWeight: 900 }}
                    >
                      {t.tableHead[2]}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {t.tableRows.map(([a, b, c]) => (
                    <tr key={a}>
                      <td style={{ fontWeight: 700 }}>{a}</td>
                      <td style={{ color: "#52525b" }}>{b}</td>
                      <td className="maps-col-accent-cell">{c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* DARK PRICING SUMMARY + FAQ */}
        <section className="maps-dark-faq">
          <div className="maps-container maps-faq-grid">
            <div>
              <p
                style={{
                  fontSize: "12px",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "var(--accent)",
                }}
              >
                {t.sumTag}
              </p>
              <p
                className="maps-display"
                style={{
                  fontWeight: 900,
                  fontSize: "clamp(2.2rem, 4.5vw, 3.2rem)",
                  lineHeight: 1.02,
                  marginTop: "14px",
                }}
              >
                {t.sumTitle1}
                <br />
                {t.sumTitle2}
              </p>
              <p
                style={{
                  marginTop: "18px",
                  color: "rgba(255,255,255,0.75)",
                  fontSize: "17px",
                  lineHeight: 1.6,
                }}
              >
                {t.sumDesc}
              </p>

              <div
                style={{
                  marginTop: "24px",
                  background: "rgba(255,255,255,0.09)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: "24px",
                  padding: "20px",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "12px",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <p style={{ fontWeight: 700 }}>{t.sumBoxTitle}</p>
                  <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.7)" }}>
                    {t.sumBoxSub}
                  </p>
                </div>
                <a
                  href="#maps-check"
                  className="maps-btn-accent"
                  style={{ padding: "12px 20px" }}
                >
                  {t.sumBoxBtn}
                </a>
              </div>
            </div>

            <div id="faq">
              <p className="maps-display" style={{ fontWeight: 900, fontSize: "28px" }}>
                {t.faqTitle}
              </p>
              <div style={{ marginTop: "20px" }}>
                {t.faqs.map((f, i) => {
                  const isOpen = openFaq === i;
                  return (
                    <div key={f.q} className="maps-faq-item">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : i)}
                        aria-expanded={isOpen}
                        className="maps-faq-btn"
                      >
                        <span>{f.q}</span>
                        <ChevronDown
                          size={20}
                          style={{
                            flexShrink: 0,
                            transform: isOpen ? "rotate(180deg)" : "none",
                            transition: "transform 0.2s ease",
                          }}
                        />
                      </button>
                      {isOpen ? (
                        <p
                          style={{
                            padding: "0 20px 18px",
                            color: "rgba(255,255,255,0.75)",
                            lineHeight: 1.6,
                          }}
                        >
                          {f.a}
                        </p>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="maps-footer">
        <div
          className="maps-container"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "24px",
            alignItems: "flex-end",
            justifyContent: "space-between",
          }}
        >
          <div>
            <p
              className="maps-display"
              style={{ fontWeight: 900, fontSize: "32px", lineHeight: 1 }}
            >
              {t.footTitle}
              <span className="maps-brand-dot">.</span>
            </p>
            <p style={{ marginTop: "8px", fontWeight: 600 }}>{t.footSub}</p>
            <p style={{ marginTop: "6px", fontWeight: 700 }}>{t.footAr}</p>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "24px",
              fontSize: "14px",
              fontWeight: 600,
              alignItems: "center",
            }}
          >
            <a href="#maps" style={{ color: "var(--ink)", textDecoration: "none" }}>
              {t.navMaps}
            </a>
            <a href="#pricing" style={{ color: "var(--ink)", textDecoration: "none" }}>
              {t.navPricing}
            </a>
            <a href="#faq" style={{ color: "var(--ink)", textDecoration: "none" }}>
              FAQ
            </a>
            <Link href="/" style={{ color: "var(--violet)", textDecoration: "none" }}>
              {t.footAll}
            </Link>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
              <Phone size={15} /> {SITE_CONFIG.brandDomain}
            </span>
          </div>

          <p style={{ width: "100%", fontSize: "14px", color: "#71717a" }}>
            {SITE_CONFIG.brandDomain} | Dubai + Riyadh first.
          </p>
        </div>
      </footer>
    </div>
  );
}
