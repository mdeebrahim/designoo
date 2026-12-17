"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock3,
  Film,
  Image as ImageIcon,
  Layers,
  Menu,
  MessageCircle,
  Palette,
  Play,
  Send,
  ShieldCheck,
  Sparkles,
  UploadCloud,
  Video,
  X,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";

function RubElHizbMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect
        x="7.5"
        y="7.5"
        width="17"
        height="17"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <rect
        x="7.5"
        y="7.5"
        width="17"
        height="17"
        transform="rotate(45 16 16)"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="16" cy="16" r="2.2" fill="currentColor" />
    </svg>
  );
}

const HERO_SHOWCASE = [
  {
    id: "umrah-reels",
    tag: "SHORT VIDEO",
    title: "Umrah Journey Reels",
    subtitle: "9:16 Spiritual Storytelling",
    concept: "“Your family's first glance at the Kaaba—planned with peace of mind.”",
    specs: "Voiceover or vocals-only nasheed · Arabic/English captions · 4K vertical export",
    image: "/assets/umrah-reel-story.jpg",
  },
  {
    id: "makkah-flagship",
    tag: "CAMPAIGN FILM",
    title: "Makkah & Haram Promos",
    subtitle: "VIP & Family Packages",
    concept: "“Steps from Masjid al-Haram: December & Ramadan 5-Star Umrah Seats Open.”",
    specs: "Animated hotel distance badges · Smooth dusk grading · Direct WhatsApp CTA",
    image: "/assets/hajj-makkah-hero.jpg",
  },
  {
    id: "posters-print",
    tag: "CREATIVE DESIGN",
    title: "Package Posters & Flyers",
    subtitle: "WhatsApp & Instagram Ready",
    concept: "Luxury emerald-and-gold package flyers tailored for family forwards & IG feeds.",
    specs: "WhatsApp 9:16 status · IG 4:5 feed poster · Matching carousel breakdown slides",
    image: "/assets/hajj-creative-posters.jpg",
  },
  {
    id: "madinah-ziyarat",
    tag: "EDUCATIONAL REEL",
    title: "Madinah & Ziyarat Guides",
    subtitle: "Trust-Building Content",
    concept: "“3 places your group will visit in Madinah with our resident scholar.”",
    specs: "Split-screen maps · Clean calligraphic titles · Scholar intro lower-thirds",
    image: "/assets/umrah-madinah-courtyard.jpg",
  },
];

const MARQUEE_ITEMS = [
  "Umrah Package Posters",
  "Makkah & Madinah Reels",
  "WhatsApp Vertical Flyers",
  "Vocals-Only Video Edits",
  "Ramadan Campaign Kits",
  "Dhul-Hijjah Hajj Promos",
  "Bilingual EN / AR Design",
  "Carousel Ritual Guides",
];

type CreativeService = {
  category: string;
  title: string;
  desc: string;
  deliverable: string;
  hookExample: string;
  breakdown: string;
  image: string;
};

const CREATIVE_SERVICES: CreativeService[] = [
  {
    category: "SHORT-FORM VIDEO",
    title: "Hajj & Umrah Reels & Shorts",
    desc: "Reverent, high-retention 9:16 edits crafted from your raw pilgrim footage, hotel walkarounds, and scholar clips.",
    deliverable: "9:16 MP4 · Custom Covers",
    hookExample: "“What's actually included in a hassle-free 10-night VIP Umrah package?”",
    breakdown: "Opening serenity hook → hotel walk distance overlay → group testimonials → WhatsApp inquiry slide.",
    image: "/assets/umrah-reel-story.jpg",
  },
  {
    category: "GRAPHIC DESIGN",
    title: "Umrah Package Posters & Flyers",
    desc: "Clean, readable package posters built specifically for WhatsApp family sharing, Instagram feeds, and agency announcements.",
    deliverable: "IG 4:5 + WhatsApp 9:16",
    hookExample: "Clear visual hierarchy: departure dates, Haram walk time, airline, price, and direct hotline.",
    breakdown: "Hero Makkah/Madinah visual → gold border framing → verified package checklist → clear QR/WhatsApp CTA.",
    image: "/assets/hajj-creative-posters.jpg",
  },
  {
    category: "VIDEO EDITING",
    title: "Hotel & Haram Distance Walkthroughs",
    desc: "Turn simple smartphone lobby and room clips into polished trust-building videos showing exact proximity to the Haram.",
    deliverable: "Animated Route & Specs",
    hookExample: "“2-minute walk straight onto Masjid al-Haram courtyard—inside our Madinah hotel.”",
    breakdown: "Lobby walk-in → clean glassmorphic metric cards (meters to gate, buffet, Ziyarat) → booking prompt.",
    image: "/assets/umrah-madinah-courtyard.jpg",
  },
  {
    category: "EDUCATIONAL CAROUSELS",
    title: "Ritual, Checklist & Visa Carousels",
    desc: "Save-worthy Instagram & Facebook slide decks covering Ihram packing lists, Umrah steps, and Nusuk preparation.",
    deliverable: "5–8 Slide PDF & PNG",
    hookExample: "“First-Time Umrah Checklist: 7 things to pack before your flight to Jeddah.”",
    breakdown: "Editorial serif cover → numbered archival step cards → soft agency branding on final call-to-action slide.",
    image: "/assets/hajj-makkah-hero.jpg",
  },
  {
    category: "AD CREATIVES",
    title: "Ramadan & Seasonal Ad Campaigns",
    desc: "Direct-response video ads and carousel creatives built for Meta and TikTok to fill early-bird group departures.",
    deliverable: "3 Hook Variants + Copy",
    hookExample: "“Last 8 family rooms for Last 10 Nights of Ramadan Umrah—direct flights included.”",
    breakdown: "Urgency opener → calm credibility proof → transparent package highlights → lead form CTA.",
    image: "/assets/hajj-makkah-hero.jpg",
  },
  {
    category: "AFTER-TRIP PROOF",
    title: "Pilgrim Testimonial & Recap Edits",
    desc: "Warm post-trip highlight films and designed quote cards that turn returning pilgrims into your strongest referral engine.",
    deliverable: "Recap Film + Quote Card",
    hookExample: "“Why 42 families traveled with us for Umrah this winter—in their own words.”",
    breakdown: "Sincere pilgrim clip → serene background ambience → clean quote card framing → next departure invite.",
    image: "/assets/umrah-madinah-courtyard.jpg",
  },
];

