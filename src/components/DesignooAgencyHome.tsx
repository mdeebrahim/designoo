"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  MessageCircle,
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
    title: "Umrah Reels",
    tag: "01 · VIDEO",
    desc: "Short vertical videos for Instagram, TikTok, and Shorts.",
    deliverable: "9:16 Vertical · EN & AR",
    image: "/assets/umrah-reel-story.jpg",
  },
  {
    title: "Package Posters",
    tag: "02 · DESIGN",
    desc: "Designs for your feed and WhatsApp, in English and Arabic.",
    deliverable: "Feed 4:5 · WhatsApp 9:16",
    image: "/assets/hajj-creative-posters.jpg",
  },
  {
    title: "Hotel Videos",
    tag: "03 · VIDEO EDIT",
    desc: "A walkthrough with a simple map showing the distance to the Haram.",
    deliverable: "Haram Distance Map",
    image: "/assets/umrah-madinah-courtyard.jpg",
  },
  {
    title: "Ramadan Campaigns",
    tag: "04 · LAUNCH",
    desc: "6 reels and 8 flyers, ready for when you open seats.",
    deliverable: "6 Reels + 8 Flyers",
    image: "/assets/hajj-makkah-hero.jpg",
  },
  {
    title: "WhatsApp Kits",
    tag: "05 · UPDATES",
    desc: "Quick updates when prices or dates change.",
    deliverable: "Fast Date & Price Edits",
    image: "/assets/hajj-creative-posters.jpg",
  },
  {
    title: "Ritual Carousels",
    tag: "06 · GUIDES",
    desc: "Simple guides that answer common pilgrim questions.",
    deliverable: "Save-Worthy Slides",
    image: "/assets/umrah-madinah-courtyard.jpg",
  },
  {
    title: "Hajj Ads",
    tag: "07 · PAID ADS",
    desc: "Facebook and Instagram ads with 3 different openings to test.",
    deliverable: "3 Hook Variations",
    image: "/assets/hajj-makkah-hero.jpg",
  },
  {
    title: "Pilgrim Stories",
    tag: "08 · PROOF",
    desc: "A short video and quote card from happy returning guests.",
    deliverable: "Reel + Quote Card",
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
    tags: ["SAMPLE CONCEPT", "RAMADAN"],
    image: "/assets/hajj-makkah-hero.jpg",
    summary:
      "Sample concept: 6 serene vertical reels and 8 departure flyers highlighting Haram walk distance and flight dates.",
  },
  {
    client: "Al-Madinah Hotel Walkthrough Pack",
    scope: "Hotel Video · Simple Map",
    tags: ["SAMPLE CONCEPT", "HOTEL VIDEO"],
    image: "/assets/umrah-madinah-courtyard.jpg",
    summary:
      "Sample concept: Smartphone lobby and room footage edited with a clear distance map to Al-Masjid an-Nabawi.",
  },
  {
    client: "Winter Family Umrah Poster Kit",
    scope: "Package Posters · WhatsApp",
    tags: ["SAMPLE CONCEPT", "EN + AR"],
    image: "/assets/hajj-creative-posters.jpg",
    summary:
      "Sample concept: Clean English and Arabic package flyers built for easy reading when forwarded in family WhatsApp chats.",
  },
  {
    client: "First-Time Pilgrim Checklist Series",
    scope: "Umrah Reels · Ritual Carousels",
    tags: ["SAMPLE CONCEPT", "REELS"],
    image: "/assets/umrah-reel-story.jpg",
    summary:
      "Sample concept: Calm voice-only video series answering common Ihram and packing questions for first-time guests.",
  },
  {
    client: "Dhul-Hijjah Hajj Ad Creatives",
    scope: "Hajj Ads · 3 Hook Openings",
    tags: ["SAMPLE CONCEPT", "HAJJ ADS"],
    image: "/assets/hajj-makkah-hero.jpg",
    summary:
      "Sample concept: Facebook and Instagram video ads with 3 distinct opening hooks for group registration.",
  },
  {
    client: "Returning Guest Story & Quote Card",
    scope: "Pilgrim Stories · Recap Edit",
    tags: ["SAMPLE CONCEPT", "STORIES"],
    image: "/assets/umrah-madinah-courtyard.jpg",
    summary:
      "Sample concept: Warm post-trip highlight reel and matching quote card from returning Umrah families.",
  },
];

