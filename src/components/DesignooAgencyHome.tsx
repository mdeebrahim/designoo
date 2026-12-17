"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Play,
  X,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";

type ServiceCard = {
  title: string;
  tag: string;
  desc: string;
  deliverable: string;
  image: string;
};

const SERVICES: ServiceCard[] = [
  {
    title: "Umrah Reels & Shorts",
    tag: "01 · VIDEO",
    desc: "Serene 9:16 vertical Reels cut from group leader & pilgrim clips with vocals-only nasheeds and bilingual subtitles.",
    deliverable: "9:16 MP4 · Custom Covers",
    image: "/assets/umrah-reel-story.jpg",
  },
  {
    title: "Package Posters & Flyers",
    tag: "02 · DESIGN",
    desc: "Clean emerald, ivory & gold package flyers built specifically for WhatsApp family sharing and Instagram feeds.",
    deliverable: "IG 4:5 · WhatsApp 9:16",
    image: "/assets/hajj-creative-posters.jpg",
  },
  {
    title: "Haram Hotel Walkthroughs",
    tag: "03 · VIDEO EDIT",
    desc: "Turn casual room & lobby phone videos into polished walkthroughs showing exact walking distance to the Haram.",
    deliverable: "Animated Distance Maps",
    image: "/assets/umrah-madinah-courtyard.jpg",
  },
  {
    title: "Ramadan Launch Campaigns",
    tag: "04 · CAMPAIGN",
    desc: "Cohesive multi-format promo Reels + matching posters engineered for Ramadan & Last 10 Nights registrations.",
    deliverable: "6 Promos + 8 Flyers",
    image: "/assets/hajj-makkah-hero.jpg",
  },
  {
    title: "WhatsApp Broadcast Kits",
    tag: "05 · DESIGN",
    desc: "High-readability portrait status cards highlighting dates, hotel stars, airlines, and direct booking hotlines.",
    deliverable: "Fast Price/Date Updates",
    image: "/assets/hajj-creative-posters.jpg",
  },
  {
    title: "Ritual & Nusuk Carousels",
    tag: "06 · CONTENT",
    desc: "Save-worthy educational slide decks covering Ihram checklists, Umrah steps, and Ziyarat tips for travelers.",
    deliverable: "5–8 Slide Carousels",
    image: "/assets/umrah-madinah-courtyard.jpg",
  },
  {
    title: "Hajj Registration Ads",
    tag: "07 · PAID ADS",
    desc: "Direct-response ad creatives for Meta and TikTok tailored for early-bird VIP Hajj & family group inquiries.",
    deliverable: "3 Hook Variations",
    image: "/assets/hajj-makkah-hero.jpg",
  },
  {
    title: "Pilgrim Recap Films",
    tag: "08 · STORYTELLING",
    desc: "Heartfelt post-trip highlight films & testimonial quote cards that turn returning pilgrims into word-of-mouth trust.",
    deliverable: "Highlight Reel + Quote Card",
    image: "/assets/umrah-reel-story.jpg",
  },
];

type ProjectCard = {
  client: string;
  scope: string;
  tags: string[];
  image: string;
  summary: string;
};

const PROJECTS: ProjectCard[] = [
  {
    client: "Ramadan Last 10 Nights Launch",
    scope: "Reels · WhatsApp Flyers",
    tags: ["RAMADAN", "UMRAH REELS"],
    image: "/assets/hajj-makkah-hero.jpg",
    summary:
      "6 spiritual Reels paired with bilingual departure posters engineered to showcase Haram proximity and direct flights.",
  },
  {
    client: "Al-Madinah Hotel Walkthrough Pack",
    scope: "Video Edit · Route Maps",
    tags: ["MADINAH", "VIDEO EDIT"],
    image: "/assets/umrah-madinah-courtyard.jpg",
    summary:
      "Transformed raw smartphone hotel lobby footage into clean trust-building clips highlighting 2-minute Nabawi courtyard access.",
  },
  {
    client: "5-Star Winter Family Umrah Kit",
    scope: "Posters · IG Carousels",
    tags: ["POSTER DESIGN", "WHATSAPP"],
    image: "/assets/hajj-creative-posters.jpg",
    summary:
      "Luxury emerald & gold flyer suite built for effortless family reading across WhatsApp broadcasts and Instagram.",
  },
  {
    client: "First-Time Pilgrim Journey Series",
    scope: "9:16 Reels · Vocals Audio",
    tags: ["STORYTELLING", "REELS"],
    image: "/assets/umrah-reel-story.jpg",
    summary:
      "Halal vocals-only visual series pairing Ihram preparation checklists with calm Makkah & Madinah dawn imagery.",
  },
  {
    client: "VIP Dhul-Hijjah Hajj Campaign",
    scope: "Meta Ads · Promo Film",
    tags: ["HAJJ", "CAMPAIGN"],
    image: "/assets/hajj-makkah-hero.jpg",
    summary:
      "Full registration visual identity featuring scholar intro cuts, Mina/Arafat clarity cards, and inquiry calls-to-action.",
  },
  {
    client: "Returning Pilgrim Stories & Reviews",
    scope: "Highlight Edit · Quote Cards",
    tags: ["TESTIMONIAL", "REELS"],
    image: "/assets/umrah-madinah-courtyard.jpg",
    summary:
      "Warm recap edits turning real family feedback after Ziyarat into high-converting social proof for upcoming seasons.",
  },
];

