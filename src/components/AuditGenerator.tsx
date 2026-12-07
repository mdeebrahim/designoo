"use client";

import { useMemo, useState } from "react";
import { AUDIT_CATEGORIES, I18N, type Lang } from "@/data/i18n";
import { buildWhatsAppUrl } from "@/config/site";

interface AuditGeneratorProps {
  lang: Lang;
}

export function AuditGenerator({ lang }: AuditGeneratorProps) {
  const [bizName, setBizName] = useState("");
  const [bizArea, setBizArea] = useState("");
  const [bizType, setBizType] = useState(AUDIT_CATEGORIES[0].value);
  const [bizLink, setBizLink] = useState("");

  const t = I18N[lang];

  const previewMessage = useMemo(() => {
    const cleanName =
      bizName.trim() || (lang === "ar" ? "اسم نشاطي التجاري" : "My Business");
    const cleanArea =
      bizArea.trim() || (lang === "ar" ? "دبي / الرياض" : "Dubai / Riyadh");
    const cleanLink = bizLink.trim();

    if (lang === "ar") {
      let msg = `مرحباً دزاينو! أرغب في فحص ترتيبي المجاني على خرائط جوجل:\n\n• النشاط: ${cleanName}\n• المدينة والحي: ${cleanArea}\n• المجال: ${bizType}`;
      if (cleanLink) msg += `\n• رابط الخريطة: ${cleanLink}`;
      return msg;
    }

    let msg = `Hi Designoo! I'd like my Free Google Maps Rank Audit.\n\n• Business: ${cleanName}\n• City/Area: ${cleanArea}\n• Category: ${bizType}`;
    if (cleanLink) msg += `\n• Maps Link: ${cleanLink}`;
    return msg;
  }, [bizName, bizArea, bizType, bizLink, lang]);

  const waUrl = useMemo(() => buildWhatsAppUrl(previewMessage), [previewMessage]);

  return (
    <section className="section" id="audit">
      <div className="container">
        <span className="section-eyebrow">{t.auditEyebrow}</span>
        <h2 className="section-title">{t.auditTitle}</h2>
        <p className="section-subtitle">{t.auditSub}</p>

        <div className="audit-panel reveal">
          <form className="form-grid" onSubmit={(e) => e.preventDefault()}>
            <div className="field-group">
              <label className="field-label" htmlFor="bizName">
                {t.lblBiz}
              </label>
              <input
                className="field-input"
                id="bizName"
                type="text"
                value={bizName}
                onChange={(e) => setBizName(e.target.value)}
                placeholder={t.bizPlaceholder}
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="bizArea">
                {t.lblArea}
              </label>
              <input
                className="field-input"
                id="bizArea"
                type="text"
                value={bizArea}
                onChange={(e) => setBizArea(e.target.value)}
                placeholder={t.areaPlaceholder}
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="bizType">
                {t.lblType}
              </label>
              <select
                className="field-select"
                id="bizType"
                value={bizType}
                onChange={(e) => setBizType(e.target.value)}
              >
                {AUDIT_CATEGORIES.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="bizLink">
                {t.lblLink}
              </label>
              <input
                className="field-input"
                id="bizLink"
                type="url"
                value={bizLink}
                onChange={(e) => setBizLink(e.target.value)}
                placeholder={t.linkPlaceholder}
              />
            </div>
          </form>

          <div className="audit-preview">
            <span className="audit-preview-label">{t.previewLabel}</span>
            <div className="audit-preview-text">{previewMessage}</div>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ width: "100%" }}
            >
              {t.auditBtn}
            </a>
            <p
              style={{
                marginTop: "12px",
                textAlign: "center",
                fontSize: "0.78rem",
                color: "var(--text-muted)",
              }}
            >
              {t.auditFootnote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
