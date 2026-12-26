"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  ChevronDown,
  MessageCircle,
  Play,
  X,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";

type ServicePillar = {
  num: string;
  title: string;
  subtitle: string;
  items: string[];
  image: string;
};

const SERVICE_PILLARS: ServicePillar[] = [
  {
    num: "01",
    title: "Umrah Package Advertising Creatives",
    subtitle:
      "Turn Your Umrah Packages Into Compelling Advertisements. We create premium, offer-focused advertising creatives that help Hajj & Umrah agencies showcase their packages, highlight key benefits and attract potential pilgrims.",
    items: [
      "Umrah package advertisement designs",
      "Hotel, flight and accommodation highlights",
      "Price and departure date promotions",
      "Early booking and special offer ads",
      "Facebook & Instagram ad creatives",
      "Multiple creative variations for campaigns",
    ],
    image: "/assets/hajj-makkah-hero.jpg",
  },
  {
    num: "02",
    title: "Video & Reels Production",
    subtitle: "Professional short-form videos that showcase your packages, hotels and travel experiences.",
    items: [
      "Umrah & Hajj promotional reels",
      "Makkah & Madinah hotel showcases",
      "Package promotion videos",
      "Customer testimonial editing",
      "Ramadan and Hajj campaign videos",
      "Short-form video advertisements",
    ],
    image: "/assets/umrah-reel-story.jpg",
  },
  {
    num: "03",
    title: "Package & Promotional Design",
    subtitle: "Present your travel packages with clarity and professionalism.",
    items: [
      "Hajj & Umrah package posters",
      "Hotel and accommodation showcases",
      "WhatsApp promotional flyers",
      "Package comparison graphics",
      "Digital brochures and catalogues",
      "Instagram carousels",
    ],
    image: "/assets/hajj-creative-posters.jpg",
  },
  {
    num: "04",
    title: "Brand Identity & Social Media",
    subtitle: "Build a consistent and recognizable identity across your digital platforms.",
    items: [
      "Social media branding",
      "Facebook cover and profile designs",
      "Instagram post templates",
      "Brand identity systems",
      "Highlight covers",
      "Custom design templates",
    ],
    image: "/assets/umrah-madinah-courtyard.jpg",
  },
  {
    num: "05",
    title: "Marketing & Sales Materials",
    subtitle: "Give your agency the creative assets needed across its customer communication channels.",
    items: [
      "WhatsApp marketing creatives",
      "Promotional campaign materials",
      "Inquiry-focused graphics",
      "Email marketing visuals",
      "Landing page graphics",
      "Digital marketing collateral",
    ],
    image: "/assets/hajj-creative-posters.jpg",
  },
];

const WHY_US = [
  {
    num: "01",
    title: "Industry-Specific Expertise",
    desc: "We focus exclusively on Hajj & Umrah businesses. Our creative approach considers package details, hotel distances, accommodation options, departure dates and pilgrimage seasons.",
  },
  {
    num: "02",
    title: "Advertising-Focused Design",
    desc: "We create more than attractive visuals. Our advertising creatives are developed around campaign objectives, offers, messaging and customer attention.",
  },
  {
    num: "03",
    title: "Designed for Every Platform",
    desc: "Your content is adapted for Facebook, Instagram, Stories, Reels and WhatsApp rather than simply resized from one design.",
  },
  {
    num: "04",
    title: "Bilingual Creative Support",
    desc: "English and Arabic creative production to help your agency communicate with different customer audiences.",
  },
  {
    num: "05",
    title: "Consistent Brand Presentation",
    desc: "Every design follows your agency's branding, ensuring a professional and recognizable appearance.",
  },
  {
    num: "06",
    title: "Reliable Creative Delivery",
    desc: "Clear briefs, organized revisions and predictable delivery schedules.",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Share Your Requirements",
    desc: "Send your package information, promotional offers, brand assets, photos and videos.",
  },
  {
    step: "02",
    title: "We Plan & Create",
    desc: "We develop the creative direction and produce your designs, videos and advertising materials.",
  },
  {
    step: "03",
    title: "Review & Refine",
    desc: "Review your first drafts and request revisions according to your selected package.",
  },
  {
    step: "04",
    title: "Receive & Publish",
    desc: "Receive your final creative assets, ready for your website, social media, WhatsApp or advertising campaigns.",
  },
];

type PortfolioItem = {
  title: string;
  caption: string;
  tag: string;
  image: string;
  summary: string;
};

const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    title: "Economy Umrah Package Ad",
    caption: "Clear price, departure dates & flight highlights",
    tag: "ECONOMY PACKAGE",
    image: "/assets/hajj-creative-posters.jpg",
    summary:
      "Offer-focused Umrah package advertisement built to present budget-friendly dates, flights, and quad/triple room pricing with clarity.",
  },
  {
    title: "Premium 5-Star Umrah Ad",
    caption: "Haram-view hotel & VIP transfer highlights",
    tag: "PREMIUM PACKAGE",
    image: "/assets/hajj-makkah-hero.jpg",
    summary:
      "Luxury Umrah package advertisement emphasizing proximity to Masjid al-Haram, 5-star accommodation, and seamless pilgrimage comfort.",
  },
  {
    title: "Ramadan Umrah Campaign Ad",
    caption: "Last 10 nights & seasonal early-booking offer",
    tag: "RAMADAN UMRAH",
    image: "/assets/umrah-reel-story.jpg",
    summary:
      "Seasonal Ramadan Umrah advertising creative tailored for Facebook, Instagram, and WhatsApp with multiple campaign variations.",
  },
  {
    title: "Family Umrah Package Ad",
    caption: "Family rooms, guided ziyarat & flexible dates",
    tag: "FAMILY PACKAGE",
    image: "/assets/umrah-madinah-courtyard.jpg",
    summary:
      "Warm, trustworthy family Umrah advertisement highlighting group support, Madinah proximity, and clear inclusions.",
  },
  {
    title: "Hotel & Flight Highlight Creative",
    caption: "Side-by-side Makkah & Madinah stay details",
    tag: "ACCOMMODATION AD",
    image: "/assets/umrah-madinah-courtyard.jpg",
    summary:
      "Conversion-focused creative breaking down hotel stars, walking distance to the Haram, airline, and baggage allowance.",
  },
  {
    title: "Early-Booking Special Offer Ad",
    caption: "Limited-seat urgency & bilingual EN/AR layout",
    tag: "SPECIAL OFFER",
    image: "/assets/hajj-makkah-hero.jpg",
    summary:
      "Designed to promote. Created to get attention. Built for Meta ads and WhatsApp forwarding in English and Arabic.",
  },
];

