"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Box,
  Check,
  Layers,
  Palette,
  PenTool,
  Send,
  Sparkles,
} from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";

export function DesignooAgencyHome() {
  const [name, setName] = useState("");
  const [projectType, setProjectType] = useState("Brand Identity & Logo");
  const [brief, setBrief] = useState("");

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hi Designoo! I'd like to start a graphic design project.\n\n• Name / Brand: ${
      name.trim() || "New Client"
    }\n• Service: ${projectType}\n• Brief: ${brief.trim() || "Looking for custom design work."}`;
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
            <a href="#services" className="agency-nav-link">
              Portfolio
            </a>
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
            {/* Floating Cursor Tags */}
            <div className="cursor-tag left" aria-hidden="true">
              <span>Brand Kit</span>
              <Send size={12} style={{ transform: "rotate(-15deg)" }} />
            </div>
            <div className="cursor-tag right" aria-hidden="true">
              <Send size={12} style={{ transform: "rotate(-105deg)" }} />
              <span>3D Visuals</span>
            </div>

            <div className="agency-eyebrow">
              <span className="agency-eyebrow-icon">✦</span>
              <span>Design Studio — Build Your Identity</span>
            </div>

            <h1 className="agency-h1">
              Build Your Identity
              <br />
              <span className="agency-h1-line2">
                <span className="agency-serif-flourish">C</span>raft Your Visual World
              </span>
            </h1>

            <p className="agency-hero-sub">
              A graphic design agency where brands come alive — express your business
              through unforgettable logos, 3D visuals, and bold identity systems.
            </p>

            {/* 5-Card Fanned Showcase Deck */}
            <div className="showcase-stage">
              {/* Card 1 */}
              <div className="deck-card deck-c1">
                <div>
                  <h3>Cloudy</h3>
                  <p>Mascot &amp; 3D Identity</p>
                </div>
                <svg viewBox="0 0 180 130" width="100%" aria-hidden="true">
                  <circle cx="90" cy="75" r="40" fill="rgba(255,255,255,0.28)" />
                  <circle cx="62" cy="82" r="28" fill="rgba(255,255,255,0.34)" />
                  <circle cx="118" cy="82" r="28" fill="rgba(255,255,255,0.34)" />
                  <circle cx="80" cy="76" r="5" fill="#0c0c0e" />
                  <circle cx="100" cy="76" r="5" fill="#0c0c0e" />
                </svg>
              </div>

              {/* Card 2 */}
              <div className="deck-card deck-c2">
                <div>
                  <h3>Dummies</h3>
                  <p>Editorial &amp; UI Graphics</p>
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

              {/* Card 3 (Center Hero Card) */}
              <div className="deck-card deck-c3">
                <a href="#contact" className="deck-cta-pill">
                  <span>Get Started</span>
                  <span className="deck-cta-circle">
                    <ArrowUpRight size={14} />
                  </span>
                </a>
                <div>
                  <h3>Designoo</h3>
                  <p>Brand &amp; Visual Systems</p>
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

              {/* Card 4 */}
              <div className="deck-card deck-c4">
                <div>
                  <h3>Packaging</h3>
                  <p>Print &amp; Product Art</p>
                </div>
                <svg viewBox="0 0 180 130" width="100%" aria-hidden="true">
                  <rect x="34" y="24" width="112" height="82" rx="18" fill="#ffffff" />
                  <circle cx="52" cy="40" r="4" fill="#ef4444" />
                  <circle cx="64" cy="40" r="4" fill="#f59e0b" />
                  <circle cx="76" cy="40" r="4" fill="#10b981" />
                  <circle cx="76" cy="74" r="11" stroke="#0c0c0e" strokeWidth="3.5" fill="none" />
                  <circle cx="104" cy="74" r="11" stroke="#0c0c0e" strokeWidth="3.5" fill="none" />
                </svg>
              </div>

              {/* Card 5 */}
              <div className="deck-card deck-c5">
                <div>
                  <h3>Ellenor</h3>
                  <p>Social &amp; Motion Kits</p>
                </div>
                <svg viewBox="0 0 180 130" width="100%" aria-hidden="true">
                  <circle cx="90" cy="74" r="36" fill="#fbbf24" />
                  <circle cx="90" cy="74" r="22" fill="#78350f" />
                  <circle cx="80" cy="74" r="6" fill="#ffffff" />
                  <circle cx="100" cy="74" r="6" fill="#ffffff" />
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="agency-section">
          <div className="agency-container">
            <span className="agency-sec-label">
              <Sparkles size={14} /> About Designoo
            </span>
            <h2 className="agency-sec-title">
              We craft visual identities that stand out in every interaction.
            </h2>
            <p className="agency-sec-sub">
              Designoo is a dedicated graphic design agency. From custom brand marks and
              3D mascot illustrations to packaging and social media kits, every pixel is
              crafted to make your brand unmistakable.
            </p>

            <div className="agency-grid-3">
              <div className="agency-card">
                <h3 style={{ fontSize: "38px", color: "var(--volt)" }}>120+</h3>
                <p>Custom brand identities, logos, and illustration packs shipped.</p>
              </div>
              <div className="agency-card">
                <h3 style={{ fontSize: "38px", color: "var(--volt)" }}>48h</h3>
                <p>First visual concepts delivered directly for fast feedback.</p>
              </div>
              <div className="agency-card">
                <h3 style={{ fontSize: "38px", color: "var(--volt)" }}>100%</h3>
                <p>Original vector, print-ready, and 3D source files included.</p>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="agency-section">
          <div className="agency-container">
            <span className="agency-sec-label">Services</span>
            <h2 className="agency-sec-title">Everything your visual brand needs.</h2>

            <div className="agency-grid-2">
              <div className="agency-card">
                <div className="agency-icon-box">
                  <PenTool size={20} />
                </div>
                <h3>Logo &amp; Brand Identity</h3>
                <p>
                  Complete logo suites, typography pairings, color systems, and brand
                  guidelines built for digital and print.
                </p>
              </div>

              <div className="agency-card">
                <div className="agency-icon-box">
                  <Box size={20} />
                </div>
                <h3>3D &amp; Custom Illustrations</h3>
                <p>
                  Playful 3D characters, custom icons, and bespoke hero artwork that give
                  your brand a signature personality.
                </p>
              </div>

              <div className="agency-card">
                <div className="agency-icon-box">
                  <Layers size={20} />
                </div>
                <h3>Packaging &amp; Print Design</h3>
                <p>
                  Retail boxes, labels, menus, and physical brand collateral delivered
                  print-ready with full dielines.
                </p>
              </div>

              <div className="agency-card">
                <div className="agency-icon-box">
                  <Palette size={20} />
                </div>
                <h3>Social Media &amp; Campaign Kits</h3>
                <p>
                  Scroll-stopping launch graphics, Instagram carousels, ad creatives, and
                  editable templates for your team.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section id="pricing" className="agency-section">
          <div className="agency-container">
            <span className="agency-sec-label">Pricing</span>
            <h2 className="agency-sec-title">Simple packages. Full ownership.</h2>

            <div className="agency-grid-2">
              <div className="agency-card">
                <span className="agency-sec-label" style={{ marginBottom: "8px" }}>
                  Brand Starter Kit
                </span>
                <h3 style={{ fontSize: "34px" }}>$499</h3>
                <p>Ideal for new businesses launching a clean, memorable visual identity.</p>
                <ul className="agency-list" style={{ marginBottom: "24px" }}>
                  <li>
                    <Check size={16} /> Primary &amp; secondary logo marks
                  </li>
                  <li>
                    <Check size={16} /> Color palette &amp; typography system
                  </li>
                  <li>
                    <Check size={16} /> Social profile &amp; cover graphics
                  </li>
                  <li>
                    <Check size={16} /> Vector &amp; PNG/SVG source files
                  </li>
                </ul>
                <a href="#contact" className="agency-btn-volt" style={{ width: "100%" }}>
                  Start Brand Kit →
                </a>
              </div>

              <div
                className="agency-card"
                style={{ borderColor: "rgba(217, 255, 63, 0.55)" }}
              >
                <span className="agency-sec-label" style={{ marginBottom: "8px" }}>
                  Full Visual Identity + 3D
                </span>
                <h3 style={{ fontSize: "34px" }}>$1,299</h3>
                <p>Complete brand universe with custom 3D illustrations and launch assets.</p>
                <ul className="agency-list" style={{ marginBottom: "24px" }}>
                  <li>
                    <Check size={16} /> Everything in Brand Starter Kit
                  </li>
                  <li>
                    <Check size={16} /> Custom 3D mascot / hero illustrations
                  </li>
                  <li>
                    <Check size={16} /> Packaging, stationery &amp; brand book PDF
                  </li>
                  <li>
                    <Check size={16} /> 10 custom social &amp; ad templates
                  </li>
                </ul>
                <a href="#contact" className="agency-btn-volt" style={{ width: "100%" }}>
                  Book Full Identity →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="agency-section">
          <div className="agency-container">
            <div className="agency-grid-2" style={{ alignItems: "center" }}>
              <div>
                <span className="agency-sec-label">Start a Project</span>
                <h2 className="agency-sec-title">Let&apos;s craft your brand identity.</h2>
                <p className="agency-sec-sub" style={{ marginBottom: "20px" }}>
                  Tell us what you are building and we will reply with concepts, timeline,
                  and a clear flat quote.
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
                  placeholder="Your Name or Brand *"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <select
                  className="agency-input"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                >
                  <option value="Brand Identity & Logo">Brand Identity &amp; Logo</option>
                  <option value="3D & Custom Illustrations">3D &amp; Custom Illustrations</option>
                  <option value="Packaging & Print Design">Packaging &amp; Print Design</option>
                  <option value="Social Media & Campaign Kit">Social Media &amp; Campaign Kit</option>
                </select>
                <textarea
                  rows={3}
                  className="agency-input"
                  placeholder="Briefly describe your project..."
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                />
                <button type="submit" className="agency-btn-volt" style={{ width: "100%" }}>
                  Send Brief on WhatsApp →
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
          <span>© 2026 Designoo — Graphic Design Agency ({SITE_CONFIG.brandDomain})</span>
          <span>Brand Identity • 3D Visuals • Packaging • Social Kits</span>
        </div>
      </footer>
    </div>
  );
}
