"use client";

import React, { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Menu,
  Minus,
  Play,
  Plus,
  X,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";

const HERO_CARDS = [
  {
    id: "umrah-reels",
    tag: "SHORT REELS",
    title: "Umrah Journey Stories",
    image: "/assets/umrah-reel-story.jpg",
    concept: "9:16 vertical storytelling with vocals-only nasheeds & bilingual subtitles.",
  },
  {
    id: "makkah-center",
    tag: "FLAGSHIP FILM",
    title: "Makkah & Haram Promos",
    image: "/assets/hajj-makkah-hero.jpg",
    concept: "High-trust campaign reels highlighting exact walk distance to Masjid al-Haram.",
  },
  {
    id: "creative-posters",
    tag: "POSTER DESIGN",
    title: "Package Flyers & Carousels",
    image: "/assets/hajj-creative-posters.jpg",
    concept: "Clean emerald & gold Umrah package flyers optimized for WhatsApp family sharing.",
  },
];

const TRUSTED_OPERATORS = [
  "UMRAH PACKAGES",
  "VIP HAJJ GROUPS",
  "HARAMAIN HOTELS",
  "RAMADAN REELS",
  "ZIYARAT GUIDES",
  "NUSUK CAROUSELS",
];

type ServiceItem = {
  id: string;
  title: string;
  shortDesc: string;
  deliverables: string;
  highlight: string;
  image: string;
};

const SERVICES: ServiceItem[] = [
  {
    id: "video-reels",
    title: "SHORT-FORM VIDEO & REELS",
    shortDesc:
      "Scroll-stopping vertical Reels, TikToks, and YouTube Shorts cut from your group footage, scholar talks, and hotel walkthroughs using vocals-only or serene Haram audio.",
    deliverables: "9:16 MP4 · Custom Covers · EN/AR Subtitles",
    highlight: "Turn casual phone footage from Makkah & Madinah into trusted family inquiries.",
    image: "/assets/umrah-reel-story.jpg",
  },
  {
    id: "package-posters",
    title: "PACKAGE POSTERS & FLYERS",
    shortDesc:
      "Uncluttered luxury Umrah & Hajj departure posters sized for Instagram feeds and WhatsApp status forwards—with crystal-clear dates, hotel distance, and direct booking CTAs.",
    deliverables: "IG 4:5 · WhatsApp 9:16 · Print PDF",
    highlight: "Designed so families can read prices, dates, and hotel tiers in three seconds.",
    image: "/assets/hajj-creative-posters.jpg",
  },
  {
    id: "seasonal-ads",
    title: "RAMADAN & HAJJ AD CAMPAIGNS",
    shortDesc:
      "Full seasonal launch packs for December school breaks, Last 10 Nights of Ramadan, and Dhul-Hijjah registrations engineered to lower lead costs on Meta and TikTok.",
    deliverables: "6 Promo Reels · 8 Launch Posters",
    highlight: "Bespoke creative hooks built around early-bird seats and group deadlines.",
    image: "/assets/hajj-makkah-hero.jpg",
  },
  {
    id: "educational-carousels",
    title: "EDUCATIONAL CAROUSELS & BRANDING",
    shortDesc:
      "Save-worthy Ihram checklists, Nusuk app step guides, and Madinah Ziyarat carousels crafted with dignified typography and authentic Islamic visual adab.",
    deliverables: "5–8 Slide Decks · Bilingual Type",
    highlight: "Earn saves and organic shares that position your agency as a caring guide.",
    image: "/assets/umrah-madinah-courtyard.jpg",
  },
];

type PlaybookItem = {
  meta: string;
  title: string;
  bgClass: string;
  accentText: string;
  summary: string;
  takeaways: string[];
};

const PLAYBOOKS: PlaybookItem[] = [
  {
    meta: "4 MIN READ · UMRAH VIDEO",
    title: "HOW 15-SECOND HARAM WALKTHROUGHS FILL UMRAH SEATS",
    bgClass: "bg-[#1A4B3A] text-white",
    accentText: "REEL HOOK BLUEPRINT",
    summary:
      "Families rarely book an expensive Umrah package from a static stock photo alone. Showing a 15-second real lobby-to-Haram courtyard clip removes hesitation instantly.",
    takeaways: [
      "Open with exact walking minutes to Masjid al-Haram or Nabawi Courtyard.",
      "Keep background audio vocals-only or serene room ambience.",
      "End every Reel with departure month + WhatsApp inquiry overlay.",
    ],
  },
  {
    meta: "3 MIN READ · POSTER DESIGN",
    title: "DESIGNING WHATSAPP PACKAGE FLYERS FAMILIES ACTUALLY FORWARD",
    bgClass: "bg-[#E9ECE9] text-[#111413]",
    accentText: "WHATSAPP FLYER SPEC",
    summary:
      "Overcrowded discount flyers get ignored in family WhatsApp groups. Clean visual hierarchy lets elders and youth immediately verify dates, airlines, and hotel proximity.",
    takeaways: [
      "Lead with month, nights, and Haram walk distance above price.",
      "Use high-contrast emerald/ivory typography readable at small mobile scale.",
      "Include clean English + optional Arabic headers cleanly aligned.",
    ],
  },
  {
    meta: "5 MIN READ · CAMPAIGN STRATEGY",
    title: "VOCALS-ONLY REEL HOOKS FOR RAMADAN & DHUL-HIJJAH LAUNCHES",
    bgClass: "bg-[#1B4BF5] text-white",
    accentText: "HALAL AUDIO PLAYBOOK",
    summary:
      "Respecting spiritual dignity increases viewer trust. Learn how serene pacing, scholar voiceovers, and clear ritual education outperform noisy promotional trends.",
    takeaways: [
      "Start launches 10–12 weeks before departure with serene teaser Reels.",
      "Pair Ihram checklist carousels with direct group package announcements.",
      "Reuse returning pilgrim testimonial audio over calm Makkah dusk clips.",
    ],
  },
];

const FAQS = [
  {
    q: "What creative services does Designoo offer for Hajj & Umrah agencies?",
    a: "We focus exclusively on creative production for Hajj & Umrah tour operators: short-form Reels & TikToks, luxury package posters, WhatsApp status flyers, hotel walkthrough edits, educational carousels, and seasonal launch ads.",
  },
  {
    q: "Do you use non-halal music or noisy clickbait styles?",
    a: "Never. Every edit uses vocals-only nasheeds, calm ambient Haram soundscapes, or clean voiceovers—maintaining full Islamic dignity and spiritual adab across every frame.",
  },
  {
    q: "Can you handle English and Arabic text on posters and captions?",
    a: "Yes. We craft clean bilingual English and Arabic posters, Hijri/Gregorian date callouts, and accurate Islamic terminology tailored to your community.",
  },
  {
    q: "What if our agency only has raw smartphone clips from past groups?",
    a: "Raw phone footage works great. Send us casual clips from Makkah, Madinah, airports, or hotel rooms—our editors turn them into high-trust, cohesive Reels in 24–48 hours.",
  },
  {
    q: "Are there any long-term contracts or lock-ins?",
    a: "No contracts required. Start with a one-off Poster & Flyer Kit ($249), a Campaign Launch Sprint ($399), or partner monthly ($599/mo) and cancel anytime.",
  },
];

type Inquiry = {
  name: string;
  agency: string;
  handle: string;
  service: string;
  plan: string;
  message: string;
};

export function DesignooAgencyHome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [langLabel, setLangLabel] = useState<"EN" | "EN/AR">("EN");
  const [activeServiceId, setActiveServiceId] = useState<string>("video-reels");
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [showAllPlaybooks, setShowAllPlaybooks] = useState(false);
  const [activePlaybookModal, setActivePlaybookModal] = useState<PlaybookItem | null>(null);
  const [showStudioModal, setShowStudioModal] = useState(false);
  const [form, setForm] = useState<Inquiry>({
    name: "",
    agency: "",
    handle: "",
    service: "Reels + Package Posters",
    plan: "Full Creative Partner ($599/mo)",
    message: "",
  });
  const [formSent, setFormSent] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  function goTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  }

  function choosePlan(plan: string, note?: string) {
    setForm((f) => ({ ...f, plan, message: note ?? f.message }));
    setActivePlaybookModal(null);
    setShowStudioModal(false);
    goTo("inquiry");
  }

  function submitInquiry(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    setFormSent(false);
    if (!form.name.trim() || !form.agency.trim()) {
      setFormError("Please add your name and Hajj & Umrah agency name.");
      return;
    }

    const msg = `Assalamu Alaikum Designoo! We'd like creative support for our Hajj & Umrah agency.\n\n• Name: ${form.name.trim()}\n• Agency: ${form.agency.trim()}${
      form.handle.trim() ? `\n• Instagram / Site: ${form.handle.trim()}` : ""
    }\n• Focus: ${form.service}\n• Plan: ${form.plan}${
      form.message.trim() ? `\n• Notes: ${form.message.trim()}` : ""
    }`;

    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
    setFormSent(true);
    setForm({
      name: "",
      agency: "",
      handle: "",
      service: "Reels + Package Posters",
      plan: "Full Creative Partner ($599/mo)",
      message: "",
    });
  }

  const activeService = SERVICES.find((s) => s.id === activeServiceId) ?? SERVICES[0];

  const inputCls =
    "w-full rounded-xl border border-[#E6EAE8] bg-[#FAFBFB] px-4 py-3.5 text-sm text-[#111413] outline-none placeholder:text-[#6B7270] focus:border-[#1A4B3A] focus:bg-white";

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#111413]">
      {/* HERO SECTION WITH TRANSPARENT OVERLAID NAVBAR (DRIBBBLE 26585082 SIGNATURE) */}
      <div className="dribbble-emerald-hero relative">
        <header className="relative z-40 mx-auto flex max-w-7xl items-center justify-between px-4 py-6 sm:px-8">
          <a href="#top" className="block shrink-0" aria-label="Designoo Home">
            <img
              src="/designoo-logo.png"
              alt="Designoo"
              style={{
                height: "36px",
                width: "126px",
                objectFit: "cover",
                objectPosition: "center",
                display: "block",
              }}
            />
          </a>

          <nav className="hidden items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.09em] text-white/75 lg:flex">
            <a href="#top" className="text-white transition-colors hover:text-white">
              HOME
            </a>
            <span className="text-white/35">•</span>
            <a href="#services" className="transition-colors hover:text-white">
              SERVICES
            </a>
            <span className="text-white/35">•</span>
            <a href="#about" className="transition-colors hover:text-white">
              STUDIO
            </a>
            <span className="text-white/35">•</span>
            <a href="#pricing" className="transition-colors hover:text-white">
              PRICING
            </a>
            <span className="text-white/35">•</span>
            <a href="#blog" className="transition-colors hover:text-white">
              GUIDES
            </a>
            <span className="text-white/35">•</span>
            <a href="#faq" className="transition-colors hover:text-white">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setLangLabel(langLabel === "EN" ? "EN/AR" : "EN")}
              className="hidden items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-white/90 hover:text-white sm:inline-flex"
            >
              <span>{langLabel}</span>
              <span className="text-[9px]">▾</span>
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-white/10 text-white lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </header>

        {menuOpen && (
          <nav className="mx-4 mb-4 rounded-2xl border border-white/15 bg-[#0F2F24]/95 p-4 text-white backdrop-blur-xl lg:hidden">
            <div className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-widest">
              <button type="button" onClick={() => goTo("services")} className="rounded-lg px-3 py-2.5 text-left hover:bg-white/10">
                Services
              </button>
              <button type="button" onClick={() => goTo("about")} className="rounded-lg px-3 py-2.5 text-left hover:bg-white/10">
                Studio
              </button>
              <button type="button" onClick={() => goTo("pricing")} className="rounded-lg px-3 py-2.5 text-left hover:bg-white/10">
                Pricing
              </button>
              <button type="button" onClick={() => goTo("blog")} className="rounded-lg px-3 py-2.5 text-left hover:bg-white/10">
                Guides
              </button>
              <button type="button" onClick={() => goTo("faq")} className="rounded-lg px-3 py-2.5 text-left hover:bg-white/10">
                FAQ
              </button>
              <button
                type="button"
                onClick={() => goTo("inquiry")}
                className="mt-2 rounded-full bg-white px-5 py-3 text-center text-[#0D100F]"
              >
                Start Agency Brief
              </button>
            </div>
          </nav>
        )}

        {/* CENTERED HERO STACK */}
        <section id="top" className="mx-auto max-w-7xl px-4 pb-12 pt-8 text-center sm:px-8 sm:pt-14">
          <p className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-white/85">
            <span className="h-1.5 w-1.5 rounded-full bg-[#6EE7B7]" />
            <span className="font-arabic text-sm text-[#D1FAE5]" dir="rtl">
              بِسْمِ اللَّهِ
            </span>
            <span>· Available For Licensed Hajj &amp; Umrah Agencies</span>
          </p>

          <h1 className="mx-auto mt-6 max-w-4xl text-[clamp(2.6rem,6.5vw,5rem)] font-extrabold uppercase leading-[1.03] tracking-[-0.025em] text-white">
            REELS. POSTERS.
            <br />
            DELIVER.
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-[#D8E5DF] sm:text-base">
            Future-proof creative production custom-built for Hajj &amp; Umrah travel agencies—turning raw bay &amp; Haram clips into Reels, WhatsApp package flyers, and booked departures.
          </p>

          <div className="mt-8 flex justify-center">
            <a
              href="#inquiry"
              className="inline-flex items-center gap-2 rounded-full bg-[#0D100F] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-white shadow-xl transition-transform hover:-translate-y-0.5"
            >
              SEE PACKAGES <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* 3-CARD FLOATING PREVIEW STRIP STRADDLING GREEN -> WHITE TRANSITION */}
          <div className="relative mt-14 flex items-center justify-between gap-4 sm:mt-16">
            <a
              href="#services"
              className="hidden items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#111413] hover:opacity-70 lg:inline-flex"
            >
              SEE PORTFOLIO <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <div className="mx-auto grid w-full max-w-4xl grid-cols-1 items-end gap-4 sm:grid-cols-3 sm:gap-5">
              {/* Left Thumbnail */}
              <div className="group relative overflow-hidden rounded-xl border border-black/10 bg-[#081C22] shadow-xl sm:h-[210px]">
                <img
                  src={HERO_CARDS[0].image}
                  alt={HERO_CARDS[0].title}
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
                <div className="absolute inset-x-0 bottom-0 p-3.5 text-left text-white">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-[#6EE7B7]">
                    {HERO_CARDS[0].tag}
                  </p>
                  <p className="text-sm font-semibold">{HERO_CARDS[0].title}</p>
                </div>
              </div>

              {/* Center Tall Flagship Card */}
              <div className="group relative overflow-hidden rounded-xl border border-black/10 bg-[#081C22] shadow-2xl sm:h-[265px]">
                <img
                  src={HERO_CARDS[1].image}
                  alt={HERO_CARDS[1].title}
                  className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-left text-white">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-[#6EE7B7]">
                    {HERO_CARDS[1].tag}
                  </p>
                  <p className="text-base font-bold">{HERO_CARDS[1].title}</p>
                </div>
              </div>

              {/* Right Thumbnail */}
              <div className="group relative overflow-hidden rounded-xl border border-black/10 bg-[#0E1A14] shadow-xl sm:h-[210px]">
                <img
                  src={HERO_CARDS[2].image}
                  alt={HERO_CARDS[2].title}
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
                <div className="absolute inset-x-0 bottom-0 p-3.5 text-left text-white">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-[#6EE7B7]">
                    {HERO_CARDS[2].tag}
                  </p>
                  <p className="text-sm font-semibold">{HERO_CARDS[2].title}</p>
                </div>
              </div>
            </div>

            <a
              href="#about"
              className="hidden items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#111413] hover:opacity-70 lg:inline-flex"
            >
              <span>SCROLL DOWN</span>
              <span className="grid h-7 w-7 place-items-center rounded-full bg-[#0D100F] text-white">
                <ArrowDown className="h-3.5 w-3.5" />
              </span>
            </a>
          </div>
        </section>
      </div>

      {/* TRUSTED BY HAJJ & UMRAH OPERATORS STRIP */}
      <section className="border-b border-[#E6EAE8] bg-white py-10">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <p className="text-xs font-medium tracking-wide text-[#6B7270]">
            Specialized Creative Formats For Hajj &amp; Umrah Operators Worldwide
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {TRUSTED_OPERATORS.map((label) => (
              <span
                key={label}
                className="text-xs font-bold uppercase tracking-[0.14em] text-[#9AA39F] transition-colors hover:text-[#111413]"
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION WITH TINTED EMERALD VIDEO CONTAINER */}
      <section id="about" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <h2 className="text-[clamp(1.9rem,4vw,2.75rem)] font-semibold tracking-tight text-[#111413]">
            About Dedicated Designoo Studio
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-[#6B7270]">
            We focus exclusively on creative design and short-form video editing for Hajj &amp; Umrah travel agencies—honoring sacred Makkah &amp; Madinah imagery with vocals-only soundscapes, clear Arabic/English layouts, and high-trust visuals.
          </p>
          <div className="mt-7 flex justify-center">
            <a
              href="#inquiry"
              className="inline-flex items-center gap-2 rounded-full bg-[#0D100F] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-transform hover:-translate-y-0.5"
            >
              SEE DETAILS <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setShowStudioModal(true)}
            aria-label="Preview creative showreel breakdown"
            className="group relative mt-12 block w-full overflow-hidden rounded-2xl border border-[#E6EAE8] bg-[#0F2F24] text-left shadow-xl"
          >
            <div className="relative aspect-[16/8.2] w-full">
              <img
                src="/assets/umrah-madinah-courtyard.jpg"
                alt="Madinah Masjid an-Nabawi serene creative visual"
                className="h-full w-full object-cover opacity-85 transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2F24]/90 via-[#0F2F24]/35 to-[#0F2F24]/25" />
              <div className="absolute inset-0 grid place-items-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-[#2E7D5B]/90 text-white shadow-2xl ring-4 ring-white/25 backdrop-blur transition-transform duration-300 group-hover:scale-110">
                  <Play className="ml-1 h-6 w-6 fill-current" />
                </span>
              </div>
              <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-center justify-between gap-2 text-white">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#A7F3D0]">
                    HALAL SOUND DESIGN · VOCALS ONLY &amp; HARAM AMBIENCE
                  </p>
                  <p className="text-base font-semibold sm:text-lg">
                    See How We Transform Raw Umrah Clips &amp; Package PDFs
                  </p>
                </div>
                <span className="rounded-full border border-white/25 bg-black/35 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider backdrop-blur">
                  PREVIEW REEL STRUCTURE
                </span>
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* SERVICES SECTION — DRIBBBLE 2-COLUMN HAIRLINE SPLIT */}
      <section id="services" className="border-t border-[#E6EAE8] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.42fr_0.58fr]">
            <div className="lg:sticky lg:top-24 lg:h-fit">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1A4B3A]">
                CREATIVE CAPABILITIES
              </p>
              <h2 className="mt-3 text-[clamp(1.9rem,3.6vw,2.65rem)] font-semibold leading-tight tracking-tight text-[#111413]">
                Explore Services Built For Umrah &amp; Hajj Agencies
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#6B7270]">
                From crisp WhatsApp-ready package flyers to emotional Reels edited from your group leader clips—every deliverable is tailored to Islamic travel agencies.
              </p>

              {/* Dynamic Preview Card for Active Service */}
              <div className="mt-8 overflow-hidden rounded-2xl border border-[#E6EAE8] bg-[#FAFBFB]">
                <div className="relative h-48 w-full overflow-hidden bg-[#0F2F24]">
                  <img
                    src={activeService.image}
                    alt={activeService.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-4 rounded-full bg-[#1A4B3A] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
                    {activeService.deliverables}
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-xs font-medium text-[#111413]">{activeService.highlight}</p>
                  <button
                    type="button"
                    onClick={() => choosePlan("Full Creative Partner ($599/mo)", `Interested in ${activeService.title}`)}
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#0D100F] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-white"
                  >
                    REQUEST THIS SERVICE <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="divide-y divide-[#E6EAE8] border-y border-[#E6EAE8]">
              {SERVICES.map((svc, idx) => {
                const isActive = svc.id === activeServiceId;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => setActiveServiceId(svc.id)}
                    className={`group flex w-full items-start justify-between gap-6 py-8 text-left transition-colors ${
                      isActive ? "bg-[#F7FAF8] px-5 -mx-2 rounded-xl" : "px-2 hover:bg-[#FAFBFB]"
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-semibold text-[#1A4B3A]">0{idx + 1}</span>
                        <h3 className="text-base font-bold uppercase tracking-wide text-[#111413] sm:text-lg">
                          {svc.title}
                        </h3>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[#6B7270]">{svc.shortDesc}</p>
                      <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-[#1A4B3A]">
                        {svc.deliverables}
                      </p>
                    </div>
                    <span
                      className={`mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all ${
                        isActive
                          ? "border-[#0D100F] bg-[#0D100F] text-white"
                          : "border-[#E6EAE8] bg-white text-[#111413] group-hover:border-[#0D100F]"
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* PRICING PACKAGES — CLEAN ARCHITECTURAL MONOCHROME + EMERALD FEATURED */}
      <section id="pricing" className="border-t border-[#E6EAE8] bg-[#FAFBFB] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1A4B3A]">
              TRANSPARENT AGENCY PACKAGES
            </p>
            <h2 className="mt-3 text-[clamp(1.9rem,4vw,2.75rem)] font-semibold tracking-tight text-[#111413]">
              Simple Creative Plans For Tour Operators
            </h2>
            <p className="mt-3 text-[15px] text-[#6B7270]">
              One Umrah group booking easily covers months of custom video editing and poster design.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:items-stretch">
            <article className="flex flex-col rounded-2xl border border-[#E6EAE8] bg-white p-7">
              <span className="w-fit rounded-full border border-[#E6EAE8] px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#6B7270]">
                DESIGN KIT
              </span>
              <h3 className="mt-5 text-xl font-bold text-[#111413]">Poster &amp; Flyer Kit</h3>
              <p className="mt-2 text-4xl font-extrabold tracking-tight text-[#111413]">$249</p>
              <p className="mt-3 text-sm leading-relaxed text-[#6B7270]">
                Package flyers, WhatsApp status posters, and Instagram highlights turned around quickly.
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-[#E6EAE8] pt-5 text-sm text-[#111413]">
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#1A4B3A]" /> 10 Custom Umrah &amp; Hajj Posters
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#1A4B3A]" /> 5 WhatsApp Vertical Promo Flyers
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#1A4B3A]" /> Bilingual English / Arabic Copy
                </li>
              </ul>
              <button
                type="button"
                onClick={() => choosePlan("Poster & Flyer Kit ($249)")}
                className="mt-auto pt-8"
              >
                <span className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#111413] py-3.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#111413] transition-colors hover:bg-[#0D100F] hover:text-white">
                  ORDER POSTER KIT <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            </article>

            <article className="flex flex-col rounded-2xl bg-[#0F2F24] p-7 text-white shadow-2xl">
              <span className="w-fit rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#A7F3D0]">
                MOST POPULAR · DONE-FOR-YOU
              </span>
              <h3 className="mt-5 text-xl font-bold">Full Creative Partner</h3>
              <p className="mt-2 text-4xl font-extrabold tracking-tight">
                $599 <span className="text-sm font-normal text-white/70">/ mo</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#D8E5DF]">
                Complete creative team: vertical Reels, package flyers, carousels, and rapid price/date updates.
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-white/15 pt-5 text-sm text-white/90">
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#6EE7B7]" /> 12 Short-Form Reels / TikToks / Shorts
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#6EE7B7]" /> 12 Package Posters &amp; Ritual Carousels
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#6EE7B7]" /> Priority 24h Turnaround &amp; Revisions
                </li>
              </ul>
              <button
                type="button"
                onClick={() => choosePlan("Full Creative Partner ($599/mo)")}
                className="mt-auto pt-8"
              >
                <span className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white py-3.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0D100F] transition-opacity hover:opacity-90">
                  START MONTHLY PARTNER <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </button>
            </article>

            <article className="flex flex-col rounded-2xl border border-[#E6EAE8] bg-white p-7">
              <span className="w-fit rounded-full border border-[#E6EAE8] px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#6B7270]">
                SEASONAL SPRINT
              </span>
              <h3 className="mt-5 text-xl font-bold text-[#111413]">Campaign Launch</h3>
              <p className="mt-2 text-4xl font-extrabold tracking-tight text-[#111413]">$399</p>
              <p className="mt-3 text-sm leading-relaxed text-[#6B7270]">
                Launch sprint for Ramadan Umrah, Winter School Holidays, or Hajj seat openings.
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-[#E6EAE8] pt-5 text-sm text-[#111413]">
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#1A4B3A]" /> 6 Promotional Umrah/Hajj Reels
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#1A4B3A]" /> 8 Launch Posters + Meta Ad Sizes
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#1A4B3A]" /> Vocals-Only Audio &amp; Revisions
                </li>
              </ul>
              <button
                type="button"
                onClick={() => choosePlan("Campaign Launch Sprint ($399)")}
                className="mt-auto pt-8"
              >
                <span className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#111413] py-3.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#111413] transition-colors hover:bg-[#0D100F] hover:text-white">
                  BOOK LAUNCH SPRINT <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* LATEST AGENCY PLAYBOOKS / BLOGS — DRIBBBLE IMAGE 3 ASYMMETRIC SPLIT */}
      <section id="blog" className="border-t border-[#E6EAE8] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.35fr_0.65fr]">
            <div>
              <h2 className="text-[clamp(1.9rem,3.6vw,2.6rem)] font-semibold leading-tight text-[#111413]">
                Latest Agency Playbooks
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#6B7270]">
                Practical notes on Hajj &amp; Umrah video pacing, WhatsApp package flyer layout, and high-trust seasonal launches.
              </p>
            </div>

            <div>
              <div className="divide-y divide-[#E6EAE8] border-y border-[#E6EAE8]">
                {(showAllPlaybooks ? PLAYBOOKS : PLAYBOOKS).map((post) => (
                  <article
                    key={post.title}
                    onClick={() => setActivePlaybookModal(post)}
                    className="group flex cursor-pointer flex-col gap-5 py-6 sm:flex-row sm:items-center"
                  >
                    <div
                      className={`flex h-24 w-full shrink-0 flex-col justify-between rounded-xl p-3.5 sm:w-44 ${post.bgClass}`}
                    >
                      <span className="text-[9px] font-bold uppercase tracking-widest opacity-80">
                        DESIGNOO NOTE
                      </span>
                      <span className="text-xs font-extrabold uppercase leading-tight">
                        {post.accentText}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-[#6B7270]">
                        {post.meta}
                      </p>
                      <h3 className="mt-1.5 text-base font-bold uppercase leading-snug text-[#111413] group-hover:text-[#1A4B3A] sm:text-lg">
                        {post.title}
                      </h3>
                    </div>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#E6EAE8] text-[#111413] transition-colors group-hover:border-[#0D100F] group-hover:bg-[#0D100F] group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </article>
                ))}
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => {
                    setShowAllPlaybooks(!showAllPlaybooks);
                    setActivePlaybookModal(PLAYBOOKS[0]);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0D100F] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-white"
                >
                  SEE MORE <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AGENCY INQUIRY BRIEF SECTION */}
      <section id="inquiry" className="border-t border-[#E6EAE8] bg-[#FAFBFB] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1A4B3A]">
                START ON WHATSAPP
              </p>
              <h2 className="mt-3 text-[clamp(1.9rem,3.6vw,2.65rem)] font-semibold leading-tight text-[#111413]">
                Ready For Your Next Umrah &amp; Hajj Campaign?
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#6B7270]">
                Tell us your travel agency name, departure season, and what creative assets you need. We reply quickly with sample reels and poster concepts.
              </p>
              <div className="mt-7 space-y-2.5 text-sm font-medium text-[#111413]">
                <p className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#1A4B3A]" /> Exclusive to Hajj &amp; Umrah Operators
                </p>
                <p className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#1A4B3A]" /> Vocals-Only Audio &amp; Islamic Adab
                </p>
                <p className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#1A4B3A]" /> 24–48 Hour Creative Turnaround
                </p>
              </div>
            </div>

            <form
              onSubmit={submitInquiry}
              className="rounded-2xl border border-[#E6EAE8] bg-white p-6 shadow-sm sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#111413]">
                    Your Name
                  </span>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={inputCls}
                    placeholder="Tariq"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#111413]">
                    Agency Name
                  </span>
                  <input
                    required
                    value={form.agency}
                    onChange={(e) => setForm({ ...form, agency: e.target.value })}
                    className={inputCls}
                    placeholder="Al-Noor Hajj & Umrah"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#111413]">
                    Instagram / Website
                  </span>
                  <input
                    value={form.handle}
                    onChange={(e) => setForm({ ...form, handle: e.target.value })}
                    className={inputCls}
                    placeholder="@youragency"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#111413]">
                    Creative Focus
                  </span>
                  <select
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className={inputCls}
                  >
                    <option>Reels + Package Posters</option>
                    <option>Short-Form Video Editing Only</option>
                    <option>Package Posters &amp; WhatsApp Flyers</option>
                    <option>Seasonal Ramadan / Hajj Launch</option>
                  </select>
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#111413]">
                    Package
                  </span>
                  <select
                    value={form.plan}
                    onChange={(e) => setForm({ ...form, plan: e.target.value })}
                    className={inputCls}
                  >
                    <option>Full Creative Partner ($599/mo)</option>
                    <option>Campaign Launch Sprint ($399)</option>
                    <option>Poster &amp; Flyer Kit ($249)</option>
                  </select>
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#111413]">
                    Project Notes
                  </span>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={`${inputCls} min-h-[100px] resize-y`}
                    placeholder="Upcoming departure month, bilingual EN/AR needs, or sample package details..."
                  />
                </label>
              </div>

              {formError && (
                <p className="mt-4 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm font-medium text-rose-700" role="alert">
                  {formError}
                </p>
              )}

              {formSent && (
                <div className="mt-4 rounded-xl border border-emerald-700/25 bg-emerald-600/10 px-4 py-3 text-sm text-emerald-950" role="status">
                  <p className="font-semibold">Opened WhatsApp! We will reply shortly, InshaAllah.</p>
                </div>
              )}

              <button
                type="submit"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0D100F] py-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-opacity hover:opacity-90"
              >
                SEND AGENCY BRIEF <ArrowUpRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* GENERAL FAQS GUIDE — DRIBBBLE OBSIDIAN BLACK (#070908) 2-COLUMN SPLIT */}
      <section id="faq" className="bg-[#070908] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.4fr_0.6fr]">
            <div>
              <h2 className="text-[clamp(1.9rem,3.6vw,2.6rem)] font-semibold leading-tight text-white">
                General FAQs Guide
              </h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#9AA8A1]">
                Answers on halal vocals-only audio, English/Arabic flyers, raw group clip editing, and rapid package updates.
              </p>
            </div>

            <div className="space-y-3">
              {FAQS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={item.q}
                    className="overflow-hidden rounded-[10px] border border-[#222825] bg-[#131715]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="text-sm font-semibold text-white sm:text-[15px]">{item.q}</span>
                      <span className="text-[#9AA8A1]">
                        {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="px-5 pb-5 text-sm leading-relaxed text-[#9AA8A1]">{item.a}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* OBSIDIAN FOOTER WITH EMERALD GLOW + GIANT WATERMARK WORDMARK */}
      <footer className="dribbble-footer-glow overflow-hidden border-t border-[#18241F] pt-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-12 lg:flex-row">
            <div>
              <a href="#top" className="inline-block" aria-label="Designoo Home">
                <img
                  src="/designoo-logo.png"
                  alt="Designoo"
                  style={{
                    height: "38px",
                    width: "132px",
                    objectFit: "cover",
                    objectPosition: "center",
                    display: "block",
                  }}
                />
              </a>

              <div className="mt-6 flex flex-wrap gap-6 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9AA8A1]">
                <a href="#top" className="hover:text-white">
                  HOME
                </a>
                <a href="#services" className="hover:text-white">
                  SERVICES
                </a>
                <a href="#pricing" className="hover:text-white">
                  PRICING
                </a>
                <a href="#blog" className="hover:text-white">
                  GUIDES
                </a>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <a
                  href="https://www.facebook.com/Designooxyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="grid h-9 w-9 place-items-center rounded-full bg-[#151917] text-[#9AA8A1] transition-colors hover:bg-[#1A4B3A] hover:text-white"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M13.5 22v-8.5h2.85l.43-3.3H13.5V8.1c0-.95.27-1.6 1.63-1.6h1.74V3.55c-.3-.04-1.33-.13-2.54-.13-2.52 0-4.24 1.54-4.24 4.36v2.42H7.25v3.3h2.84V22h3.41z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/designooxyz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="grid h-9 w-9 place-items-center rounded-full bg-[#151917] text-[#9AA8A1] transition-colors hover:bg-[#1A4B3A] hover:text-white"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5zm8.75 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
                  </svg>
                </a>
                <a
                  href="https://www.tiktok.com/@designooxyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="grid h-9 w-9 place-items-center rounded-full bg-[#151917] text-[#9AA8A1] transition-colors hover:bg-[#1A4B3A] hover:text-white"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52V6.79a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.09em] text-white">
                  PAGES
                </h3>
                <div className="mt-4 space-y-2.5 text-xs text-[#9AA8A1]">
                  <a href="#about" className="block hover:text-white">
                    About Studio
                  </a>
                  <a href="#services" className="block hover:text-white">
                    Creative Services
                  </a>
                  <a href="#pricing" className="block hover:text-white">
                    Agency Plans
                  </a>
                  <a href="#faq" className="block hover:text-white">
                    FAQs
                  </a>
                </div>
              </div>

              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.09em] text-white">
                  SERVICES
                </h3>
                <div className="mt-4 space-y-2.5 text-xs text-[#9AA8A1]">
                  <a href="#services" className="block hover:text-white">
                    Umrah &amp; Hajj Reels
                  </a>
                  <a href="#services" className="block hover:text-white">
                    Package Posters
                  </a>
                  <a href="#services" className="block hover:text-white">
                    WhatsApp Flyers
                  </a>
                  <a href="#services" className="block hover:text-white">
                    Seasonal Launch Ads
                  </a>
                </div>
              </div>

              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.09em] text-white">
                  CONTACT
                </h3>
                <div className="mt-4 space-y-2.5 text-xs text-[#9AA8A1]">
                  <a
                    href="mailto:hello@designoo.xyz"
                    className="block [overflow-wrap:anywhere] hover:text-white"
                  >
                    hello@designoo.xyz
                  </a>
                  <a
                    href="https://instagram.com/designooxyz"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block hover:text-white"
                  >
                    @designooxyz
                  </a>
                  <a href="#inquiry" className="block text-[#6EE7B7] hover:underline">
                    Start Brief →
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#18241F] pt-6 text-xs text-[#6B7270] sm:flex-row">
            <p>© 2026 Designoo — Hajj &amp; Umrah Creative Agency (designoo.xyz)</p>
            <p>Sharia-Mindful Creative Studio</p>
          </div>
        </div>

        {/* GIANT LOW-CONTRAST WATERMARK WORDMARK (SIGNATURE DRIBBBLE 26585082 FOOTER) */}
        <div
          className="pointer-events-none select-none overflow-hidden pt-4 text-center"
          aria-hidden="true"
        >
          <p className="text-[clamp(4.5rem,17.5vw,15rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.04em] text-[#15251E]">
            DESIGNOO
          </p>
        </div>
      </footer>

      {/* PLAYBOOK READER MODAL */}
      {activePlaybookModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setActivePlaybookModal(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-[#E6EAE8] bg-white p-6 text-[#111413] shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#1A4B3A]">
                  {activePlaybookModal.meta}
                </p>
                <h3 className="mt-2 text-xl font-bold uppercase leading-snug">
                  {activePlaybookModal.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActivePlaybookModal(null)}
                aria-label="Close modal"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#E6EAE8] text-[#111413] hover:bg-[#FAFBFB]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#6B7270]">{activePlaybookModal.summary}</p>
            <ul className="mt-5 space-y-2.5 rounded-xl bg-[#FAFBFB] p-4 text-sm text-[#111413]">
              {activePlaybookModal.takeaways.map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1A4B3A]" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() =>
                  choosePlan("Full Creative Partner ($599/mo)", `Interested in: ${activePlaybookModal.title}`)
                }
                className="flex-1 rounded-full bg-[#0D100F] py-3 text-[11px] font-semibold uppercase tracking-widest text-white"
              >
                APPLY TO OUR AGENCY →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STUDIO SHOWREEL MODAL */}
      {showStudioModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowStudioModal(false)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-2xl bg-[#0F2F24] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 w-full">
              <img
                src="/assets/hajj-makkah-hero.jpg"
                alt="Makkah showcase"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2F24] via-black/30 to-transparent" />
              <button
                type="button"
                onClick={() => setShowStudioModal(false)}
                aria-label="Close modal"
                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-black/60 text-white"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="absolute bottom-4 left-6 right-6">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-[#6EE7B7]">
                  CREATIVE STUDIO BREAKDOWN
                </p>
                <h3 className="text-xl font-bold">What Every Hajj &amp; Umrah Pack Includes</h3>
              </div>
            </div>
            <div className="p-6">
              <ul className="space-y-3 text-sm text-[#D8E5DF]">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#6EE7B7]" />
                  <span>Vocals-only nasheeds, serene ambient Haram soundscapes, or clean voiceovers.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#6EE7B7]" />
                  <span>Animated hotel proximity overlays (meters / walking minutes to Masjid al-Haram).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#6EE7B7]" />
                  <span>Matching WhatsApp vertical flyers &amp; Instagram 4:5 package posters.</span>
                </li>
              </ul>
              <button
                type="button"
                onClick={() => choosePlan("Full Creative Partner ($599/mo)")}
                className="mt-6 w-full rounded-full bg-white py-3.5 text-[11px] font-semibold uppercase tracking-widest text-[#0D100F]"
              >
                START YOUR CREATIVE PACK →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