const PACKAGE_SLIDES = [
  {
    badge: "ONE-TIME",
    name: "Design Kit",
    price: "$249",
    period: "/ One-time",
    desc: "For agencies needing professional package and promotional designs.",
    cta: "Select Design Kit →",
    points: [
      "10 package posters",
      "5 WhatsApp flyers",
      "Highlight covers",
      "English + Arabic",
      "2 revision rounds",
    ],
    extraNote: "Delivered in high-res PNG, PDF & WhatsApp-ready formats.",
  },
  {
    badge: "★ RECOMMENDED",
    name: "Campaign Sprint",
    price: "$399",
    period: "/ One-time",
    desc: "For seasonal promotions, Hajj launches and major advertising campaigns.",
    cta: "Select Campaign Sprint →",
    points: [
      "6 professional reels",
      "8 flyers + ad sizes",
      "English + Arabic",
      "First drafts in 24–48 hours",
      "2 revision rounds",
    ],
    extraNote: "Includes Feed, Story & Reels ad formats plus hook variations.",
  },
  {
    badge: "MONTHLY",
    name: "Monthly Creative Partner",
    price: "$599",
    period: "/ Month",
    desc: "For agencies that need consistent creative production throughout the year.",
    cta: "Become a Monthly Partner →",
    points: [
      "12 reels every month",
      "12 posters & carousels",
      "Up to 8 price/date updates",
      "English + Arabic",
      "Priority support + 2 revisions per item",
    ],
    extraNote: "Defined monthly production capacity with predictable delivery schedules.",
  },
];

const MARKETS = ["UK", "USA", "Canada", "UAE", "Pakistan", "Indonesia", "Malaysia"];

const FAQS = [
  {
    q: "Do you work exclusively with Hajj & Umrah agencies?",
    a: "Yes. Designoo specializes exclusively in creative production for Hajj and Umrah agencies.",
  },
  {
    q: "Do you create Facebook and Instagram advertising creatives?",
    a: "Yes. We produce static ads, promotional videos, multiple creative variations and platform-specific advertising formats.",
  },
  {
    q: "Do you manage Facebook advertising campaigns?",
    a: "Our core service is advertising creative production. Media buying, campaign setup and advertising budget management are separate services and must be agreed upon separately.",
  },
  {
    q: "Can you create Arabic and English designs?",
    a: "Yes. We offer bilingual creative production in English and Arabic. Final translations and package information should be provided or approved by the client.",
  },
  {
    q: "Can you work with our existing branding?",
    a: "Absolutely. We use your logo, brand colors, photography and visual guidelines to maintain consistency.",
  },
  {
    q: "Can we request custom designs?",
    a: "Yes. We can create custom campaign assets and tailored creative packages based on your agency's requirements.",
  },
];

type Inquiry = {
  name: string;
  agency: string;
  handle: string;
  service: string;
  plan: string;
  details: string;
};

