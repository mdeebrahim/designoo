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
  items: string[];
  image: string;
};

const SERVICE_PILLARS: ServicePillar[] = [
  {
    num: "01",
    title: "Video Creative",
    items: [
      "Umrah reels from your raw Makkah and Madinah clips",
      "Hotel walkthrough videos with distance to Haram",
      "Pilgrim story videos",
      "Ramadan and Hajj campaign videos",
    ],
    image: "/assets/umrah-reel-story.jpg",
  },
  {
    num: "02",
    title: "Design Creative",
    items: [
      "Package posters for feed and print",
      "WhatsApp flyers made for forwarding",
      "Ritual carousels and pilgrim guides",
      "Fast price and date updates",
    ],
    image: "/assets/hajj-creative-posters.jpg",
  },
  {
    num: "03",
    title: "Ad Creative",
    items: [
      "Facebook and Instagram ad videos",
      "3 different hooks for one offer",
      "Feed, story, and reel sizes",
      "English and Arabic versions",
    ],
    image: "/assets/hajj-makkah-hero.jpg",
  },
  {
    num: "04",
    title: "Brand Creative",
    items: [
      "Logo and social media look",
      "Instagram highlight covers",
      "Poster templates for your team",
      "One clean style for all your posts",
    ],
    image: "/assets/umrah-madinah-courtyard.jpg",
  },
];

const WHY_US = [
  {
    num: "01",
    title: "Only Hajj & Umrah",
    desc: "We already speak your language: Haram distance, quad and triple rooms, ziyarat, last 10 nights, gate numbers. You do not have to explain everything.",
  },
  {
    num: "02",
    title: "Made for WhatsApp",
    desc: "Most of your inquiries happen on WhatsApp. So we design flyers that stay crisp and readable when families forward them.",
  },
  {
    num: "03",
    title: "Fast and simple",
    desc: "Send your clips and package details. Get the first draft in 24 hours. Approve on WhatsApp. Post it.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "You send",
    desc: "Raw clips, hotel photos, dates, prices, and what is included.",
  },
  {
    step: "02",
    title: "We create",
    desc: "Reels, posters, and flyers in English and Arabic, in your agency style.",
  },
  {
    step: "03",
    title: "You post",
    desc: "You approve, post on social media, run ads, and forward on WhatsApp.",
  },
];

type PortfolioItem = {
  title: string;
  caption: string;
  tag: string;
  image: string;
  summary: string;
};

const PORTFOLIO_REELS: PortfolioItem[] = [
  {
    title: "Ramadan Umrah Campaign Reel",
    caption: "Voice-only · English + Arabic subtitles",
    tag: "REEL · 9:16",
    image: "/assets/hajj-makkah-hero.jpg",
    summary:
      "Sample style: Serene 20-second Ramadan campaign reel with calm voice-only audio, hotel proximity callouts, and direct WhatsApp CTA.",
  },
  {
    title: "Last 10 Nights Package",
    caption: "Haram walk distance & departure dates",
    tag: "REEL · 9:16",
    image: "/assets/umrah-reel-story.jpg",
    summary:
      "Sample style: Emotional vertical storytelling highlighting Last 10 Nights spiritual atmosphere and clear quad/triple room options.",
  },
  {
    title: "Group Departure Announcement",
    caption: "Hotel walkthrough + scholar intro",
    tag: "REEL · 9:16",
    image: "/assets/umrah-madinah-courtyard.jpg",
    summary:
      "Sample style: Clean departure announcement combining Madinah courtyard clips with your group scholar introduction.",
  },
];

