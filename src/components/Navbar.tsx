"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { I18N, type Lang } from "@/data/i18n";

interface NavbarProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
}

export function BrandMark() {
  return (
    <div className="brand-mark" aria-hidden="true">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2L20 7V17L12 22L4 17V7L12 2Z"
          stroke="#C8FF2E"
          strokeWidth="1.9"
        />
        <circle cx="12" cy="12" r="3" fill="#C8FF2E" />
      </svg>
    </div>
  );
}

export function Navbar({ lang, onChangeLang }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = I18N[lang];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link href="/" className="brand" onClick={closeMenu}>
          <BrandMark />
          <div className="brand-text">
            <span className="brand-name">{t.brandName}</span>
            <span className="brand-tag">{t.brandTag}</span>
          </div>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          <a href="#deliverables">{t.navSystem}</a>
          <a href="#roi">{t.navRoi}</a>
          <a href="#timeline">{t.navTimeline}</a>
          <a href="#pricing">{t.navOffer}</a>
          <a href="#audit">{t.navAudit}</a>
        </nav>

        <div className="nav-actions">
          <div className="lang-toggle" role="group" aria-label="Language switch">
            <button
              type="button"
              className={`lang-btn ${lang === "en" ? "active" : ""}`}
              onClick={() => onChangeLang("en")}
            >
              EN
            </button>
            <button
              type="button"
              className={`lang-btn ${lang === "ar" ? "active" : ""}`}
              onClick={() => onChangeLang("ar")}
            >
              عربي
            </button>
          </div>
          <a href="#audit" className="btn btn-primary nav-cta">
            {t.navCta}
          </a>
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
        <a href="#deliverables" onClick={closeMenu}>
          {t.navSystem}
        </a>
        <a href="#roi" onClick={closeMenu}>
          {t.navRoi}
        </a>
        <a href="#timeline" onClick={closeMenu}>
          {t.navTimeline}
        </a>
        <a href="#pricing" onClick={closeMenu}>
          {t.navOffer}
        </a>
        <a href="#audit" onClick={closeMenu}>
          {t.navAudit}
        </a>
      </nav>
    </header>
  );
}