const PACKAGE_SLIDES = [
  {
    badge: "DESIGN KIT",
    name: "Poster & Flyer Kit",
    price: "$249",
    period: "one-time",
    desc: "Fast turnaround Umrah & Hajj package flyers, WhatsApp status creatives, and Instagram highlight covers.",
    points: [
      "10 Custom Umrah / Hajj Package Posters",
      "5 WhatsApp Vertical Broadcast Flyers",
      "English & Arabic Bilingual Layouts",
    ],
  },
  {
    badge: "MOST POPULAR · DONE-FOR-YOU",
    name: "Full Creative Partner",
    price: "$599",
    period: "/ month",
    desc: "Your complete monthly creative team—Reels, package posters, hotel walkthrough edits, and rapid price updates.",
    points: [
      "12 Short-Form Reels / TikToks / Shorts",
      "12 Package Posters & Ritual Carousels",
      "Priority 24h Updates · Vocals-Only Audio",
    ],
  },
  {
    badge: "SEASONAL SPRINT",
    name: "Campaign Launch Sprint",
    price: "$399",
    period: "one-time",
    desc: "Complete Ramadan, December Holiday, or Hajj seat-opening creative launch bundle.",
    points: [
      "6 Promotional Umrah / Hajj Reels",
      "8 Launch Flyers + Meta Ad Formats",
      "Dedicated Revisions + 24–48h Turnaround",
    ],
  },
];