const WORKFLOW_TABS: Record<
  string,
  { step: string; title: string; desc: string; icon: "upload" | "palette" | "film" | "layers" | "send" }[]
> = {
  "Monthly Partner": [
    { step: "01", title: "Package Brief", desc: "Share your upcoming Umrah dates, hotels, pricing PDFs, or raw clips in WhatsApp.", icon: "upload" },
    { step: "02", title: "Islamic Art Direction", desc: "We align typography, emerald/gold palettes, and respectful tone to your agency.", icon: "palette" },
    { step: "03", title: "Reels & Poster Craft", desc: "Simultaneous production of short videos, package posters, and carousel slides.", icon: "film" },
    { step: "04", title: "Sharia-Mindful Audio", desc: "Vocals-only nasheeds, ambient Haram serenity, or clean voiceovers—zero instruments.", icon: "layers" },
    { step: "05", title: "Ready to Launch", desc: "Delivered via Drive & WhatsApp in 24–48h with bilingual captions and covers.", icon: "send" },
  ],
  "Launch Sprint": [
    { step: "01", title: "Departure Specs", desc: "Send flight dates, Haram hotel names, scholarship guide bio, and seat pricing.", icon: "upload" },
    { step: "02", title: "Visual System", desc: "Cohesive flyer + Reel cover look designed for high-trust family WhatsApp forwards.", icon: "palette" },
    { step: "03", title: "6 Promos + 8 Posters", desc: "Rapid turnaround pack built for Ramadan, School Break, or Hajj registration.", icon: "film" },
    { step: "04", title: "EN / AR Polishing", desc: "Accurate Islamic terminology, crisp diacritics, and verified details review.", icon: "layers" },
    { step: "05", title: "Campaign Live", desc: "Everything sized for IG Reels, Feed, TikTok, Meta Ads, and WhatsApp Status.", icon: "send" },
  ],
  "Design & Edit Only": [
    { step: "01", title: "Drop Raw Media", desc: "Send raw phone footage from group leaders or simple bullet points for posters.", icon: "upload" },
    { step: "02", title: "Hook & Layout", desc: "Clean storyboarding for Reels and uncluttered readable grids for pricing flyers.", icon: "palette" },
    { step: "03", title: "Pro Edit & Grade", desc: "Warm dusk color grading, crisp animated maps, and bilingual subtitle styling.", icon: "film" },
    { step: "04", title: "Quick Revisions", desc: "Fast turnaround adjustments on seat prices, dates, or Arabic copy.", icon: "layers" },
    { step: "05", title: "Source & Exports", desc: "High-res PNG, PDF print sheets, and 4K vertical MP4s ready immediately.", icon: "send" },
  ],
};

function WorkflowIcon({ kind }: { kind: "upload" | "palette" | "film" | "layers" | "send" }) {
  const cls = "h-5 w-5 text-[#081C15]";
  if (kind === "upload") return <UploadCloud className={cls} />;
  if (kind === "palette") return <Palette className={cls} />;
  if (kind === "film") return <Film className={cls} />;
  if (kind === "layers") return <Layers className={cls} />;
  return <Send className={cls} />;
}

const FAQS = [
  {
    q: "Do you use non-halal music or flashy clickbait in videos?",
    a: "Never. Every Hajj & Umrah video uses either vocals-only nasheeds, calm ambient Haram soundscapes, or clean voiceovers—maintaining complete spiritual dignity and adab.",
  },
  {
    q: "What creative services do you include for Hajj & Umrah agencies?",
    a: "We handle short-form video editing (Reels, TikTok, Shorts), Umrah/Hajj package posters, WhatsApp status flyers, hotel walkthrough edits, educational carousels, and paid social ad creatives.",
  },
  {
    q: "Can you include Arabic text or bilingual English/Arabic layouts?",
    a: "Yes. We design clean bilingual English and Arabic typography with verified spelling for Islamic terms, dates (Hijri & Gregorian), and call-to-action flyers.",
  },
  {
    q: "What if our agency only has raw phone footage from past groups?",
    a: "That works wonderfully. Our editors transform casual smartphone clips from Makkah, Madinah, airports, and hotel lobbies into cohesive, emotional promotional Reels.",
  },
  {
    q: "Can you also design WhatsApp-friendly flyers when dates or prices change?",
    a: "Yes. Hajj & Umrah seat availability and airline rates move fast—we turn around poster price or date updates quickly so your sales team always shares accurate flyers.",
  },
  {
    q: "Do you work with licensed agencies in the UK, US, Canada, UAE, or worldwide?",
    a: "Yes. We serve Hajj & Umrah operators globally—adapting currency (USD, GBP, CAD, AED, SAR, EUR), visa notes, and seasonal departures to your local audience.",
  },
  {
    q: "How fast is delivery and how do revisions work?",
    a: "First creative drafts are delivered within 24–48 hours, with dedicated revisions included so every hotel distance, package price, and scholarly title is 100% accurate.",
  },
  {
    q: "Are there any long-term contracts?",
    a: "No long-term lock-in. Start with a single Poster Kit or Campaign Sprint, or partner monthly and pause or cancel anytime.",
  },
];

type Inquiry = {
  name: string;
  agency: string;
  whatsapp: string;
  service: string;
  plan: string;
  message: string;
};

