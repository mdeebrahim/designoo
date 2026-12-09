"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Layers,
  MapPin,
  Palette,
  PenTool,
  Send,
  Sparkles,
} from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";

const SMALL_PLANS = [
  {
    name: "Design Only",
    badge: "Month-to-Month",
    popular: false,
    price: "AED 499",
    period: "/ month",
    note: "Cancel anytime • First designs in 3 days",
    features: [
      "8 Instagram posts",
      "8 Instagram stories",
      "1 menu or offer design",
      "2 revisions per design",
    ],
  },
  {
    name: "Maps + Design",
    badge: "Most Popular",
    popular: true,
    price: "AED 899",
    period: "/ month",
    note: "Launch Offer: AED 719 first month (20% off)",
    features: [
      "Everything in Design Only",
      "Google Business Profile fix",
      "4 Google Maps posts",
      "Reply to 10 reviews + monthly report",
    ],
  },
  {
    name: "Full Growth",
    badge: "3-Month Maps Plan",
    popular: false,
    price: "AED 1,499",
    period: "/ month",
    note: "Complete graphics + local SEO dominance",
    features: [
      "Everything in Maps + Design",
      "15 Instagram posts & 15 stories",
      "2 menus or offer designs",
      "Reply to 20 reviews + competitor check",
    ],
  },
];

const MID_PLANS = [
  {
    name: "Maps + Design",
    badge: "2–3 Locations",
    popular: false,
    price: "AED 1,499",
    period: "/ month",
    note: "Built for multi-branch salons, clinics & teams",
    features: [
      "12 posts & 12 stories per location",
      "Google Profile fix for all locations",
      "4 Google Maps posts per location",
      "Review replies across locations",
    ],
  },
  {
    name: "Full Growth",
    badge: "Most Popular",
    popular: true,
    price: "AED 2,499",
    period: "/ month",
    note: "Full review management + strategy call",
    features: [
      "20 posts & 20 stories per location",
      "2 offer designs included",
      "Full review management",
      "Monthly ranking report + 1 strategy call",
    ],
  },
  {
    name: "Premium",
    badge: "Priority 24h",
    popular: false,
    price: "AED 3,499",
    period: "/ month",
    note: "Bilingual Arabic + English + priority WhatsApp",
    features: [
      "Everything in Full Growth",
      "Arabic version of posts included",
      "30 posts per month",
      "Priority 24h delivery & WhatsApp support",
    ],
  },
];

const ONE_TIME_SERVICES = [
  { title: "Google Maps Fix — One Time", price: "AED 499" },
  { title: "Menu Design — 1 Menu", price: "AED 299" },
  { title: "Offer Poster — 1 Design", price: "AED 149" },
  { title: "Logo Refresh", price: "AED 499" },
  { title: "5 Instagram Posts Pack", price: "AED 349" },
];

