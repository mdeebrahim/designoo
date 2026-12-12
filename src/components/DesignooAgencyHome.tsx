"use client";

import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Clock3, Menu, Play, Plus, Sparkles, X } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";

const PLACES = [
  { label: "Hamilton", address: "Hamilton, Waikato, New Zealand" },
  { label: "Christchurch", address: "Christchurch, Canterbury, New Zealand" },
  { label: "Dunedin", address: "Dunedin, Otago, New Zealand" },
];

const FAQS = [
  { q: "Do I need a pro camera?", a: "No, phone is enough." },
  { q: "What if I have no clips?", a: "We send you a 1-hour shot list." },
  { q: "Do you post for me?", a: "No, we give you ready-to-post files so your account stays safe." },
  { q: "How do I pay?", a: "Bank Transfer, Wise, PayPal." },
];

const REELS = [
  { label: "Correction", time: "0:15", tone: "from-[#1A1A1A] via-[#232323] to-[#3A3A12]", note: "Swirl reveal" },
  { label: "Ceramic", time: "0:12", tone: "from-[#171717] via-[#26261A] to-[#4A4A16]", note: "Beading test" },
  { label: "Interior", time: "0:15", tone: "from-[#101010] via-[#242410] to-[#D4FF3F]", note: "Before / after" },
  { label: "PPF", time: "0:18", tone: "from-[#171717] via-[#26261A] to-[#4A4A16]", note: "Install" },
  { label: "Foam", time: "0:11", tone: "from-[#1A1A1A] via-[#232323] to-[#3A3A12]", note: "Wash" },
];

type Inquiry = { name: string; instagram: string; city: string; service: string; plan: string; message: string };

