"use client";

import { useState } from "react";
import { Bot, CheckCircle2, ShieldAlert, Sparkles } from "lucide-react";
import { I18N, type Lang } from "@/data/i18n";

export type ConsoleTab = "maps" | "reviews" | "geo";

interface LiveTelemetryConsoleProps {
  lang: Lang;
  activeTab: ConsoleTab;
  onTabChange: (tab: ConsoleTab) => void;
}

export function LiveTelemetryConsole({
  lang,
  activeTab,
  onTabChange,
}: LiveTelemetryConsoleProps) {
  const [presetIdx, setPresetIdx] = useState(0);
  const [radarMode, setRadarMode] = useState<"before" | "after">("after");
  const [reviewOutcome, setReviewOutcome] = useState<"5star" | "2star">("5star");

  const t = I18N[lang];
  const preset = t.wbPresets[presetIdx];
  const score = radarMode === "after" ? 96 : 38;

  const rankRows =
    radarMode === "after"
      ? [
          { rank: "#1", name: preset.nameAfter, stars: "4.9 ★ (184)", cls: "you-after" },
          {
            rank: "#2",
            name: lang === "ar" ? `منافس ${preset.city} الأول` : `${preset.city} Rival Center`,
            stars: "4.6 ★ (142)",
            cls: "competitor",
          },
          {
            rank: "#3",
            name: lang === "ar" ? `مركز ${preset.city} المتخصص` : `${preset.city} Pro Care`,
            stars: "4.4 ★ (98)",
            cls: "competitor",
          },
        ]
      : [
          {
            rank: "#1",
            name: lang === "ar" ? `منافس ${preset.city} الأول` : `${preset.city} Rival Center`,
            stars: "4.6 ★ (142)",
            cls: "competitor",
          },
          {
            rank: "#2",
            name: lang === "ar" ? `مركز ${preset.city} المتخصص` : `${preset.city} Pro Care`,
            stars: "4.4 ★ (98)",
            cls: "competitor",
          },
          { rank: "#14", name: preset.nameBefore, stars: "3.8 ★ (24)", cls: "you-before" },
        ];

  return (
    <div className="console-card" id="liveConsole">
      {/* Workbench Window Bar */}
      <div className="wb-chrome">
        <div className="wb-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="wb-title">{t.wbTitle}</span>
        <div className="console-status">
          <span className="pulse-dot" />
          <span>{t.wbStatus}</span>
        </div>
      </div>

      {/* Module Tabs */}
      <div className="console-topbar">
        <div className="console-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "maps"}
            className={`console-tab ${activeTab === "maps" ? "active" : ""}`}
            onClick={() => onTabChange("maps")}
          >
            {t.wbTabs.maps}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "reviews"}
            className={`console-tab ${activeTab === "reviews" ? "active" : ""}`}
            onClick={() => onTabChange("reviews")}
          >
            {t.wbTabs.reviews}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "geo"}
            className={`console-tab ${activeTab === "geo" ? "active" : ""}`}
            onClick={() => onTabChange("geo")}
          >
            {t.wbTabs.geo}
          </button>
        </div>
      </div>

      <div className="console-body">
        {/* Preset Selector shared across all 3 Local SEO tabs */}
        <div className="wb-preset-row" style={{ marginBottom: "12px" }}>
          {t.wbPresets.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              className={`wa-chip ${presetIdx === idx ? "active-chip" : ""}`}
              onClick={() => setPresetIdx(idx)}
            >
              {p.label}
            </button>
          ))}
        </div>

        {activeTab === "maps" && (
          <div className="console-panel">
            <div className="state-switch">
              <button
                type="button"
                data-mode="before"
                className={`state-btn ${radarMode === "before" ? "active" : ""}`}
                onClick={() => setRadarMode("before")}
              >
                {t.modeBefore}
              </button>
              <button
                type="button"
                data-mode="after"
                className={`state-btn ${radarMode === "after" ? "active" : ""}`}
                onClick={() => setRadarMode("after")}
              >
                {t.modeAfter}
              </button>
            </div>

            <div className="score-bar-card">
              <div className="score-bar-head">
                <span className="tele-label" style={{ marginBottom: 0 }}>
                  {t.scoreLabel}
                </span>
                <span
                  className={`tele-val ${radarMode === "after" ? "good" : "bad"}`}
                  style={{ fontSize: "0.95rem" }}
                >
                  {score} / 100
                </span>
              </div>
              <div className="score-track">
                <div
                  className={`score-fill ${radarMode === "after" ? "good" : "bad"}`}
                  style={{ width: `${score}%` }}
                />
              </div>
            </div>

            <div className="radar-box">
              {rankRows.map((row) => (
                <div key={row.rank + row.name} className={`rank-row ${row.cls}`}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", minWidth: 0 }}>
                    <span className="rank-badge">{row.rank}</span>
                    <strong style={{ fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis" }}>
                      {row.name}
                    </strong>
                  </div>
                  <span className="mono" style={{ fontSize: "0.78rem", flexShrink: 0 }}>
                    {row.stars}
                  </span>
                </div>
              ))}
            </div>

            <div className="telemetry-grid">
              <div className="tele-stat">
                <div className="tele-label">{t.statCallsLbl}</div>
                <div className={`tele-val ${radarMode === "after" ? "good" : "bad"}`}>
                  {radarMode === "after" ? "+340%" : lang === "ar" ? "42 / شهر" : "42 / mo"}
                </div>
              </div>
              <div className="tele-stat">
                <div className="tele-label">{t.statRatingLbl}</div>
                <div className={`tele-val ${radarMode === "after" ? "good" : "bad"}`}>
                  {radarMode === "after" ? "4.9 ★" : "3.8 ★"}
                </div>
              </div>
              <div className="tele-stat">
                <div className="tele-label">{t.statLangLbl}</div>
                <div className={`tele-val ${radarMode === "after" ? "good" : "bad"}`}>
                  {radarMode === "after" ? "100%" : "32%"}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "reviews" && (
          <div className="console-panel">
            <div>
              <div style={{ fontWeight: 700, fontSize: "1rem", marginBottom: "4px" }}>
                {t.revTitle}
              </div>
              <div style={{ fontSize: "0.84rem", color: "var(--text-secondary)" }}>
                {t.revSub}
              </div>
            </div>

            <div className="state-switch">
              <button
                type="button"
                data-mode="after"
                className={`state-btn ${reviewOutcome === "5star" ? "active" : ""}`}
                onClick={() => setReviewOutcome("5star")}
              >
                {t.revBtn5}
              </button>
              <button
                type="button"
                data-mode="before"
                className={`state-btn ${reviewOutcome === "2star" ? "active" : ""}`}
                onClick={() => setReviewOutcome("2star")}
              >
                {t.revBtn2}
              </button>
            </div>

            <div
              className={`shield-outcome ${
                reviewOutcome === "5star" ? "good" : "warn"
              }`}
            >
              <div className="shield-badge">
                {reviewOutcome === "5star" ? (
                  <Sparkles size={15} />
                ) : (
                  <ShieldAlert size={15} />
                )}
                <span>
                  {reviewOutcome === "5star" ? t.rev5Badge : t.rev2Badge}
                </span>
              </div>
              <h4>{reviewOutcome === "5star" ? t.rev5Title : t.rev2Title}</h4>
              <p>{reviewOutcome === "5star" ? t.rev5Desc : t.rev2Desc}</p>
            </div>
          </div>
        )}

        {activeTab === "geo" && (
          <div className="console-panel">
            <div className="score-bar-card">
              <div className="tele-label">{t.geoPromptLabel}</div>
              <div style={{ fontWeight: 600, fontSize: "0.95rem", display: "flex", alignItems: "center", gap: "8px" }}>
                <Bot size={17} style={{ color: "var(--accent-cyan)", flexShrink: 0 }} />
                <span>&ldquo;{preset.query}&rdquo;</span>
              </div>
            </div>

            <div className="shield-outcome good">
              <div className="shield-badge" style={{ color: "var(--accent-emerald)" }}>
                <CheckCircle2 size={15} />
                <span>{t.geoResponseBadge}</span>
              </div>
              <h4>
                {t.geoResponsePrefix} {preset.nameAfter}
              </h4>
              <p>{t.geoResponseDesc}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