const PORTFOLIO_WHATSAPP: PortfolioItem[] = [
  {
    title: "February Umrah Family Flyer",
    caption: "Designed to stay clear when families forward them",
    tag: "WHATSAPP FLYER",
    image: "/assets/hajj-creative-posters.jpg",
    summary:
      "Sample style: High-contrast portrait flyer built for WhatsApp forwarding—flight dates, hotel stars, and WhatsApp hotline read clearly on any phone.",
  },
  {
    title: "Ramadan 5-Star Makkah & Madinah",
    caption: "English + Arabic bilingual layout",
    tag: "WHATSAPP FLYER",
    image: "/assets/hajj-makkah-hero.jpg",
    summary:
      "Sample style: Bilingual English & Arabic flyer layout with clean Haram gate distance and included Ziyarat highlights.",
  },
  {
    title: "Early-Bird Hajj Seat Opening",
    caption: "Clean pricing & quad/triple breakdown",
    tag: "WHATSAPP FLYER",
    image: "/assets/umrah-madinah-courtyard.jpg",
    summary:
      "Sample style: Calm, trustworthy announcement flyer built for WhatsApp status and family broadcast lists.",
  },
];

const PORTFOLIO_POSTERS: PortfolioItem[] = [
  {
    title: "Umrah Package Poster (EN + AR)",
    caption: "English + Arabic versions available",
    tag: "IG FEED · 4:5",
    image: "/assets/hajj-creative-posters.jpg",
    summary:
      "Sample style: Matching English and Arabic feed posters tailored to your agency's logo, brand colors, and hotel lineup.",
  },
  {
    title: "First-Time Pilgrim Checklist Carousel",
    caption: "Save-worthy guide for families",
    tag: "CAROUSEL",
    image: "/assets/umrah-reel-story.jpg",
    summary:
      "Sample style: 6-slide educational carousel answering Ihram, packing, and Nusuk questions with subtle agency branding.",
  },
  {
    title: "VIP Haramain Hotel Showcase",
    caption: "Distance map + room inclusions",
    tag: "POSTER",
    image: "/assets/umrah-madinah-courtyard.jpg",
    summary:
      "Sample style: Structured hotel spotlight poster showing exact walking minutes to Masjid al-Haram and Nabawi.",
  },
];

const PACKAGE_SLIDES = [
  {
    badge: "ONE-TIME",
    name: "Design Kit",
    price: "$249",
    period: "(One-time)",
    desc: "Perfect for your next departure",
    cta: "Select Design Kit →",
    points: [
      "10 package posters",
      "5 WhatsApp flyers",
      "Highlight covers",
      "English + Arabic",
      "2 revision rounds",
    ],
    extraNote: "Delivered in high-res PNG, PDF & WhatsApp-ready sizes.",
  },
  {
    badge: "★ BEST WAY TO START",
    name: "Campaign Sprint",
    price: "$399",
    period: "(One-time)",
    desc: "For Ramadan, holidays, or Hajj launch",
    cta: "Select Campaign Sprint →",
    points: [
      "6 professional reels",
      "8 flyers + ad sizes",
      "English + Arabic",
      "First drafts in 24–48 hours",
      "2 revision rounds",
    ],
    extraNote: "Includes calm voice-only audio & Meta/TikTok ad hook variations.",
  },
  {
    badge: "MONTHLY",
    name: "Monthly Creative Partner",
    price: "$599",
    period: "/month",
    desc: "Your ongoing creative team",
    cta: "Become a Monthly Partner →",
    points: [
      "12 reels every month",
      "12 posters & carousels",
      "Up to 8 price/date updates",
      "English + Arabic",
      "Priority support + 2 revisions per item",
    ],
    extraNote: "Cancel anytime. Dedicated WhatsApp channel for quick updates.",
  },
];

const MARKETS = ["UK", "USA", "Canada", "UAE", "Pakistan", "Indonesia", "Malaysia"];