function CityMap() {
  return (
    <div className="space-y-3">
      {PLACES.map((place, i) => (
        <div key={place.label} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#D4FF3F] text-base font-bold text-black">
            {i + 1}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-xl font-bold">{place.label}</h3>
              <span className="rounded-full bg-[#D4FF3F] px-2.5 py-1 text-[10px] font-bold tracking-wide text-black">
                3 SPOTS
              </span>
            </div>
            <p className="mt-1 text-sm text-[#A1A1AA] [overflow-wrap:anywhere]">{place.address}</p>
            <p className="mt-1 text-[11px] font-bold uppercase tracking-wide text-[#D4FF3F]">
              Approximate location (city-level)
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function DesignooAgencyHome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [form, setForm] = useState<Inquiry>({
    name: "",
    instagram: "",
    city: "Hamilton",
    service: "Ceramic",
    plan: "Batch $399",
    message: "",
  });
  const [formSent, setFormSent] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  function goTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  }

  function choosePlan(plan: string) {
    setForm((f) => ({ ...f, plan }));
    goTo("inquiry");
  }

  function submitInquiry(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    setFormSent(false);
    if (!form.name.trim() || !form.instagram.trim()) {
      setFormError("Please add your name and Instagram handle.");
      return;
    }

    const msg = `Hi Designoo! I'd like to start a detailing Reels batch.\n\n• Name: ${form.name.trim()}\n• Instagram: ${form.instagram.trim()}\n• City: ${form.city}\n• Service: ${form.service}\n• Plan: ${form.plan}${
      form.message.trim() ? `\n• Notes: ${form.message.trim()}` : ""
    }`;

    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
    setFormSent(true);
    setForm({ name: "", instagram: "", city: "Hamilton", service: "Ceramic", plan: "Batch $399", message: "" });
  }

  const inputCls =
    "w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-[15px] font-medium text-white outline-none placeholder:text-[#A1A1AA] focus:border-[#D4FF3F] focus:ring-2 focus:ring-[#D4FF3F]/25";
  const selectCls = `${inputCls} [&>option]:text-black`;

  return (
    <div className="min-h-screen overflow-x-clip bg-[#0A0A0B] text-white">
      {/* FLOATING GLASS NAV */}
      <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border border-white/10 bg-[#111114]/80 py-2.5 pl-5 pr-2.5 shadow-[0_16px_50px_rgba(0,0,0,.55)] backdrop-blur-xl">
          <a href="#top" className="block shrink-0">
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
          <nav className="hidden items-center gap-7 text-sm font-medium text-[#A1A1AA] lg:flex">
            <a href="#work" className="hover:text-white">
              Work
            </a>
            <a href="#how" className="hover:text-white">
              How it works
            </a>
            <a href="#pricing" className="hover:text-white">
              Pricing
            </a>
            <a href="#faq" className="hover:text-white">
              FAQ
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#inquiry"
              className="hidden rounded-full bg-[#D4FF3F] px-5 py-2.5 text-sm font-bold text-black hover:bg-[#E2FF6B] sm:inline-flex"
            >
              Start Batch — $399
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="mx-auto mt-2 max-w-6xl rounded-[24px] border border-white/10 bg-[#111114]/95 p-3 shadow-2xl backdrop-blur-xl lg:hidden">
            <div className="flex flex-col gap-1 text-[15px] font-medium">
              <button type="button" onClick={() => goTo("work")} className="rounded-xl px-3 py-3 text-left hover:bg-white/5">
                Work
              </button>
              <button type="button" onClick={() => goTo("how")} className="rounded-xl px-3 py-3 text-left hover:bg-white/5">
                How it works
              </button>
              <button type="button" onClick={() => goTo("pricing")} className="rounded-xl px-3 py-3 text-left hover:bg-white/5">
                Pricing
              </button>
              <button type="button" onClick={() => goTo("faq")} className="rounded-xl px-3 py-3 text-left hover:bg-white/5">
                FAQ
              </button>
              <button
                type="button"
                onClick={() => goTo("inquiry")}
                className="mt-2 rounded-full bg-[#D4FF3F] px-5 py-3.5 text-center font-bold text-black"
              >
                Start Batch — $399
              </button>
            </div>
          </nav>
        )}
      </header>

      <main id="top">
        {/* HERO */}
        <section className="relative overflow-hidden">
          <div
            className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#D4FF3F]/10 blur-[110px]"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-10 text-center sm:px-6 sm:pt-14">
            <p className="mx-auto inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white/90 [overflow-wrap:anywhere]">
              <span className="h-2 w-2 rounded-full bg-[#D4FF3F]" /> FOR NZ DETAILING STUDIOS · HAMILTON · CHRISTCHURCH · DUNEDIN
            </p>
            <h1 className="font-display mx-auto mt-6 max-w-5xl text-[clamp(2.7rem,7.5vw,5.4rem)] font-extrabold leading-[0.98] tracking-[-0.04em]">
              Turn clips into
              <br />
              <span className="text-[#D4FF3F]">bookings.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              Short-Form Video &amp; Social Media Agency for NZ detailing shops. 12 Reels in 7 days — hooks, captions, covers and posting order.
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#inquiry"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D4FF3F] px-7 py-4 text-sm font-bold text-black hover:bg-[#E2FF6B] sm:w-auto"
              >
                Start Batch — $399 NZD <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => goTo("work")}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-4 text-sm font-semibold hover:bg-white/10 sm:w-auto"
              >
                See the work
              </button>
            </div>
            <p className="mt-5 text-xs font-medium text-[#A1A1AA] [overflow-wrap:anywhere]">
              No contract · Paid upfront · Delivered in 24 hours · Clips via Google Drive / Email
            </p>
          </div>

          {/* REEL CAROUSEL — 5 vertical cards, centre in focus */}
          <div className="relative mx-auto max-w-6xl px-4 pb-10 sm:px-6">
            <div className="no-scrollbar flex snap-x snap-mandatory items-end gap-3 overflow-x-auto px-1 py-3 sm:justify-center sm:gap-4">
              {REELS.map((reel, i) => {
                const center = i === 2;
                const near = i === 1 || i === 3;
                return (
                  <article
                    key={reel.label}
                    className={`relative w-[158px] shrink-0 snap-center overflow-hidden rounded-[24px] border sm:w-[188px] ${
                      center
                        ? "aspect-[9/16] border-[#D4FF3F]/40 shadow-[0_30px_70px_rgba(212,255,63,.16)]"
                        : near
                        ? "aspect-[9/16] border-white/10 opacity-80 sm:scale-[.92]"
                        : "aspect-[9/16] border-white/10 opacity-55 sm:scale-[.84]"
                    }`}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-b ${reel.tone}`} />
                    <div
                      className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(255,255,255,.18),transparent_55%)]"
                      aria-hidden="true"
                    />
                    <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-bold backdrop-blur">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#D4FF3F]" />
                      {reel.label}
                    </div>
                    <span className="absolute right-3 top-3 rounded-full bg-black/55 px-2 py-1 text-[11px] font-bold backdrop-blur">
                      {reel.time}
                    </span>
                    <div className="absolute inset-0 grid place-items-center">
                      <span
                        className={`grid place-items-center rounded-full shadow-xl ${
                          center ? "h-14 w-14 bg-[#D4FF3F] text-black" : "h-11 w-11 bg-white text-black"
                        }`}
                      >
                        <Play className="ml-0.5 h-5 w-5 fill-current" />
                      </span>
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-3.5 text-left">
                      <p className="text-sm font-bold">{reel.label} Reel</p>
                      <p className="mt-0.5 text-xs text-white/65">{reel.note}</p>
                      <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/20">
                        <div className="h-full w-2/3 rounded-full bg-[#D4FF3F]" />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
            <div className="mt-2 flex items-center justify-center gap-6 text-xs font-semibold text-[#A1A1AA]">
              <span>
                <strong className="text-white">12 Reels</strong> in 7 days
              </span>
              <span className="h-1 w-1 rounded-full bg-white/25" />
              <span>
                <strong className="text-white">3 Cities</strong> only
              </span>
              <span className="h-1 w-1 rounded-full bg-white/25" />
              <span>
                <strong className="text-white">0 Logins</strong> needed
              </span>
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <section aria-label="Services" className="border-y border-black/20 bg-[#D4FF3F] py-3.5 text-black">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-y-1 font-display text-base font-extrabold tracking-tight sm:text-xl">
            {["CERAMIC", "CORRECTION", "PPF", "INTERIOR", "12 REELS", "7 DAYS"].map((word) => (
              <span key={word} className="flex items-center">
                <span className="px-4 sm:px-5">{word}</span>
                <Sparkles className="h-4 w-4 fill-black" />
              </span>
            ))}
          </div>
        </section>

        {/* WHAT'S IN THE BATCH */}
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#D4FF3F]">The batch</p>
              <h2 className="font-display mt-3 text-[clamp(2rem,5vw,3.2rem)] font-extrabold leading-[1.02] tracking-tight">
                What is in 12 Reels
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-[#A1A1AA]">
              Four formats. One posting order. Built to book ceramic, correction and PPF work.
            </p>
          </div>
          <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { count: "4 Reels", title: "Ceramic / Beading", hook: "“Watch water run off a fresh ceramic coat.”" },
              { count: "3 Reels", title: "Correction", hook: "“Swirls out. Mirror in 4 hours.”" },
              { count: "3 Reels", title: "Interior", hook: "“This interior took 3 hours. Watch it in 20 seconds.”" },
              { count: "2 Reels", title: "PPF / Foam", hook: "“PPF on. No more stone chips.”" },
            ].map((c) => (
              <article key={c.title} className="rounded-[24px] border border-white/10 bg-[#111114] p-5">
                <span className="inline-block rounded-full bg-[#D4FF3F] px-3 py-1 text-xs font-bold text-black">
                  {c.count}
                </span>
                <h3 className="mt-4 text-lg font-bold">{c.title}</h3>
                <p className="mt-2 text-[15px] italic leading-snug text-[#A1A1AA] [overflow-wrap:anywhere]">
                  {c.hook}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* WORK — INTENTIONALLY BLANK */}
        <section id="work" className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 sm:pb-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#D4FF3F]">Work</p>
              <h2 className="font-display mt-3 text-[clamp(2rem,5vw,3.2rem)] font-extrabold leading-[1.02] tracking-tight">
                Your work here.
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-[#A1A1AA]">
              These slots are empty — add your own work below.
            </p>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <article
                key={n}
                aria-label={`Empty portfolio slot ${n}`}
                className="rounded-[24px] border-2 border-dashed border-white/20 bg-white/[0.02] p-3"
              >
                <div className="flex aspect-[9/16] w-full flex-col items-center justify-center gap-3 rounded-[18px] bg-[#111114] px-5 text-center">
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-dashed border-white/25 bg-white/5 text-[#A1A1AA]">
                    <Plus className="h-5 w-5" />
                  </span>
                  <p className="text-base font-bold text-white/85">Your work here</p>
                  <p className="text-xs leading-relaxed text-[#A1A1AA]">Add your own photo / video</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how" className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 sm:pb-20">
          <div className="rounded-[32px] border border-white/10 bg-[#111114] p-5 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[#D4FF3F]">How it works</p>
                <h2 className="font-display mt-3 text-[clamp(1.9rem,4.5vw,3rem)] font-extrabold leading-tight tracking-tight">
                  Three steps. No mess.
                </h2>
              </div>
              <span className="rounded-full bg-[#D4FF3F] px-4 py-2 text-xs font-bold text-black">
                12 Reels · 7 days
              </span>
            </div>
            <div className="mt-8 grid gap-3 md:grid-cols-3">
              {[
                { n: "01", t: "Send Clips", d: "Send 10–15 raw clips via Google Drive / Email." },
                { n: "02", t: "We Edit", d: "Hooks, captions, audio, covers, CTA. 1 round of edits." },
                { n: "03", t: "You Post + Book", d: "Post 3–4 per week in our order. We never log in." },
              ].map((s) => (
                <article key={s.n} className="rounded-[24px] border border-white/10 bg-[#0A0A0B] p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-3xl font-extrabold text-[#D4FF3F]">{s.n}</span>
                    <ArrowUpRight className="h-5 w-5 text-white/30" />
                  </div>
                  <h3 className="mt-8 text-xl font-bold">{s.t}</h3>
                  <p className="mt-2 leading-relaxed text-[#A1A1AA] [overflow-wrap:anywhere]">{s.d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section id="pricing" className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 sm:pb-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold text-[#D4FF3F]">Pricing · NZD, simple</p>
            <h2 className="font-display mt-3 text-[clamp(2rem,5vw,3.2rem)] font-extrabold tracking-tight">
              Pick your start
            </h2>
            <p className="mt-3 text-[#A1A1AA]">One ceramic job pays for the whole batch.</p>
          </div>
          <div className="mt-10 grid gap-4 lg:grid-cols-3 lg:items-stretch">
            <article className="flex flex-col rounded-[28px] border border-white/10 bg-[#111114] p-6 sm:p-7">
              <span className="w-fit rounded-full border border-white/15 px-3 py-1 text-xs font-bold text-[#A1A1AA]">
                PAID TEST
              </span>
              <h3 className="font-display mt-5 text-2xl font-extrabold">Test</h3>
              <p className="mt-3 text-5xl font-extrabold">
                $99 <span className="text-base font-semibold text-[#A1A1AA]">NZD</span>
              </p>
              <p className="mt-3 leading-relaxed text-[#A1A1AA]">3 Reels. Try us. Credited if you continue.</p>
              {form.plan === "Test $99" && (
                <p className="mt-3 w-fit rounded-full bg-white px-3 py-1 text-xs font-bold text-black">SELECTED</p>
              )}
              <button type="button" onClick={() => choosePlan("Test $99")} className="mt-auto pt-6">
                <span className="block w-full rounded-full border border-white/15 py-3.5 text-sm font-semibold hover:bg-white/10">
                  Try 3 Reels for $99
                </span>
              </button>
            </article>

            <article className="relative flex flex-col rounded-[28px] bg-[#D4FF3F] p-6 text-black shadow-[0_24px_70px_rgba(212,255,63,.18)] sm:p-7">
              <span className="w-fit rounded-full bg-black px-3 py-1 text-xs font-bold text-[#D4FF3F]">
                MOST POPULAR
              </span>
              <h3 className="font-display mt-5 text-2xl font-extrabold">Batch</h3>
              <p className="mt-3 text-5xl font-extrabold">
                $399 <span className="text-base font-semibold text-black/70">NZD</span>
              </p>
              <p className="mt-3 leading-relaxed text-black/75">
                12 Reels. 7 days, 1 round edits, captions + covers.
              </p>
              {form.plan === "Batch $399" && (
                <p className="mt-3 w-fit rounded-full bg-black px-3 py-1 text-xs font-bold text-white">SELECTED</p>
              )}
              <button type="button" onClick={() => choosePlan("Batch $399")} className="mt-auto pt-6">
                <span className="block w-full rounded-full bg-black py-3.5 text-sm font-semibold text-white">
                  Get my batch
                </span>
              </button>
            </article>

            <article className="flex flex-col rounded-[28px] border border-white/10 bg-[#111114] p-6 sm:p-7">
              <span className="w-fit rounded-full border border-white/15 px-3 py-1 text-xs font-bold text-[#A1A1AA]">
                MONTHLY
              </span>
              <h3 className="font-display mt-5 text-2xl font-extrabold">Monthly</h3>
              <p className="mt-3 text-5xl font-extrabold">
                $499 <span className="text-base font-semibold text-[#A1A1AA]">NZD / mo</span>
              </p>
              <p className="mt-3 leading-relaxed text-[#A1A1AA]">12 Reels / month. No contract. Cancel anytime.</p>
              {form.plan === "Monthly $499" && (
                <p className="mt-3 w-fit rounded-full bg-white px-3 py-1 text-xs font-bold text-black">SELECTED</p>
              )}
              <button type="button" onClick={() => choosePlan("Monthly $499")} className="mt-auto pt-6">
                <span className="block w-full rounded-full border border-white/15 py-3.5 text-sm font-semibold hover:bg-white/10">
                  Go monthly after batch
                </span>
              </button>
            </article>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-3xl px-4 pb-14 sm:px-6 sm:pb-20">
          <div className="text-center">
            <p className="text-sm font-semibold text-[#D4FF3F]">FAQ</p>
            <h2 className="font-display mt-3 text-[clamp(2rem,5vw,3.2rem)] font-extrabold tracking-tight">
              Questions, answered
            </h2>
          </div>
          <div className="mt-8 space-y-3">
            {FAQS.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q} className="overflow-hidden rounded-[20px] border border-white/10 bg-[#111114]">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : i)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                  >
                    <span className="font-semibold [overflow-wrap:anywhere]">{f.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#D4FF3F] transition-transform ${open ? "rotate-180" : ""}`}
                    />
                  </button>
                  {open && (
                    <p className="border-t border-white/10 px-5 pb-5 pt-4 leading-relaxed text-[#A1A1AA] [overflow-wrap:anywhere]">
                      {f.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 sm:pb-20">
          <div className="relative overflow-hidden rounded-[32px] bg-[#D4FF3F] px-5 py-14 text-center text-black sm:px-8 sm:py-16">
            <h2 className="font-display mx-auto max-w-2xl text-[clamp(2rem,5vw,3.4rem)] font-extrabold leading-[1.02] tracking-tight">
              Ready to fill your calendar?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-black/75">Send 10 clips. Get 12 Reels. Book more ceramics.</p>
            <a
              href="#inquiry"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-black px-7 py-4 text-sm font-bold text-white shadow-xl"
            >
              Start My Batch — $399 <ArrowRight className="h-4 w-4" />
            </a>
            <p className="mt-5 text-sm font-medium text-black/75 [overflow-wrap:anywhere]">
              hello@designoo.xyz · Instagram DM @designooxyz
            </p>
          </div>
        </section>

        {/* INQUIRY + CITIES */}
        <section id="inquiry" className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 sm:pb-20">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="text-sm font-semibold text-[#D4FF3F]">Start your batch</p>
              <h2 className="font-display mt-3 text-[clamp(2rem,5vw,3rem)] font-extrabold leading-tight tracking-tight">
                Tell us about your studio
              </h2>
              <p className="mt-3 leading-relaxed text-[#A1A1AA]">
                Tell us about your studio and the plan you want. We reply within 24 hours. NZ time.
              </p>
              <div className="mt-6 space-y-3 text-sm font-semibold">
                <p className="flex items-center gap-2">
                  <Clock3 className="h-4 w-4 text-[#D4FF3F]" /> Delivered in 24 hours
                </p>
                <p className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#D4FF3F]" /> Captions + trending audio included
                </p>
                <p className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#D4FF3F]" /> No contract
                </p>
              </div>
              <div className="mt-7 rounded-[20px] border border-white/10 bg-[#111114] p-5">
                <p className="text-sm font-semibold text-[#A1A1AA]">Cities</p>
                <h3 className="mt-2 text-xl font-bold">
                  Now taking detailing studios in Hamilton, Christchurch + Dunedin
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  Now taking 3 studios per city for the first batch to keep delivery at 7 days.
                </p>
              </div>
              <div className="mt-5">
                <CityMap />
              </div>
            </div>
            <form onSubmit={submitInquiry} className="h-fit rounded-[28px] border border-white/10 bg-[#111114] p-6 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold">Your name</span>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={inputCls}
                    placeholder="Sam"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold">Instagram handle</span>
                  <input
                    required
                    value={form.instagram}
                    onChange={(e) => setForm({ ...form, instagram: e.target.value })}
                    className={inputCls}
                    placeholder="@yourstudio"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold">City</span>
                  <select
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className={selectCls}
                  >
                    <option>Hamilton</option>
                    <option>Christchurch</option>
                    <option>Dunedin</option>
                    <option>Other</option>
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold">What you do</span>
                  <select
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className={selectCls}
                  >
                    <option>Ceramic</option>
                    <option>Correction</option>
                    <option>PPF</option>
                    <option>Interior</option>
                  </select>
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-1.5 block text-sm font-semibold">Plan</span>
                  <select
                    value={form.plan}
                    onChange={(e) => setForm({ ...form, plan: e.target.value })}
                    className={selectCls}
                  >
                    <option>Batch $399</option>
                    <option>Monthly $499</option>
                    <option>Test $99</option>
                  </select>
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-1.5 block text-sm font-semibold">Message</span>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={`${inputCls} min-h-[110px] resize-y`}
                    placeholder="What work do you want more of? Ceramic, correction, PPF?"
                  />
                </label>
              </div>
              {formError && (
                <p
                  className="mt-4 rounded-2xl border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm font-semibold text-rose-200"
                  role="alert"
                >
                  {formError}
                </p>
              )}
              {formSent && (
                <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm" role="status">
                  <p className="font-bold">Opened WhatsApp! We reply in minutes.</p>
                </div>
              )}
              <button
                type="submit"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#D4FF3F] py-4 font-bold text-black"
              >
                Send inquiry <ArrowRight className="h-4 w-4" />
              </button>
              <p className="mt-3 text-center text-xs font-medium text-[#A1A1AA]">
                We reply in minutes. · hello@designoo.xyz
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#111114]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
            <div>
              <a href="#top" className="inline-block">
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
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#A1A1AA]">
                Short-Form Video and Social Media Agency for NZ Detailing.
              </p>
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#D4FF3F]/25 bg-[#D4FF3F]/10 px-3 py-1 text-xs font-semibold text-[#D4FF3F]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D4FF3F]" />
                7-Day Reel Turnaround
              </div>
              <div className="mt-5 flex items-center gap-3">
                <a
                  href="https://www.facebook.com/Designooxyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#A1A1AA] transition-colors hover:border-[#D4FF3F]/50 hover:text-[#D4FF3F]"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M13.5 22v-8.5h2.85l.43-3.3H13.5V8.1c0-.95.27-1.6 1.63-1.6h1.74V3.55c-.3-.04-1.33-.13-2.54-.13-2.52 0-4.24 1.54-4.24 4.36v2.42H7.25v3.3h2.84V22h3.41z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/designooxyz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#A1A1AA] transition-colors hover:border-[#D4FF3F]/50 hover:text-[#D4FF3F]"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5zm8.75 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
                  </svg>
                </a>
                <a
                  href="https://www.tiktok.com/@designooxyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#A1A1AA] transition-colors hover:border-[#D4FF3F]/50 hover:text-[#D4FF3F]"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52V6.79a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white/90">Product</h3>
              <div className="mt-4 space-y-2.5 text-sm text-[#A1A1AA]">
                <button type="button" onClick={() => choosePlan("Batch $399")} className="block transition-colors hover:text-[#D4FF3F]">
                  Batch $399
                </button>
                <button type="button" onClick={() => choosePlan("Monthly $499")} className="block transition-colors hover:text-[#D4FF3F]">
                  Monthly $499
                </button>
                <button type="button" onClick={() => choosePlan("Test $99")} className="block transition-colors hover:text-[#D4FF3F]">
                  Test $99
                </button>
              </div>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white/90">Cities</h3>
              <div className="mt-4 space-y-2.5 text-sm text-[#A1A1AA]">
                <a href="#inquiry" className="block transition-colors hover:text-[#D4FF3F]">
                  Hamilton
                </a>
                <a href="#inquiry" className="block transition-colors hover:text-[#D4FF3F]">
                  Christchurch
                </a>
                <a href="#inquiry" className="block transition-colors hover:text-[#D4FF3F]">
                  Dunedin
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white/90">Contact</h3>
              <div className="mt-4 space-y-2.5 text-sm text-[#A1A1AA]">
                <a
                  href="mailto:hello@designoo.xyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block [overflow-wrap:anywhere] transition-colors hover:text-[#D4FF3F]"
                >
                  hello@designoo.xyz
                </a>
                <a
                  href="https://instagram.com/designooxyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block transition-colors hover:text-[#D4FF3F]"
                >
                  Instagram DM @designooxyz
                </a>
              </div>
            </div>
          </div>
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#A1A1AA] sm:flex-row">
            <p className="[overflow-wrap:anywhere]">© 2026 Designoo — designoo.xyz</p>
            <div className="flex items-center gap-5">
              <a href="#work" className="transition-colors hover:text-white">
                Work
              </a>
              <a href="#pricing" className="transition-colors hover:text-white">
                Pricing
              </a>
              <a href="#inquiry" className="font-semibold text-[#D4FF3F] transition-colors hover:text-white">
                Start a Batch →
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