const PACKAGE_SLIDES = [
  {
    badge: "ONE TIME",
    name: "Poster & Flyer Kit",
    price: "$249",
    period: "(one time)",
    desc: "Everything you need for your next departure.",
    points: [
      "10 package posters",
      "5 WhatsApp flyers",
      "English and Arabic",
      "Instagram highlight covers",
      "2 revision rounds",
    ],
  },
  {
    badge: "BEST WAY TO START",
    name: "Campaign Sprint",
    price: "$399",
    period: "(one time)",
    desc: "A full launch for Ramadan, the holidays, or Hajj.",
    points: [
      "6 reels",
      "8 flyers and ad sizes",
      "2 revision rounds",
      "Ready in 24 to 48 hours",
    ],
  },
  {
    badge: "MONTHLY",
    name: "Monthly Partner",
    price: "$599",
    period: "per month",
    desc: "Like having your own design team.",
    points: [
      "12 reels",
      "12 posters and carousels",
      "Up to 8 price & date updates / mo",
      "2 revision rounds per item",
    ],
  },
];

const CLIENT_TYPES = [
  "Umrah operators",
  "VIP Hajj groups",
  "Haramain tours",
  "Ramadan retreats",
  "Family travel agencies",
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
  const [form, setForm] = useState<Inquiry>({
    name: "",
    agency: "",
    handle: "",
    service: "Ramadan Campaign (Reels + Flyers)",
    plan: "Campaign Sprint ($399 one time)",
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

  function submitInquiry(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    setFormSent(false);
    if (!form.name.trim() || !form.agency.trim()) {
      setFormError("Please add your name and agency name.");
      return;
    }
    const msg = `Assalamu Alaikum Designoo! Opening seats soon — here is our brief.\n\n• Name: ${form.name.trim()}\n• Agency: ${form.agency.trim()}${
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
      service: "Ramadan Campaign (Reels + Flyers)",
      plan: "Campaign Sprint ($399 one time)",
      details: "",
    });
  }

  // text-base (16px) prevents iOS Safari zoom on input focus
  const inputCls =
    "w-full rounded-2xl border border-white/15 bg-[#111111] px-4 py-3.5 text-base text-white outline-none transition-colors placeholder:text-[#8C8C8C] focus:border-[#A3B838] sm:text-sm";

  return (
    <div className="min-h-screen overflow-x-clip bg-black text-white selection:bg-[#A3B838] selection:text-[#111111]">
      {/* FIXED HIGH-END HEADER */}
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
              <span>Let’s talk →</span>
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

      {/* FULL-SCREEN ARCHITECTURAL OVERLAY MENU */}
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
                  Videos and designs made only for Hajj and Umrah agencies.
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
                { num: "02.", label: "About", id: "about" },
                { num: "03.", label: "What we make", id: "services" },
                { num: "04.", label: "Our work", id: "projects" },
                { num: "05.", label: "Packages", id: "packages" },
                { num: "06.", label: "Contact", id: "inquiry" },
              ].map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => goTo(link.id)}
                  className="group flex items-baseline gap-4 py-1 text-left text-[30px] font-semibold leading-tight tracking-tight text-white transition-colors hover:text-[#A3B838] sm:text-[44px]"
                >
                  <span className="text-sm font-semibold text-[#A3B838]">{link.num}</span>
                  <span>{link.label}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs text-[#A5A5A5]">
            <p>© 2026 Designoo Studio — Hajj &amp; Umrah Only</p>
            <p className="font-arabic text-base text-[#A3B838]" dir="rtl">
              لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ
            </p>
          </div>
        </div>
      )}

      <main id="top">
        {/* 1. HERO SECTION — SVH MOBILE-FIRST + ANIMATED GEOMETRIC ORBITS */}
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
            <div className="animate-cr-fade-up mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[1.8px] text-[#E5E5E5] backdrop-blur-md sm:text-xs">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#A3B838]" />
              <span className="font-arabic text-base text-[#A3B838]" dir="rtl">
                بِسْمِ اللَّهِ
              </span>
              <span>· HAJJ &amp; UMRAH ONLY</span>
            </div>

            <h1 className="animate-cr-fade-up text-[clamp(34px,6vw,90px)] font-semibold leading-[1.04] tracking-[-0.04em] text-white [animation-delay:120ms]">
              Videos and posters that help you{" "}
              <span className="block font-light text-[#A3B838] sm:inline">sell more Umrah seats.</span>
            </h1>

            <p className="animate-cr-fade-up mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-[#C9C9C9] [animation-delay:260ms] sm:mt-6 sm:text-lg">
              Reels, flyers, and hotel videos made only for Hajj and Umrah agencies. English and Arabic. Calm audio, no loud music. First draft in 24 hours.
            </p>

            <div className="animate-cr-fade-up mt-8 flex flex-col items-center justify-center gap-3.5 [animation-delay:400ms] sm:mt-9 sm:flex-row sm:gap-5">
              <button
                type="button"
                onClick={() => choosePlan("Campaign Sprint ($399 one time)", "Interested in starting a Ramadan campaign.")}
                className="cr-btn-curve w-full justify-center touch-manipulation active:scale-[0.98] sm:w-auto"
              >
                <span>Start my Ramadan campaign</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href="#projects"
                className="inline-flex w-full items-center justify-center rounded-full border border-white/25 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:border-[#A3B838] hover:text-[#A3B838] active:scale-[0.98] sm:w-auto"
              >
                See our work
              </a>
            </div>

            <div className="animate-cr-fade-up mt-10 flex flex-wrap items-center justify-center gap-2.5 [animation-delay:540ms] sm:mt-12 sm:gap-3">
              {[
                { label: "English + Arabic", delay: "0s" },
                { label: "Voice-Only Audio", delay: "0.8s" },
                { label: "24h First Draft", delay: "1.6s" },
              ].map((pill) => (
                <span
                  key={pill.label}
                  style={{ animationDelay: pill.delay }}
                  className="animate-cr-float-slow rounded-full border border-white/15 bg-[#0C0C0C]/90 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[1.4px] text-[#C9C9C9] sm:px-4 sm:text-[11px]"
                >
                  <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#A3B838]" />
                  {pill.label}
                </span>
              ))}
            </div>
          </div>

          <a
            href="#showreel"
            aria-label="Scroll down"
            className="absolute bottom-7 left-1/2 z-10 hidden h-[42px] w-[26px] -translate-x-1/2 justify-center rounded-[20px] border border-white/60 pt-2 sm:flex"
          >
            <span className="animate-cr-scroll h-2 w-1 rounded-full bg-[#A3B838]" />
          </a>
        </section>

        {/* 2. SHOWREEL SECTION (#000) */}
        <section id="showreel" className="bg-black px-4 pb-16 pt-4 sm:px-10 sm:pb-28 sm:pt-8">
          <div className="mx-auto max-w-[1360px]">
            <div
              onClick={() =>
                openDetailModal(
                  "Sample Umrah Reels & Hotel Walkthroughs",
                  "Clean design, calm voice-only audio, English & Arabic copy, and simple Haram distance maps—first draft in 24 hours.",
                  "/assets/umrah-madinah-courtyard.jpg"
                )
              }
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openDetailModal(
                    "Sample Umrah Reels & Hotel Walkthroughs",
                    "Clean design, calm voice-only audio, English & Arabic copy, and simple Haram distance maps—first draft in 24 hours.",
                    "/assets/umrah-madinah-courtyard.jpg"
                  );
                }
              }}
              className="group relative aspect-[4/3] max-h-[680px] w-full cursor-pointer overflow-hidden rounded-[20px] border border-white/10 bg-[#111111] sm:aspect-[16/9]"
            >
              <img
                src="/assets/umrah-madinah-courtyard.jpg"
                alt="Al-Masjid an-Nabawi shaded courtyard visual"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/20" />

              <div className="absolute inset-0 grid place-items-center">
                <div className="relative grid place-items-center">
                  <span className="animate-cr-pulse absolute h-[84px] w-[84px] rounded-full border border-[#A3B838] sm:h-[126px] sm:w-[126px]" />
                  <span className="relative grid h-[76px] w-[76px] place-items-center rounded-full bg-[#A3B838] text-[#111111] shadow-2xl transition-transform duration-300 group-hover:scale-105 sm:h-[126px] sm:w-[126px]">
                    <Play className="ml-1 h-6 w-6 fill-current sm:h-7 sm:w-7" />
                  </span>
                </div>
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[1.4px] text-white/90 sm:bottom-5 sm:left-6 sm:right-6 sm:text-xs">
                <span>DESIGNOO · VOICE-ONLY AUDIO</span>
                <span className="text-[#A3B838]">TAP TO PREVIEW SPEC</span>
              </div>
            </div>
          </div>
        </section>

        {/* 3. ABOUT SECTION (#000) */}
        <section id="about" className="relative overflow-hidden bg-black px-4 pb-10 pt-8 sm:px-10 sm:pt-16">
          <div className="mx-auto grid max-w-[1320px] items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative grid grid-cols-12 gap-3 sm:gap-4">
              <div className="col-span-8 overflow-hidden rounded-[18px] border border-white/10 bg-[#111111] sm:rounded-[20px]">
                <img
                  src="/assets/hajj-creative-posters.jpg"
                  alt="Hajj and Umrah package brochures and vertical reel editor"
                  className="aspect-[4/4.3] w-full object-cover"
                />
              </div>
              <div className="col-span-4 flex flex-col justify-between gap-3 pt-6 sm:gap-4 sm:pt-10">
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
                <span className="h-2 w-2 rounded-full bg-[#A3B838]" /> ABOUT
              </h6>
              <h2 className="mt-4 text-[clamp(30px,3.6vw,56px)] font-semibold leading-[1.08] tracking-[-0.035em] text-white sm:mt-5">
                We only work with Hajj and Umrah agencies.
              </h2>
              <p className="mt-5 text-[15px] leading-[1.8] text-[#A5A5A5] sm:mt-6 sm:text-[17px] sm:leading-[1.85]">
                Most travel ads look rushed and noisy. Your customers are planning a trip they’ve waited years for, and they want to trust who they book with.
              </p>
              <p className="mt-3.5 text-[15px] leading-[1.8] text-[#A5A5A5] sm:mt-4 sm:text-[17px] sm:leading-[1.85]">
                So we keep it simple: clean design, calm voice-only audio, and the answers families look for. How far is the hotel from the Haram? What’s included? When do we leave?
              </p>
              <div className="mt-7 sm:mt-8">
                <a href="#services" className="cr-btn-curve">
                  <span>What we make</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="pointer-events-none mt-6 select-none text-right sm:mt-8">
            <p className="text-[clamp(80px,21vw,340px)] font-semibold lowercase leading-[0.8] tracking-[-0.065em] text-[#A3B838]">
              about
            </p>
          </div>
        </section>

        {/* 4. WHAT WE MAKE FOR YOU — SNAP CAROUSEL ON MOBILE, 4-COL GRID ON DESKTOP */}
        <section id="services" className="bg-[#0C0C0C] px-4 py-16 sm:px-10 sm:py-28">
          <div className="mx-auto max-w-[1360px]">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div>
                <h6 className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[1.5px] text-white sm:text-[14px]">
                  <span className="h-2 w-2 rounded-full bg-[#A3B838]" /> HAJJ &amp; UMRAH CREATIVE
                </h6>
                <h2 className="mt-2.5 text-[clamp(32px,5.2vw,76px)] font-semibold leading-[1.05] tracking-[-0.035em] text-white">
                  What we make for you
                </h2>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs font-medium text-[#A3B838] md:hidden">Swipe →</span>
                <a href="#packages" className="cr-btn-curve hidden sm:inline-flex">
                  <span>See packages</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="no-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:mt-12 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 lg:grid-cols-4">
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
                  className="group relative h-[330px] w-[78vw] max-w-[310px] shrink-0 snap-start cursor-pointer overflow-hidden rounded-[20px] border border-white/10 bg-[#111111] transition-all active:scale-[0.99] md:h-[380px] md:w-auto md:max-w-none"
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
                        "linear-gradient(180deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.08) 35%, rgba(0,0,0,0.92) 100%)",
                    }}
                  />
                  <span className="absolute left-4 top-4 rounded-[30px] border border-white/25 bg-black/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/90 backdrop-blur sm:left-5 sm:top-5">
                    {svc.tag}
                  </span>

                  <span className="absolute right-4 top-4 grid h-10 w-10 scale-100 place-items-center rounded-full bg-[#A3B838] text-[#111111] transition-transform duration-300 md:right-5 md:top-5 md:h-[46px] md:w-[46px] md:scale-0 md:group-hover:scale-100">
                    <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <h3 className="text-[20px] font-semibold leading-snug tracking-[-0.02em] text-white sm:text-[22px]">
                      {svc.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#C9C9C9]">{svc.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. OUR WORK — SNAP CAROUSEL ON MOBILE, STAGGERED 3-COL GRID ON DESKTOP */}
        <section id="projects" className="bg-black px-4 pb-16 pt-14 sm:px-[45px] sm:pb-28 sm:pt-20">
          <div className="mx-auto max-w-[1440px]">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <a href="#inquiry" className="inline-block">
                <h2 className="text-[clamp(64px,16vw,250px)] font-semibold lowercase leading-[0.86] tracking-[-0.065em] text-[#A3B838] transition-opacity hover:opacity-90">
                  our work
                </h2>
              </a>
              <div className="flex w-full items-center justify-between gap-4 sm:w-auto">
                <p className="max-w-sm text-xs text-[#A5A5A5] sm:text-sm">
                  Sample concepts built to show our layout, pacing, and English/Arabic clarity.
                </p>
                <span className="shrink-0 text-xs font-medium text-[#A3B838] md:hidden">Swipe →</span>
              </div>
            </div>

            <div className="no-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 md:mx-0 md:mt-12 md:grid md:grid-cols-2 md:gap-x-7 md:gap-y-14 md:overflow-visible md:px-0 lg:grid-cols-3">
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
                  className={`group w-[82vw] max-w-[340px] shrink-0 snap-start cursor-pointer md:w-auto md:max-w-none ${
                    idx % 3 === 1 ? "lg:mt-10" : ""
                  }`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] border border-white/10 bg-[#111111]">
                    <img
                      src={proj.image}
                      alt={proj.client}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.08]"
                    />
                    <div className="absolute inset-x-0 bottom-3.5 flex flex-wrap justify-center gap-2 px-3">
                      {proj.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-[30px] border border-white/85 bg-black/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-white backdrop-blur-[6px]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-3.5 text-center">
                    <h3 className="text-[17px] font-semibold tracking-[-0.01em] text-white transition-colors group-hover:text-[#A3B838] sm:text-[19px]">
                      {proj.client}
                    </h3>
                    <p className="mt-1 text-[13px] italic text-[#8C8C8C] sm:text-[14px]">{proj.scope}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-12 flex flex-col items-center sm:mt-16">
              <div className="flex w-full max-w-3xl items-center justify-center gap-6">
                <span className="hidden h-px flex-1 bg-gradient-to-r from-transparent to-white/25 sm:block" />
                <a href="#packages" className="cr-more-btn text-sm sm:text-[18px]">
                  <span>See packages</span>
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-[#A3B838] text-[#111111] sm:h-[52px] sm:w-[52px]">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </a>
                <span className="hidden h-px flex-1 bg-gradient-to-l from-transparent to-white/25 sm:block" />
              </div>
            </div>
          </div>
        </section>

        {/* 6. PACKAGES — MOBILE QUICK SWITCHER + LUXURY CARDS */}
        <section id="packages" className="bg-[#0C0C0C] px-4 py-16 sm:px-10 sm:py-24">
          <div className="mx-auto grid max-w-[1360px] items-start gap-10 lg:grid-cols-[0.36fr_0.64fr] lg:gap-12">
            <div>
              <h6 className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[1.5px] text-white sm:text-[14px]">
                <span className="h-2 w-2 rounded-full bg-[#A3B838]" /> SIMPLE PRICES
              </h6>
              <h2 className="mt-2.5 text-[clamp(34px,4.6vw,64px)] font-semibold leading-[1.05] tracking-[-0.035em] text-white">
                Packages
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A5A5A5]">
                Simple prices. Start with a one-time kit, move to monthly when you’re happy.
              </p>

              {/* Mobile Package Switcher Pills */}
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
                          Select Plan →
                        </span>
                      </button>
                    </article>
                  );
                })}
              </div>
              <p className="mt-5 text-xs leading-relaxed text-[#8C8C8C]">
                Delivery times start once we have your photos, details, and approvals. Scope is agreed before we begin.
              </p>
            </div>
          </div>
        </section>

        {/* 7. WHO WE WORK WITH (#000) */}
        <section className="bg-black py-16 sm:py-20">
          <div className="mx-auto max-w-[1360px] px-4 text-center sm:px-10">
            <h6 className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[1.5px] text-white sm:text-[14px]">
              <span className="h-2 w-2 rounded-full bg-[#A3B838]" /> HAJJ &amp; UMRAH ONLY
            </h6>
            <h2 className="mt-2.5 text-[clamp(32px,5vw,70px)] font-semibold tracking-[-0.035em] text-white">
              Who we work with
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-2 border-y border-white/12 sm:mt-10 sm:grid-cols-3 lg:grid-cols-5">
            {CLIENT_TYPES.map((name, i) => (
              <div
                key={name}
                className={`flex h-[100px] items-center justify-center border-white/12 px-4 text-center text-[11px] font-semibold uppercase tracking-[1.6px] text-white/75 transition-all hover:text-[#A3B838] sm:h-[130px] sm:px-6 sm:text-xs ${
                  i < CLIENT_TYPES.length - 1 ? "border-r" : ""
                } border-b lg:border-b-0`}
              >
                {name}
              </div>
            ))}
          </div>
        </section>

        {/* 8. WORK TOGETHER + CONTACT FORM (#inquiry) */}
        <section
          id="inquiry"
          className="border-t border-white/[0.08] bg-black px-4 pb-16 pt-16 sm:px-10 sm:pb-20 sm:pt-28"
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
                      OPENING SEATS SOON • TELL US ABOUT IT •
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
              <h2 className="text-2xl font-semibold text-white sm:text-3xl">
                Opening seats soon? Tell us about it.
              </h2>
              <p className="max-w-lg text-sm text-[#A5A5A5] sm:text-base">
                Send us your departure month and we’ll reply on WhatsApp with a plan and a price.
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
                  <option>Ramadan Campaign (Reels + Flyers)</option>
                  <option>Umrah Reels + Hotel Videos</option>
                  <option>Package Posters &amp; WhatsApp Kits</option>
                  <option>Monthly Partner (Full Creative)</option>
                </select>
                <select
                  value={form.plan}
                  onChange={(e) => setForm({ ...form, plan: e.target.value })}
                  className={`${inputCls} sm:col-span-2`}
                >
                  <option>Campaign Sprint ($399 one time)</option>
                  <option>Poster &amp; Flyer Kit ($249 one time)</option>
                  <option>Monthly Partner ($599 per month)</option>
                </select>
                <textarea
                  value={form.details}
                  onChange={(e) => setForm({ ...form, details: e.target.value })}
                  className={`${inputCls} min-h-[105px] resize-y sm:col-span-2`}
                  placeholder="Departure month and language (English/Arabic)"
                />
              </div>

              {formError && (
                <p className="mt-4 text-sm font-medium text-rose-400" role="alert">
                  {formError}
                </p>
              )}

              {formSent && (
                <p className="mt-4 text-sm font-medium text-[#A3B838]" role="status">
                  Opened WhatsApp! We’ll reply shortly with a plan and a price.
                </p>
              )}

              <button
                type="submit"
                className="mt-5 w-full touch-manipulation rounded-full bg-[#A3B838] py-4 text-sm font-bold uppercase tracking-wider text-[#111111] transition-colors hover:bg-[#b5cb42] active:scale-[0.99]"
              >
                Send my brief on WhatsApp →
              </button>
            </form>
          </div>
        </section>

        {/* 9. NUMBERS STRIP */}
        <section className="border-y border-white/12 bg-black px-4 py-14 sm:px-10 sm:py-16">
          <div className="mx-auto grid max-w-[1360px] grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
            {[
              { num: "24h", label: "to first draft" },
              { num: "EN + AR", label: "on every design" },
              { num: "Voice-only", label: "audio, no loud music" },
              { num: "100%", label: "Hajj and Umrah only" },
            ].map((stat) => (
              <div key={stat.label} className="relative text-center">
                <p className="text-[clamp(28px,4.2vw,62px)] font-semibold leading-none tracking-[-0.04em] text-white">
                  {stat.num}
                </p>
                <p className="mt-2 text-xs font-medium text-[#A5A5A5] sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* 10. FOOTER — EXTRA BOTTOM PADDING FOR MOBILE STICKY BAR */}
      <footer className="bg-black px-4 pb-24 pt-14 sm:px-10 sm:pb-10 sm:pt-16">
        <div className="mx-auto max-w-[1360px]">
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-white/12 pb-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[2px] text-[#A3B838] sm:text-xs">
                READY WHEN YOU ARE
              </p>
              <a
                href="#inquiry"
                className="group mt-2 inline-flex items-center gap-3 text-[clamp(22px,3.2vw,44px)] font-semibold tracking-tight text-white sm:gap-4"
              >
                <span>Start my Ramadan campaign</span>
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
                Videos and designs made only for Hajj and Umrah agencies.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Who we serve</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A5A5A5]">
                Umrah operators, VIP Hajj groups, Haramain tours, Ramadan retreats, and family travel agencies.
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
                About
              </a>
              <a href="#services" className="hover:text-white">
                What we make
              </a>
              <a href="#projects" className="hover:text-white">
                Our work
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

      {/* STICKY MOBILE BOTTOM ACTION BAR (< md) */}
      {scrollPct > 8 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-black/90 px-4 py-2.5 backdrop-blur-xl md:hidden">
          <div className="mx-auto flex max-w-md items-center gap-2.5">
            <button
              type="button"
              onClick={() => choosePlan("Campaign Sprint ($399 one time)", "Interested in Campaign Sprint.")}
              className="flex-1 touch-manipulation rounded-full bg-[#A3B838] py-3 text-xs font-bold uppercase tracking-wider text-[#111111] active:scale-[0.98]"
            >
              Start Campaign · $399
            </button>
            <a
              href={buildWhatsAppUrl("Assalamu Alaikum Designoo! Interested in Umrah Reels & posters.")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Chat"
              className="grid h-11 w-11 shrink-0 touch-manipulation place-items-center rounded-full border border-white/20 bg-[#111111] text-[#A3B838] active:scale-95"
            >
              <MessageCircle className="h-5 w-5" />
            </a>
          </div>
        </div>
      )}

      {/* FLOATING BACK-TO-TOP BUTTON (DESKTOP) */}
      {scrollPct > 12 && (
        <button
          type="button"
          onClick={() => goTo("top")}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 hidden h-12 w-12 place-items-center rounded-full border-2 border-[#A3B838] bg-[#111111] text-[#A3B838] shadow-xl transition-transform hover:scale-110 md:grid"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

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
                  HAJJ &amp; UMRAH SAMPLE CONCEPT
                </span>
                <h3 className="mt-1 text-xl font-semibold text-white sm:text-2xl">{activeModalTitle}</h3>
              </div>
            </div>
            <div className="p-5 sm:p-6">
              <p className="text-sm leading-relaxed text-[#A5A5A5]">{activeModalDesc}</p>
              <button
                type="button"
                onClick={() =>
                  choosePlan("Campaign Sprint ($399 one time)", `Interested in ${activeModalTitle}`)
                }
                className="mt-6 w-full touch-manipulation rounded-full bg-[#A3B838] py-3.5 text-xs font-bold uppercase tracking-wider text-[#111111] active:scale-[0.98]"
              >
                Start with Campaign Sprint ($399) →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