export function DesignooAgencyHome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [showReelModal, setShowReelModal] = useState(false);
  const [activeModalTitle, setActiveModalTitle] = useState("");
  const [activeModalDesc, setActiveModalDesc] = useState("");
  const [activeModalImg, setActiveModalImg] = useState("");
  const [pkgIdx, setPkgIdx] = useState(1);
  const [expandedPkg, setExpandedPkg] = useState<number | null>(1);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [form, setForm] = useState<Inquiry>({
    name: "",
    agency: "",
    handle: "",
    service: "Free Sample Campaign Creative",
    plan: "Campaign Sprint ($399 / One-time)",
    details: "",
  });
  const [formSent, setFormSent] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setScrollPct(max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function goTo(id: string) {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  function openDetailModal(title: string, desc: string, image: string) {
    setActiveModalTitle(title);
    setActiveModalDesc(desc);
    setActiveModalImg(image);
    setShowReelModal(true);
  }

  function choosePlan(plan: string, note?: string) {
    setForm((f) => ({ ...f, plan, details: note ?? f.details }));
    setShowReelModal(false);
    goTo("inquiry");
  }

  function requestFreeSample() {
    setForm((f) => ({
      ...f,
      service: "Free Sample Campaign Creative",
      details:
        f.details ||
        "We'd like a free sample creative for our next Hajj & Umrah package or campaign.",
    }));
    setShowReelModal(false);
    goTo("inquiry");
  }

  function submitInquiry(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    setFormSent(false);
    if (!form.name.trim() || !form.agency.trim()) {
      setFormError("Please add your name and agency name.");
      return;
    }
    const msg = `Assalamu Alaikum Designoo! We're a Hajj & Umrah agency interested in your creative & advertising studio.\n\n• Name: ${form.name.trim()}\n• Agency: ${form.agency.trim()}${
      form.handle.trim() ? `\n• Instagram / Website: ${form.handle.trim()}` : ""
    }\n• Need: ${form.service}\n• Package: ${form.plan}${
      form.details.trim() ? `\n• Campaign & Language: ${form.details.trim()}` : ""
    }`;
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
    setFormSent(true);
    setForm({
      name: "",
      agency: "",
      handle: "",
      service: "Free Sample Campaign Creative",
      plan: "Campaign Sprint ($399 / One-time)",
      details: "",
    });
  }

  const inputCls =
    "w-full rounded-2xl border border-white/15 bg-[#111111] px-4 py-3.5 text-base text-white outline-none transition-colors placeholder:text-[#8C8C8C] focus:border-[#A3B838] sm:text-sm";

  return (
    <div className="min-h-screen overflow-x-clip bg-black text-white selection:bg-[#A3B838] selection:text-[#111111]">
      {/* FIXED HEADER */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrollPct > 3
            ? "border-b border-white/[0.08] bg-black/85 py-3 backdrop-blur-xl"
            : "bg-transparent py-4 sm:py-6"
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-4 sm:px-10">
          <a href="#top" className="block shrink-0" aria-label="Designoo Home">
            <img
              src="/designoo-logo.png"
              alt="Designoo"
              className="transition-all duration-200"
              style={{
                height: scrollPct > 3 ? "34px" : "38px",
                width: scrollPct > 3 ? "116px" : "130px",
                objectFit: "cover",
                objectPosition: "center",
                display: "block",
              }}
            />
          </a>

          <div className="flex items-center gap-2.5 sm:gap-5">
            <a
              href="#inquiry"
              className="cr-btn-switch touch-manipulation px-4 py-2.5 text-[13px] active:scale-95 sm:px-7 sm:py-3 sm:text-[14px]"
            >
              <span>Get Your Free Sample</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="grid h-11 w-11 touch-manipulation place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white transition-colors hover:border-[#A3B838]/60 active:scale-95"
            >
              <span className="flex w-[20px] flex-col gap-[4px]">
                <span className="h-[2px] w-full bg-white" />
                <span className="h-[2px] w-full bg-white" />
                <span className="h-[2px] w-[14px] bg-[#A3B838]" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* FULL-SCREEN OVERLAY MENU */}
      {menuOpen && (
        <div
          className="cr-grid-lines fixed inset-0 z-[60] flex flex-col justify-between overflow-y-auto bg-[#0C0C0C] px-5 py-6 sm:px-14 sm:py-10"
          role="dialog"
          aria-modal="true"
          aria-label="Site Navigation"
        >
          <div className="flex items-center justify-between">
            <a href="#top" onClick={() => setMenuOpen(false)}>
              <img
                src="/designoo-logo.png"
                alt="Designoo"
                style={{
                  height: "38px",
                  width: "130px",
                  objectFit: "cover",
                  objectPosition: "center",
                  display: "block",
                }}
              />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="grid h-11 w-11 touch-manipulation place-items-center rounded-full border border-white/20 text-white transition-colors hover:border-[#A3B838] hover:text-[#A3B838]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mx-auto my-8 grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[8fr_4fr]">
            <div className="order-2 grid gap-7 border-t border-white/10 pt-8 sm:grid-cols-3 lg:order-1 lg:border-t-0 lg:pt-0">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[2px] text-[#A3B838]">
                  DESIGNOO STUDIO
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A5A5A5]">
                  Specialized Creative &amp; Advertising Studio for Hajj &amp; Umrah Agencies.
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[2px] text-[#A3B838]">
                  LET’S TALK
                </p>
                <a
                  href="mailto:hello@designoo.xyz"
                  className="mt-2.5 block text-sm text-white underline decoration-[#A3B838] underline-offset-4"
                >
                  hello@designoo.xyz
                </a>
                <a
                  href={buildWhatsAppUrl("Assalamu Alaikum Designoo!")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 block text-sm text-[#A5A5A5] hover:text-white"
                >
                  WhatsApp Direct Chat
                </a>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[2px] text-[#A3B838]">
                  CONNECT WITH US
                </p>
                <div className="mt-3.5 flex gap-3">
                  <a
                    href="https://www.facebook.com/Designooxyz"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="grid h-11 w-11 place-items-center rounded-full bg-white/[0.08] text-white transition-colors hover:bg-[#A3B838] hover:text-[#111]"
                  >
                    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                      <path d="M13.5 22v-8.5h2.85l.43-3.3H13.5V8.1c0-.95.27-1.6 1.63-1.6h1.74V3.55c-.3-.04-1.33-.13-2.54-.13-2.52 0-4.24 1.54-4.24 4.36v2.42H7.25v3.3h2.84V22h3.41z" />
                    </svg>
                  </a>
                  <a
                    href="https://www.instagram.com/designooxyz/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="grid h-11 w-11 place-items-center rounded-full bg-white/[0.08] text-white transition-colors hover:bg-[#A3B838] hover:text-[#111]"
                  >
                    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                      <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5zm8.75 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
                    </svg>
                  </a>
                  <a
                    href="https://www.tiktok.com/@designooxyz"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok"
                    className="grid h-11 w-11 place-items-center rounded-full bg-white/[0.08] text-white transition-colors hover:bg-[#A3B838] hover:text-[#111]"
                  >
                    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52V6.79a4.85 4.85 0 0 1-1-.1z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            <nav className="order-1 flex flex-col gap-1.5 lg:order-2">
              {[
                { num: "01.", label: "Home", id: "top" },
                { num: "02.", label: "Who We Are", id: "about" },
                { num: "03.", label: "Our Services", id: "services" },
                { num: "04.", label: "Why Designoo", id: "why" },
                { num: "05.", label: "Process", id: "process" },
                { num: "06.", label: "Our Work", id: "projects" },
                { num: "07.", label: "Pricing", id: "packages" },
                { num: "08.", label: "FAQ", id: "faq" },
              ].map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => goTo(link.id)}
                  className="group flex items-baseline gap-4 py-1 text-left text-[26px] font-semibold leading-tight tracking-tight text-white transition-colors hover:text-[#A3B838] sm:text-[38px]"
                >
                  <span className="text-sm font-semibold text-[#A3B838]">{link.num}</span>
                  <span>{link.label}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs text-[#A5A5A5]">
            <p>© 2026 Designoo Studio — Hajj &amp; Umrah Creative &amp; Advertising Partner</p>
            <p className="font-arabic text-base text-[#A3B838]" dir="rtl">
              لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ
            </p>
          </div>
        </div>
      )}

      <main id="top">
        {/* HERO SECTION */}
        <section className="cr-grid-lines relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-black px-5 pb-14 pt-24 text-center sm:pb-16 sm:pt-28">
          <div
            className="animate-cr-orb-drift pointer-events-none absolute left-1/2 top-1/4 h-[260px] w-[360px] rounded-full bg-[#A3B838]/18 blur-[110px] sm:h-[360px] sm:w-[620px] sm:blur-[140px]"
            aria-hidden="true"
          />

          <div
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            aria-hidden="true"
          >
            <div className="relative flex h-[300px] w-[300px] items-center justify-center sm:h-[600px] sm:w-[600px]">
              <div className="animate-cr-spin absolute inset-0 rounded-full border border-dashed border-[#A3B838]/20 [animation-duration:40s]" />
              <div className="animate-cr-spin absolute inset-7 rounded-full border border-white/[0.06] [animation-direction:reverse] [animation-duration:28s] sm:inset-12" />
              <svg
                viewBox="0 0 120 120"
                className="animate-cr-spin h-40 w-40 text-[#A3B838]/[0.08] [animation-duration:60s] sm:h-72 sm:w-72"
                fill="none"
              >
                <rect x="25" y="25" width="70" height="70" stroke="currentColor" strokeWidth="1.2" />
                <rect
                  x="25"
                  y="25"
                  width="70"
                  height="70"
                  transform="rotate(45 60 60)"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
              </svg>
            </div>
          </div>

          <div className="relative z-10 mx-auto max-w-5xl">
            <div className="animate-cr-fade-up mb-5 inline-flex items-center gap-2 rounded-full border border-[#A3B838]/30 bg-[#A3B838]/[0.08] px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[1.6px] text-[#E5E5E5] backdrop-blur-md sm:text-xs">
              <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-[#A3B838]" />
              <span>DESIGNOO STUDIO · ONLY FOR UMRAH AGENCIES</span>
            </div>

            <h1 className="animate-cr-fade-up text-[clamp(31px,5.8vw,86px)] font-bold leading-[1.06] tracking-[-0.04em] text-white [animation-delay:120ms]">
              We Create Ads That
              <span className="block text-[#A3B838]">Fill Your Umrah Groups.</span>
            </h1>

            <p className="animate-cr-fade-up mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-[#C9C9C9] [animation-delay:240ms] sm:mt-6 sm:text-lg">
              Designoo designs premium ad creatives exclusively for Umrah travel agencies.
            </p>

            <div className="animate-cr-fade-up mt-7 flex flex-col items-center justify-center gap-3 [animation-delay:360ms] sm:mt-8 sm:flex-row sm:gap-4">
              <button
                type="button"
                onClick={requestFreeSample}
                className="inline-flex w-full max-w-[290px] touch-manipulation items-center justify-center gap-2.5 rounded-full bg-[#A3B838] px-7 py-3.5 text-sm font-bold text-[#111111] shadow-[0_12px_36px_-10px_rgba(163,184,56,0.55)] transition-colors hover:bg-[#b5cb42] active:scale-[0.98] sm:w-auto sm:max-w-none sm:px-8 sm:py-4"
              >
                <span>Claim Your Free Sample Ad</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href="#projects"
                className="inline-flex w-full max-w-[290px] items-center justify-center rounded-full border border-white/25 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:border-[#A3B838] hover:text-[#A3B838] active:scale-[0.98] sm:w-auto sm:max-w-none sm:py-4"
              >
                See Our Creatives
              </a>
            </div>

            <p className="animate-cr-fade-up mx-auto mt-5 max-w-md text-balance text-[11px] font-medium tracking-wide text-[#A5A5A5] [animation-delay:460ms] sm:max-w-none sm:text-sm">
              Umrah Package Advertising · Facebook &amp; Instagram Ads
            </p>

            {/* Staggered Ad Creative Preview Strip */}
            <div className="animate-cr-fade-up mx-auto mt-10 grid max-w-4xl grid-cols-1 items-end gap-4 [animation-delay:560ms] sm:mt-12 sm:grid-cols-3 sm:gap-5">
              <a
                href="#projects"
                className="group relative hidden overflow-hidden rounded-2xl border border-white/12 bg-[#0C0C0C] text-left shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[#A3B838]/60 sm:block"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src="/assets/hajj-creative-posters.jpg"
                    alt="Economy & Family Umrah Package Ad"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full border border-white/25 bg-black/55 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur">
                    PACKAGE AD
                  </span>
                  <div className="absolute inset-x-3 bottom-3">
                    <p className="text-xs font-semibold text-white">Price &amp; Departure Highlights</p>
                  </div>
                </div>
              </a>

              <a
                href="#projects"
                className="group relative overflow-hidden rounded-2xl border border-[#A3B838]/45 bg-[#0C0C0C] text-left shadow-[0_24px_60px_-20px_rgba(163,184,56,0.3)] transition-all duration-300 hover:-translate-y-1.5"
              >
                <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[5/4]">
                  <img
                    src="/assets/hajj-makkah-hero.jpg"
                    alt="Ramadan Umrah Campaign Ad"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full bg-[#A3B838] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#111111]">
                    RAMADAN AD
                  </span>
                  <div className="absolute inset-x-3 bottom-3">
                    <p className="text-sm font-bold text-white">Premium 5-Star Umrah Creative</p>
                    <p className="text-[11px] text-[#C9C9C9]">Feed · Story · Reels formats</p>
                  </div>
                </div>
              </a>

              <a
                href="#projects"
                className="group relative hidden overflow-hidden rounded-2xl border border-white/12 bg-[#0C0C0C] text-left shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[#A3B838]/60 sm:block"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src="/assets/umrah-madinah-courtyard.jpg"
                    alt="Hotel Near Haram Highlight Ad"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full border border-white/25 bg-black/55 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur">
                    HOTEL AD
                  </span>
                  <div className="absolute inset-x-3 bottom-3">
                    <p className="text-xs font-semibold text-white">Makkah &amp; Madinah Proximity</p>
                  </div>
                </div>
              </a>
            </div>
          </div>

          <a
            href="#markets"
            aria-label="Scroll down"
            className="mt-8 hidden h-[42px] w-[26px] justify-center rounded-[20px] border border-white/40 pt-2 sm:flex"
          >
            <span className="animate-cr-scroll h-2 w-1 rounded-full bg-[#A3B838]" />
          </a>
        </section>

        {/* GLOBAL MARKETS TRUST BAR */}
        <section id="markets" className="border-y border-white/10 bg-[#0C0C0C] px-4 py-6 sm:px-10">
          <div className="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
            <p className="text-xs font-semibold uppercase tracking-[1.5px] text-[#A3B838]">
              SERVING HAJJ &amp; UMRAH AGENCIES WORLDWIDE
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold uppercase tracking-[1.8px] text-[#C9C9C9]">
              {MARKETS.map((m) => (
                <span key={m}>{m}</span>
              ))}
            </div>
          </div>
        </section>

        {/* WHO WE ARE */}
        <section id="about" className="relative overflow-hidden bg-black px-4 pb-10 pt-12 sm:px-10 sm:pt-20">
          <div className="mx-auto grid max-w-[1320px] items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative grid grid-cols-12 items-stretch gap-3 sm:gap-4">
              <div className="col-span-8 h-full overflow-hidden rounded-[18px] border border-white/10 bg-[#111111] sm:rounded-[20px]">
                <img
                  src="/assets/hajj-creative-posters.jpg"
                  alt="Designoo creative brochures and mobile video editor"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="col-span-4 flex flex-col justify-between gap-3 sm:gap-4">
                <div className="overflow-hidden rounded-[16px] border border-white/10 bg-[#111111] sm:rounded-[20px]">
                  <img
                    src="/assets/umrah-reel-story.jpg"
                    alt="Umrah pilgrim overlooking marble arches"
                    className="aspect-[3/4] w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-[16px] border border-white/10 bg-[#111111] sm:rounded-[20px]">
                  <img
                    src="/assets/hajj-makkah-hero.jpg"
                    alt="Masjid al-Haram golden dusk view"
                    className="aspect-square w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div>
              <h6 className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[1.5px] text-white sm:text-[14px]">
                <span className="h-2 w-2 rounded-full bg-[#A3B838]" /> WHO WE ARE
              </h6>
              <h2 className="mt-4 text-[clamp(30px,3.6vw,54px)] font-semibold leading-[1.08] tracking-[-0.035em] text-white sm:mt-5">
                We Understand the Business Behind Every Journey.
              </h2>
              <p className="mt-5 text-[15px] leading-[1.8] text-[#A5A5A5] sm:mt-6 sm:text-[16px]">
                Designoo is a specialized creative and advertising production studio serving Hajj &amp; Umrah agencies worldwide.
              </p>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#A5A5A5] sm:text-[16px]">
                We understand that selling a pilgrimage package requires more than attractive graphics. Your customers need clear information, professional presentation and confidence in your agency.
              </p>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#A5A5A5] sm:text-[16px]">
                That&apos;s why we combine industry-specific knowledge with professional design, video production and advertising creative development.
              </p>
              <p className="mt-4 text-[16px] font-semibold leading-[1.6] text-white sm:text-[17px]">
                You handle the journeys. We handle how your agency presents them.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#A5A5A5]">
                We don&apos;t sell travel packages, visas or hotel bookings. We work exclusively on your agency&apos;s creative and marketing materials.
              </p>
              <div className="mt-7 sm:mt-8">
                <a
                  href="#services"
                  className="inline-flex touch-manipulation items-center gap-2.5 rounded-full bg-[#A3B838] px-7 py-3.5 text-sm font-bold text-[#111111] transition-colors hover:bg-[#b5cb42] active:scale-[0.98]"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="pointer-events-none mt-6 select-none text-right sm:mt-8">
            <p className="text-[clamp(80px,21vw,340px)] font-semibold lowercase leading-[0.8] tracking-[-0.065em] text-[#A3B838]">
              studio
            </p>
          </div>
        </section>

        {/* OUR SPECIALIZED SERVICES (5 DEPARTMENTS) */}
        <section id="services" className="bg-[#0C0C0C] px-4 py-16 sm:px-10 sm:py-28">
          <div className="mx-auto max-w-[1360px]">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div>
                <h6 className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[1.5px] text-white sm:text-[14px]">
                  <span className="h-2 w-2 rounded-full bg-[#A3B838]" /> OUR SPECIALIZED SERVICES
                </h6>
                <h2 className="mt-2.5 text-[clamp(30px,4.8vw,64px)] font-semibold leading-[1.05] tracking-[-0.035em] text-white">
                  Umrah Package Advertising Creatives.
                </h2>
                <p className="mt-3 text-sm font-medium text-[#A3B838] sm:text-base">
                  Designed to Promote. Created to Get Attention.
                </p>
              </div>
              <span className="text-xs font-medium text-[#A3B838] md:hidden">Swipe →</span>
            </div>

            <div className="no-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:mt-12 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 lg:grid-cols-3">
              {SERVICE_PILLARS.map((pillar) => (
                <article
                  key={pillar.title}
                  onClick={() => openDetailModal(pillar.title, pillar.subtitle, pillar.image)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openDetailModal(pillar.title, pillar.subtitle, pillar.image);
                    }
                  }}
                  className={`cr-luxury-card group flex w-[84vw] max-w-[360px] shrink-0 snap-start cursor-pointer flex-col overflow-hidden rounded-[22px] border transition-all hover:border-[#A3B838]/60 active:scale-[0.99] md:w-auto md:max-w-none ${
                    pillar.num === "01" ? "border-[#A3B838]/60" : "border-white/10"
                  }`}
                >
                  <div className="relative h-44 w-full overflow-hidden bg-[#111111]">
                    <img
                      src={pillar.image}
                      alt={pillar.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C] via-black/30 to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-black/55 px-3 py-1 text-[11px] font-bold text-[#A3B838] backdrop-blur">
                      {pillar.num}
                    </span>
                    <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-[#A3B838] text-[#111111]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="text-xl font-semibold text-white">{pillar.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#C9C9C9] sm:text-sm">{pillar.subtitle}</p>
                    <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 text-sm text-[#A5A5A5]">
                      {pillar.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#A3B838]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WHY DESIGNOO + OUR CREATIVE PROCESS */}
        <section id="why" className="bg-black px-4 py-16 sm:px-10 sm:py-24">
          <div className="mx-auto max-w-[1360px]">
            <div>
              <h6 className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[1.5px] text-white sm:text-[14px]">
                <span className="h-2 w-2 rounded-full bg-[#A3B838]" /> WHY DESIGNOO
              </h6>
              <h2 className="mt-2.5 text-[clamp(30px,4.5vw,60px)] font-semibold leading-[1.06] tracking-[-0.035em] text-white">
                Not Another Generic Design Agency.
              </h2>

              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {WHY_US.map((item) => (
                  <article key={item.title} className="cr-luxury-card rounded-[22px] border border-white/10 p-6 sm:p-7">
                    <span className="text-sm font-bold text-[#A3B838]">{item.num}</span>
                    <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A5A5A5]">{item.desc}</p>
                  </article>
                ))}
              </div>
            </div>

            <div id="process" className="mt-16 border-t border-white/12 pt-16 sm:mt-24 sm:pt-20">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h6 className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[1.5px] text-white sm:text-[14px]">
                    <span className="h-2 w-2 rounded-full bg-[#A3B838]" /> OUR CREATIVE PROCESS
                  </h6>
                  <h2 className="mt-2.5 text-[clamp(30px,4.5vw,60px)] font-semibold leading-[1.06] tracking-[-0.035em] text-white">
                    Simple, Structured and Hassle-Free.
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={requestFreeSample}
                  className="inline-flex items-center gap-2 rounded-full bg-[#A3B838] px-6 py-3 text-sm font-bold text-[#111111] transition-colors hover:bg-[#b5cb42]"
                >
                  <span>Get Your Free Sample</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {PROCESS_STEPS.map((item) => (
                  <article key={item.step} className="rounded-[22px] border border-white/12 bg-[#0C0C0C] p-6 sm:p-7">
                    <span className="inline-grid h-11 w-11 place-items-center rounded-full bg-[#A3B838] text-sm font-bold text-[#111111]">
                      {item.step}
                    </span>
                    <h3 className="mt-5 text-xl font-semibold text-white">{item.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A5A5A5]">{item.desc}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* OUR WORK */}
        <section id="projects" className="bg-[#0C0C0C] px-4 py-16 sm:px-10 sm:py-24">
          <div className="mx-auto max-w-[1360px]">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h6 className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[1.5px] text-white sm:text-[14px]">
                  <span className="h-2 w-2 rounded-full bg-[#A3B838]" /> OUR WORK
                </h6>
                <h2 className="mt-2.5 text-[clamp(32px,5vw,64px)] font-semibold leading-[1.05] tracking-[-0.035em] text-white">
                  Creative That Understands <span className="font-light text-[#A3B838]">Your Industry.</span>
                </h2>
              </div>
              <p className="max-w-md text-xs text-[#A5A5A5] sm:text-sm">
                Every project is designed around the agency&apos;s brand, target audience and campaign requirements.
              </p>
            </div>

            <div className="no-scrollbar -mx-4 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-3">
              {PORTFOLIO_ITEMS.map((item) => (
                <article
                  key={item.title}
                  onClick={() => openDetailModal(item.title, item.summary, item.image)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openDetailModal(item.title, item.summary, item.image);
                    }
                  }}
                  className="group w-[78vw] max-w-[340px] shrink-0 snap-start cursor-pointer md:w-auto md:max-w-none"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] border border-white/10 bg-[#111111]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                    <span className="absolute left-3.5 top-3.5 rounded-full border border-white/25 bg-black/55 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur">
                      {item.tag}
                    </span>
                    <span className="absolute bottom-3.5 right-3.5 grid h-10 w-10 place-items-center rounded-full bg-[#A3B838] text-[#111111] shadow-lg transition-transform group-hover:scale-110">
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    </span>
                  </div>
                  <h3 className="mt-3.5 text-lg font-semibold text-white group-hover:text-[#A3B838]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#A5A5A5]">{item.caption}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section id="packages" className="bg-black px-4 py-16 sm:px-10 sm:py-24">
          <div className="mx-auto grid max-w-[1360px] items-start gap-10 lg:grid-cols-[0.36fr_0.64fr] lg:gap-12">
            <div>
              <h6 className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[1.5px] text-white sm:text-[14px]">
                <span className="h-2 w-2 rounded-full bg-[#A3B838]" /> PRICING
              </h6>
              <h2 className="mt-2.5 text-[clamp(32px,4.5vw,56px)] font-semibold leading-[1.06] tracking-[-0.035em] text-white">
                Professional Creative Support. Transparent Pricing.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A5A5A5]">
                Whether you need creative assets for your next departure or an ongoing creative production partner, choose a package that fits your agency.
              </p>

              <div className="mt-6 flex flex-wrap gap-2 md:hidden">
                {PACKAGE_SLIDES.map((pkg, idx) => (
                  <button
                    key={pkg.name}
                    type="button"
                    onClick={() => setPkgIdx(idx)}
                    className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                      idx === pkgIdx
                        ? "bg-[#A3B838] text-[#111111]"
                        : "border border-white/15 bg-[#111111] text-white/80"
                    }`}
                  >
                    {pkg.name} · {pkg.price}
                  </button>
                ))}
              </div>

              <div className="mt-8 hidden gap-3 md:flex">
                <button
                  type="button"
                  onClick={() => setPkgIdx((prev) => (prev - 1 + PACKAGE_SLIDES.length) % PACKAGE_SLIDES.length)}
                  aria-label="Previous package"
                  className="grid h-[54px] w-[54px] place-items-center rounded-full border border-white/25 text-white transition-colors hover:border-[#A3B838] hover:bg-[#A3B838] hover:text-[#111111]"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setPkgIdx((prev) => (prev + 1) % PACKAGE_SLIDES.length)}
                  aria-label="Next package"
                  className="grid h-[54px] w-[54px] place-items-center rounded-full border border-white/25 text-white transition-colors hover:border-[#A3B838] hover:bg-[#A3B838] hover:text-[#111111]"
                >
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div>
              <div className="grid gap-5 md:grid-cols-3">
                {PACKAGE_SLIDES.map((pkg, idx) => {
                  const active = idx === pkgIdx;
                  const isExpanded = expandedPkg === idx;
                  return (
                    <article
                      key={pkg.name}
                      onClick={() => setPkgIdx(idx)}
                      className={`cr-luxury-card flex cursor-pointer flex-col rounded-[22px] border p-6 transition-all duration-300 ${
                        active
                          ? "border-[#A3B838] shadow-[0_24px_60px_-20px_rgba(163,184,56,0.35)]"
                          : "hidden border-white/10 hover:border-white/25 md:flex"
                      }`}
                    >
                      <span className="w-fit rounded-[30px] border border-white/15 bg-black/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#A3B838]">
                        {pkg.badge}
                      </span>
                      <h3 className="mt-5 text-[21px] font-semibold text-white">{pkg.name}</h3>
                      <p className="mt-2 text-4xl font-semibold tracking-tight text-white">
                        {pkg.price}{" "}
                        <span className="text-sm font-normal text-[#A5A5A5]">{pkg.period}</span>
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#A5A5A5]">{pkg.desc}</p>
                      <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-xs text-white/90 sm:text-[13px]">
                        {pkg.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A3B838]" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedPkg(isExpanded ? null : idx);
                        }}
                        className="mt-4 flex items-center gap-1.5 text-left text-[11px] font-semibold text-[#A3B838]"
                      >
                        <span>Production notes</span>
                        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                      </button>
                      {isExpanded && (
                        <p className="mt-2 rounded-xl bg-black/50 p-3 text-xs leading-relaxed text-[#A5A5A5]">
                          {pkg.extraNote}
                        </p>
                      )}

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          choosePlan(`${pkg.name} (${pkg.price} ${pkg.period})`);
                        }}
                        className="mt-auto pt-6"
                      >
                        <span
                          className={`block w-full rounded-full py-3.5 text-center text-xs font-bold uppercase tracking-wider transition-colors active:scale-[0.98] ${
                            active
                              ? "bg-[#A3B838] text-[#111111] hover:bg-[#b8cd44]"
                              : "border border-white/20 text-white hover:border-[#A3B838] hover:text-[#A3B838]"
                          }`}
                        >
                          {pkg.cta}
                        </span>
                      </button>
                    </article>
                  );
                })}
              </div>
              <p className="mt-5 text-xs leading-relaxed text-[#8C8C8C]">
                Contact us for custom campaign requirements and larger creative projects.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-t border-white/10 bg-[#0C0C0C] px-4 py-16 sm:px-10 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <div className="text-center">
              <h6 className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[1.5px] text-white sm:text-[14px]">
                <span className="h-2 w-2 rounded-full bg-[#A3B838]" /> FAQ
              </h6>
              <h2 className="mt-2.5 text-[clamp(30px,4.5vw,56px)] font-semibold tracking-[-0.035em] text-white">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="mt-10 grid gap-3.5 md:grid-cols-2">
              {FAQS.map((item, idx) => {
                const open = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="h-fit overflow-hidden rounded-[18px] border border-white/12 bg-black"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : idx)}
                      aria-expanded={open}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="text-sm font-semibold text-white sm:text-[15px]">{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#A3B838] transition-transform ${open ? "rotate-180" : ""}`}
                      />
                    </button>
                    {open && (
                      <p className="border-t border-white/10 px-5 pb-4 pt-3 text-sm leading-relaxed text-[#A5A5A5]">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FINAL CTA + BRIEF FORM */}
        <section
          id="inquiry"
          className="border-t border-white/[0.08] bg-black px-4 pb-16 pt-16 sm:px-10 sm:pb-24 sm:pt-24"
        >
          <div className="mx-auto max-w-[1360px] text-center">
            <div className="relative flex flex-wrap items-center justify-center gap-x-4">
              <span className="text-[clamp(48px,11vw,160px)] font-semibold leading-[0.9] tracking-[-0.07em] text-white">
                work
              </span>

              <a
                href="#brief-form"
                className="group relative my-2 inline-grid h-[110px] w-[110px] place-items-center rounded-full bg-white text-[#111111] shadow-2xl sm:h-[164px] sm:w-[164px]"
                aria-label="Send brief"
              >
                <svg viewBox="0 0 160 160" className="animate-cr-spin h-full w-full p-2" aria-hidden="true">
                  <defs>
                    <path
                      id="dawayerStampCircle"
                      d="M 80, 80 m -58, 0 a 58,58 0 1,1 116,0 a 58,58 0 1,1 -116,0"
                    />
                  </defs>
                  <text className="fill-[#111111] text-[10.5px] font-bold uppercase tracking-[2.4px]">
                    <textPath href="#dawayerStampCircle">
                      HAJJ &amp; UMRAH CREATIVE • DESIGNOO STUDIO •
                    </textPath>
                  </text>
                </svg>
                <span className="absolute grid h-[52px] w-[52px] place-items-center rounded-full bg-[#A3B838] text-[#111111] transition-transform duration-300 group-hover:scale-110 sm:h-[74px] sm:w-[74px]">
                  <ArrowUpRight className="h-6 w-6 sm:h-7 sm:w-7" />
                </span>
              </a>

              <span className="text-[clamp(48px,11vw,160px)] font-semibold leading-[0.9] tracking-[-0.07em] text-[#A3B838]">
                together
              </span>
            </div>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-10">
              <h2 className="max-w-3xl text-2xl font-semibold text-white sm:text-4xl">
                Let&apos;s Make Your Next Hajj &amp; Umrah Campaign Stand Out.
              </h2>
              <p className="max-w-xl text-sm text-[#A5A5A5] sm:text-base">
                Your agency deserves creative work that reflects the quality and professionalism of your services. Tell us about your next package, promotion or advertising campaign. We&apos;ll show you what Designoo can create for your brand.
              </p>
            </div>

            <form
              id="brief-form"
              onSubmit={submitInquiry}
              className="cr-luxury-card mx-auto mt-8 max-w-3xl rounded-[22px] border border-white/12 p-5 text-left sm:mt-10 sm:p-9"
            >
              <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4">
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputCls}
                  placeholder="Your name *"
                />
                <input
                  required
                  value={form.agency}
                  onChange={(e) => setForm({ ...form, agency: e.target.value })}
                  className={inputCls}
                  placeholder="Agency name *"
                />
                <input
                  value={form.handle}
                  onChange={(e) => setForm({ ...form, handle: e.target.value })}
                  className={inputCls}
                  placeholder="Instagram or website"
                />
                <select
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className={inputCls}
                >
                  <option>Free Sample Campaign Creative</option>
                  <option>Advertising &amp; Campaign Creatives</option>
                  <option>Video &amp; Reels Production</option>
                  <option>Package &amp; Promotional Design</option>
                  <option>Brand Identity &amp; Social Media</option>
                  <option>Marketing &amp; Sales Materials</option>
                </select>
                <select
                  value={form.plan}
                  onChange={(e) => setForm({ ...form, plan: e.target.value })}
                  className={`${inputCls} sm:col-span-2`}
                >
                  <option>Campaign Sprint ($399 / One-time)</option>
                  <option>Design Kit ($249 / One-time)</option>
                  <option>Monthly Creative Partner ($599 / Month)</option>
                  <option>Custom Campaign Package</option>
                </select>
                <textarea
                  value={form.details}
                  onChange={(e) => setForm({ ...form, details: e.target.value })}
                  className={`${inputCls} min-h-[105px] resize-y sm:col-span-2`}
                  placeholder="Tell us about your next package, promotion or advertising campaign..."
                />
              </div>

              {formError && (
                <p className="mt-4 text-sm font-medium text-rose-400" role="alert">
                  {formError}
                </p>
              )}

              {formSent && (
                <p className="mt-4 text-sm font-medium text-[#A3B838]" role="status">
                  Opened WhatsApp! We will show you what Designoo can create for your brand.
                </p>
              )}

              <button
                type="submit"
                className="mt-5 w-full touch-manipulation rounded-full bg-[#A3B838] py-4 text-sm font-bold uppercase tracking-wider text-[#111111] transition-colors hover:bg-[#b5cb42] active:scale-[0.99]"
              >
                Get Your Free Sample →
              </button>
              <p className="mt-4 text-center text-xs font-medium text-[#C9C9C9]">
                Designoo Studio — Specialized Creative &amp; Advertising Partner for Hajj &amp; Umrah Agencies.
              </p>
            </form>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/12 bg-black px-4 pb-24 pt-14 sm:px-10 sm:pb-10 sm:pt-16">
        <div className="mx-auto max-w-[1360px]">
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-white/12 pb-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[2px] text-[#A3B838] sm:text-xs">
                DESIGNOO STUDIO
              </p>
              <button
                type="button"
                onClick={requestFreeSample}
                className="group mt-2 inline-flex items-center gap-3 text-[clamp(22px,3.2vw,44px)] font-semibold tracking-tight text-white sm:gap-4"
              >
                <span>Get Your Free Sample</span>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#A3B838] text-[#111111] transition-transform group-hover:rotate-45 sm:h-[52px] sm:w-[52px]">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </button>
            </div>
            <img
              src="/designoo-logo.png"
              alt="Designoo"
              style={{
                height: "44px",
                width: "150px",
                objectFit: "cover",
                objectPosition: "center",
                display: "block",
              }}
            />
          </div>

          <div className="grid gap-8 py-10 md:grid-cols-3 md:py-12">
            <div>
              <h3 className="text-lg font-semibold text-white">Designoo Studio.</h3>
              <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-[#A5A5A5]">
                Specialized Creative &amp; Advertising Partner for Hajj &amp; Umrah Agencies. We create. You connect pilgrims with their journey.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Departments</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A5A5A5]">
                Advertising &amp; Campaign Creatives, Video &amp; Reels Production, Package &amp; Promotional Design, Brand Identity, and Sales Materials.
              </p>
            </div>
            <div className="md:text-right">
              <a
                href="mailto:hello@designoo.xyz"
                className="text-lg font-medium text-white underline decoration-[#A3B838] underline-offset-4"
              >
                hello@designoo.xyz
              </a>
              <p className="mt-2 text-sm text-[#A5A5A5]">Instagram @designooxyz</p>
              <div className="mt-5 flex gap-3 md:justify-end">
                <a
                  href="https://www.facebook.com/Designooxyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/12 text-white transition-colors hover:border-[#A3B838] hover:text-[#A3B838]"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                    <path d="M13.5 22v-8.5h2.85l.43-3.3H13.5V8.1c0-.95.27-1.6 1.63-1.6h1.74V3.55c-.3-.04-1.33-.13-2.54-.13-2.52 0-4.24 1.54-4.24 4.36v2.42H7.25v3.3h2.84V22h3.41z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/designooxyz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/12 text-white transition-colors hover:border-[#A3B838] hover:text-[#A3B838]"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                    <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5zm8.75 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
                  </svg>
                </a>
                <a
                  href="https://www.tiktok.com/@designooxyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/12 text-white transition-colors hover:border-[#A3B838] hover:text-[#A3B838]"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52V6.79a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 border-t border-white/12 pt-6 text-xs text-[#A5A5A5] sm:flex-row">
            <nav className="flex flex-wrap justify-center gap-5 sm:gap-6">
              <a href="#top" className="hover:text-white">
                Home
              </a>
              <a href="#about" className="hover:text-white">
                Who We Are
              </a>
              <a href="#services" className="hover:text-white">
                Services
              </a>
              <a href="#projects" className="hover:text-white">
                Our Work
              </a>
              <a href="#packages" className="hover:text-white">
                Pricing
              </a>
              <a href="#faq" className="hover:text-white">
                FAQ
              </a>
            </nav>
            <p>© 2026 Designoo Studio. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* STICKY MOBILE BOTTOM ACTION BAR (APPEARS AFTER SCROLLING PAST HERO) */}
      {scrollPct > 10 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-black/90 px-4 py-2.5 backdrop-blur-xl md:hidden">
          <div className="mx-auto flex max-w-md items-center gap-2.5">
            <button
              type="button"
              onClick={requestFreeSample}
              className="flex-1 touch-manipulation rounded-full bg-[#A3B838] py-3 text-xs font-bold uppercase tracking-wider text-[#111111] active:scale-[0.98]"
            >
              Get Your Free Sample
            </button>
            <a
              href={buildWhatsAppUrl("Assalamu Alaikum Designoo! We're a Hajj & Umrah agency interested in your creative studio.")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Chat"
              className="inline-flex h-11 shrink-0 touch-manipulation items-center gap-2 rounded-full border border-emerald-500/40 bg-[#111111] px-4 text-xs font-semibold text-emerald-400 active:scale-95"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}

      {/* DESKTOP WHATSAPP PILL + BACK TO TOP */}
      <div className="fixed bottom-6 right-6 z-40 hidden items-center gap-2.5 md:flex">
        {scrollPct > 12 && (
          <button
            type="button"
            onClick={() => goTo("top")}
            aria-label="Back to top"
            className="grid h-12 w-12 place-items-center rounded-full border border-white/20 bg-[#111111] text-white shadow-xl transition-transform hover:scale-105 hover:border-[#A3B838] hover:text-[#A3B838]"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        )}
        <a
          href={buildWhatsAppUrl("Assalamu Alaikum Designoo! We're a Hajj & Umrah agency interested in a free sample or package.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 rounded-full border border-[#A3B838]/40 bg-[#0C0C0C] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-2xl transition-transform hover:scale-105 hover:border-[#A3B838]"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span>WhatsApp Us</span>
        </a>
      </div>

      {/* PREVIEW MODAL */}
      {showReelModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowReelModal(false)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-[22px] border border-white/15 bg-[#0C0C0C] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52 w-full bg-[#111111] sm:h-56">
              <img src={activeModalImg} alt={activeModalTitle} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C] via-black/30 to-transparent" />
              <button
                type="button"
                onClick={() => setShowReelModal(false)}
                aria-label="Close modal"
                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-black/60 text-white hover:text-[#A3B838]"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="absolute bottom-4 left-5 right-5 sm:left-6 sm:right-6">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#A3B838]">
                  DESIGNOO STUDIO · HAJJ &amp; UMRAH
                </span>
                <h3 className="mt-1 text-xl font-semibold text-white sm:text-2xl">{activeModalTitle}</h3>
              </div>
            </div>
            <div className="p-5 sm:p-6">
              <p className="text-sm leading-relaxed text-[#A5A5A5]">{activeModalDesc}</p>
              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={requestFreeSample}
                  className="flex-1 touch-manipulation rounded-full bg-[#A3B838] py-3.5 text-xs font-bold uppercase tracking-wider text-[#111111] active:scale-[0.98]"
                >
                  Get Your Free Sample →
                </button>
                <button
                  type="button"
                  onClick={() =>
                    choosePlan("Campaign Sprint ($399 / One-time)", `Interested in ${activeModalTitle}`)
                  }
                  className="flex-1 touch-manipulation rounded-full border border-white/20 py-3.5 text-xs font-semibold uppercase tracking-wider text-white hover:border-[#A3B838] hover:text-[#A3B838]"
                >
                  Campaign Sprint ($399)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