export function DesignooAgencyHome() {
  const [tierGroup, setTierGroup] = useState<"small" | "mid">("small");
  const [name, setName] = useState("");
  const [projectType, setProjectType] = useState("Maps + Design (AED 899/mo)");
  const [brief, setBrief] = useState("");

  const activePlans = tierGroup === "small" ? SMALL_PLANS : MID_PLANS;

  const openPlanWhatsApp = (planLabel: string) => {
    const msg = `Hi Designoo! I'm interested in the ${planLabel} plan. Let's get started.`;
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hi Designoo! I'd like to start a Graphics + Local SEO project.\n\n• Name / Business: ${
      name.trim() || "New Client"
    }\n• Plan / Service: ${projectType}\n• Details: ${brief.trim() || "Looking to get started."}`;
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="agency-root">
      {/* NAVBAR */}
      <header className="agency-nav">
        <div className="agency-container agency-nav-inner">
          <a href="#top" className="agency-logo">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 2V22M3.34 7L20.66 17M20.66 7L3.34 17"
                stroke="#FFFFFF"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </svg>
            <span>Designoo</span>
          </a>

          <nav className="agency-nav-pill" aria-label="Main navigation">
            <a href="#top" className="active">
              Home
            </a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#pricing">Pricing</a>
          </nav>

          <div className="agency-nav-right">
            <Link href="/maps" className="agency-nav-link">
              Maps Audit
            </Link>
            <a href="#contact" className="agency-contact-btn">
              Contact
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* HERO + 5-CARD FANNED SHOWCASE */}
        <section className="agency-hero">
          <div className="agency-container" style={{ position: "relative" }}>
            <div className="cursor-tag left" aria-hidden="true">
              <span>Brand &amp; Posts</span>
              <Send size={12} style={{ transform: "rotate(-15deg)" }} />
            </div>
            <div className="cursor-tag right" aria-hidden="true">
              <Send size={12} style={{ transform: "rotate(-105deg)" }} />
              <span>Local SEO</span>
            </div>

            <div className="agency-eyebrow">
              <span className="agency-eyebrow-icon">✦</span>
              <span>UAE Graphic Design &amp; Google Maps Local SEO</span>
            </div>

            <h1 className="agency-h1">
              Build Your Identity
              <br />
              <span className="agency-h1-line2">
                <span className="agency-serif-flourish">R</span>ank on Google Maps
              </span>
            </h1>

            <p className="agency-hero-sub">
              Graphic design and Local SEO built for UAE businesses — social posts,
              menus, logos, and Google Maps Top-3 optimization at local AED pricing.
            </p>

            {/* 5-Card Fanned Showcase Deck */}
            <div className="showcase-stage">
              <div className="deck-card deck-c1">
                <div>
                  <h3>Menus</h3>
                  <p>Restaurant &amp; Offer Design</p>
                </div>
                <svg viewBox="0 0 180 130" width="100%" aria-hidden="true">
                  <rect x="34" y="18" width="112" height="94" rx="16" fill="rgba(255,255,255,0.22)" />
                  <line x1="54" y1="45" x2="126" y2="45" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
                  <line x1="54" y1="68" x2="110" y2="68" stroke="rgba(255,255,255,0.7)" strokeWidth="6" strokeLinecap="round" />
                  <line x1="54" y1="90" x2="96" y2="90" stroke="rgba(255,255,255,0.5)" strokeWidth="6" strokeLinecap="round" />
                </svg>
              </div>

              <div className="deck-card deck-c2">
                <div>
                  <h3>Social</h3>
                  <p>Instagram Posts &amp; Stories</p>
                </div>
                <svg viewBox="0 0 180 130" width="100%" aria-hidden="true">
                  <rect x="28" y="22" width="124" height="86" rx="18" fill="rgba(255,255,255,0.9)" />
                  <circle cx="46" cy="38" r="4" fill="#ef4444" />
                  <circle cx="58" cy="38" r="4" fill="#f59e0b" />
                  <circle cx="70" cy="38" r="4" fill="#10b981" />
                  <circle cx="75" cy="72" r="10" stroke="#0c0c0e" strokeWidth="4" fill="none" />
                  <circle cx="105" cy="72" r="10" stroke="#0c0c0e" strokeWidth="4" fill="none" />
                </svg>
              </div>

              <div className="deck-card deck-c3">
                <a href="#pricing" className="deck-cta-pill">
                  <span>View AED Plans</span>
                  <span className="deck-cta-circle">
                    <ArrowUpRight size={14} />
                  </span>
                </a>
                <div>
                  <h3>Designoo</h3>
                  <p>Graphics + Local SEO</p>
                </div>
                <svg viewBox="0 0 220 170" width="100%" aria-hidden="true">
                  <path
                    d="M45 120 C55 60, 110 50, 125 95 C140 135, 175 110, 170 65"
                    stroke="#ffffff"
                    strokeWidth="22"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <circle cx="165" cy="52" r="16" fill="#d9ff3f" />
                  <circle cx="95" cy="82" r="7" fill="#0c0c0e" />
                  <circle cx="118" cy="82" r="7" fill="#0c0c0e" />
                  <rect x="65" y="132" width="90" height="24" rx="12" fill="rgba(255,255,255,0.9)" />
                </svg>
              </div>

              <div className="deck-card deck-c4">
                <div>
                  <h3>Maps Top 3</h3>
                  <p>Google Business Profile</p>
                </div>
                <svg viewBox="0 0 180 130" width="100%" aria-hidden="true">
                  <path
                    d="M90 18 C66 18 50 35 50 58 C50 86 90 118 90 118 C90 118 130 86 130 58 C130 35 114 18 90 18 Z"
                    fill="#ffffff"
                  />
                  <circle cx="90" cy="56" r="15" fill="#0c0c0e" />
                </svg>
              </div>

              <div className="deck-card deck-c5">
                <div>
                  <h3>Logos</h3>
                  <p>Brand Refresh &amp; Identity</p>
                </div>
                <svg viewBox="0 0 180 130" width="100%" aria-hidden="true">
                  <circle cx="90" cy="68" r="36" fill="#fbbf24" />
                  <circle cx="90" cy="68" r="20" fill="#0c0c0e" />
                  <circle cx="90" cy="68" r="8" fill="#d9ff3f" />
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="agency-section">
          <div className="agency-container">
            <span className="agency-sec-label">
              <Sparkles size={14} /> Why UAE Businesses Choose Designoo
            </span>
            <h2 className="agency-sec-title">
              Dubai agency quality. Local AED pricing. 3-day turnaround.
            </h2>
            <p className="agency-sec-sub">
              Send us your logo, menu or price list, 10 photos of your shop or food, and
              your offers. We handle your Instagram graphics, menus, and Google Maps Local
              SEO so nearby customers find and trust you first.
            </p>

            <div className="agency-grid-3">
              <div className="agency-card">
                <h3 style={{ fontSize: "38px", color: "var(--volt)" }}>3 Days</h3>
                <p>First designs delivered in 3 days after receiving your brand assets.</p>
              </div>
              <div className="agency-card">
                <h3 style={{ fontSize: "38px", color: "var(--volt)" }}>AED 499</h3>
                <p>Accessible local pricing starting at AED 499/mo with no hidden fees.</p>
              </div>
              <div className="agency-card">
                <h3 style={{ fontSize: "38px", color: "var(--volt)" }}>20% Off</h3>
                <p>Launch offer for our first 5 clients: 20% off your first month.</p>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="agency-section">
          <div className="agency-container">
            <span className="agency-sec-label">Services</span>
            <h2 className="agency-sec-title">Graphic Design + Google Maps Local SEO.</h2>

            <div className="agency-grid-2">
              <div className="agency-card">
                <div className="agency-icon-box">
                  <Palette size={20} />
                </div>
                <h3>Instagram Posts, Stories &amp; Offer Posters</h3>
                <p>
                  Consistent monthly Instagram posts, stories, and promotional offer
                  designs tailored for salons, restaurants, boutiques, and clinics—with
                  optional Arabic versions.
                </p>
              </div>

              <div className="agency-card">
                <div className="agency-icon-box">
                  <MapPin size={20} />
                </div>
                <h3>Google Maps &amp; Local SEO Optimization</h3>
                <p>
                  Full Google Business Profile fix, weekly Google Maps posts, customer
                  review replies, competitor checks, and monthly ranking reports.
                </p>
              </div>

              <div className="agency-card">
                <div className="agency-icon-box">
                  <Layers size={20} />
                </div>
                <h3>Menu &amp; Catalog Design</h3>
                <p>
                  Clean, appetite-driving restaurant menus, salon treatment lists, and
                  service catalogs formatted for both print and WhatsApp sharing.
                </p>
              </div>

              <div className="agency-card">
                <div className="agency-icon-box">
                  <PenTool size={20} />
                </div>
                <h3>Logo Refresh &amp; Brand Cleanup</h3>
                <p>
                  Modernize an outdated logo, tighten your color palette, and get clean
                  vector files ready for signage, packaging, and social profiles.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section id="pricing" className="agency-section">
          <div className="agency-container">
            <span className="agency-sec-label">UAE Pricing Plans (AED)</span>
            <h2 className="agency-sec-title">Simple plans built for local growth.</h2>
            <p className="agency-sec-sub">
              Design plans are month-to-month (cancel anytime). Maps + Design plans run
              on a 3-month minimum so Google Maps has 60–90 days to rank, then
              month-to-month.
            </p>

            {/* Small vs Mid Business Toggle */}
            <div className="pricing-switch-wrap" role="group" aria-label="Business size">
              <button
                type="button"
                className={`pricing-switch-btn ${tierGroup === "small" ? "active" : ""}`}
                onClick={() => setTierGroup("small")}
              >
                Small Business (1 Location)
              </button>
              <button
                type="button"
                className={`pricing-switch-btn ${tierGroup === "mid" ? "active" : ""}`}
                onClick={() => setTierGroup("mid")}
              >
                Mid Business (2–3 Locations)
              </button>
            </div>

            <div className="agency-grid-3">
              {activePlans.map((plan) => (
                <div
                  key={plan.name}
                  className="agency-card"
                  style={
                    plan.popular
                      ? { borderColor: "rgba(217, 255, 63, 0.7)" }
                      : undefined
                  }
                >
                  <div>
                    <span className={`plan-badge ${plan.popular ? "popular" : ""}`}>
                      {plan.badge}
                    </span>
                    <h3 style={{ fontSize: "22px" }}>{plan.name}</h3>
                    <div style={{ margin: "12px 0 6px", display: "flex", alignItems: "baseline", gap: "6px" }}>
                      <span style={{ fontSize: "34px", fontWeight: 700, color: "#ffffff" }}>
                        {plan.price}
                      </span>
                      <span style={{ fontSize: "14px", color: "var(--muted)" }}>
                        {plan.period}
                      </span>
                    </div>
                    <p style={{ fontSize: "12px", color: "var(--volt)", marginBottom: "18px" }}>
                      {plan.note}
                    </p>
                  </div>

                  <ul className="agency-list" style={{ marginBottom: "24px" }}>
                    {plan.features.map((feat) => (
                      <li key={feat}>
                        <Check size={16} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() =>
                      openPlanWhatsApp(
                        `${tierGroup === "small" ? "Small Business" : "Mid Business"} - ${plan.name} (${plan.price}${plan.period})`
                      )
                    }
                    className="agency-btn-volt"
                    style={{ width: "100%" }}
                  >
                    Get Started →
                  </button>
                </div>
              ))}
            </div>

            {/* One-Time Services */}
            <div style={{ marginTop: "64px" }}>
              <span className="agency-sec-label">One-Time Services (No Monthly)</span>
              <h3 style={{ fontSize: "26px", fontWeight: 600 }}>
                Need a single fix or fast first project?
              </h3>

              <div className="onetime-grid">
                {ONE_TIME_SERVICES.map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => openPlanWhatsApp(`${item.title} (${item.price} one time)`)}
                    className="onetime-card"
                    style={{ textAlign: "start", cursor: "pointer" }}
                  >
                    <span style={{ fontSize: "14px", fontWeight: 600, color: "#e4e4e7" }}>
                      {item.title}
                    </span>
                    <span style={{ fontSize: "22px", fontWeight: 700, color: "var(--volt)" }}>
                      {item.price}
                    </span>
                  </button>
                ))}
              </div>

              <div className="addons-bar">
                <strong style={{ color: "var(--volt)" }}>Add-Ons:</strong>
                <span>Extra post: <strong>AED 40</strong></span>
                <span>Arabic version of post: <strong>AED 50</strong></span>
                <span>Extra location: <strong>AED 400 / month</strong></span>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="agency-section">
          <div className="agency-container">
            <div className="agency-grid-2" style={{ alignItems: "center" }}>
              <div>
                <span className="agency-sec-label">Launch Offer • First 5 Clients</span>
                <h2 className="agency-sec-title">
                  Get 20% off your first month.
                </h2>
                <p className="agency-sec-sub" style={{ marginBottom: "20px" }}>
                  For example, Maps + Design for 1 location starts at{" "}
                  <strong style={{ color: "#ffffff" }}>AED 719</strong> for Month 1, then{" "}
                  <strong style={{ color: "#ffffff" }}>AED 899/month</strong>. Bank
                  transfer, Wise, or PayPal accepted. Ad budget not included.
                </p>
                <p style={{ fontSize: "14px", color: "#d4d4d8" }}>
                  Direct email:{" "}
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    style={{ color: "var(--volt)", textDecoration: "none" }}
                  >
                    {SITE_CONFIG.contactEmail}
                  </a>
                </p>
              </div>

              <form
                onSubmit={handleInquiry}
                className="agency-card"
                style={{ display: "flex", flexDirection: "column", gap: "14px" }}
              >
                <input
                  type="text"
                  className="agency-input"
                  placeholder="Your Name or Business *"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <select
                  className="agency-input"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                >
                  <option value="Design Only (AED 499/mo)">Design Only — AED 499/mo</option>
                  <option value="Maps + Design (AED 899/mo - AED 719 1st mo)">
                    Maps + Design — AED 899/mo (AED 719 1st mo)
                  </option>
                  <option value="Full Growth 1 Location (AED 1,499/mo)">
                    Full Growth (1 Location) — AED 1,499/mo
                  </option>
                  <option value="Mid Business Maps + Design (AED 1,499/mo)">
                    Mid Business Maps + Design — AED 1,499/mo
                  </option>
                  <option value="Mid Business Full Growth (AED 2,499/mo)">
                    Mid Business Full Growth — AED 2,499/mo
                  </option>
                  <option value="Mid Business Premium (AED 3,499/mo)">
                    Mid Business Premium — AED 3,499/mo
                  </option>
                  <option value="One-Time Google Maps Fix (AED 499)">
                    One-Time Google Maps Fix — AED 499
                  </option>
                  <option value="One-Time Menu / Poster / Logo">
                    One-Time Menu / Offer Poster / Logo Refresh
                  </option>
                </select>
                <textarea
                  rows={3}
                  className="agency-input"
                  placeholder="Share your business type, city, or Google Maps link..."
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                />
                <button type="submit" className="agency-btn-volt" style={{ width: "100%" }}>
                  Send Inquiry on WhatsApp →
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="agency-footer">
        <div
          className="agency-container"
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: "12px",
          }}
        >
          <span>
            © 2026 Designoo — Graphic Design &amp; Local SEO Agency ({SITE_CONFIG.brandDomain})
          </span>
          <span>Bank Transfer • Wise • PayPal</span>
        </div>
      </footer>
    </div>
  );
}