const CLIENT_TYPES = [
  "UMRAH OPERATORS",
  "VIP HAJJ GROUPS",
  "HARAMAIN TOURS",
  "RAMADAN RETREATS",
  "FAMILY PILGRIMAGE",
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
  const [scrollPct, setScrollPct] = useState(0);
  const [showReelModal, setShowReelModal] = useState(false);
  const [activeModalTitle, setActiveModalTitle] = useState("");
  const [activeModalDesc, setActiveModalDesc] = useState("");
  const [activeModalImg, setActiveModalImg] = useState("");
  const [pkgIdx, setPkgIdx] = useState(1);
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
    setForm((f) => ({ ...f, plan, message: note ?? f.message }));
    setShowReelModal(false);
    goTo("inquiry");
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
      form.handle.trim() ? `\n• Instagram / Site: ${form.handle.trim()}` : ""
    }\n• Creative Service: ${form.service}\n• Package: ${form.plan}${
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

  const inputCls =
    "w-full rounded-[14px] border border-white/15 bg-[#111111] px-4 py-3.5 text-sm text-white outline-none placeholder:text-[#8C8C8C] focus:border-[#A3B838]";

  return (
    <div className="min-h-screen overflow-x-clip bg-black text-white">
      {/* FIXED TRANSPARENT HEADER (.cr-header) */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrollPct > 4 ? "bg-black/75 py-3.5 backdrop-blur-md" : "bg-transparent py-6"
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 sm:px-10">
          <a href="#top" className="block shrink-0" aria-label="Designoo Home">
            <img
              src="/designoo-logo.png"
              alt="Designoo"
              style={{
                height: scrollPct > 4 ? "36px" : "42px",
                width: scrollPct > 4 ? "122px" : "142px",
                objectFit: "cover",
                objectPosition: "center",
                display: "block",
                transition: "all 0.25s ease",
              }}
            />
          </a>

          <div className="flex items-center gap-4 sm:gap-5">
            <a
              href="#inquiry"
              className="cr-btn-switch px-6 py-3 text-[14px] sm:px-7"
            >
              <span>Let’s talk →</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="grid h-11 w-11 place-items-center text-white transition-opacity hover:opacity-75"
            >
              <span className="flex w-[22px] flex-col gap-[4px]">
                <span className="h-[2px] w-full bg-white" />
                <span className="h-[2px] w-full bg-white" />
                <span className="h-[2px] w-full bg-white" />
                <span className="h-[2px] w-[14px] bg-white" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* FULL-SCREEN ARCHITECTURAL OVERLAY MENU (.cr-menu) */}
      {menuOpen && (
        <div
          className="cr-grid-lines fixed inset-0 z-[60] flex flex-col justify-between overflow-y-auto bg-[#0C0C0C] px-6 py-8 sm:px-14 sm:py-10"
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
                  height: "40px",
                  width: "136px",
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
              className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white transition-colors hover:border-[#A3B838] hover:text-[#A3B838]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mx-auto my-10 grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[8fr_4fr]">
            {/* Left Info Columns */}
            <div className="order-2 grid gap-8 border-t border-white/10 pt-8 sm:grid-cols-3 lg:order-1 lg:border-t-0 lg:pt-0">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[2px] text-[#A3B838]">
                  NICHE FOCUS
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#A5A5A5]">
                  Exclusively serving licensed Hajj &amp; Umrah travel agencies worldwide.
                </p>
              </div>
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[2px] text-[#A3B838]">
                  LET’S TALK
                </p>
                <a
                  href="mailto:hello@designoo.xyz"
                  className="mt-3 block text-sm text-white underline decoration-[#A3B838] underline-offset-4"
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
                <p className="text-[12px] font-semibold uppercase tracking-[2px] text-[#A3B838]">
                  CONNECT WITH US
                </p>
                <div className="mt-4 flex gap-3">
                  <a
                    href="https://www.facebook.com/Designooxyz"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="grid h-10 w-10 place-items-center rounded-full bg-white/[0.08] text-white transition-colors hover:bg-[#A3B838] hover:text-[#111]"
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
                    className="grid h-10 w-10 place-items-center rounded-full bg-white/[0.08] text-white transition-colors hover:bg-[#A3B838] hover:text-[#111]"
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
                    className="grid h-10 w-10 place-items-center rounded-full bg-white/[0.08] text-white transition-colors hover:bg-[#A3B838] hover:text-[#111]"
                  >
                    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52V6.79a4.85 4.85 0 0 1-1-.1z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Large Navigation List */}
            <nav className="order-1 flex flex-col gap-2 lg:order-2">
              {[
                { num: "01.", label: "Home", id: "top" },
                { num: "02.", label: "Philosophy", id: "about" },
                { num: "03.", label: "Services", id: "services" },
                { num: "04.", label: "Portfolio", id: "projects" },
                { num: "05.", label: "Packages", id: "packages" },
                { num: "06.", label: "Contact us", id: "inquiry" },
              ].map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => goTo(link.id)}
                  className="group flex items-baseline gap-4 text-left text-[34px] font-semibold leading-tight tracking-tight text-white transition-colors hover:text-[#A3B838] sm:text-[46px]"
                >
                  <span className="text-sm font-semibold text-[#A3B838]">{link.num}</span>
                  <span>{link.label}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs text-[#A5A5A5]">
            <p>© 2026 Designoo — Hajj &amp; Umrah Creative Studio</p>
            <p className="font-arabic text-base text-[#A3B838]" dir="rtl">
              لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ
            </p>
          </div>
        </div>
      )}

      <main id="top">
        {/* 1. HERO SECTION — PURE BLACK WITH ANIMATED GEOMETRIC ORBITS & STAGGERED REVEAL */}
        <section className="cr-grid-lines relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-black px-5 pt-20 text-center">
          {/* Subtle animated ambient lime glow */}
          <div
            className="animate-cr-orb-drift pointer-events-none absolute left-1/2 top-1/4 h-[340px] w-[580px] rounded-full bg-[#A3B838]/15 blur-[130px]"
            aria-hidden="true"
          />

          {/* Subtle rotating Islamic geometric star & orbital rings */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            aria-hidden="true"
          >
            <div className="relative flex h-[440px] w-[440px] items-center justify-center sm:h-[620px] sm:w-[620px]">
              <div className="animate-cr-spin absolute inset-0 rounded-full border border-dashed border-[#A3B838]/20 [animation-duration:40s]" />
              <div className="animate-cr-spin absolute inset-10 rounded-full border border-white/[0.06] [animation-direction:reverse] [animation-duration:28s]" />
              <svg
                viewBox="0 0 120 120"
                className="animate-cr-spin h-56 w-56 text-[#A3B838]/[0.07] [animation-duration:60s] sm:h-72 sm:w-72"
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

          <div className="relative z-10 mx-auto max-w-6xl">
            <div className="animate-cr-fade-up mb-5 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[2px] text-[#E5E5E5]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#A3B838]" />
              <span className="font-arabic text-base text-[#A3B838]" dir="rtl">
                بِسْمِ اللَّهِ
              </span>
              <span>· HAJJ &amp; UMRAH CREATIVE STUDIO</span>
            </div>

            <h1 className="text-[clamp(44px,7.2vw,116px)] leading-[0.98] tracking-[-0.05em]">
              <span className="animate-cr-fade-up block font-semibold text-white [animation-delay:120ms]">
                Inspiring Pilgrims with
              </span>
              <span className="animate-cr-fade-up block font-light text-[#C9C9C9] [animation-delay:240ms]">
                Creative Storytelling
              </span>
            </h1>

            <p className="animate-cr-fade-up mx-auto mt-6 max-w-xl text-sm leading-relaxed text-[#A5A5A5] [animation-delay:360ms] sm:text-base">
              Short-form Reels, WhatsApp package flyers, hotel walkthrough edits, and seasonal launch campaigns crafted exclusively for Hajj &amp; Umrah agencies.
            </p>

            <div className="animate-cr-fade-up mt-9 flex flex-wrap items-center justify-center gap-4 [animation-delay:480ms]">
              <a href="#projects" className="cr-btn-curve">
                <span>Portfolio</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* Subtle Floating Deliverable Pills */}
            <div className="animate-cr-fade-up mt-12 flex flex-wrap items-center justify-center gap-3 [animation-delay:600ms]">
              {[
                { label: "9:16 Umrah Reels", delay: "0s" },
                { label: "Package Posters & Flyers", delay: "0.8s" },
                { label: "Vocals-Only Audio", delay: "1.6s" },
              ].map((pill) => (
                <span
                  key={pill.label}
                  style={{ animationDelay: pill.delay }}
                  className="animate-cr-float-slow rounded-full border border-white/15 bg-[#0C0C0C]/90 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[1.4px] text-[#C9C9C9]"
                >
                  <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#A3B838]" />
                  {pill.label}
                </span>
              ))}
            </div>
          </div>

          {/* Animated Scroll-Down Mouse Capsule */}
          <a
            href="#showreel"
            aria-label="Scroll down to showreel"
            className="absolute bottom-8 left-1/2 z-10 flex h-[42px] w-[26px] -translate-x-1/2 justify-center rounded-[20px] border border-white/60 pt-2"
          >
            <span className="animate-cr-scroll h-2 w-1 rounded-full bg-[#A3B838]" />
          </a>
        </section>

        {/* 2. SHOWREEL SECTION (#000) */}
        <section id="showreel" className="bg-black px-4 pb-20 pt-8 sm:px-10 sm:pb-28">
          <div className="mx-auto max-w-[1360px]">
            <div
              onClick={() =>
                openDetailModal(
                  "Hajj & Umrah Creative Showreel",
                  "Vocals-only nasheeds, calm Haram ambient audio, animated distance-to-Haram maps, and bilingual English/Arabic package overlays—crafted in 24–48h.",
                  "/assets/umrah-madinah-courtyard.jpg"
                )
              }
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openDetailModal(
                    "Hajj & Umrah Creative Showreel",
                    "Vocals-only nasheeds, calm Haram ambient audio, animated distance-to-Haram maps, and bilingual English/Arabic package overlays—crafted in 24–48h.",
                    "/assets/umrah-madinah-courtyard.jpg"
                  );
                }
              }}
              className="group relative aspect-[16/9] max-h-[680px] w-full cursor-pointer overflow-hidden rounded-[20px] bg-[#111111]"
            >
              <img
                src="/assets/umrah-madinah-courtyard.jpg"
                alt="Al-Masjid an-Nabawi shaded courtyard showcase"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/20" />

              {/* Centered Pulsing #A3B838 Play Button */}
              <div className="absolute inset-0 grid place-items-center">
                <div className="relative grid place-items-center">
                  <span className="animate-cr-pulse absolute h-[126px] w-[126px] rounded-full border border-[#A3B838]" />
                  <span className="relative grid h-[116px] w-[116px] place-items-center rounded-full bg-[#A3B838] text-[#111111] shadow-2xl transition-transform duration-300 group-hover:scale-105 sm:h-[130px] sm:w-[130px]">
                    <Play className="ml-1 h-7 w-7 fill-current" />
                  </span>
                </div>
              </div>

              <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[1.5px] text-white/90">
                <span>DESIGNOO · VOCALS-ONLY &amp; AMBIENT SHOWREEL</span>
                <span className="text-[#A3B838]">CLICK TO PREVIEW SPEC</span>
              </div>
            </div>
          </div>
        </section>

        {/* 3. ABOUT / PHILOSOPHY SECTION (#000) + GIANT LIME "about" WORD */}
        <section id="about" className="relative overflow-hidden bg-black px-5 pb-10 pt-10 sm:px-10 sm:pt-16">
          <div className="mx-auto grid max-w-[1320px] items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Staggered 3-Photo Collage */}
            <div className="relative grid grid-cols-12 gap-4">
              <div className="col-span-8 overflow-hidden rounded-[20px] bg-[#111111]">
                <img
                  src="/assets/hajj-creative-posters.jpg"
                  alt="Hajj and Umrah creative brochures and vertical reel editor"
                  className="aspect-[4/4.3] w-full object-cover"
                />
              </div>
              <div className="col-span-4 flex flex-col justify-between gap-4 pt-10">
                <div className="overflow-hidden rounded-[20px] bg-[#111111]">
                  <img
                    src="/assets/umrah-reel-story.jpg"
                    alt="Umrah pilgrim overlooking marble arches"
                    className="aspect-[3/4] w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-[20px] bg-[#111111]">
                  <img
                    src="/assets/hajj-makkah-hero.jpg"
                    alt="Masjid al-Haram golden dusk view"
                    className="aspect-square w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right Philosophy Copy */}
            <div>
              <h6 className="flex items-center gap-2.5 text-[14px] font-semibold uppercase tracking-[1.5px] text-white">
                <span className="h-2 w-2 rounded-full bg-[#A3B838]" /> ABOUT US
              </h6>
              <h2 className="mt-5 text-[clamp(34px,3.6vw,58px)] font-semibold leading-[1.06] tracking-[-0.035em] text-white">
                We are more than just a creative studio.
              </h2>
              <p className="mt-6 text-[17px] leading-[1.85] text-[#A5A5A5]">
                Many generic agencies treat Umrah &amp; Hajj like an ordinary holiday—using noisy background music, rushed templates, and cluttered discount flyers that lose family trust. We build exclusively for Islamic travel operators, pairing serene vocals-only soundscapes and elevated typography with clear Haram distance &amp; package storytelling that resonates deeply with Muslim families.
              </p>
              <div className="mt-8">
                <a href="#services" className="cr-btn-curve">
                  <span>Read More</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Giant Right-Aligned Decorative Word */}
          <div className="pointer-events-none mt-8 select-none text-right">
            <p className="text-[clamp(100px,21vw,340px)] font-semibold lowercase leading-[0.8] tracking-[-0.065em] text-[#A3B838]">
              about
            </p>
          </div>
        </section>

        {/* 4. SERVICES 4-COLUMN GRID (#0C0C0C) */}
        <section id="services" className="bg-[#0C0C0C] px-5 py-20 sm:px-10 sm:py-28">
          <div className="mx-auto max-w-[1360px]">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <h6 className="flex items-center gap-2.5 text-[14px] font-semibold uppercase tracking-[1.5px] text-white">
                  <span className="h-2 w-2 rounded-full bg-[#A3B838]" /> ALL INCLUSIVE HAJJ &amp; UMRAH CREATIVE
                </h6>
                <h2 className="mt-3 text-[clamp(40px,5.4vw,80px)] font-semibold leading-[1.05] tracking-[-0.035em] text-white">
                  Services
                </h2>
              </div>
              <a href="#packages" className="cr-btn-curve">
                <span>All services</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES.map((svc) => (
                <article
                  key={svc.title}
                  onClick={() => openDetailModal(svc.title, svc.desc, svc.image)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openDetailModal(svc.title, svc.desc, svc.image);
                    }
                  }}
                  className="group relative h-[360px] cursor-pointer overflow-hidden rounded-[20px] bg-[#111111] sm:h-[380px]"
                >
                  <img
                    src={svc.image}
                    alt={svc.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.08]"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.05) 35%, rgba(0,0,0,0.88) 100%)",
                    }}
                  />
                  <span className="absolute left-5 top-5 rounded-[30px] border border-white/25 bg-black/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/90 backdrop-blur">
                    {svc.tag}
                  </span>

                  {/* Hover Lime Top-Right Circle Arrow */}
                  <span className="absolute right-5 top-5 grid h-[46px] w-[46px] scale-0 place-items-center rounded-full bg-[#A3B838] text-[#111111] transition-transform duration-300 group-hover:scale-100">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-[#A3B838]">
                      {svc.deliverable}
                    </p>
                    <h3 className="mt-1 text-[22px] font-medium leading-snug tracking-[-0.02em] text-white">
                      {svc.title}
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. PROJECTS / PORTFOLIO SHOWCASE (#000) WITH GIANT LIME "projects" */}
        <section id="projects" className="bg-black px-5 pb-20 pt-16 sm:px-[45px] sm:pb-28 sm:pt-20">
          <div className="mx-auto max-w-[1440px]">
            <a href="#inquiry" className="inline-block">
              <h2 className="text-[clamp(86px,18vw,310px)] font-semibold lowercase leading-[0.84] tracking-[-0.065em] text-[#A3B838] transition-opacity hover:opacity-90">
                projects
              </h2>
            </a>

            <div className="mt-12 grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {PROJECTS.map((proj, idx) => (
                <article
                  key={proj.client}
                  onClick={() => openDetailModal(proj.client, proj.summary, proj.image)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openDetailModal(proj.client, proj.summary, proj.image);
                    }
                  }}
                  className={`group cursor-pointer ${idx % 3 === 1 ? "lg:mt-10" : ""}`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-[#111111]">
                    <img
                      src={proj.image}
                      alt={proj.client}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.08]"
                    />
                    <div className="absolute inset-x-0 bottom-4 flex flex-wrap justify-center gap-2 px-4">
                      {proj.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-[30px] border border-white/90 bg-black/30 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-white backdrop-blur-[6px]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-4 text-center">
                    <h3 className="text-[19px] font-semibold tracking-[-0.01em] text-white transition-colors group-hover:text-[#A3B838]">
                      {proj.client}
                    </h3>
                    <p className="mt-1 text-[14px] italic text-[#8C8C8C]">{proj.scope}</p>
                  </div>
                </article>
              ))}
            </div>

            {/* Winged Explore Pill CTA */}
            <div className="mt-16 flex flex-col items-center">
              <div className="flex w-full max-w-3xl items-center justify-center gap-6">
                <span className="hidden h-px flex-1 bg-gradient-to-r from-transparent to-white/25 sm:block" />
                <a href="#packages" className="cr-more-btn text-base sm:text-[18px]">
                  <span>Explore all packages</span>
                  <span className="grid h-[52px] w-[52px] place-items-center rounded-full bg-[#A3B838] text-[#111111]">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </a>
                <span className="hidden h-px flex-1 bg-gradient-to-l from-transparent to-white/25 sm:block" />
              </div>
              <p className="mt-3 text-[14px] italic text-[#8C8C8C]">
                Built exclusively for Hajj &amp; Umrah agencies
              </p>
            </div>
          </div>
        </section>

        {/* 6. CREATIVE PACKAGES CAROUSEL / SPLIT (#0C0C0C — MATCHING TEAM SECTION CADENCE) */}
        <section id="packages" className="bg-[#0C0C0C] px-5 py-20 sm:px-10 sm:py-24">
          <div className="mx-auto grid max-w-[1360px] items-start gap-12 lg:grid-cols-[0.36fr_0.64fr]">
            <div>
              <h6 className="flex items-center gap-2.5 text-[14px] font-semibold uppercase tracking-[1.5px] text-white">
                <span className="h-2 w-2 rounded-full bg-[#A3B838]" /> TRANSPARENT PLANS
              </h6>
              <h2 className="mt-3 text-[clamp(36px,4.6vw,64px)] font-semibold leading-[1.05] tracking-[-0.035em] text-white">
                Packages
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#A5A5A5]">
                Start with a poster kit, launch a seasonal sprint, or partner monthly for your full Reels &amp; creative pipeline.
              </p>

              <div className="mt-8 flex gap-3">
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

            <div className="grid gap-5 md:grid-cols-3">
              {PACKAGE_SLIDES.map((pkg, idx) => {
                const active = idx === pkgIdx;
                return (
                  <article
                    key={pkg.name}
                    onClick={() => setPkgIdx(idx)}
                    className={`flex cursor-pointer flex-col rounded-[20px] border p-6 transition-all duration-300 ${
                      active
                        ? "border-[#A3B838] bg-[#14170D] shadow-[0_20px_50px_-20px_rgba(163,184,56,0.3)]"
                        : "border-white/10 bg-[#111111] hover:border-white/25"
                    }`}
                  >
                    <span className="w-fit rounded-[30px] border border-white/15 bg-black/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#A3B838]">
                      {pkg.badge}
                    </span>
                    <h3 className="mt-5 text-[20px] font-semibold text-white">{pkg.name}</h3>
                    <p className="mt-2 text-4xl font-semibold tracking-tight text-white">
                      {pkg.price}{" "}
                      <span className="text-sm font-normal text-[#A5A5A5]">{pkg.period}</span>
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#A5A5A5]">{pkg.desc}</p>
                    <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-xs text-white/90">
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
                        choosePlan(`${pkg.name} (${pkg.price}${pkg.period === "/ month" ? "/mo" : ""})`);
                      }}
                      className={`mt-auto pt-6`}
                    >
                      <span
                        className={`block w-full rounded-full py-3 text-center text-xs font-semibold uppercase tracking-wider transition-colors ${
                          active
                            ? "bg-[#A3B838] text-[#111111] hover:bg-[#b8cd44]"
                            : "border border-white/20 text-white hover:border-[#A3B838] hover:text-[#A3B838]"
                        }`}
                      >
                        Select Plan →
                      </span>
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. BORDERED CLIENTS / OPERATOR TYPES STRIP (#000) */}
        <section className="bg-black py-20">
          <div className="mx-auto max-w-[1360px] px-5 text-center sm:px-10">
            <h6 className="inline-flex items-center gap-2.5 text-[14px] font-semibold uppercase tracking-[1.5px] text-white">
              <span className="h-2 w-2 rounded-full bg-[#A3B838]" /> BUILT FOR EVERY PILGRIMAGE OPERATOR
            </h6>
            <h2 className="mt-3 text-[clamp(38px,5vw,72px)] font-semibold tracking-[-0.035em] text-white">
              Agencies We Serve
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-2 border-y border-white/12 sm:grid-cols-3 lg:grid-cols-5">
            {CLIENT_TYPES.map((name, i) => (
              <div
                key={name}
                className={`flex h-[130px] items-center justify-center border-white/12 px-6 text-center text-xs font-semibold uppercase tracking-[2px] text-white/60 transition-all hover:scale-105 hover:text-[#A3B838] ${
                  i < CLIENT_TYPES.length - 1 ? "border-r" : ""
                } border-b lg:border-b-0`}
              >
                {name}
              </div>
            ))}
          </div>
        </section>

        {/* 8. WORK TOGETHER GIANT CTA WITH ROTATING STAMP + WHATSAPP BRIEF FORM */}
        <section
          id="inquiry"
          className="border-t border-white/[0.08] bg-black px-5 pb-20 pt-20 sm:px-10 sm:pt-28"
        >
          <div className="mx-auto max-w-[1360px] text-center">
            <div className="relative flex flex-wrap items-center justify-center gap-x-4">
              <span className="text-[clamp(56px,11vw,160px)] font-semibold leading-[0.9] tracking-[-0.07em] text-white">
                work
              </span>

              {/* Rotating Circular Stamp */}
              <a
                href="#brief-form"
                className="group relative my-2 inline-grid h-[126px] w-[126px] place-items-center rounded-full bg-white text-[#111111] shadow-2xl sm:h-[164px] sm:w-[164px]"
                aria-label="Start your Hajj & Umrah campaign"
              >
                <svg
                  viewBox="0 0 160 160"
                  className="animate-cr-spin h-full w-full p-2"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="dawayerStampCircle"
                      d="M 80, 80 m -58, 0 a 58,58 0 1,1 116,0 a 58,58 0 1,1 -116,0"
                    />
                  </defs>
                  <text className="fill-[#111111] text-[10.5px] font-bold uppercase tracking-[2.4px]">
                    <textPath href="#dawayerStampCircle">
                      START YOUR CAMPAIGN • HAJJ &amp; UMRAH CREATIVE •
                    </textPath>
                  </text>
                </svg>
                <span className="absolute grid h-[58px] w-[58px] place-items-center rounded-full bg-[#A3B838] text-[#111111] transition-transform duration-300 group-hover:scale-110 sm:h-[74px] sm:w-[74px]">
                  <ArrowUpRight className="h-7 w-7" />
                </span>
              </a>

              <span className="text-[clamp(56px,11vw,160px)] font-semibold leading-[0.9] tracking-[-0.07em] text-[#A3B838]">
                together
              </span>
            </div>

            <div className="mt-10 flex flex-col items-center justify-center gap-6 sm:flex-row">
              <p className="text-lg text-[#A5A5A5]">
                Have an upcoming Umrah or Hajj season?{" "}
                <strong className="font-semibold text-white">Tell us about it.</strong>
              </p>
              <a href="#brief-form" className="cr-btn-curve">
                <span>Start a project</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* Clean Architectural WhatsApp Brief Box */}
            <form
              id="brief-form"
              onSubmit={submitInquiry}
              className="mx-auto mt-14 max-w-3xl rounded-[20px] border border-white/12 bg-[#0C0C0C] p-6 text-left sm:p-9"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl font-semibold text-white">Agency Creative Brief</h3>
                <span className="text-xs font-semibold uppercase tracking-[1.5px] text-[#A3B838]">
                  Replies via WhatsApp
                </span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputCls}
                  placeholder="Your Name *"
                />
                <input
                  required
                  value={form.agency}
                  onChange={(e) => setForm({ ...form, agency: e.target.value })}
                  className={inputCls}
                  placeholder="Hajj & Umrah Agency Name *"
                />
                <input
                  value={form.handle}
                  onChange={(e) => setForm({ ...form, handle: e.target.value })}
                  className={inputCls}
                  placeholder="Instagram / Website (@agency)"
                />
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
                <select
                  value={form.plan}
                  onChange={(e) => setForm({ ...form, plan: e.target.value })}
                  className={`${inputCls} sm:col-span-2`}
                >
                  <option>Full Creative Partner ($599/mo)</option>
                  <option>Campaign Launch Sprint ($399)</option>
                  <option>Poster &amp; Flyer Kit ($249)</option>
                </select>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={`${inputCls} min-h-[100px] resize-y sm:col-span-2`}
                  placeholder="Tell us your departure month, bilingual EN/AR preference, or sample details..."
                />
              </div>

              {formError && (
                <p className="mt-4 text-sm font-medium text-rose-400" role="alert">
                  {formError}
                </p>
              )}

              {formSent && (
                <p className="mt-4 text-sm font-medium text-[#A3B838]" role="status">
                  Opened WhatsApp! We will respond shortly, InshaAllah.
                </p>
              )}

              <button
                type="submit"
                className="mt-6 w-full rounded-full bg-[#A3B838] py-4 text-sm font-bold uppercase tracking-wider text-[#111111] transition-colors hover:bg-[#b5cb42]"
              >
                Send Agency Brief on WhatsApp →
              </button>
            </form>
          </div>
        </section>

        {/* 9. NUMBERS / STATS STRIP (.number-sec) */}
        <section className="border-y border-white/12 bg-black px-5 py-16 sm:px-10">
          <div className="mx-auto grid max-w-[1360px] grid-cols-2 gap-8 lg:grid-cols-4">
            {[
              { num: "24h", label: "First Draft Delivery" },
              { num: "100%", label: "Vocals-Only Audio" },
              { num: "EN+AR", label: "Bilingual Layouts" },
              { num: "8", label: "Creative Deliverables" },
            ].map((stat) => (
              <div key={stat.label} className="relative text-center">
                <p className="text-[clamp(44px,5vw,76px)] font-semibold leading-none tracking-[-0.04em] text-white">
                  {stat.num}
                </p>
                <p className="mt-2 text-sm font-medium text-[#A5A5A5]">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* 10. FOOTER (.cr-footer) */}
      <footer className="bg-black px-5 pb-10 pt-16 sm:px-10">
        <div className="mx-auto max-w-[1360px]">
          {/* Top Row */}
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-white/12 pb-10">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[2px] text-[#A3B838]">
                SEE WHAT WE’VE MADE
              </p>
              <a
                href="#projects"
                className="group mt-2 inline-flex items-center gap-4 text-[clamp(26px,3.2vw,44px)] font-semibold tracking-tight text-white"
              >
                <span>Explore our portfolio</span>
                <span className="grid h-[52px] w-[52px] place-items-center rounded-full bg-[#A3B838] text-[#111111] transition-transform group-hover:rotate-45">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </a>
            </div>
            <img
              src="/designoo-logo.png"
              alt="Designoo"
              style={{
                height: "48px",
                width: "164px",
                objectFit: "cover",
                objectPosition: "center",
                display: "block",
              }}
            />
          </div>

          {/* Middle 3-Column Grid */}
          <div className="grid gap-10 py-12 md:grid-cols-3">
            <div>
              <h3 className="text-lg font-semibold text-white">Designoo Studio</h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#A5A5A5]">
                Short-form Reels, package posters, and Ramadan/Hajj creative campaigns built exclusively for Hajj &amp; Umrah agencies.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Creative Focus</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#A5A5A5]">
                Serving Umrah &amp; Hajj tour operators globally with EN/AR design and halal vocals-only video edits.
              </p>
            </div>
            <div className="md:text-right">
              <a
                href="mailto:hello@designoo.xyz"
                className="text-lg font-medium text-white underline decoration-[#A3B838] underline-offset-4"
              >
                hello@designoo.xyz
              </a>
              <p className="mt-2 text-sm text-[#A5A5A5]">Instagram DM @designooxyz</p>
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

          {/* Bottom Bar */}
          <div className="flex flex-col items-center justify-between gap-4 border-t border-white/12 pt-6 text-xs text-[#A5A5A5] sm:flex-row">
            <nav className="flex flex-wrap justify-center gap-6">
              <a href="#top" className="hover:text-white">
                Home
              </a>
              <a href="#about" className="hover:text-white">
                Philosophy
              </a>
              <a href="#projects" className="hover:text-white">
                Portfolio
              </a>
              <a href="#services" className="hover:text-white">
                Services
              </a>
              <a href="#packages" className="hover:text-white">
                Packages
              </a>
              <a href="#inquiry" className="hover:text-white">
                Contact
              </a>
            </nav>
            <p>© 2026 Designoo Studio. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* FLOATING BACK-TO-TOP LIME RING BUTTON */}
      {scrollPct > 12 && (
        <button
          type="button"
          onClick={() => goTo("top")}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-full border-2 border-[#A3B838] bg-[#111111] text-[#A3B838] shadow-xl transition-transform hover:scale-110"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      {/* CREATIVE PREVIEW MODAL */}
      {showReelModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowReelModal(false)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-[20px] border border-white/15 bg-[#0C0C0C] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 w-full bg-[#111111]">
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
              <div className="absolute bottom-4 left-6 right-6">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#A3B838]">
                  HAJJ &amp; UMRAH CREATIVE SPEC
                </span>
                <h3 className="mt-1 text-2xl font-semibold text-white">{activeModalTitle}</h3>
              </div>
            </div>
            <div className="p-6">
              <p className="text-sm leading-relaxed text-[#A5A5A5]">{activeModalDesc}</p>
              <button
                type="button"
                onClick={() =>
                  choosePlan("Full Creative Partner ($599/mo)", `Interested in ${activeModalTitle}`)
                }
                className="mt-6 w-full rounded-full bg-[#A3B838] py-3.5 text-xs font-bold uppercase tracking-wider text-[#111111]"
              >
                Request This For Your Agency →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
