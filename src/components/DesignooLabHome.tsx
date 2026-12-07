"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Bot,
  Check,
  Chrome,
  Globe,
  MapPin,
  Menu,
  Workflow,
  X,
} from "lucide-react";
import type { Lang } from "@/data/i18n";
import { LAB_I18N } from "@/data/lab";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { BrandMark } from "@/components/Navbar";

export function DesignooLabHome() {
  const [lang, setLang] = useState<Lang>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const glowRef = useRef<HTMLDivElement>(null);

  const t = LAB_I18N[lang];

  useEffect(() => {
    const urlLang = new URLSearchParams(window.location.search).get("lang");
    const saved = window.localStorage.getItem("designoo_lang");
    if (urlLang === "ar" || saved === "ar") {
      setLang("ar");
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = LAB_I18N[lang].pageTitle;
    window.localStorage.setItem("designoo_lang", lang);
  }, [lang]);

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      if (!glowRef.current) return;
      glowRef.current.style.opacity = "1";
      glowRef.current.style.left = `${e.clientX}px`;
      glowRef.current.style.top = `${e.clientY}px`;
    };
    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const labWaUrl = buildWhatsAppUrl(
    lang === "ar"
      ? "مرحباً مختبر دزاينو 👋 أرغب في مناقشة بناء نظام نمو / ذكاء اصطناعي لمشروعي."
      : "Hi Designoo Lab 👋 I'd like to discuss building an AI growth or automation system."
  );

  const capIcons = [
    <MapPin key="map" size={20} />,
    <Globe key="web" size={20} />,
    <Chrome key="ext" size={20} />,
    <Workflow key="flow" size={20} />,
  ];

  return (
    <>
      <div className="ambient-grid" />
      <div className="ambient-orb" />
      <div className="cursor-glow" ref={glowRef} />

      {/* Lab Navbar */}
      <header className="navbar">
        <div className="container nav-inner">
          <Link href="/" className="brand" onClick={() => setMenuOpen(false)}>
            <BrandMark />
            <div className="brand-text">
              <span className="brand-name">{t.brandName}</span>
              <span className="brand-tag">{t.brandTag}</span>
            </div>
          </Link>

          <nav className="nav-links" aria-label="Lab navigation">
            <Link href="/maps">{t.navProducts}</Link>
            <a href="#capabilities">{t.navCapabilities}</a>
            <a href="#process">{t.navProcess}</a>
            <a href="#contact">{t.navContact}</a>
          </nav>

          <div className="nav-actions">
            <div className="lang-toggle" role="group" aria-label="Language switch">
              <button
                type="button"
                className={`lang-btn ${lang === "en" ? "active" : ""}`}
                onClick={() => setLang("en")}
              >
                EN
              </button>
              <button
                type="button"
                className={`lang-btn ${lang === "ar" ? "active" : ""}`}
                onClick={() => setLang("ar")}
              >
                عربي
              </button>
            </div>
            <Link href="/maps" className="btn btn-primary nav-cta">
              {t.navFlagshipCta}
            </Link>
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <nav
          className={`mobile-drawer ${menuOpen ? "open" : ""}`}
          aria-label="Mobile navigation"
        >
          <Link href="/maps" onClick={() => setMenuOpen(false)}>
            {t.navProducts}
          </Link>
          <a href="#capabilities" onClick={() => setMenuOpen(false)}>
            {t.navCapabilities}
          </a>
          <a href="#process" onClick={() => setMenuOpen(false)}>
            {t.navProcess}
          </a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            {t.navContact}
          </a>
        </nav>
      </header>

      <main>
        {/* Lab Hero + Flagship Product Spotlight */}
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <div className="editorial-hero-top" style={{ marginBottom: "18px" }}>
                <span className="pill-volt">
                  <span className="pulse-dot" style={{ background: "var(--accent-volt)", boxShadow: "none" }} />
                  <span>{t.heroBadge}</span>
                </span>
              </div>

              <h1 className="editorial-h1" style={{ fontSize: "clamp(2.15rem, 4.2vw, 3.45rem)", marginBottom: "20px" }}>
                {t.heroH1Prefix}
                <span className="gradient-text">{t.heroH1Highlight}</span>
              </h1>

              <p className="hero-sub">{t.heroSub}</p>

              <div className="hero-ctas">
                <Link href="/maps" className="btn btn-primary">
                  {t.heroCtaPrimary}
                </Link>
                <a href="#capabilities" className="btn btn-ghost">
                  {t.heroCtaSecondary}
                </a>
              </div>

              <div className="hero-micro">
                <span>
                  <Check size={16} />
                  <span>{t.micro1}</span>
                </span>
                <span>
                  <Check size={16} />
                  <span>{t.micro2}</span>
                </span>
                <span>
                  <Check size={16} />
                  <span>{t.micro3}</span>
                </span>
              </div>
            </div>

            {/* Flagship Product Card */}
            <div className="console-card">
              <div className="wb-chrome">
                <div className="wb-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="wb-title">designoo.xyz/maps // flagship</span>
                <div className="console-status">
                  <span className="pulse-dot" />
                  <span>LIVE</span>
                </div>
              </div>

              <div style={{ padding: "26px" }}>
                <span className="section-eyebrow" style={{ marginBottom: "12px" }}>
                  <Bot size={14} />
                  <span>{t.spotlightEyebrow}</span>
                </span>

                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.45rem",
                    fontWeight: 700,
                    marginBottom: "10px",
                    lineHeight: 1.25,
                  }}
                >
                  {t.spotlightTitle}
                </h2>

                <p
                  style={{
                    color: "var(--text-secondary)",
                    fontSize: "0.92rem",
                    lineHeight: 1.65,
                    marginBottom: "20px",
                  }}
                >
                  {t.spotlightDesc}
                </p>

                <div className="telemetry-grid" style={{ marginBottom: "20px" }}>
                  {t.spotlightMetrics.map((m) => (
                    <div key={m.label} className="tele-stat">
                      <div className="tele-label">{m.label}</div>
                      <div className="tele-val good">{m.value}</div>
                    </div>
                  ))}
                </div>

                <Link
                  href="/maps"
                  className="btn btn-primary"
                  style={{ width: "100%" }}
                >
                  {t.spotlightCta}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Lab Capabilities 2x2 Bento */}
        <section className="section" id="capabilities">
          <div className="container">
            <span className="section-eyebrow">{t.capEyebrow}</span>
            <h2 className="section-title">{t.capTitle}</h2>
            <p className="section-subtitle">{t.capSub}</p>

            <div className="lab-bento">
              {t.capabilities.map((cap, idx) => (
                <article
                  key={cap.code}
                  className={`glass-card reveal ${idx === 0 ? "offer-featured" : ""}`}
                >
                  <div className="lab-card-head">
                    <span className="card-num" style={{ marginBottom: 0 }}>
                      {cap.code}
                    </span>
                    <span
                      className={`lab-status-tag ${idx === 0 ? "live" : ""}`}
                    >
                      {cap.status}
                    </span>
                  </div>

                  <div className="card-icon" style={{ marginTop: "14px" }}>
                    {capIcons[idx]}
                  </div>

                  <h3>{cap.title}</h3>
                  <p>{cap.desc}</p>

                  <ul className="feature-list" style={{ marginBottom: cap.href ? "22px" : 0 }}>
                    {cap.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>

                  {cap.href && cap.cta ? (
                    <Link href={cap.href} className="btn btn-primary">
                      <span>{cap.cta}</span>
                      <ArrowUpRight size={16} />
                    </Link>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Lab Execution Process */}
        <section className="section" id="process">
          <div className="container">
            <span className="section-eyebrow">{t.procEyebrow}</span>
            <h2 className="section-title">{t.procTitle}</h2>

            <div className="timeline-grid">
              {t.process.map((item) => (
                <div key={item.step} className="glass-card reveal">
                  <span className="step-badge">{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Lab Contact CTA */}
        <section className="section" id="contact">
          <div className="container">
            <div className="glass-card offer-featured reveal" style={{ padding: "40px" }}>
              <div className="lab-cta-row">
                <div>
                  <h2 className="section-title" style={{ marginBottom: "10px" }}>
                    {t.ctaTitle}
                  </h2>
                  <p className="section-subtitle">{t.ctaSub}</p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                  <a
                    href={labWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    {t.ctaBtn}
                  </a>
                  <Link href="/maps" className="btn btn-ghost">
                    {t.navFlagshipCta}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <div className="footer-grid">
            <div>
              <Link href="/" className="brand" style={{ marginBottom: "14px" }}>
                <BrandMark />
                <div className="brand-text">
                  <span className="brand-name">{t.brandName}</span>
                  <span className="brand-tag">{SITE_CONFIG.brandDomain}</span>
                </div>
              </Link>
              <p
                style={{
                  color: "var(--text-secondary)",
                  fontSize: "0.88rem",
                  maxWidth: "380px",
                }}
              >
                {t.footerTagline}
              </p>
            </div>

            <div>
              <div className="footer-title">{t.navCapabilities}</div>
              <ul className="footer-links">
                <li>
                  <Link href="/maps">Maps + WhatsApp AI (/maps)</Link>
                </li>
                <li>
                  <a href="#capabilities">AI Web Systems</a>
                </li>
                <li>
                  <a href="#capabilities">Chrome Extensions</a>
                </li>
                <li>
                  <a href="#capabilities">Workflow Automation</a>
                </li>
              </ul>
            </div>

            <div>
              <div className="footer-title">{t.navContact}</div>
              <ul className="footer-links">
                <li>
                  <a href={labWaUrl} target="_blank" rel="noopener noreferrer">
                    WhatsApp Lab Desk →
                  </a>
                </li>
                <li>
                  <a href={`mailto:${SITE_CONFIG.contactEmail}`}>
                    {SITE_CONFIG.contactEmail}
                  </a>
                </li>
                <li>{SITE_CONFIG.brandDomain}</li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>{t.copyright}</span>
            <span className="mono" style={{ color: "var(--accent-emerald)" }}>
              DESIGNOO LAB • SYSTEMS ONLINE
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