const FAQS = [
  {
    q: "Do you work with our brand colors and logo?",
    a: "Yes. Every reel cover, package poster, and WhatsApp flyer is built around your agency's logo, brand colors, and visual identity.",
  },
  {
    q: "Can you update prices or flight dates later?",
    a: "Yes. In the Monthly Partner plan we include up to 8 price and date updates per month, and we turn around urgent flyer updates quickly on WhatsApp.",
  },
  {
    q: "What if we need more revisions?",
    a: "Every package includes 2 clean revision rounds so details like hotel names, room tiers, and Arabic copy are 100% accurate. Extra edits can be added anytime.",
  },
  {
    q: "Do you use loud music in Umrah or Hajj videos?",
    a: "Never. We use calm voice-only audio, vocals-only nasheeds, or serene ambient soundscapes suited for Hajj and Umrah families.",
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
    service: "Free Sample Flyer / Reel Concept",
    plan: "Campaign Sprint ($399 One-time)",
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
      service: "Free Sample Flyer / Reel Concept",
      details: f.details || "We'd like a free sample flyer or short reel using one of our Umrah packages.",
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
    const msg = `Assalamu Alaikum Designoo! We're a Hajj & Umrah agency looking for creative support.\n\n• Name: ${form.name.trim()}\n• Agency: ${form.agency.trim()}${
      form.handle.trim() ? `\n• Instagram / Website: ${form.handle.trim()}` : ""
    }\n• Need: ${form.service}\n• Package: ${form.plan}${
      form.details.trim() ? `\n• Departure & Language: ${form.details.trim()}` : ""
    }`;
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
    setFormSent(true);
    setForm({
      name: "",
      agency: "",
      handle: "",
      service: "Free Sample Flyer / Reel Concept",
      plan: "Campaign Sprint ($399 One-time)",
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
              <span>Free Sample →</span>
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
                  HAJJ &amp; UMRAH ONLY
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A5A5A5]">
                  Creative agency for Hajj and Umrah agencies. We do not sell packages to pilgrims.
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
                { num: "02.", label: "Who we are", id: "about" },
                { num: "03.", label: "Our services", id: "services" },
                { num: "04.", label: "Our work", id: "projects" },
                { num: "05.", label: "Packages", id: "packages" },
                { num: "06.", label: "FAQ", id: "faq" },
                { num: "07.", label: "Contact", id: "inquiry" },
              ].map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => goTo(link.id)}
                  className="group flex items-baseline gap-4 py-1 text-left text-[28px] font-semibold leading-tight tracking-tight text-white transition-colors hover:text-[#A3B838] sm:text-[40px]"
                >
                  <span className="text-sm font-semibold text-[#A3B838]">{link.num}</span>
                  <span>{link.label}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs text-[#A5A5A5]">
            <p>© 2026 Designoo Studio — Hajj &amp; Umrah Creative Agency</p>
            <p className="font-arabic text-base text-[#A3B838]" dir="rtl">
              لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ
            </p>
          </div>
        </div>
      )}

      <main id="top">
        {/* 1. HERO — RECOMMENDED CALM, CLEAR CREATIVE POSITIONING */}
        <section className="cr-grid-lines relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-black px-5 pb-14 pt-24 text-center sm:pb-20 sm:pt-28">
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
            <div className="animate-cr-fade-up mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[1.6px] text-[#E5E5E5] backdrop-blur-md sm:text-xs">
              <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-[#A3B838]" />
              <span>DESIGNOO STUDIO · HAJJ &amp; UMRAH ONLY</span>
            </div>

            <h1 className="animate-cr-fade-up text-[clamp(34px,6vw,90px)] font-semibold leading-[1.03] tracking-[-0.04em] text-white [animation-delay:120ms]">
              Your creative team for
              <br />
              <span className="font-light text-[#A3B838]">Hajj &amp; Umrah agencies.</span>
            </h1>

            <p className="animate-cr-fade-up mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-[#C9C9C9] [animation-delay:260ms] sm:mt-6 sm:text-lg">
              We create calm, premium reels, posters, and WhatsApp flyers — only for agencies like yours. You focus on pilgrims and packages. We make every post look trustworthy and professional.
            </p>

            <div className="animate-cr-fade-up mt-8 flex flex-col items-center justify-center gap-3.5 [animation-delay:400ms] sm:mt-9 sm:flex-row sm:gap-5">
              <a
                href="#inquiry"
                className="inline-flex touch-manipulation items-center justify-center gap-2.5 rounded-full bg-[#A3B838] px-7 py-3.5 text-sm font-bold text-[#111111] transition-colors hover:bg-[#b5cb42] active:scale-[0.98]"
              >
                <span>Start a Project on WhatsApp</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={requestFreeSample}
                className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:border-[#A3B838] hover:text-[#A3B838] active:scale-[0.98]"
              >
                Get a Free Sample Flyer →
              </button>
            </div>

            <p className="animate-cr-fade-up mt-8 text-xs font-medium tracking-wide text-[#A5A5A5] [animation-delay:540ms] sm:text-sm">
              English + Arabic · Voice-only audio · First draft in 24 hours
            </p>
          </div>

          <a
            href="#markets"
            aria-label="Scroll down"
            className="absolute bottom-7 left-1/2 z-10 hidden h-[42px] w-[26px] -translate-x-1/2 justify-center rounded-[20px] border border-white/60 pt-2 sm:flex"
          >
            <span className="animate-cr-scroll h-2 w-1 rounded-full bg-[#A3B838]" />
          </a>
        </section>

        {/* GLOBAL MARKETS TRUST BAR */}
        <section id="markets" className="border-y border-white/10 bg-[#0C0C0C] px-4 py-6 sm:px-10">
          <div className="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
            <p className="text-xs font-semibold uppercase tracking-[1.5px] text-[#A3B838]">
              CREATIVE SUPPORT FOR AGENCIES IN
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold uppercase tracking-[1.8px] text-[#C9C9C9]">
              {MARKETS.map((m) => (
                <span key={m}>{m}</span>
              ))}
            </div>
          </div>
        </section>

        {/* 2. WHO WE ARE (#000) */}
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
                We work behind Hajj &amp; Umrah agencies.
              </h2>
              <p className="mt-5 text-[15px] font-medium leading-[1.75] text-white/90 sm:mt-6 sm:text-[17px]">
                We do not sell packages, visas, or hotels.
              </p>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#A5A5A5] sm:text-[17px] sm:leading-[1.85]">
                Designoo is creative support for Hajj and Umrah agencies worldwide. We make your reels, posters, ad creatives, and WhatsApp flyers in English and Arabic.
              </p>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#A5A5A5] sm:text-[17px] sm:leading-[1.85]">
                You focus on pilgrims, hotels, and departures. We make sure everything they see online looks clear, calm, and premium, so they message you with trust.
              </p>
              <div className="mt-7 sm:mt-8">
                <a
                  href="#services"
                  className="inline-flex touch-manipulation items-center gap-2.5 rounded-full bg-[#A3B838] px-7 py-3.5 text-sm font-bold text-[#111111] transition-colors hover:bg-[#b5cb42] active:scale-[0.98]"
                >
                  <span>See our services</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="pointer-events-none mt-6 select-none text-right sm:mt-8">
            <p className="text-[clamp(80px,21vw,340px)] font-semibold lowercase leading-[0.8] tracking-[-0.065em] text-[#A3B838]">
              creative
            </p>
          </div>
        </section>

        {/* 3. OUR SERVICES — 4 CREATIVE PILLARS */}
        <section id="services" className="bg-[#0C0C0C] px-4 py-16 sm:px-10 sm:py-28">
          <div className="mx-auto max-w-[1360px]">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div>
                <h6 className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[1.5px] text-white sm:text-[14px]">
                  <span className="h-2 w-2 rounded-full bg-[#A3B838]" /> OUR SERVICES
                </h6>
                <h2 className="mt-2.5 text-[clamp(32px,5.2vw,72px)] font-semibold leading-[1.05] tracking-[-0.035em] text-white">
                  Built for your agency
                </h2>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs font-medium text-[#A3B838] md:hidden">Swipe →</span>
                <a
                  href="#packages"
                  className="hidden items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#A3B838] hover:text-[#A3B838] sm:inline-flex"
                >
                  <span>See packages</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="no-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:mt-12 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 lg:grid-cols-4">
              {SERVICE_PILLARS.map((pillar) => (
                <article
                  key={pillar.title}
                  onClick={() => openDetailModal(pillar.title, pillar.items.join(" · "), pillar.image)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openDetailModal(pillar.title, pillar.items.join(" · "), pillar.image);
                    }
                  }}
                  className="cr-luxury-card group flex w-[82vw] max-w-[330px] shrink-0 snap-start cursor-pointer flex-col overflow-hidden rounded-[22px] border border-white/10 transition-all hover:border-[#A3B838]/60 active:scale-[0.99] md:w-auto md:max-w-none"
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
                    <ul className="mt-4 space-y-2.5 text-sm text-[#A5A5A5]">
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

            <p className="mt-8 text-center text-sm font-medium text-[#C9C9C9]">
              All work is calm and clean. Voice-only audio, no loud music.
            </p>
          </div>
        </section>

        {/* 4. WHY AGENCIES WORK WITH US + HOW IT WORKS (#000) */}
        <section id="process" className="bg-black px-4 py-16 sm:px-10 sm:py-24">
          <div className="mx-auto max-w-[1360px]">
            <div>
              <h6 className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[1.5px] text-white sm:text-[14px]">
                <span className="h-2 w-2 rounded-full bg-[#A3B838]" /> WHY AGENCIES WORK WITH US
              </h6>
              <h2 className="mt-2.5 text-[clamp(30px,4.5vw,60px)] font-semibold leading-[1.06] tracking-[-0.035em] text-white">
                Built around your sales flow
              </h2>

              <div className="mt-10 grid gap-5 md:grid-cols-3">
                {WHY_US.map((item) => (
                  <article key={item.title} className="cr-luxury-card rounded-[22px] border border-white/10 p-6 sm:p-8">
                    <span className="text-sm font-bold text-[#A3B838]">{item.num}</span>
                    <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#A5A5A5] sm:text-[15px]">{item.desc}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-16 border-t border-white/12 pt-16 sm:mt-24 sm:pt-20">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h6 className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[1.5px] text-white sm:text-[14px]">
                    <span className="h-2 w-2 rounded-full bg-[#A3B838]" /> HOW IT WORKS
                  </h6>
                  <h2 className="mt-2.5 text-[clamp(30px,4.5vw,60px)] font-semibold leading-[1.06] tracking-[-0.035em] text-white">
                    Three simple steps
                  </h2>
                </div>
                <a
                  href="#inquiry"
                  className="inline-flex items-center gap-2 rounded-full bg-[#A3B838] px-6 py-3 text-sm font-bold text-[#111111] transition-colors hover:bg-[#b5cb42]"
                >
                  <span>Start a project</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-10 grid gap-5 md:grid-cols-3">
                {HOW_IT_WORKS.map((step) => (
                  <article key={step.step} className="rounded-[22px] border border-white/12 bg-[#0C0C0C] p-6 sm:p-8">
                    <span className="inline-grid h-11 w-11 place-items-center rounded-full bg-[#A3B838] text-sm font-bold text-[#111111]">
                      {step.step}
                    </span>
                    <h3 className="mt-5 text-2xl font-semibold text-white">{step.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A5A5A5] sm:text-[15px]">{step.desc}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. OUR WORK — 3-ROW STRUCTURED PORTFOLIO (REELS, WHATSAPP FLYERS IN PHONE FRAME, POSTERS) */}
        <section id="projects" className="bg-[#0C0C0C] px-4 py-16 sm:px-10 sm:py-24">
          <div className="mx-auto max-w-[1360px]">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h6 className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[1.5px] text-white sm:text-[14px]">
                  <span className="h-2 w-2 rounded-full bg-[#A3B838]" /> OUR WORK
                </h6>
                <h2 className="mt-2.5 text-[clamp(34px,5vw,64px)] font-semibold leading-[1.05] tracking-[-0.035em] text-white">
                  Real examples of our calm,{" "}
                  <span className="font-light text-[#A3B838]">premium style</span>
                </h2>
              </div>
              <span className="rounded-full border border-white/15 bg-black/60 px-4 py-1.5 text-xs font-medium text-[#C9C9C9]">
                Sample style – your brand colors &amp; hotels will be used
              </span>
            </div>

            {/* ROW 1 — REELS */}
            <div className="mt-12">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-[1.6px] text-[#A3B838]">
                  01 · Vertical Reels (9:16)
                </h3>
                <span className="text-xs text-[#A5A5A5] md:hidden">Swipe →</span>
              </div>
              <div className="no-scrollbar -mx-4 mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0">
                {PORTFOLIO_REELS.map((item) => (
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
                    className="group w-[76vw] max-w-[320px] shrink-0 snap-start cursor-pointer md:w-auto md:max-w-none"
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
                      <span className="absolute inset-0 m-auto grid h-12 w-12 place-items-center rounded-full bg-[#A3B838] text-[#111111] shadow-xl transition-transform group-hover:scale-110">
                        <Play className="ml-0.5 h-5 w-5 fill-current" />
                      </span>
                    </div>
                    <h4 className="mt-3 text-base font-semibold text-white group-hover:text-[#A3B838]">
                      {item.title}
                    </h4>
                    <p className="mt-0.5 text-xs text-[#A5A5A5]">{item.caption}</p>
                  </article>
                ))}
              </div>
            </div>

            {/* ROW 2 — WHATSAPP FLYERS INSIDE PHONE FORWARD PREVIEW FRAME */}
            <div className="mt-14 border-t border-white/10 pt-12">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold uppercase tracking-[1.6px] text-[#A3B838]">
                  02 · WhatsApp Flyers (Forward-Ready)
                </h3>
                <p className="text-xs text-[#A5A5A5]">
                  Designed to stay clear when families forward them
                </p>
              </div>
              <div className="no-scrollbar -mx-4 mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0">
                {PORTFOLIO_WHATSAPP.map((item) => (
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
                    className="cr-luxury-card group w-[78vw] max-w-[330px] shrink-0 snap-start cursor-pointer rounded-[22px] border border-white/12 p-4 transition-all hover:border-[#A3B838]/60 md:w-auto md:max-w-none"
                  >
                    <div className="flex items-center justify-between border-b border-white/10 pb-2.5 text-[11px]">
                      <span className="flex items-center gap-2 font-semibold text-emerald-400">
                        <span className="h-2 w-2 rounded-full bg-emerald-400" /> WhatsApp Preview
                      </span>
                      <span className="text-[#8C8C8C]">Forwarded</span>
                    </div>
                    <div className="relative mt-3 aspect-[4/3] overflow-hidden rounded-[14px] bg-[#111111]">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute bottom-2.5 left-2.5 rounded-full bg-black/75 px-3 py-1 text-[10px] font-semibold text-[#A3B838] backdrop-blur">
                        {item.tag}
                      </span>
                    </div>
                    <h4 className="mt-3.5 text-base font-semibold text-white group-hover:text-[#A3B838]">
                      {item.title}
                    </h4>
                    <p className="mt-0.5 text-xs text-[#A5A5A5]">{item.caption}</p>
                  </article>
                ))}
              </div>
            </div>

            {/* ROW 3 — PACKAGE POSTERS & CAROUSELS */}
            <div className="mt-14 border-t border-white/10 pt-12">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold uppercase tracking-[1.6px] text-[#A3B838]">
                  03 · Package Posters &amp; Carousels
                </h3>
                <p className="text-xs text-[#A5A5A5]">English + Arabic versions available</p>
              </div>
              <div className="no-scrollbar -mx-4 mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0">
                {PORTFOLIO_POSTERS.map((item) => (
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
                    className="group w-[76vw] max-w-[320px] shrink-0 snap-start cursor-pointer md:w-auto md:max-w-none"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] border border-white/10 bg-[#111111]">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                      <span className="absolute left-3.5 top-3.5 rounded-full border border-white/25 bg-black/55 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur">
                        {item.tag}
                      </span>
                    </div>
                    <h4 className="mt-3 text-base font-semibold text-white group-hover:text-[#A3B838]">
                      {item.title}
                    </h4>
                    <p className="mt-0.5 text-xs text-[#A5A5A5]">{item.caption}</p>
                  </article>
                ))}
              </div>
            </div>

            {/* Bottom Free Sample Lead Magnet CTA */}
            <div className="mt-14 flex flex-col items-center justify-between gap-4 rounded-[22px] border border-[#A3B838]/30 bg-black p-6 text-center sm:flex-row sm:px-8 sm:text-left">
              <div>
                <p className="text-base font-semibold text-white sm:text-lg">
                  Want to see how your agency would look?
                </p>
                <p className="mt-1 text-xs text-[#A5A5A5] sm:text-sm">
                  Send us one hotel photo + package details — we’ll prepare a free sample flyer or reel concept.
                </p>
              </div>
              <button
                type="button"
                onClick={requestFreeSample}
                className="shrink-0 rounded-full bg-[#A3B838] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#111111] transition-colors hover:bg-[#b5cb42]"
              >
                Get a Free Sample →
              </button>
            </div>
          </div>
        </section>

        {/* 6. PACKAGES (#000) */}
        <section id="packages" className="bg-black px-4 py-16 sm:px-10 sm:py-24">
          <div className="mx-auto grid max-w-[1360px] items-start gap-10 lg:grid-cols-[0.36fr_0.64fr] lg:gap-12">
            <div>
              <h6 className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[1.5px] text-white sm:text-[14px]">
                <span className="h-2 w-2 rounded-full bg-[#A3B838]" /> PACKAGES
              </h6>
              <h2 className="mt-2.5 text-[clamp(34px,4.5vw,58px)] font-semibold leading-[1.06] tracking-[-0.035em] text-white">
                Simple packages built for agencies
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A5A5A5]">
                Start with one departure or work with us every month.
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
                  onClick={() =>
                    setPkgIdx((prev) => (prev - 1 + PACKAGE_SLIDES.length) % PACKAGE_SLIDES.length)
                  }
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
                        <span>What’s included</span>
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
                Delivery starts once we receive your photos, package details, and brand guidelines. All prices are fixed.
              </p>
            </div>
          </div>
        </section>

        {/* SHORT FAQ SECTION (#0C0C0C) */}
        <section id="faq" className="border-t border-white/10 bg-[#0C0C0C] px-4 py-16 sm:px-10 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <div className="text-center">
              <h6 className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[1.5px] text-white sm:text-[14px]">
                <span className="h-2 w-2 rounded-full bg-[#A3B838]" /> COMMON QUESTIONS
              </h6>
              <h2 className="mt-2.5 text-[clamp(30px,4.5vw,56px)] font-semibold tracking-[-0.035em] text-white">
                Quick Answers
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

        {/* 7. FINAL CTA + WHATSAPP BRIEF FORM (#inquiry) */}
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
                Need a creative team that already understands Hajj &amp; Umrah?
              </h2>
              <p className="max-w-xl text-sm text-[#A5A5A5] sm:text-base">
                Send us your next departure details and we’ll reply on WhatsApp with a clear plan and fixed price — usually within a few hours.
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
                  <option>Free Sample Flyer / Reel Concept</option>
                  <option>Video + Design Creative</option>
                  <option>Video Creative (Reels &amp; Hotel Videos)</option>
                  <option>Design Creative (Posters &amp; WhatsApp Flyers)</option>
                  <option>Ad Creative + Brand Creative</option>
                </select>
                <select
                  value={form.plan}
                  onChange={(e) => setForm({ ...form, plan: e.target.value })}
                  className={`${inputCls} sm:col-span-2`}
                >
                  <option>Campaign Sprint ($399 One-time)</option>
                  <option>Design Kit ($249 One-time)</option>
                  <option>Monthly Creative Partner ($599/month)</option>
                </select>
                <textarea
                  value={form.details}
                  onChange={(e) => setForm({ ...form, details: e.target.value })}
                  className={`${inputCls} min-h-[105px] resize-y sm:col-span-2`}
                  placeholder="Next departure month & language (English / Arabic)"
                />
              </div>

              {formError && (
                <p className="mt-4 text-sm font-medium text-rose-400" role="alert">
                  {formError}
                </p>
              )}

              {formSent && (
                <p className="mt-4 text-sm font-medium text-[#A3B838]" role="status">
                  Opened WhatsApp! We will reply with a clear plan and fixed price.
                </p>
              )}

              <button
                type="submit"
                className="mt-5 w-full touch-manipulation rounded-full bg-[#A3B838] py-4 text-sm font-bold uppercase tracking-wider text-[#111111] transition-colors hover:bg-[#b5cb42] active:scale-[0.99]"
              >
                Send My Brief on WhatsApp →
              </button>
              <p className="mt-4 text-center text-xs font-medium text-[#C9C9C9]">
                Free style sample available for serious agencies. · For Hajj &amp; Umrah agencies only.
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
              <a
                href="#inquiry"
                className="group mt-2 inline-flex items-center gap-3 text-[clamp(22px,3.2vw,44px)] font-semibold tracking-tight text-white sm:gap-4"
              >
                <span>Start a Project on WhatsApp</span>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#A3B838] text-[#111111] transition-transform group-hover:rotate-45 sm:h-[52px] sm:w-[52px]">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </a>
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
                Creative agency for Hajj &amp; Umrah agencies. We do not sell packages, visas, or hotels.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">What we make</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A5A5A5]">
                Video Creative, Design Creative, Ad Creative, and Brand Creative in English &amp; Arabic.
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
                Who we are
              </a>
              <a href="#services" className="hover:text-white">
                Our services
              </a>
              <a href="#projects" className="hover:text-white">
                Our work
              </a>
              <a href="#packages" className="hover:text-white">
                Packages
              </a>
              <a href="#faq" className="hover:text-white">
                FAQ
              </a>
            </nav>
            <p>© 2026 Designoo Studio. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* ALWAYS-VISIBLE STICKY WHATSAPP BUTTON (MOBILE + DESKTOP) */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-black/90 px-4 py-2.5 backdrop-blur-xl md:hidden">
        <div className="mx-auto flex max-w-md items-center gap-2.5">
          <button
            type="button"
            onClick={requestFreeSample}
            className="flex-1 touch-manipulation rounded-full bg-[#A3B838] py-3 text-xs font-bold uppercase tracking-wider text-[#111111] active:scale-[0.98]"
          >
            Free Sample Flyer
          </button>
          <a
            href={buildWhatsAppUrl("Assalamu Alaikum Designoo! We're a Hajj & Umrah agency interested in your creative services.")}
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

      {/* DESKTOP ALWAYS-VISIBLE WHATSAPP PILL + BACK TO TOP */}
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
                  SAMPLE STYLE · YOUR BRAND &amp; HOTELS USED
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
                  Get a Free Sample →
                </button>
                <button
                  type="button"
                  onClick={() =>
                    choosePlan("Campaign Sprint ($399 One-time)", `Interested in ${activeModalTitle}`)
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