export function DesignooAgencyHome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedArchIdx, setSelectedArchIdx] = useState<number>(1);
  const [activeWorkflow, setActiveWorkflow] = useState<string>("Monthly Partner");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [modalService, setModalService] = useState<CreativeService | null>(null);
  const [quickWaMsg, setQuickWaMsg] = useState("");
  const [form, setForm] = useState<Inquiry>({
    name: "",
    agency: "",
    whatsapp: "",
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
    setForm((f) => ({
      ...f,
      plan,
      message: note ?? f.message,
    }));
    setModalService(null);
    goTo("inquiry");
  }

  function sendQuickWhatsApp(e: React.FormEvent) {
    e.preventDefault();
    const text =
      quickWaMsg.trim() ||
      "Assalamu Alaikum Designoo! We run a Hajj & Umrah travel agency and would love to discuss Reels and package poster design.";
    window.open(buildWhatsAppUrl(text), "_blank", "noopener,noreferrer");
  }

  function submitInquiry(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    setFormSent(false);
    if (!form.name.trim() || !form.agency.trim()) {
      setFormError("Please enter your name and Hajj & Umrah agency name.");
      return;
    }

    const msg = `Assalamu Alaikum Designoo! We'd like creative support for our Hajj & Umrah agency.\n\n• Name: ${form.name.trim()}\n• Agency: ${form.agency.trim()}${
      form.whatsapp.trim() ? `\n• Agency Contact / IG: ${form.whatsapp.trim()}` : ""
    }\n• Creative Focus: ${form.service}\n• Plan: ${form.plan}${
      form.message.trim() ? `\n• Notes: ${form.message.trim()}` : ""
    }`;

    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
    setFormSent(true);
    setForm({
      name: "",
      agency: "",
      whatsapp: "",
      service: "Reels + Package Posters",
      plan: "Full Creative Partner ($599/mo)",
      message: "",
    });
  }

  const activeShowcase = HERO_SHOWCASE[selectedArchIdx];
  const workflowSteps = WORKFLOW_TABS[activeWorkflow];

  const inputCls =
    "w-full rounded-xl border border-[#081C15]/15 bg-white px-4 py-3.5 text-[15px] text-[#0D1B16] outline-none placeholder:text-[#4A5952]/70 focus:border-[#C8A24B] focus:ring-2 focus:ring-[#C8A24B]/20";

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAF7F0] text-[#0D1B16]">
      {/* HEADER — REFINED IVORY + GOLD */}
      <header className="sticky top-0 z-50 border-b border-[#081C15]/10 bg-[#FAF7F0]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <a href="#top" className="block shrink-0" aria-label="Designoo Home">
            <img
              src="/designoo-logo.png"
              alt="Designoo"
              style={{
                height: "42px",
                width: "145px",
                objectFit: "cover",
                objectPosition: "center",
                display: "block",
                filter: "brightness(0)",
              }}
            />
          </a>

          <nav className="hidden items-center gap-8 text-[14px] font-medium text-[#0D1B16]/85 lg:flex">
            <a href="#why" className="transition-colors hover:text-[#C8A24B]">
              Why Designoo
            </a>
            <a href="#services" className="transition-colors hover:text-[#C8A24B]">
              Services
            </a>
            <a href="#showcase" className="transition-colors hover:text-[#C8A24B]">
              Showcase
            </a>
            <a href="#workflow" className="transition-colors hover:text-[#C8A24B]">
              Workflow
            </a>
            <a href="#pricing" className="transition-colors hover:text-[#C8A24B]">
              Packages
            </a>
            <a href="#faq" className="transition-colors hover:text-[#C8A24B]">
              FAQs
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="#inquiry"
              className="hidden items-center gap-2 rounded-full bg-[#081C15] px-6 py-2.5 text-sm font-medium text-[#FAF7F0] transition-colors hover:bg-[#0D2B20] sm:inline-flex"
            >
              <span>Start Creative Pack</span>
              <ArrowRight className="h-4 w-4 text-[#E6CB81]" />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="grid h-10 w-10 place-items-center rounded-full border border-[#081C15]/15 bg-white text-[#081C15] lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-[#081C15]/10 bg-[#FAF7F0] px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-1 text-[15px] font-medium">
              <button type="button" onClick={() => goTo("why")} className="rounded-xl px-3 py-3 text-left hover:bg-[#081C15]/5">
                Why Designoo
              </button>
              <button type="button" onClick={() => goTo("services")} className="rounded-xl px-3 py-3 text-left hover:bg-[#081C15]/5">
                Services
              </button>
              <button type="button" onClick={() => goTo("showcase")} className="rounded-xl px-3 py-3 text-left hover:bg-[#081C15]/5">
                Showcase
              </button>
              <button type="button" onClick={() => goTo("workflow")} className="rounded-xl px-3 py-3 text-left hover:bg-[#081C15]/5">
                Workflow
              </button>
              <button type="button" onClick={() => goTo("pricing")} className="rounded-xl px-3 py-3 text-left hover:bg-[#081C15]/5">
                Packages
              </button>
              <button type="button" onClick={() => goTo("faq")} className="rounded-xl px-3 py-3 text-left hover:bg-[#081C15]/5">
                FAQs
              </button>
              <button
                type="button"
                onClick={() => goTo("inquiry")}
                className="mt-2 rounded-full bg-[#081C15] px-5 py-3.5 text-center font-medium text-[#FAF7F0]"
              >
                Start Creative Pack
              </button>
            </div>
          </nav>
        )}
      </header>

      <main id="top">
        {/* HERO SECTION — DEEP SANCTUARY EMERALD + GEOMETRIC LATTICE + ARCHED SHOWCASE */}
        <section className="islamic-lattice relative overflow-hidden bg-[#081C15] pb-16 pt-12 text-[#FAF7F0] sm:pb-24 sm:pt-16">
          <div
            className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[#C8A24B]/12 blur-[130px]"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
            <div className="inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-[#C8A24B]/35 bg-[#0D2B20]/90 px-4 py-1.5 text-xs font-medium tracking-wide text-[#E6CB81]">
              <RubElHizbMark className="h-4 w-4 text-[#C8A24B]" />
              <span className="font-arabic text-sm text-[#E6CB81]" dir="rtl">
                لَبَّيْكَ
              </span>
              <span className="text-[#C8A24B]/50">•</span>
              <span>CREATIVE AGENCY FOR HAJJ &amp; UMRAH OPERATORS</span>
            </div>

            <h1 className="font-editorial mx-auto mt-6 max-w-4xl text-[clamp(2.65rem,6.2vw,4.75rem)] font-semibold leading-[1.03] tracking-[-0.015em] text-[#FAF7F0]">
              Dignified Visual Storytelling for{" "}
              <span className="gold-shimmer-text italic">Sacred Journeys.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-[1.7] text-[#FAF7F0]/80 sm:text-lg">
              We serve licensed Hajj &amp; Umrah travel agencies with short-form Reels, luxury package posters, WhatsApp flyers, and Ramadan-to-Dhul-Hijjah campaign visuals—crafted with clarity, trust, and Islamic adab.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#inquiry"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C8A24B] px-8 py-4 text-[15px] font-semibold text-[#081C15] shadow-[0_14px_34px_-10px_rgba(200,162,75,0.6)] transition-all hover:bg-[#E6CB81] sm:w-auto"
              >
                Launch Your Agency Pack <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => goTo("services")}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#FAF7F0]/25 bg-white/5 px-7 py-4 text-[15px] font-medium text-[#FAF7F0] backdrop-blur transition-colors hover:bg-white/10 sm:w-auto"
              >
                <Play className="h-4 w-4 fill-[#E6CB81] text-[#E6CB81]" />
                Explore Deliverables
              </button>
            </div>

            <p className="mt-5 text-xs font-medium tracking-wide text-[#FAF7F0]/65">
              Vocals-Only / Ambient Soundscapes · English &amp; Arabic Design · 24–48h Turnaround
            </p>
          </div>

          {/* ARCH-FRAMED INTERACTIVE CREATIVE SHOWCASE */}
          <div className="relative mx-auto mt-12 max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
              {HERO_SHOWCASE.map((item, idx) => {
                const selected = idx === selectedArchIdx;
                return (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => setSelectedArchIdx(idx)}
                    className={`group relative text-left transition-all duration-300 ${
                      selected ? "-translate-y-1.5" : "opacity-85 hover:opacity-100"
                    }`}
                  >
                    <div
                      className={`arch-card-mask relative aspect-[3/4] overflow-hidden border transition-all duration-300 ${
                        selected
                          ? "border-[#E6CB81] shadow-[0_24px_60px_-15px_rgba(200,162,75,0.4)] ring-2 ring-[#C8A24B]/30"
                          : "border-[#C8A24B]/25"
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#081C15] via-[#081C15]/25 to-transparent"
                        aria-hidden="true"
                      />
                      <span className="absolute left-1/2 top-4 -translate-x-1/2 rounded-full border border-[#C8A24B]/40 bg-[#081C15]/75 px-3 py-1 text-[10px] font-semibold tracking-wider text-[#E6CB81] backdrop-blur">
                        {item.tag}
                      </span>
                      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                        <p className="text-[11px] font-medium uppercase tracking-wider text-[#E6CB81]">
                          {item.subtitle}
                        </p>
                        <h2 className="font-editorial mt-0.5 text-xl font-semibold text-white sm:text-2xl">
                          {item.title}
                        </h2>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Format Breakdown Strip */}
            <div className="mx-auto mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#C8A24B]/30 bg-[#0D2B20]/90 p-5 text-left backdrop-blur md:flex-row md:items-center">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E6CB81]">
                  <RubElHizbMark className="h-3.5 w-3.5" />
                  <span>{activeShowcase.title} · Creative Blueprint</span>
                </div>
                <p className="mt-1.5 text-sm font-medium text-white sm:text-base">
                  {activeShowcase.concept}
                </p>
                <p className="mt-1 text-xs text-[#FAF7F0]/70">{activeShowcase.specs}</p>
              </div>
              <button
                type="button"
                onClick={() => choosePlan("Full Creative Partner ($599/mo)", `Interested in ${activeShowcase.title}`)}
                className="shrink-0 rounded-full bg-[#C8A24B] px-5 py-2.5 text-xs font-semibold text-[#081C15] transition-colors hover:bg-[#E6CB81]"
              >
                Request This Style →
              </button>
            </div>
          </div>
        </section>

        {/* MARQUEE STRIP */}
        <section className="border-b border-[#081C15]/10 bg-[#F2ECE1] py-5">
          <div className="marquee-edge-fade mx-auto max-w-7xl overflow-hidden">
            <div className="animate-soft-marquee items-center gap-5">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="inline-flex shrink-0 items-center gap-2.5 text-sm font-semibold tracking-wide text-[#081C15]/85"
                >
                  <RubElHizbMark className="h-3.5 w-3.5 text-[#C8A24B]" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* WHY HAJJ & UMRAH AGENCIES CHOOSE US */}
        <section id="why" className="islamic-lattice-light mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C8A24B]/40 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#081C15]">
              <RubElHizbMark className="h-3.5 w-3.5 text-[#C8A24B]" />
              Niche Specialization
            </span>
            <h2 className="font-editorial mt-4 text-[clamp(2.1rem,4.5vw,3.3rem)] font-semibold leading-tight text-[#081C15]">
              Why Hajj &amp; Umrah Agencies Trust Designoo
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#4A5952]">
              Generic marketing agencies treat Umrah like a beach holiday. We honor the spiritual significance of the Haramain while designing crisp creative assets that build family trust.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                num: "01",
                title: "Spiritual Dignity & Adab",
                desc: "Vocals-only nasheeds, calm Haram ambient soundscapes, and reverent visual pacing—never distracting clickbait.",
                icon: ShieldCheck,
              },
              {
                num: "02",
                title: "Built For Group Inquiries",
                desc: "Package flyers and Reels highlight what families actually check first: Haram walk distance, hotel tier, and guide support.",
                icon: Sparkles,
              },
              {
                num: "03",
                title: "Videos + Posters Together",
                desc: "Consistent branding across your Instagram Reels, WhatsApp broadcast flyers, Facebook promos, and printed brochures.",
                icon: Palette,
              },
              {
                num: "04",
                title: "24–48h Done-For-You Speed",
                desc: "Flight rates and group dates shift quickly. Send us updates on WhatsApp and get ready-to-share posters & edits fast.",
                icon: Clock3,
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.num}
                  className="group flex flex-col rounded-[22px] border border-[#081C15]/10 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C8A24B] hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#081C15] text-[#E6CB81]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-editorial text-2xl font-bold text-[#C8A24B]">{card.num}</span>
                  </div>
                  <h3 className="font-editorial mt-6 text-2xl font-semibold text-[#081C15]">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#4A5952]">{card.desc}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* DONE-FOR-YOU BANNER */}
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24">
          <div className="islamic-lattice relative overflow-hidden rounded-[28px] border border-[#C8A24B]/30 bg-[#081C15] px-6 py-12 text-[#FAF7F0] shadow-2xl sm:px-12 sm:py-16">
            <div className="relative grid items-center gap-8 lg:grid-cols-2">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#C8A24B]/40 bg-[#0D2B20] px-4 py-1.5 text-xs font-semibold text-[#E6CB81]">
                  One Dedicated Creative Studio
                </span>
                <h2 className="font-editorial mt-5 text-[clamp(2rem,3.8vw,2.9rem)] font-semibold leading-tight">
                  You Care for the Pilgrims. We Handle Every Reel &amp; Poster.
                </h2>
                <p className="mt-4 text-[16px] leading-relaxed text-[#FAF7F0]/80">
                  No need to juggle separate freelance editors and graphic designers. Drop your itinerary, hotel list, or raw group clips—we deliver polished videos, flyers, captions, and carousels ready to publish.
                </p>
              </div>
              <div className="rounded-[22px] border border-[#C8A24B]/25 bg-[#0D2B20]/90 p-6 sm:p-7">
                <div className="flex items-center justify-between text-xs font-semibold tracking-wider text-[#E6CB81]">
                  <span>INCLUDED IN DONE-FOR-YOU</span>
                  <span>EN + AR READY</span>
                </div>
                <ul className="mt-5 space-y-3 text-sm text-[#FAF7F0]/90">
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#C8A24B]" /> Short-Form Reels, TikToks &amp; YouTube Shorts
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#C8A24B]" /> Umrah &amp; Hajj Package Posters + WhatsApp Flyers
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#C8A24B]" /> Arabic/English Calligraphic Titles &amp; Captions
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#C8A24B]" /> Vocals-Only Audio or Serene Haram Ambience
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#C8A24B]" /> Seasonal Ramadan, December &amp; Dhul-Hijjah Campaigns
                  </li>
                </ul>
                <button
                  type="button"
                  onClick={() => goTo("pricing")}
                  className="mt-6 w-full rounded-full bg-[#C8A24B] py-3.5 text-sm font-semibold text-[#081C15] transition-colors hover:bg-[#E6CB81]"
                >
                  View Creative Packages
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE CREATIVE SERVICES GRID (6 CLICKABLE CARDS -> MODAL) */}
        <section id="services" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#C8A24B]">
              Creative Deliverables
            </p>
            <h2 className="font-editorial mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] font-semibold leading-tight text-[#081C15]">
              Everything Your Agency Needs to Fill Departures
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#4A5952]">
              Click any creative service below to preview the exact structure, visual specs, and booking angle we build for Hajj &amp; Umrah agencies.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CREATIVE_SERVICES.map((item) => (
              <article
                key={item.title}
                onClick={() => setModalService(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setModalService(item);
                  }
                }}
                className="group cursor-pointer overflow-hidden rounded-[22px] border border-[#081C15]/10 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C8A24B] hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-[16px] bg-[#081C15]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#081C15]/85 via-transparent to-[#081C15]/20" />
                  <span className="absolute left-3 top-3 rounded-full bg-[#081C15]/80 px-3 py-1 text-[10px] font-semibold tracking-wider text-[#E6CB81] backdrop-blur">
                    {item.category}
                  </span>
                  <span className="absolute bottom-3 right-3 rounded-full bg-[#FAF7F0]/95 px-3 py-1 text-[11px] font-semibold text-[#081C15]">
                    {item.deliverable}
                  </span>
                </div>
                <div className="px-2 pb-2 pt-5">
                  <h3 className="font-editorial text-2xl font-semibold leading-snug text-[#081C15]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5952]">{item.desc}</p>
                  <p className="mt-3 text-xs font-semibold text-[#9A7828] group-hover:text-[#081C15]">
                    Inspect Creative Spec →
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* HERITAGE SHOWCASE SPLIT ROWS */}
        <section id="showcase" className="border-y border-[#081C15]/10 bg-[#F2ECE1] py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-editorial text-[clamp(2.1rem,4.5vw,3.3rem)] font-semibold leading-tight text-[#081C15]">
                Crafted Across Video, Print &amp; Social Feeds
              </h2>
              <p className="mt-3 text-[16px] leading-relaxed text-[#4A5952]">
                Cohesive visual identity that elevates your agency above low-effort discount flyers.
              </p>
            </div>

            <div className="mt-12 space-y-8">
              <div className="grid items-stretch gap-6 lg:grid-cols-2">
                <div className="grid grid-cols-2 gap-3">
                  <div className="overflow-hidden rounded-[22px] border border-[#081C15]/10">
                    <img
                      src="/assets/hajj-makkah-hero.jpg"
                      alt="Makkah twilight editorial visual"
                      className="h-full min-h-[260px] w-full object-cover"
                    />
                  </div>
                  <div className="grid grid-rows-2 gap-3">
                    <div className="overflow-hidden rounded-[22px] border border-[#081C15]/10">
                      <img
                        src="/assets/umrah-madinah-courtyard.jpg"
                        alt="Madinah shaded courtyards"
                        className="h-full min-h-[125px] w-full object-cover"
                      />
                    </div>
                    <div className="overflow-hidden rounded-[22px] border border-[#081C15]/10">
                      <img
                        src="/assets/umrah-reel-story.jpg"
                        alt="Pilgrim spiritual frame"
                        className="h-full min-h-[125px] w-full object-cover"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex flex-col justify-center rounded-[24px] border border-[#081C15]/10 bg-[#FAF7F0] p-7 sm:p-10">
                  <span className="w-fit rounded-full bg-[#081C15] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#E6CB81]">
                    Short-Form Video Production
                  </span>
                  <h3 className="font-editorial mt-4 text-3xl font-semibold text-[#081C15] sm:text-4xl">
                    Emotional Reels That Spark Family Conversations
                  </h3>
                  <p className="mt-4 text-[16px] leading-relaxed text-[#4A5952]">
                    Bookings start around the family dinner table when someone shares a moving Reel. We edit your Makkah &amp; Madinah clips, scholar talks, and hotel previews with serene color grading, clear Arabic/English subtitles, and crisp calls to message your team.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {["Vocals-Only Audio", "Animated Haram Maps", "9:16 Reels & Shorts"].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#081C15]/15 bg-white px-3.5 py-1.5 text-xs font-medium text-[#081C15]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid items-stretch gap-6 lg:grid-cols-2">
                <div className="order-2 flex flex-col justify-center rounded-[24px] border border-[#081C15]/10 bg-[#FAF7F0] p-7 sm:p-10 lg:order-1">
                  <span className="w-fit rounded-full bg-[#081C15] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#E6CB81]">
                    Poster &amp; Flyer Design
                  </span>
                  <h3 className="font-editorial mt-4 text-3xl font-semibold text-[#081C15] sm:text-4xl">
                    Luxury Package Flyers Built For WhatsApp &amp; Instagram
                  </h3>
                  <p className="mt-4 text-[16px] leading-relaxed text-[#4A5952]">
                    Cluttered flyers lose trust instantly. We design refined emerald, ivory, and gold package posters where dates, flight inclusions, hotel stars, and WhatsApp booking numbers read effortlessly on any phone screen.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {["WhatsApp Status Flyers", "IG Feed Posters", "Print-Ready Brochures"].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#081C15]/15 bg-white px-3.5 py-1.5 text-xs font-medium text-[#081C15]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="order-1 overflow-hidden rounded-[24px] border border-[#081C15]/10 lg:order-2">
                  <img
                    src="/assets/hajj-creative-posters.jpg"
                    alt="Islamic luxury Umrah print brochure and vertical video studio flat-lay"
                    className="h-full min-h-[300px] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WORKFLOW TABS */}
        <section id="workflow" className="islamic-lattice-light mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-editorial text-[clamp(2.1rem,4.5vw,3.3rem)] font-semibold leading-tight text-[#081C15]">
              How Our Creative Studio Works
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#4A5952]">
              A smooth, stress-free workflow tailored to busy Hajj &amp; Umrah tour operators.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {Object.keys(WORKFLOW_TABS).map((tab) => {
              const active = activeWorkflow === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveWorkflow(tab)}
                  className={`rounded-full px-6 py-2.5 text-sm font-medium transition-all ${
                    active
                      ? "bg-[#081C15] text-[#E6CB81] shadow-lg"
                      : "border border-[#081C15]/15 bg-white text-[#0D1B16] hover:border-[#C8A24B]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-5">
            {workflowSteps.map((item, idx) => (
              <div key={item.step} className="relative flex flex-col">
                <article className="flex flex-1 flex-col rounded-[22px] border border-[#081C15]/10 bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#E6CB81]">
                      <WorkflowIcon kind={item.icon} />
                    </span>
                    <span className="font-editorial text-xl font-bold text-[#C8A24B]">{item.step}</span>
                  </div>
                  <h3 className="mt-5 text-[17px] font-bold text-[#081C15]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5952]">{item.desc}</p>
                </article>
                {idx < workflowSteps.length - 1 && (
                  <span
                    className="hidden place-items-center md:absolute md:-right-3.5 md:top-1/2 md:z-10 md:grid md:h-7 md:w-7 md:-translate-y-1/2 md:rounded-full md:bg-[#081C15] md:text-[#E6CB81] md:shadow"
                    aria-hidden="true"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* PRICING PACKAGES */}
        <section id="pricing" className="border-y border-[#081C15]/10 bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#C8A24B]">
                Agency Packages
              </p>
              <h2 className="font-editorial mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] font-semibold leading-tight text-[#081C15]">
                Clear Creative Plans for Your Agency
              </h2>
              <p className="mt-3 text-[16px] text-[#4A5952]">
                One Umrah family booking covers months of studio-grade design and video production.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:items-stretch">
              <article className="flex flex-col rounded-[26px] border border-[#081C15]/15 bg-[#FAF7F0] p-7">
                <span className="w-fit rounded-full border border-[#081C15]/15 bg-white px-3.5 py-1 text-xs font-semibold text-[#081C15]">
                  DESIGN KIT
                </span>
                <h3 className="font-editorial mt-5 text-3xl font-semibold text-[#081C15]">
                  Poster &amp; Flyer Kit
                </h3>
                <p className="mt-2 text-5xl font-semibold tracking-tight text-[#081C15]">$249</p>
                <p className="mt-3 text-sm leading-relaxed text-[#4A5952]">
                  For agencies needing crisp package posters, WhatsApp flyers, and highlight covers fast.
                </p>
                <ul className="mt-6 space-y-2.5 border-t border-[#081C15]/10 pt-5 text-sm text-[#0D1B16]">
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#C8A24B]" /> 10 Custom Umrah/Hajj Posters
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#C8A24B]" /> 5 WhatsApp Vertical Promo Flyers
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#C8A24B]" /> English &amp; Arabic Text Ready
                  </li>
                </ul>
                <button
                  type="button"
                  onClick={() => choosePlan("Poster & Flyer Kit ($249)")}
                  className="mt-auto pt-8"
                >
                  <span className="block w-full rounded-full border-2 border-[#081C15] py-3.5 text-sm font-semibold text-[#081C15] transition-colors hover:bg-[#081C15] hover:text-white">
                    Order Poster Kit
                  </span>
                </button>
              </article>

              <article className="islamic-lattice relative flex flex-col rounded-[26px] border border-[#C8A24B] bg-[#081C15] p-7 text-[#FAF7F0] shadow-2xl">
                <span className="w-fit rounded-full bg-[#C8A24B] px-3.5 py-1 text-xs font-bold text-[#081C15]">
                  MOST POPULAR · DONE-FOR-YOU
                </span>
                <h3 className="font-editorial mt-5 text-3xl font-semibold text-white">
                  Full Creative Partner
                </h3>
                <p className="gold-shimmer-text mt-2 text-5xl font-semibold tracking-tight">
                  $599 <span className="text-base font-normal text-[#FAF7F0]/75">/ mo</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#FAF7F0]/80">
                  Complete monthly creative department: Reels, package posters, carousels, and seasonal campaigns.
                </p>
                <ul className="mt-6 space-y-2.5 border-t border-[#C8A24B]/25 pt-5 text-sm text-[#FAF7F0]/90">
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#E6CB81]" /> 12 Short-Form Reels / TikToks / Shorts
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#E6CB81]" /> 12 Package Posters &amp; Educational Carousels
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#E6CB81]" /> Priority 24h Price/Date Updates + Revisions
                  </li>
                </ul>
                <button
                  type="button"
                  onClick={() => choosePlan("Full Creative Partner ($599/mo)")}
                  className="mt-auto pt-8"
                >
                  <span className="block w-full rounded-full bg-[#C8A24B] py-3.5 text-sm font-semibold text-[#081C15] transition-colors hover:bg-[#E6CB81]">
                    Start Monthly Partner
                  </span>
                </button>
              </article>

              <article className="flex flex-col rounded-[26px] border border-[#081C15]/15 bg-[#FAF7F0] p-7">
                <span className="w-fit rounded-full border border-[#081C15]/15 bg-white px-3.5 py-1 text-xs font-semibold text-[#081C15]">
                  SEASONAL SPRINT
                </span>
                <h3 className="font-editorial mt-5 text-3xl font-semibold text-[#081C15]">
                  Campaign Launch
                </h3>
                <p className="mt-2 text-5xl font-semibold tracking-tight text-[#081C15]">$399</p>
                <p className="mt-3 text-sm leading-relaxed text-[#4A5952]">
                  One-time launch bundle for Ramadan Umrah, Winter Groups, or Hajj seat openings.
                </p>
                <ul className="mt-6 space-y-2.5 border-t border-[#081C15]/10 pt-5 text-sm text-[#0D1B16]">
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#C8A24B]" /> 6 Promotional Umrah/Hajj Reels
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#C8A24B]" /> 8 Launch Posters + Meta Ad Sizes
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#C8A24B]" /> Vocals-Only Audio &amp; Revisions Included
                  </li>
                </ul>
                <button
                  type="button"
                  onClick={() => choosePlan("Campaign Launch Sprint ($399)")}
                  className="mt-auto pt-8"
                >
                  <span className="block w-full rounded-full border-2 border-[#081C15] py-3.5 text-sm font-semibold text-[#081C15] transition-colors hover:bg-[#081C15] hover:text-white">
                    Book Launch Sprint
                  </span>
                </button>
              </article>
            </div>
          </div>
        </section>

        {/* SKIP THE FORM / DIRECT WHATSAPP */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="rounded-[26px] border border-[#081C15]/15 bg-[#F2ECE1] p-6 sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-2">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#081C15] px-4 py-1 text-xs font-semibold text-[#E6CB81]">
                  <MessageCircle className="h-3.5 w-3.5" /> Direct Agency WhatsApp
                </span>
                <h2 className="font-editorial mt-4 text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-tight text-[#081C15]">
                  Need Umrah Posters or Reels This Week?
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#4A5952]">
                  Message us directly with your agency name or upcoming departure month. We reply quickly with relevant sample concepts tailored to your packages.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {[
                    "Ramadan Umrah posters + Reels",
                    "Hajj registration video campaign",
                    "Monthly Creative Partner ($599)",
                  ].map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => setQuickWaMsg(`Assalamu Alaikum! Interested in: ${prompt}`)}
                      className="rounded-full border border-[#081C15]/15 bg-white px-3.5 py-1.5 text-xs font-medium text-[#081C15] transition-colors hover:border-[#C8A24B]"
                    >
                      + {prompt}
                    </button>
                  ))}
                </div>
              </div>

              <form
                onSubmit={sendQuickWhatsApp}
                className="rounded-[22px] bg-[#081C15] p-6 text-[#FAF7F0] shadow-xl sm:p-7"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 font-medium text-white">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" /> WhatsApp Message
                  </span>
                  <span className="text-[#E6CB81]">Replies in minutes</span>
                </div>
                <textarea
                  rows={3}
                  value={quickWaMsg}
                  onChange={(e) => setQuickWaMsg(e.target.value)}
                  placeholder="Share your upcoming Umrah / Hajj departure or creative request..."
                  className="mt-4 w-full resize-none rounded-xl border border-[#C8A24B]/30 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/45 focus:border-[#C8A24B] focus:outline-none"
                />
                <div className="mt-4 flex items-center justify-between gap-3">
                  <span className="text-xs text-white/60">Opens WhatsApp Web / App</span>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#C8A24B] px-5 py-2.5 text-xs font-semibold text-[#081C15] transition-colors hover:bg-[#E6CB81]"
                  >
                    Send WhatsApp <Send className="h-3.5 w-3.5" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* FAQS */}
        <section id="faq" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24">
          <div className="text-center">
            <h2 className="font-editorial text-[clamp(2.1rem,4.5vw,3.2rem)] font-semibold text-[#081C15]">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {FAQS.map((f, i) => {
              const open = openFaq === i;
              return (
                <div
                  key={f.q}
                  className="h-fit overflow-hidden rounded-[20px] border border-[#081C15]/12 bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : i)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-[15px] font-semibold text-[#081C15]">{f.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#C8A24B] transition-transform ${
                        open ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {open && (
                    <p className="border-t border-[#081C15]/10 px-6 pb-5 pt-4 text-sm leading-relaxed text-[#4A5952]">
                      {f.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* AGENCY INQUIRY FORM */}
        <section id="inquiry" className="border-t border-[#081C15]/10 bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#C8A24B]">
                  Partner With Designoo
                </p>
                <h2 className="font-editorial mt-3 text-[clamp(2.1rem,4vw,3rem)] font-semibold leading-tight text-[#081C15]">
                  Elevate Your Agency’s Next Umrah &amp; Hajj Season
                </h2>
                <p className="mt-4 text-[16px] leading-relaxed text-[#4A5952]">
                  Tell us about your travel agency and the creative deliverables you need. We work exclusively with Hajj &amp; Umrah tour operators worldwide.
                </p>
                <div className="mt-7 space-y-3 text-sm font-medium text-[#081C15]">
                  <p className="flex items-center gap-2.5">
                    <Video className="h-4 w-4 text-[#C8A24B]" /> Short-Form Reels, Shorts &amp; Walkthrough Edits
                  </p>
                  <p className="flex items-center gap-2.5">
                    <ImageIcon className="h-4 w-4 text-[#C8A24B]" /> Umrah Package Posters &amp; WhatsApp Flyers
                  </p>
                  <p className="flex items-center gap-2.5">
                    <ShieldCheck className="h-4 w-4 text-[#C8A24B]" /> Vocals-Only / Ambient Soundscapes &amp; Islamic Adab
                  </p>
                </div>
              </div>

              <form
                onSubmit={submitInquiry}
                className="h-fit rounded-[24px] border border-[#081C15]/12 bg-[#FAF7F0] p-6 sm:p-8"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium text-[#081C15]">Your Name</span>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={inputCls}
                      placeholder="Tariq"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium text-[#081C15]">Hajj &amp; Umrah Agency</span>
                    <input
                      required
                      value={form.agency}
                      onChange={(e) => setForm({ ...form, agency: e.target.value })}
                      className={inputCls}
                      placeholder="Al-Noor Hajj & Umrah Tours"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium text-[#081C15]">Instagram / Website</span>
                    <input
                      value={form.whatsapp}
                      onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                      className={inputCls}
                      placeholder="@youragency"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium text-[#081C15]">Creative Focus</span>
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
                    <span className="mb-1.5 block text-sm font-medium text-[#081C15]">Package</span>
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
                    <span className="mb-1.5 block text-sm font-medium text-[#081C15]">Project Notes</span>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className={`${inputCls} min-h-[110px] resize-y`}
                      placeholder="Upcoming departure month, bilingual EN/AR needs, or sample package info..."
                    />
                  </label>
                </div>

                {formError && (
                  <p className="mt-4 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm font-medium text-rose-800" role="alert">
                    {formError}
                  </p>
                )}

                {formSent && (
                  <div className="mt-4 rounded-xl border border-emerald-700/25 bg-emerald-600/10 px-4 py-3 text-sm text-emerald-950" role="status">
                    <p className="font-semibold">Opened WhatsApp! We’ll respond shortly, InshaAllah.</p>
                  </div>
                )}

                <button
                  type="submit"
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#081C15] py-4 text-sm font-semibold text-[#FAF7F0] transition-colors hover:bg-[#0D2B20]"
                >
                  Send Agency Brief on WhatsApp <ArrowRight className="h-4 w-4 text-[#E6CB81]" />
                </button>
                <p className="mt-3 text-center text-xs text-[#4A5952]">
                  Dedicated Hajj &amp; Umrah Creative Studio · hello@designoo.xyz
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* DEEP EMERALD HERITAGE FOOTER */}
      <footer className="islamic-lattice border-t border-[#C8A24B]/20 bg-[#081C15] text-[#FAF7F0]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <a href="#top" className="inline-block" aria-label="Designoo Home">
                <img
                  src="/designoo-logo.png"
                  alt="Designoo"
                  style={{
                    height: "40px",
                    width: "140px",
                    objectFit: "cover",
                    objectPosition: "center",
                    display: "block",
                  }}
                />
              </a>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#FAF7F0]/75">
                Dedicated Creative Studio exclusively serving Hajj &amp; Umrah travel agencies with Reels, video editing, and package design.
              </p>
              <div className="mt-5 flex items-center gap-3">
                <a
                  href="https://www.facebook.com/Designooxyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C8A24B]/30 bg-white/5 text-[#E6CB81] transition-colors hover:border-[#E6CB81] hover:bg-[#C8A24B] hover:text-[#081C15]"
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
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C8A24B]/30 bg-white/5 text-[#E6CB81] transition-colors hover:border-[#E6CB81] hover:bg-[#C8A24B] hover:text-[#081C15]"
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
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C8A24B]/30 bg-white/5 text-[#E6CB81] transition-colors hover:border-[#E6CB81] hover:bg-[#C8A24B] hover:text-[#081C15]"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52V6.79a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#E6CB81]">Creative Services</h3>
              <div className="mt-4 space-y-2.5 text-sm text-[#FAF7F0]/75">
                <a href="#services" className="block transition-colors hover:text-[#E6CB81]">
                  Umrah &amp; Hajj Reels
                </a>
                <a href="#services" className="block transition-colors hover:text-[#E6CB81]">
                  Package Posters &amp; Flyers
                </a>
                <a href="#services" className="block transition-colors hover:text-[#E6CB81]">
                  Hotel Walkthrough Edits
                </a>
                <a href="#services" className="block transition-colors hover:text-[#E6CB81]">
                  Seasonal Ad Campaigns
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#E6CB81]">Packages</h3>
              <div className="mt-4 space-y-2.5 text-sm text-[#FAF7F0]/75">
                <button type="button" onClick={() => choosePlan("Poster & Flyer Kit ($249)")} className="block transition-colors hover:text-[#E6CB81]">
                  Poster &amp; Flyer Kit — $249
                </button>
                <button type="button" onClick={() => choosePlan("Campaign Launch Sprint ($399)")} className="block transition-colors hover:text-[#E6CB81]">
                  Campaign Launch — $399
                </button>
                <button type="button" onClick={() => choosePlan("Full Creative Partner ($599/mo)")} className="block transition-colors hover:text-[#E6CB81]">
                  Full Creative Partner — $599/mo
                </button>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#E6CB81]">Contact</h3>
              <div className="mt-4 space-y-2.5 text-sm text-[#FAF7F0]/75">
                <a
                  href="mailto:hello@designoo.xyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block [overflow-wrap:anywhere] transition-colors hover:text-[#E6CB81]"
                >
                  hello@designoo.xyz
                </a>
                <a
                  href="https://instagram.com/designooxyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block transition-colors hover:text-[#E6CB81]"
                >
                  Instagram DM @designooxyz
                </a>
                <a href="#inquiry" className="inline-block font-semibold text-[#E6CB81] hover:underline">
                  Start Agency Brief →
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#C8A24B]/20 pt-6 text-xs text-[#FAF7F0]/60 sm:flex-row">
            <p>© 2026 Designoo — Creative Studio for Hajj &amp; Umrah Agencies</p>
            <div className="flex items-center gap-6">
              <a href="#services" className="hover:text-[#E6CB81]">Services</a>
              <a href="#workflow" className="hover:text-[#E6CB81]">Workflow</a>
              <a href="#pricing" className="hover:text-[#E6CB81]">Packages</a>
              <a href="#faq" className="hover:text-[#E6CB81]">FAQs</a>
            </div>
          </div>
        </div>
      </footer>

      {/* DELIVERABLE PREVIEW MODAL */}
      {modalService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#081C15]/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={modalService.title}
          onClick={() => setModalService(null)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-[26px] border border-[#C8A24B]/30 bg-[#FAF7F0] text-[#0D1B16] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 w-full bg-[#081C15]">
              <img src={modalService.image} alt={modalService.title} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081C15] via-[#081C15]/30 to-transparent" />
              <span className="absolute left-5 top-5 rounded-full bg-[#C8A24B] px-3 py-1 text-xs font-bold text-[#081C15]">
                {modalService.category}
              </span>
              <button
                type="button"
                onClick={() => setModalService(null)}
                aria-label="Close modal"
                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-[#081C15]/75 text-white hover:bg-[#081C15]"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="absolute inset-x-5 bottom-4 text-white">
                <h3 className="font-editorial text-2xl font-semibold">{modalService.title}</h3>
                <p className="text-xs text-[#E6CB81]">{modalService.deliverable}</p>
              </div>
            </div>
            <div className="p-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9A7828]">
                  Sample Angle / Concept
                </p>
                <p className="mt-1 text-base font-medium text-[#081C15]">{modalService.hookExample}</p>
              </div>
              <div className="mt-4 rounded-2xl border border-[#081C15]/10 bg-white p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#4A5952]">
                  Creative Structure
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#0D1B16]">{modalService.breakdown}</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    choosePlan(
                      "Full Creative Partner ($599/mo)",
                      `We'd like to include ${modalService.title} for our Hajj & Umrah agency.`
                    )
                  }
                  className="flex-1 rounded-full bg-[#081C15] py-3 text-sm font-semibold text-[#FAF7F0] hover:bg-[#0D2B20]"
                >
                  Include In Our Package →
                </button>
                <button
                  type="button"
                  onClick={() => setModalService(null)}
                  className="rounded-full border border-[#081C15]/20 px-5 py-3 text-sm font-medium text-[#081C15] hover:bg-[#081C15]/5"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
