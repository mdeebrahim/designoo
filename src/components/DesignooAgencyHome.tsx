"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Layers,
  MapPin,
  Menu,
  Palette,
  PenTool,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";

const SMALL_PLANS = [
  {
    name: "Design + TikTok",
    badge: "Month-to-Month",
    popular: false,
    tint: "bg-sky",
    price: "AED 699",
    period: "/ month",
    note: "Cancel anytime • First designs in 3 days",
    features: [
      "8 Facebook + Instagram posts",
      "8 Facebook + Instagram stories",
      "4 TikTok videos",
      "1 menu or offer design",
    ],
  },
  {
    name: "Maps + Design + TikTok",
    badge: "Most Popular",
    popular: true,
    tint: "bg-yellow",
    price: "AED 999",
    period: "/ month",
    note: "Launch Offer: AED 799 first month (20% off)",
    features: [
      "Everything in Design + TikTok",
      "Google Business Profile fix",
      "4 Google Maps posts",
      "Reply to 10 reviews + monthly report",
    ],
  },
  {
    name: "Full Growth",
    badge: "3-Month Maps Plan",
    popular: false,
    tint: "bg-pink",
    price: "AED 1,699",
    period: "/ month",
    note: "Complete FB, IG, TikTok + local SEO dominance",
    features: [
      "Everything in Maps + Design + TikTok",
      "15 Facebook + Instagram posts & 15 stories",
      "8 TikTok videos",
      "2 menus or offer designs + 20 review replies",
    ],
  },
];

const MID_PLANS = [
  {
    name: "Maps + Design + TikTok",
    badge: "2–3 Locations",
    popular: false,
    tint: "bg-sky",
    price: "AED 1,699",
    period: "/ month",
    note: "Built for multi-branch salons, clinics & teams",
    features: [
      "12 FB + IG posts & 12 stories per location",
      "4 TikTok videos per location",
      "Google Profile fix for all locations",
      "4 Maps posts per location + review replies",
    ],
  },
  {
    name: "Full Growth",
    badge: "Most Popular",
    popular: true,
    tint: "bg-yellow",
    price: "AED 2,699",
    period: "/ month",
    note: "Full review management + strategy call",
    features: [
      "20 FB + IG posts & 20 stories per location",
      "8 TikTok videos per location",
      "2 offer designs + full review management",
      "Monthly ranking report + 1 strategy call",
    ],
  },
  {
    name: "Premium",
    badge: "Priority 24h",
    popular: false,
    tint: "bg-pink",
    price: "AED 3,699",
    period: "/ month",
    note: "Bilingual Arabic + English + priority WhatsApp",
    features: [
      "Everything in Full Growth",
      "Arabic version of posts included",
      "30 posts + 12 TikTok videos per month",
      "Priority 24h delivery & WhatsApp support",
    ],
  },
];

const ONE_TIME_SERVICES = [
  { title: "Google Maps Fix — One Time", price: "AED 499" },
  { title: "Menu Design — 1 Menu", price: "AED 299" },
  { title: "Offer Poster — 1 Design", price: "AED 149" },
  { title: "Logo Refresh", price: "AED 499" },
  { title: "5 FB + IG Posts Pack", price: "AED 349" },
];

