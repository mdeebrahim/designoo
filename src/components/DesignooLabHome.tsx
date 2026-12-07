"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Bot,
  ChevronDown,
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
  const [megaOpen, setMegaOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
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
      ? "مرحباً دزاينو 👋 أرغب في مناقشة بناء نظام نمو / ذكاء اصطناعي لمشروعي."
      : "Hi Designoo 👋 I'd like to discuss building an AI growth or Google Maps system."
  );

  const capIcons = [
    <MapPin key="map" size={20} />,
    <Globe key="web" size={20} />,
    <ArrowUpRight key="ads" size={20} />,
    <Bot key="geo" size={20} />,
    <Chrome key="ext" size={20} />,
    <Workflow key="flow" size={20} />,
  ];

  return (
    <>
      <div className="ambient-grid" />
      <div className="ambient-orb" />
      <div className="cursor-glow" ref={glowRef} />

      {/* Floating Pill Navbar + Mega Menu */}
      <header className="lab-pill-header" onMouseLeave={() => setMegaOpen(false)}>
        <div className="container">
          <div className="lab-pill-bar">
            <Link href="/" className="brand" onClick={() => setMenuOpen(false)}>
              <BrandMark />
              <div className="brand-text">
                <span className="brand-name">{t.brandName}</span>
                <span className="brand-tag">{t.brandTag}</span>
              </div>
            </Link>

            <nav className="nav-links" aria-label="Lab navigation">
              <a href="#why-designoo">{lang === "ar" ? "لماذا دزاينو" : "Why Designoo"}</a>
              <a href="#capabilities">{lang === "ar" ? "الحلول" : "Solutions"}</a>
              <button
                type="button"
                className="lab-mega-trigger"
                aria-expanded={megaOpen}
                onMouseEnter={() => setMegaOpen(true)}
                onClick={() => setMegaOpen((prev) => !prev)}
              >
                <span>{lang === "ar" ? "الخدمات" : "Services"}</span>
                <ChevronDown
                  size={15}
                  style={{
                    transform: megaOpen ? "rotate(180deg)" : "none",
                    transition: "transform 0.2s ease",
                  }}
                />
              </button>
              <a href="#process">{t.navProcess}</a>
              <Link href="/maps#pricing" className="lab-special-link">
                • {lang === "ar" ? "عروض خاصة" : "Special Offers"}
              </Link>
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
              <Link href="/maps" className="btn btn-primary nav-cta" style={{ borderRadius: "999px" }}>
                {lang === "ar" ? "لنبدأ البناء" : "Let's Build"}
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

          {/* 3-Column Mega Menu Dropdown */}
          {megaOpen ? (
            <div className="lab-mega-panel" role="region" aria-label="Services menu">
              <div className="lab-mega-cols">
                <div>
                  <div className="lab-mega-heading">{lang === "ar" ? "النمو" : "GROWTH"}</div>
                  <Link href="/maps" className="lab-mega-item" onClick={() => setMegaOpen(false)}>
                    <span className="lab-dot" style={{ background: "#16a34a" }} />
                    <div>
                      <strong>{lang === "ar" ? "خرائط جوجل والسيو المحلي" : "Google Maps & Local SEO"}</strong>
                      <span>{lang === "ar" ? "تصدّر أول 3 نتائج خلال 48 ساعة" : "Own the Top 3 on Google Maps in 48 hours"}</span>
                    </div>
                  </Link>
                  <a href="#capabilities" className="lab-mega-item" onClick={() => setMegaOpen(false)}>
                    <span className="lab-dot" style={{ background: "#2563eb" }} />
                    <div>
                      <strong>{lang === "ar" ? "مواقع مدعومة بالذكاء الاصطناعي" : "AI Powered Websites"}</strong>
                      <span>{lang === "ar" ? "مواقع تفكر، تتكيف، وتحقق التحويل" : "Websites that think, adapt, and convert"}</span>
                    </div>
                  </a>
                  <a href="#capabilities" className="lab-mega-item" onClick={() => setMegaOpen(false)}>
                    <span className="lab-dot" style={{ background: "#db2777" }} />
                    <div>
                      <strong>{lang === "ar" ? "إعلانات مدفوعة ذكية" : "AI-Driven Paid Ads"}</strong>
                      <span>{lang === "ar" ? "حملات واتساب عالية التحويل" : "Click-to-WhatsApp funnels that scale"}</span>
                    </div>
                  </a>
                  <a href="#capabilities" className="lab-mega-item" onClick={() => setMegaOpen(false)}>
                    <span className="lab-dot" style={{ background: "#0891b2" }} />
                    <div>
                      <strong>{lang === "ar" ? "شات بوت التسويق الذكي" : "AI Marketing Chatbot"}</strong>
                      <span>{lang === "ar" ? "مساعدك الذكي متاح 24/7" : "Your 24/7 WhatsApp & web assistant"}</span>
                    </div>
                  </a>
                </div>

                <div>
                  <div className="lab-mega-heading">{lang === "ar" ? "العمليات" : "OPERATIONS"}</div>
                  <a href="#capabilities" className="lab-mega-item" onClick={() => setMegaOpen(false)}>
                    <span className="lab-dot" style={{ background: "#7c3aed" }} />
                    <div>
                      <strong>{lang === "ar" ? "أتمتة سير العمل" : "AI Workflow Revamps"}</strong>
                      <span>{lang === "ar" ? "استبدل العمليات اليدوية بأنظمة ذكية" : "Replace manual processes with intelligent systems"}</span>
                    </div>
                  </a>
                  <a href="#capabilities" className="lab-mega-item" onClick={() => setMegaOpen(false)}>
                    <span className="lab-dot" style={{ background: "#059669" }} />
                    <div>
                      <strong>{lang === "ar" ? "إضافات كروم والمبيعات" : "Chrome Extensions & Ops"}</strong>
                      <span>{lang === "ar" ? "أدوات متصفح ومزامنة CRM" : "Custom browser tools & CRM sync"}</span>
                    </div>
                  </a>
                </div>

                <div>
                  <div className="lab-mega-heading">{lang === "ar" ? "الاستراتيجية" : "STRATEGY"}</div>
                  <Link href="/maps#maps-check" className="lab-mega-item" onClick={() => setMegaOpen(false)}>
                    <span className="lab-dot" style={{ background: "#ea580c" }} />
                    <div>
                      <strong>{lang === "ar" ? "فحص الخرائط خلال 48 ساعة" : "Free Google Maps Audit"}</strong>
                      <span>{lang === "ar" ? "فحص الترتيب والمنافسين مجاناً" : "Neighborhood rank & competitor check"}</span>
                    </div>
                  </Link>
                </div>
              </div>

              <div className="lab-mega-banners">
                <Link href="/maps" className="lab-mega-banner" onClick={() => setMegaOpen(false)}>
                  <span className="lab-new-badge">NEW</span>
                  <div>
                    <strong>{lang === "ar" ? "صدارة خرائط جوجل" : "Google Maps Top-3"}</strong>
                    <span>{lang === "ar" ? "تحديث ثنائي اللغة خلال 48 ساعة" : "48h Bilingual Overhaul"}</span>
                  </div>
                </Link>
                <Link href="/maps" className="lab-mega-banner" onClick={() => setMegaOpen(false)}>
                  <span className="lab-new-badge violet">NEW</span>
                  <div>
                    <strong>{lang === "ar" ? "GEO: الظهور في بحث الذكاء" : "GEO: get cited by AI search"}</strong>
                    <span>ChatGPT · Gemini</span>
                  </div>
                </Link>
              </div>

              <div className="lab-mega-foot">
                <a href="#capabilities" onClick={() => setMegaOpen(false)}>
                  {lang === "ar" ? "عرض جميع الحلول ←" : "See All Solutions →"}
                </a>
                <a href="#contact" onClick={() => setMegaOpen(false)}>
                  {lang === "ar" ? "احجز مكالمة استراتيجية ←" : "Book a Strategy Call →"}
                </a>
              </div>
            </div>
          ) : null}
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
          <a href="#faq" onClick={() => setMenuOpen(false)}>
            FAQ
          </a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            {t.navContact}
          </a>
        </nav>
      </header>

      <main>
        {/* Hero + Flagship Spotlight */}
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <div className="editorial-hero-top" style={{ marginBottom: "18px" }}>
                <span className="pill-volt">
                  <span className="pulse-dot" style={{ background: "var(--accent-volt)", boxShadow: "none" }} />
                  <span>{t.heroBadge}</span>
                </span>
              </div>

              <h1 className="editorial-h1" style={{ fontSize: "clamp(2.35rem, 4.8vw, 3.9rem)", marginBottom: "28px" }}>
                {t.heroH1Prefix}
                <span className="gradient-text">{t.heroH1Highlight}</span>
              </h1>

              <div className="hero-ctas">
                <Link href="/maps" className="btn btn-primary">
                  {t.heroCtaPrimary}
                </Link>
                <a href="#contact" className="btn btn-ghost">
                  {t.heroCtaSecondary}
                </a>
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

        {/* Why Designoo + Research Proof (Hovi Manifesto Section) */}
        <section className="section" id="why-designoo" style={{ paddingTop: "32px" }}>
          <div className="container">
            <div className="glass-card reveal" style={{ padding: "36px" }}>
              <span className="section-eyebrow">{t.heroIntroducing}</span>
              <h2 className="section-title" style={{ marginBottom: "14px" }}>
                {t.heroLeadTitle}
              </h2>
              <p className="section-subtitle" style={{ maxWidth: "820px", marginBottom: "16px" }}>
                {t.heroLeadDesc}
              </p>
              <p style={{ fontWeight: 700, fontSize: "1.05rem", color: "var(--text-primary)", marginBottom: "28px" }}>
                {t.heroLeadBold}
              </p>

              <div className="split-grid" style={{ marginTop: 0 }}>
                {t.researchStats.map((stat) => (
                  <div
                    key={stat.source}
                    style={{
                      padding: "20px",
                      borderRadius: "14px",
                      background: "#f8f7f3",
                      border: "1px solid var(--border-subtle)",
                    }}
                  >
                    <div
                      className="mono"
                      style={{
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        color: "var(--accent-emerald)",
                        marginBottom: "8px",
                      }}
                    >
                      {stat.source}
                    </div>
                    <p style={{ fontSize: "0.94rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
                      {stat.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6-Track AI Growth Engine */}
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

        {/* Execution Process */}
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

        {/* Frequently Asked Questions */}
        <section className="section" id="faq">
          <div className="container">
            <span className="section-eyebrow">{t.faqEyebrow}</span>
            <h2 className="section-title">{t.faqTitle}</h2>

            <div className="faq-list">
              {t.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className={`faq-item ${isOpen ? "open" : ""}`}
                  >
                    <button
                      type="button"
                      className="faq-q"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                    >
                      <span>{faq.q}</span>
                      <span className="faq-icon">+</span>
                    </button>
                    <div className="faq-a">{faq.a}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Strategy CTA */}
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

      {/* Multi-Column Hovi-Style Footer Branded Designoo */}
      <footer>
        <div className="container">
          <div className="lab-footer-grid">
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
                  maxWidth: "340px",
                  marginBottom: "14px",
                }}
              >
                {t.footerTagline}
              </p>
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                style={{ fontSize: "0.84rem", fontWeight: 600, color: "var(--text-primary)", textDecoration: "none" }}
              >
                {SITE_CONFIG.contactEmail}
              </a>
            </div>

            <div>
              <div className="footer-title">{lang === "ar" ? "المنتجات" : "Products"}</div>
              <ul className="footer-links">
                {t.footerProducts.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="footer-title">{lang === "ar" ? "الحلول" : "Solutions"}</div>
              <ul className="footer-links">
                {t.footerSolutions.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="footer-title">{lang === "ar" ? "المدن" : "Locations"}</div>
              <ul className="footer-links">
                {t.footerLocations.map((loc) => (
                  <li key={loc}>{loc}</li>
                ))}
              </ul>
            </div>

            <div>
              <div className="footer-title">{lang === "ar" ? "الشركة" : "Company"}</div>
              <ul className="footer-links">
                {t.footerCompany.map((item) => (
                  <li key={item.label}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>{t.copyright}</span>
            <span className="mono" style={{ color: "var(--accent-emerald)" }}>
              DESIGNOO • AI GROWTH STUDIO
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
