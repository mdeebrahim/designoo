"use client";

import { useState } from "react";
import { I18N, type Lang } from "@/data/i18n";

interface RoiCalculatorProps {
  lang: Lang;
}

export function RoiCalculator({ lang }: RoiCalculatorProps) {
  const [avgTicket, setAvgTicket] = useState(450);
  const [missedWeekly, setMissedWeekly] = useState(12);

  const t = I18N[lang];

  // Conservative 65% recovery rate across 4.3 weeks/month
  const monthlyRecovered = Math.round(avgTicket * missedWeekly * 4.3 * 0.65);
  const annualRecovered = monthlyRecovered * 12;

  const formatNum = (val: number) => val.toLocaleString("en-US");

  return (
    <section className="section" id="roi">
      <div className="container">
        <span className="section-eyebrow">{t.roiEyebrow}</span>
        <h2 className="section-title">{t.roiTitle}</h2>
        <p className="section-subtitle">{t.roiSub}</p>

        <div className="roi-card reveal">
          <div className="roi-controls">
            <div className="roi-slider-group">
              <div className="roi-slider-head">
                <label htmlFor="avgTicketRange">{t.roiAvgLabel}</label>
                <span className="mono roi-pill">{formatNum(avgTicket)}</span>
              </div>
              <input
                id="avgTicketRange"
                type="range"
                min={100}
                max={2500}
                step={50}
                value={avgTicket}
                onChange={(e) => setAvgTicket(Number(e.target.value))}
                className="roi-range"
              />
            </div>

            <div className="roi-slider-group">
              <div className="roi-slider-head">
                <label htmlFor="missedRange">{t.roiMissedLabel}</label>
                <span className="mono roi-pill">{missedWeekly} / wk</span>
              </div>
              <input
                id="missedRange"
                type="range"
                min={3}
                max={40}
                step={1}
                value={missedWeekly}
                onChange={(e) => setMissedWeekly(Number(e.target.value))}
                className="roi-range"
              />
            </div>
          </div>

          <div className="roi-output">
            <div className="roi-output-label">{t.roiRecoveredLabel}</div>
            <div className="roi-big-num" dir="ltr">
              +{formatNum(monthlyRecovered)}{" "}
              <span className="roi-currency">SAR / AED</span>
            </div>
            <div className="roi-sub-row">
              <span>
                {t.roiAnnualLabel}:{" "}
                <strong dir="ltr">+{formatNum(annualRecovered)}</strong>
              </span>
              <span className="roi-breakeven">{t.roiBreakeven}</span>
            </div>
            <a
              href="#audit"
              className="btn btn-primary"
              style={{ width: "100%", marginTop: "18px" }}
            >
              {t.roiCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