export function DesignooAgencyHome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [tierGroup, setTierGroup] = useState<"small" | "mid">("small");
  const [name, setName] = useState("");
  const [projectType, setProjectType] = useState(
    "Maps + Design + TikTok — AED 999/mo (AED 799 1st mo)"
  );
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
    }\n• Plan / Service: ${projectType}\n• Details: ${
      brief.trim() || "Looking to get started."
    }`;
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="gancymo-root">
      {/* NAVBAR */}
      <header className="gancymo-nav">
        <div className="gancymo-container gancymo-nav-inner">
          <a href="#top" className="gancymo-logo gancymo-display">
            <img
              src="/designoo-logo.png"
              alt="Designoo"
              style={{
                height: "60px",
                width: "205px",
                objectFit: "cover",
                objectPosition: "center",
                filter: "brightness(0)",
                display: "block",
              }}
            />
          </a>

          <nav className="gancymo-nav-links" aria-label="Main navigation">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#pricing">Pricing</a>
            <Link href="/maps">Maps Audit</Link>
          </nav>

          <div className="gancymo-nav-actions">
            <a href="#contact" className="gancymo-btn-ink gancymo-nav-cta">
              <span>Let&apos;s Talk</span>
              <ArrowUpRight size={16} />
            </a>
            <button
              type="button"
              className="gancymo-menu-btn"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <nav className="gancymo-mobile-drawer" aria-label="Mobile navigation">
            <a href="#about" onClick={() => setMenuOpen(false)}>
              About
            </a>
            <a href="#services" onClick={() => setMenuOpen(false)}>
              Services
            </a>
            <a href="#pricing" onClick={() => setMenuOpen(false)}>
              Pricing (AED)
            </a>
            <Link href="/maps" onClick={() => setMenuOpen(false)}>
              Google Maps Audit
            </Link>
            <a
              href="#contact"
              className="gancymo-btn-ink"
              style={{ width: "100%", marginTop: "6px" }}
              onClick={() => setMenuOpen(false)}
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight size={16} />
            </a>
          </nav>
        ) : null}
      </header>

      <main id="top">
        {/* SKY-BLUE GANCYMO HERO */}
        <section className="gancymo-hero">
          <div className="gancymo-container gancymo-hero-grid">
            <div>
              <div className="gancymo-pill">
                <Star size={13} fill="#111827" />
                <span>Maps + Design + TikTok for UAE Businesses</span>
              </div>

              <h1 className="gancymo-h1 gancymo-display">
                Make Your Brand{" "}
                <span className="gancymo-h1-highlight">
                  <span className="gancymo-serif">S</span>tand Out
                </span>{" "}
                &amp; Rank #1.
              </h1>

              <p className="gancymo-hero-sub">
                Facebook + Instagram posts, TikTok videos, menus, logos, and Google Maps
                Top-3 Local SEO built for UAE restaurants, salons, boutiques, and
                clinics—delivered in 3 days at clear AED pricing.
              </p>

              <div className="gancymo-hero-ctas">
                <a href="#pricing" className="gancymo-btn-ink">
                  <span>View AED Plans →</span>
                </a>
                <Link href="/maps" className="gancymo-btn-white">
                  <span>Free Google Maps Check</span>
                </Link>
              </div>
            </div>

            {/* Playful Gancymo Layered Collage */}
            <div className="gancymo-collage">
              <span className="gancymo-sticker top">✦ First Designs in 3 Days</span>
              <span className="gancymo-sticker bottom">★ 20% Off First Month</span>

              <div className="gancymo-collage-stack">
                <div className="gancymo-mini-card c-pink">
                  <p style={{ fontSize: "11px", fontWeight: 800, textTransform: "uppercase" }}>
                    FB, IG &amp; TikTok
                  </p>
                  <p className="gancymo-display" style={{ fontSize: "22px", fontWeight: 900, marginTop: "6px" }}>
                    Social &amp; Reels
                  </p>
                  <svg viewBox="0 0 180 110" width="100%" style={{ marginTop: "12px" }} aria-hidden="true">
                    <rect x="8" y="10" width="164" height="88" rx="14" fill="#ffffff" stroke="#111827" strokeWidth="3" />
                    <circle cx="48" cy="54" r="22" fill="#fde047" stroke="#111827" strokeWidth="3" />
                    <line x1="84" y1="42" x2="150" y2="42" stroke="#111827" strokeWidth="5" strokeLinecap="round" />
                    <line x1="84" y1="62" x2="132" y2="62" stroke="#f472b6" strokeWidth="5" strokeLinecap="round" />
                  </svg>
                </div>

                <div className="gancymo-mini-card c-yellow">
                  <p style={{ fontSize: "11px", fontWeight: 800, textTransform: "uppercase" }}>
                    Local Discovery
                  </p>
                  <p className="gancymo-display" style={{ fontSize: "22px", fontWeight: 900, marginTop: "6px" }}>
                    Maps Top-3
                  </p>
                  <svg viewBox="0 0 180 110" width="100%" style={{ marginTop: "10px" }} aria-hidden="true">
                    <path
                      d="M90 12 C68 12 52 28 52 48 C52 74 90 100 90 100 C90 100 128 74 128 48 C128 28 112 12 90 12 Z"
                      fill="#8ad8ff"
                      stroke="#111827"
                      strokeWidth="3.5"
                    />
                    <circle cx="90" cy="48" r="13" fill="#ffffff" stroke="#111827" strokeWidth="3" />
                  </svg>
                </div>

                <div className="gancymo-mini-card c-white">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "12px", fontWeight: 800, color: "#4b5563" }}>
                      MOST POPULAR • UAE
                    </span>
                    <span
                      style={{
                        background: "#fde047",
                        border: "1.5px solid #111827",
                        borderRadius: "999px",
                        padding: "3px 10px",
                        fontSize: "11px",
                        fontWeight: 800,
                      }}
                    >
                      AED 799 / 1st mo
                    </span>
                  </div>
                  <p className="gancymo-display" style={{ fontSize: "21px", fontWeight: 900, marginTop: "8px" }}>
                    Maps + Design + TikTok
                  </p>
                  <p style={{ fontSize: "13px", color: "#4b5563", marginTop: "4px" }}>
                    8 FB+IG Posts + 8 Stories + 4 TikTok + Maps Fix + 10 Review Replies
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* YELLOW TICKER */}
        <div className="gancymo-ticker" aria-hidden="true">
          <div className="gancymo-ticker-track">
            <span>★ Facebook + Instagram Posts</span>
            <span>★ TikTok Videos</span>
            <span>★ Menu &amp; Offer Design</span>
            <span>★ Logo Refresh</span>
            <span>★ Google Maps Top-3</span>
            <span>★ 3-Day Turnaround</span>
          </div>
        </div>

        {/* ABOUT */}
        <section id="about" className="gancymo-section">
          <div className="gancymo-container">
            <span className="gancymo-sec-tag">Why Designoo</span>
            <h2 className="gancymo-sec-title gancymo-display">
              Made for UAE. Local AED prices. Zero fluff.
            </h2>
            <p className="gancymo-sec-sub">
              Send us your logo, menu or price list, 10 photos of your shop or food, and
              your offers. We handle your Facebook, Instagram, TikTok, and Google Maps
              Local SEO—delivering your first designs in 3 days.
            </p>

            <div className="gancymo-grid-3">
              <div className="gancymo-card bg-sky">
                <h3 className="gancymo-display" style={{ fontSize: "42px", fontWeight: 900 }}>
                  3 Days
                </h3>
                <p style={{ marginTop: "8px", fontWeight: 600 }}>
                  First designs delivered fast once you share your brand photos &amp; menu.
                </p>
              </div>
              <div className="gancymo-card bg-yellow">
                <h3 className="gancymo-display" style={{ fontSize: "42px", fontWeight: 900 }}>
                  AED 699
                </h3>
                <p style={{ marginTop: "8px", fontWeight: 600 }}>
                  Monthly Design + TikTok plans starting at AED 699 with zero hidden fees.
                </p>
              </div>
              <div className="gancymo-card bg-pink">
                <h3 className="gancymo-display" style={{ fontSize: "42px", fontWeight: 900 }}>
                  20% Off
                </h3>
                <p style={{ marginTop: "8px", fontWeight: 600 }}>
                  Launch discount on Month 1 for our first 5 UAE business clients.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="gancymo-section" style={{ background: "#ffffff" }}>
          <div className="gancymo-container">
            <span className="gancymo-sec-tag" style={{ background: "var(--pink)" }}>
              Services
            </span>
            <h2 className="gancymo-sec-title gancymo-display">
              Graphics + Google Maps Local SEO under one roof.
            </h2>

            <div className="gancymo-grid-2">
              <div className="gancymo-card">
                <div className="gancymo-icon-circle" style={{ background: "var(--pink)" }}>
                  <Palette size={22} />
                </div>
                <h3 className="gancymo-display" style={{ fontSize: "22px", fontWeight: 800 }}>
                  Facebook + Instagram Posts, Stories &amp; TikTok Videos
                </h3>
                <p style={{ marginTop: "8px", color: "var(--muted)", lineHeight: 1.6 }}>
                  Scroll-stopping posts, stories, TikTok videos, and offer posters for
                  salons, restaurants, boutiques, and clinics—with optional Arabic
                  versions.
                </p>
              </div>

              <div className="gancymo-card">
                <div className="gancymo-icon-circle" style={{ background: "var(--sky)" }}>
                  <MapPin size={22} />
                </div>
                <h3 className="gancymo-display" style={{ fontSize: "22px", fontWeight: 800 }}>
                  Google Maps &amp; Local SEO Optimization
                </h3>
                <p style={{ marginTop: "8px", color: "var(--muted)", lineHeight: 1.6 }}>
                  Complete Google Business Profile fix, weekly Google Maps posts, customer
                  review replies, competitor checks, and monthly ranking reports.
                </p>
              </div>

              <div className="gancymo-card">
                <div className="gancymo-icon-circle" style={{ background: "var(--yellow)" }}>
                  <Layers size={22} />
                </div>
                <h3 className="gancymo-display" style={{ fontSize: "22px", fontWeight: 800 }}>
                  Menu &amp; Catalog Design
                </h3>
                <p style={{ marginTop: "8px", color: "var(--muted)", lineHeight: 1.6 }}>
                  Appetite-driving restaurant menus, clinic price lists, and salon
                  catalogs ready for print and WhatsApp sharing.
                </p>
              </div>

              <div className="gancymo-card">
                <div className="gancymo-icon-circle" style={{ background: "#d8f3ff" }}>
                  <PenTool size={22} />
                </div>
                <h3 className="gancymo-display" style={{ fontSize: "22px", fontWeight: 800 }}>
                  Logo Refresh &amp; Brand Cleanup
                </h3>
                <p style={{ marginTop: "8px", color: "var(--muted)", lineHeight: 1.6 }}>
                  Modernize an outdated logo, refine your color palette, and receive crisp
                  vector source files for signage and packaging.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* UAE AED PRICING */}
        <section id="pricing" className="gancymo-section" style={{ background: "var(--sky-light)" }}>
          <div className="gancymo-container">
            <span className="gancymo-sec-tag" style={{ background: "var(--yellow)" }}>
              UAE Pricing (AED)
            </span>
            <h2 className="gancymo-sec-title gancymo-display">
              Simple local plans built to pay for themselves.
            </h2>
            <p className="gancymo-sec-sub" style={{ color: "#1f2937" }}>
              Design plans are month-to-month (cancel anytime). Maps + Design plans run
              on a 3-month minimum so Google Maps has 60–90 days to rank, then
              month-to-month.
            </p>

            {/* Small vs Mid Toggle */}
            <div className="gancymo-switch" role="group" aria-label="Business size">
              <button
                type="button"
                className={`gancymo-switch-btn ${tierGroup === "small" ? "active" : ""}`}
                onClick={() => setTierGroup("small")}
              >
                Small Business (1 Location)
              </button>
              <button
                type="button"
                className={`gancymo-switch-btn ${tierGroup === "mid" ? "active" : ""}`}
                onClick={() => setTierGroup("mid")}
              >
                Mid Business (2–3 Locations)
              </button>
            </div>

            <div className="gancymo-grid-3">
              {activePlans.map((plan) => (
                <div key={plan.name} className={`gancymo-card ${plan.tint}`}>
                  <span className={`gancymo-badge ${plan.popular ? "popular" : ""}`}>
                    {plan.badge}
                  </span>
                  <h3 className="gancymo-display" style={{ fontSize: "24px", fontWeight: 900 }}>
                    {plan.name}
                  </h3>
                  <div style={{ margin: "12px 0 6px", display: "flex", alignItems: "baseline", gap: "6px" }}>
                    <span className="gancymo-display" style={{ fontSize: "36px", fontWeight: 900 }}>
                      {plan.price}
                    </span>
                    <span style={{ fontSize: "14px", fontWeight: 700, color: "#374151" }}>
                      {plan.period}
                    </span>
                  </div>
                  <p style={{ fontSize: "13px", fontWeight: 700, marginBottom: "16px" }}>
                    {plan.note}
                  </p>

                  <ul className="gancymo-list" style={{ marginBottom: "24px" }}>
                    {plan.features.map((feat) => (
                      <li key={feat}>
                        <Check size={16} strokeWidth={3} style={{ flexShrink: 0, marginTop: "2px" }} />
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
                    className="gancymo-btn-ink"
                    style={{ width: "100%" }}
                  >
                    Get Started →
                  </button>
                </div>
              ))}
            </div>

            {/* One-Time Services */}
            <div style={{ marginTop: "56px" }}>
              <span className="gancymo-sec-tag" style={{ background: "var(--white)" }}>
                One-Time Services (No Monthly)
              </span>
              <h3 className="gancymo-display" style={{ fontSize: "28px", fontWeight: 900 }}>
                Start fast with a single one-time service.
              </h3>

              <div className="gancymo-onetime-grid">
                {ONE_TIME_SERVICES.map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => openPlanWhatsApp(`${item.title} (${item.price} one time)`)}
                    className="gancymo-onetime-card"
                  >
                    <span style={{ fontSize: "14px", fontWeight: 700 }}>{item.title}</span>
                    <span className="gancymo-display" style={{ fontSize: "24px", fontWeight: 900 }}>
                      {item.price}
                    </span>
                  </button>
                ))}
              </div>

              <div className="gancymo-addons">
                <span>
                  <strong>Add-Ons:</strong>
                </span>
                <span>Extra post: <strong>AED 40</strong></span>
                <span>Extra TikTok video: <strong>AED 60</strong></span>
                <span>Arabic version of post: <strong>AED 50</strong></span>
                <span>Extra location: <strong>AED 400 / month</strong></span>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="gancymo-section" style={{ borderBottom: "none" }}>
          <div className="gancymo-container">
            <div className="gancymo-grid-2" style={{ alignItems: "center" }}>
              <div>
                <span className="gancymo-sec-tag" style={{ background: "var(--yellow)" }}>
                  Launch Offer • First 5 Clients
                </span>
                <h2 className="gancymo-sec-title gancymo-display">
                  Claim 20% off your first month.
                </h2>
                <p className="gancymo-sec-sub" style={{ marginBottom: "18px" }}>
                  Maps + Design + TikTok for 1 location is <strong>AED 799</strong> for
                  Month 1, then <strong>AED 999/month</strong>. Bank transfer, Wise, or
                  PayPal accepted. Ad budget is separate.
                </p>
                <p style={{ fontSize: "14px", fontWeight: 700 }}>
                  Direct email:{" "}
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    style={{ color: "var(--ink)", textDecoration: "underline" }}
                  >
                    {SITE_CONFIG.contactEmail}
                  </a>
                </p>
              </div>

              <form
                onSubmit={handleInquiry}
                className="gancymo-card bg-yellow"
                style={{ display: "flex", flexDirection: "column", gap: "14px" }}
              >
                <input
                  type="text"
                  className="gancymo-input"
                  placeholder="Your Name or Business *"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <select
                  className="gancymo-input"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                >
                  <option value="Design + TikTok — AED 699/mo">
                    Design + TikTok — AED 699/mo
                  </option>
                  <option value="Maps + Design + TikTok — AED 999/mo (AED 799 1st mo)">
                    Maps + Design + TikTok — AED 999/mo (AED 799 1st mo)
                  </option>
                  <option value="Full Growth (1 Location) — AED 1,699/mo">
                    Full Growth (1 Location) — AED 1,699/mo
                  </option>
                  <option value="Mid Business Maps + Design + TikTok — AED 1,699/mo">
                    Mid Business Maps + Design + TikTok — AED 1,699/mo
                  </option>
                  <option value="Mid Business Full Growth — AED 2,699/mo">
                    Mid Business Full Growth — AED 2,699/mo
                  </option>
                  <option value="Mid Business Premium — AED 3,699/mo">
                    Mid Business Premium — AED 3,699/mo
                  </option>
                  <option value="One-Time Google Maps Fix — AED 499">
                    One-Time Google Maps Fix — AED 499
                  </option>
                  <option value="One-Time Menu / Offer Poster / Logo Refresh">
                    One-Time Menu / Offer Poster / Logo Refresh
                  </option>
                </select>
                <textarea
                  rows={3}
                  className="gancymo-input"
                  placeholder="Share your business type, city, or Google Maps link..."
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                />
                <button type="submit" className="gancymo-btn-ink" style={{ width: "100%" }}>
                  Send Inquiry on WhatsApp →
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="gancymo-footer">
        <div
          className="gancymo-container"
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
            fontSize: "14px",
          }}
        >
          <span style={{ fontWeight: 700 }}>
            © 2026 Designoo — Graphic Design &amp; Local SEO Agency ({SITE_CONFIG.brandDomain})
          </span>
          <span style={{ color: "#fde047", fontWeight: 700 }}>
            Bank Transfer • Wise • PayPal
          </span>
        </div>
      </footer>

      <div className="gancymo-mobile-bar">
        <a href="#pricing" className="gancymo-btn-white" style={{ flex: 1 }}>
          AED Plans
        </a>
        <a href="#contact" className="gancymo-btn-ink" style={{ flex: 1 }}>
          Let&apos;s Talk →
        </a>
      </div>
    </div>
  );
}
