"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Check,
  ChevronDown,
  Clapperboard,
  Droplets,
  Menu,
  Play,
  Shield,
  Sparkles,
  Wand2,
  X,
  Zap,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";

type Inquiry = {
  name: string;
  instagram: string;
  city: string;
  service: string;
  plan: string;
  message: string;
};

function Reveal({
  children,
  className = "",
  delay = "",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add("is-visible");
            obs.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${delay} ${className}`}>
      {children}
    </div>
  );
}

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        obs.disconnect();
        const start = performance.now();
        const dur = 1100;
        let raf = 0;
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / dur);
          setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

const REELS = [
  { label: "Ceramic", hook: "That water beading though", color: "bg-[#FF3D00] text-white", time: "0:24", tag: "CLOSE-UP" },
  { label: "Correction", hook: "Swirls? Never met her", color: "bg-[#FFE600] text-[#0F0F0F]", time: "0:18", tag: "BEFORE / AFTER" },
  { label: "Interior", hook: "Steam. Suction. Satisfying.", color: "bg-[#0F0F0F] text-white", time: "0:31", tag: "DEEP CLEAN" },
  { label: "PPF", hook: "Invisible armour, on camera", color: "bg-white text-[#0F0F0F]", time: "0:27", tag: "INSTALL" },
  { label: "Ceramic", hook: "Gloss you can hear", color: "bg-[#FFE600] text-[#0F0F0F]", time: "0:22", tag: "FINISH" },
  { label: "Correction", hook: "Watch the paint wake up", color: "bg-[#FF3D00] text-white", time: "0:29", tag: "PAINT" },
];

const SERVICES = [
  {
    title: "Ceramic Reels",
    hook: "POV: This ceramic just changed the game",
    desc: "Gloss, water beading and that first wipe — filmed close enough to feel it.",
    icon: Droplets,
  },
  {
    title: "Correction Before–After",
    hook: "POV: Swirls gone in 15 seconds",
    desc: "The transformation does the talking. No filter, just the cut and the shine.",
    icon: Sparkles,
  },
  {
    title: "Interior Deep Clean",
    hook: "POV: The detail nobody wants to do",
    desc: "Steam, extraction and satisfying reveals. The stuff people actually watch to the end.",
    icon: Wand2,
  },
  {
    title: "PPF",
    hook: "POV: Invisible armour, on camera",
    desc: "Installs, edges and clarity — made interesting, even for people who don't know PPF.",
    icon: Shield,
  },
  {
    title: "Booking Reels",
    hook: "POV: Your next booking is watching this",
    desc: "Clear offer, clear next step, zero awkward sales talk. Built to get DMs.",
    icon: Zap,
  },
];

const STEPS = [
  {
    n: "01",
    title: "Send Clips",
    text: "Send 10–15 raw phone clips via Drive or email. Stuck? We send you the shot list.",
    icon: Camera,
  },
  {
    n: "02",
    title: "We Edit",
    text: "Hooks, captions, audio, covers and CTA. One round of edits. Delivered in 7 days.",
    icon: Clapperboard,
  },
  {
    n: "03",
    title: "You Post & Book",
    text: "Post 3–4 a week in the order we give you. We never log in to your account.",
    icon: Check,
  },
];

const FAQS = [
  { q: "Do I need a pro camera?", a: "No. Phone clips are enough, if the work is filmed close and steady." },
  { q: "What if I have no clips?", a: "We send you a one-hour shot list. Film it in the bay, in order." },
  { q: "Do you post for me?", a: "No. We give you ready-to-post files so your account stays in your hands." },
  { q: "How do I pay?", a: "Bank Transfer, Wise, PayPal." },
];

export function DesignooAgencyHome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeService, setActiveService] = useState(0);
  const [cursor, setCursor] = useState({ x: -100, y: -100, visible: false });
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

  useEffect(() => {
    const move = (e: MouseEvent) => setCursor({ x: e.clientX, y: e.clientY, visible: true });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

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
    "w-full rounded-xl border-2 border-[#0F0F0F] bg-white px-4 py-3.5 text-[15px] font-semibold text-[#0F0F0F] outline-none placeholder:text-[#0F0F0F]/35 focus:bg-[#FFE600]/30";
  const labelCls = "mb-2 block text-[11px] font-extrabold uppercase tracking-[0.18em]";

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FFF8EC] text-[#0F0F0F]">
      {/* cursor glow — desktop only */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed z-[60] hidden h-6 w-6 rounded-full bg-[#FF3D00]/25 blur-[2px] transition-transform duration-150 lg:block"
        style={{ left: cursor.x - 12, top: cursor.y - 12, opacity: cursor.visible ? 1 : 0 }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed z-[60] hidden h-2 w-2 rounded-full bg-[#FF3D00] lg:block"
        style={{ left: cursor.x - 4, top: cursor.y - 4, opacity: cursor.visible ? 1 : 0 }}
      />

      <header className="sticky top-0 z-40 border-b-2 border-[#0F0F0F] bg-[#FFF8EC]/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-3 px-4 py-3 sm:px-8">
          <a href="#top" className="block shrink-0">
            <img
              src="/designoo-logo.png"
              alt="Designoo"
              style={{
                height: "48px",
                width: "164px",
                objectFit: "cover",
                objectPosition: "center",
                filter: "brightness(0)",
                display: "block",
              }}
            />
          </a>
          <nav className="hidden items-center gap-7 text-[12px] font-extrabold uppercase tracking-[0.14em] lg:flex">
            <a href="#services" className="hover:text-[#FF3D00]">
              Services
            </a>
            <a href="#how" className="hover:text-[#FF3D00]">
              How it works
            </a>
            <a href="#pricing" className="hover:text-[#FF3D00]">
              Pricing
            </a>
            <a href="#work" className="hover:text-[#FF3D00]">
              Work
            </a>
            <a href="#faq" className="hover:text-[#FF3D00]">
              FAQ
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#inquiry"
              onClick={() => choosePlan("Test $99")}
              className="hidden rounded-full border-2 border-[#0F0F0F] bg-[#0F0F0F] px-5 py-2.5 text-[12px] font-extrabold uppercase tracking-[0.12em] text-white shadow-[3px_3px_0_#FF3D00] transition-transform hover:-translate-y-0.5 hover:scale-[1.04] hover:rotate-[-1deg] sm:inline-flex"
            >
              Start $99 Test
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="grid h-10 w-10 place-items-center rounded-full border-2 border-[#0F0F0F] bg-white lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t-2 border-[#0F0F0F] bg-[#FFF8EC] px-4 py-3 lg:hidden">
            <div className="flex flex-col text-sm font-extrabold uppercase tracking-[0.1em]">
              <button type="button" onClick={() => goTo("services")} className="px-2 py-3 text-left">
                Services
              </button>
              <button type="button" onClick={() => goTo("how")} className="px-2 py-3 text-left">
                How it works
              </button>
              <button type="button" onClick={() => goTo("pricing")} className="px-2 py-3 text-left">
                Pricing
              </button>
              <button type="button" onClick={() => goTo("work")} className="px-2 py-3 text-left">
                Work
              </button>
              <button type="button" onClick={() => goTo("faq")} className="px-2 py-3 text-left">
                FAQ
              </button>
              <button
                type="button"
                onClick={() => choosePlan("Test $99")}
                className="mt-2 rounded-full bg-[#0F0F0F] px-4 py-3.5 text-left text-white"
              >
                Start $99 Test
              </button>
            </div>
          </nav>
        )}
      </header>

      <main id="top">
        {/* HERO */}
        <section className="relative overflow-hidden">
          <div className="mx-auto max-w-[1360px] px-4 pb-12 pt-8 sm:px-8 sm:pt-12">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex -rotate-3 items-center gap-2 rounded-full border-2 border-[#0F0F0F] bg-[#FFE600] px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] hard-shadow-sm animate-float">
                NZ Only • Detailing
              </span>
              <span className="rounded-full border-2 border-[#0F0F0F] bg-white px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em]">
                Reel-first studio
              </span>
            </div>
            <div className="grid items-start gap-10 pt-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
              <div className="min-w-0">
                <Reveal>
                  <h1 className="font-black-type text-[clamp(3.2rem,9vw,6.8rem)] leading-[0.86] tracking-[-0.02em]">
                    DETAIL
                    <br />
                    IN <span className="text-[#FF3D00]">MOTION</span>
                  </h1>
                </Reveal>
                <Reveal delay="reveal-delay-1">
                  <p className="mt-6 max-w-[520px] text-[19px] font-bold leading-snug sm:text-[24px]">
                    WE MAKE DETAILING UN-SKIPPABLE.
                  </p>
                  <p className="mt-3 max-w-[520px] leading-relaxed text-[#0F0F0F]/70">
                    You send phone clips. We turn them into 12 Reels in 7 days. No login needed.
                  </p>
                </Reveal>
                <Reveal delay="reveal-delay-2">
                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <a
                      href="#inquiry"
                      onClick={() => choosePlan("Test $99")}
                      className="inline-flex items-center gap-2 rounded-full border-2 border-[#0F0F0F] bg-[#FF3D00] px-6 py-4 text-[13px] font-extrabold uppercase tracking-[0.12em] text-white hard-shadow transition-transform hover:-translate-y-1 hover:scale-[1.04] hover:rotate-[-1deg]"
                    >
                      Start $99 Test <ArrowRight className="h-4 w-4" />
                    </a>
                    <a
                      href="#pricing"
                      className="rounded-full border-2 border-[#0F0F0F] bg-white px-6 py-4 text-[13px] font-extrabold uppercase tracking-[0.12em] transition-transform hover:-translate-y-1 hover:scale-[1.03]"
                    >
                      See pricing
                    </a>
                  </div>
                </Reveal>
                <Reveal delay="reveal-delay-3">
                  <div className="mt-9 flex flex-wrap items-center gap-4">
                    <div className="flex -space-x-2">
                      {["H", "C", "D", "+"].map((c, i) => (
                        <span
                          key={i}
                          className={`grid h-10 w-10 place-items-center rounded-full border-2 border-[#0F0F0F] text-[12px] font-black-type ${
                            i === 3 ? "bg-[#0F0F0F] text-white" : "bg-white"
                          }`}
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                    <p className="text-sm font-bold leading-tight">
                      Hamilton / Christchurch / Dunedin
                      <br />
                      <span className="text-[#0F0F0F]/55">NZ detailing shops only.</span>
                    </p>
                  </div>
                  <div className="mt-9 grid max-w-[560px] grid-cols-3 gap-3">
                    {[
                      { v: 12, label: "Reels / batch" },
                      { v: 7, label: "Days to deliver" },
                      { v: 99, label: "Test to start" },
                    ].map((s) => (
                      <div key={s.label} className="rounded-2xl border-2 border-[#0F0F0F] bg-white p-3 sm:p-4">
                        <p className="font-black-type text-[clamp(1.8rem,4vw,2.5rem)] leading-none">
                          <CountUp to={s.v} />
                        </p>
                        <p className="mt-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#0F0F0F]/60">
                          {s.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>

              {/* REEL CAROUSEL */}
              <div className="relative min-w-0">
                <div className="animate-spin-slow absolute -right-2 -top-4 z-20">
                  <div className="grid h-24 w-24 place-items-center rounded-full border-2 border-[#0F0F0F] bg-[#FFE600] text-center text-[9px] font-extrabold leading-tight tracking-[0.12em] hard-shadow-sm sm:h-28 sm:w-28 sm:text-[10px]">
                    12 REELS
                    <br />
                    IN 7 DAYS
                    <br />★ ★ ★
                  </div>
                </div>
                <div className="reel-paused overflow-hidden rounded-[28px] border-2 border-[#0F0F0F] bg-[#0F0F0F] p-3 hard-shadow-lg">
                  <div className="mb-3 flex items-center justify-between px-1 text-white">
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.18em]">
                      Fresh from the bay
                    </span>
                    <span className="rounded-full bg-[#FF3D00] px-2 py-1 text-[10px] font-extrabold">
                      LIVE FEED
                    </span>
                  </div>
                  <div className="no-scrollbar overflow-x-auto">
                    <div className="reel-track flex w-max gap-3">
                      {[...REELS, ...REELS].map((r, i) => (
                        <article
                          key={i}
                          className={`group w-[168px] shrink-0 overflow-hidden rounded-2xl border-2 border-black p-3 transition-transform duration-300 hover:scale-[1.06] sm:w-[190px] ${r.color}`}
                        >
                          <div className="flex items-center justify-between text-[10px] font-extrabold tracking-[0.14em]">
                            <span>{r.tag}</span>
                            <span>{r.time}</span>
                          </div>
                          <div className="mt-10 flex justify-center">
                            <span className="animate-pulse-ring grid h-14 w-14 place-items-center rounded-full border-2 border-current bg-black/10">
                              <Play className="ml-0.5 h-6 w-6 fill-current" />
                            </span>
                          </div>
                          <p className="font-black-type mt-10 text-[22px] leading-[0.95]">{r.label}</p>
                          <p className="mt-2 text-[13px] font-bold leading-snug opacity-90 [overflow-wrap:anywhere]">
                            {r.hook}
                          </p>
                          <div className="mt-4 flex h-1.5 gap-1" aria-hidden="true">
                            <span className="w-2/3 rounded-full bg-current opacity-80" />
                            <span className="w-1/3 rounded-full bg-current opacity-30" />
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                  <p className="mt-3 px-1 text-center text-[11px] font-bold uppercase tracking-[0.16em] text-white/60">
                    Hover to pause • Reel styles, not client work
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <div
          className="no-scrollbar relative -mx-2 -rotate-2 overflow-x-auto border-y-2 border-[#0F0F0F] bg-[#0F0F0F] py-3.5"
          aria-hidden="true"
        >
          <div className="animate-marquee flex w-max whitespace-nowrap">
            <span className="font-black-type text-[20px] tracking-tight text-[#FFE600] sm:text-[26px]">
              CERAMIC • CORRECTION • PPF • INTERIOR • BOOKINGS •&nbsp;
            </span>
            <span className="font-black-type text-[20px] tracking-tight text-[#FFE600] sm:text-[26px]">
              CERAMIC • CORRECTION • PPF • INTERIOR • BOOKINGS •&nbsp;
            </span>
          </div>
        </div>

        {/* WHY */}
        <section className="mx-auto max-w-[1360px] px-4 py-16 sm:px-8 sm:py-24">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-black-type max-w-[720px] text-[clamp(2.2rem,6vw,4.4rem)] leading-[0.9]">
                WHY SHOPS
                <br />
                PICK US<span className="text-[#FF3D00]">.</span>
              </h2>
              <p className="max-w-[280px] font-bold leading-relaxed text-[#0F0F0F]/70">
                Not a template agency. A reel machine for detailing, built for how people actually scroll.
              </p>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Zap,
                title: "Fast, not fussy",
                text: "12 Reels in 7 days. One round of edits. No endless feedback loops.",
                bg: "bg-[#FFE600]",
                rot: "-rotate-2",
              },
              {
                icon: Camera,
                title: "Phone clips only",
                text: "No crew, no shoot day, no pro camera. Film close and steady — we do the rest.",
                bg: "bg-white",
                rot: "rotate-1",
              },
              {
                icon: Clapperboard,
                title: "Ready to post",
                text: "Every Reel leaves with a hook, caption, cover and CTA. Not half-finished.",
                bg: "bg-[#FF3D00] text-white",
                rot: "-rotate-1",
              },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i === 1 ? "reveal-delay-1" : i === 2 ? "reveal-delay-2" : ""}>
                <article
                  className={`rounded-[24px] border-2 border-[#0F0F0F] p-6 transition-transform duration-300 hover:-translate-y-2 hover:rotate-0 hover:shadow-[10px_10px_0_#0F0F0F] sm:p-7 ${c.bg} ${c.rot} hard-shadow`}
                >
                  <c.icon className="h-10 w-10" strokeWidth={2.2} />
                  <h3 className="font-black-type mt-6 text-[22px] leading-none">{c.title}</h3>
                  <p className="mt-3 leading-relaxed opacity-80">{c.text}</p>
                  <span className="mt-6 inline-block rounded-full border-2 border-current px-3 py-1 text-[10px] font-extrabold tracking-[0.16em]">
                    0{i + 1} — PICKED
                  </span>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="border-y-2 border-[#0F0F0F] bg-[#0F0F0F] py-16 text-[#FFF8EC] sm:py-24">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 className="font-black-type text-[clamp(2.2rem,6vw,4.4rem)] leading-[0.9]">
                  WHAT WE
                  <br />
                  MAKE<span className="text-[#FFE600]">.</span>
                </h2>
                <p className="max-w-[300px] font-bold leading-relaxed text-white/70">
                  Hover a row — or tap it — to see the hook. The hook is the whole game.
                </p>
              </div>
            </Reveal>
            <div className="mt-10 border-t-2 border-white/20">
              {SERVICES.map((s, i) => {
                const active = activeService === i;
                const Icon = s.icon;
                return (
                  <button
                    key={s.title}
                    type="button"
                    onClick={() => setActiveService(i)}
                    onMouseEnter={() => setActiveService(i)}
                    aria-expanded={active}
                    className={`block w-full border-b-2 border-white/20 text-left transition-colors ${
                      active ? "bg-[#FF3D00]" : "hover:bg-white/5"
                    }`}
                  >
                    <span className="flex items-center justify-between gap-4 px-1 py-5 sm:px-4 sm:py-6">
                      <span className="flex min-w-0 items-center gap-4">
                        <span className="font-black-type text-sm text-[#FFE600]">0{i + 1}</span>
                        <span className="font-black-type text-[clamp(1.3rem,3.4vw,2.4rem)] leading-none [overflow-wrap:anywhere]">
                          {s.title}
                        </span>
                      </span>
                      <span
                        className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-white transition-transform duration-300 ${
                          active ? "rotate-45 bg-[#FFE600] text-black" : ""
                        }`}
                      >
                        <ArrowUpRight className="h-5 w-5" />
                      </span>
                    </span>
                    {active && (
                      <span className="faq-in block">
                        <span className="flex flex-col gap-2 px-1 pb-6 sm:px-4 sm:pl-[68px]">
                          <span className="flex items-center gap-3">
                            <Icon className="h-5 w-5 shrink-0" />
                            <span className="font-black-type text-[15px] [overflow-wrap:anywhere] sm:text-lg">
                              “{s.hook}”
                            </span>
                          </span>
                          <span className="max-w-2xl text-[15px] leading-relaxed text-white/85">{s.desc}</span>
                        </span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how" className="mx-auto max-w-[1360px] px-4 py-16 sm:px-8 sm:py-24">
          <Reveal>
            <h2 className="font-black-type text-[clamp(2.2rem,6vw,4.4rem)] leading-[0.9]">
              SEND. EDIT.
              <br />
              POST &amp; BOOK<span className="text-[#FF3D00]">.</span>
            </h2>
          </Reveal>
          <div className="relative mt-12">
            <div className="absolute left-0 right-0 top-7 h-1.5 rounded-full bg-[#0F0F0F]/10" aria-hidden="true" />
            <Reveal>
              <div className="absolute left-0 top-7 h-1.5 w-full rounded-full bg-[#FF3D00] transition-all duration-1000" aria-hidden="true" />
            </Reveal>
            <div className="relative grid gap-8 sm:grid-cols-3">
              {STEPS.map((s, i) => (
                <Reveal key={s.n} delay={i === 1 ? "reveal-delay-1" : i === 2 ? "reveal-delay-2" : ""}>
                  <article className="rounded-[24px] border-2 border-[#0F0F0F] bg-white p-6 hard-shadow transition-transform hover:-translate-y-2 hover:rotate-[-1deg]">
                    <div className="flex items-center justify-between">
                      <span className="grid h-14 w-14 place-items-center rounded-full border-2 border-[#0F0F0F] bg-[#FFE600]">
                        <s.icon className="h-6 w-6" />
                      </span>
                      <span className="font-black-type text-[#FF3D00]">{s.n}</span>
                    </div>
                    <h3 className="font-black-type mt-5 text-[22px] leading-none">{s.title}</h3>
                    <p className="mt-3 leading-relaxed text-[#0F0F0F]/70">{s.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal>
            <blockquote className="mx-auto mt-16 max-w-3xl text-center">
              <p className="font-black-type text-[clamp(1.5rem,3.6vw,2.6rem)] leading-[1.05]">
                “THE WORK SHOULD LOOK LIKE THE WORK — CLOSE, CLEAN, AND IN ORDER.”
              </p>
              <p className="mt-4 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#0F0F0F]/55">
                Designoo — on filming detailing
              </p>
            </blockquote>
          </Reveal>
        </section>

        {/* PRICING */}
        <section id="pricing" className="mx-auto max-w-[1360px] px-4 pb-16 sm:px-8 sm:pb-24">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-black-type text-[clamp(2.2rem,6vw,4.4rem)] leading-[0.9]">
                PICK YOUR
                <br />
                START<span className="text-[#FF3D00]">.</span>
              </h2>
              <span className="rounded-full border-2 border-[#0F0F0F] bg-[#FFE600] px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.16em]">
                NZD • No contract
              </span>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-6 lg:grid-cols-3 lg:gap-5">
            {[
              {
                name: "Test",
                price: "$99",
                per: "NZD",
                desc: "3 Reels. Try us. Credited if you continue.",
                list: ["3 Reels", "Captions + covers", "1 round of edits"],
                plan: "Test $99",
                cta: "Try 3 Reels for $99",
                dark: false,
                badge: "",
              },
              {
                name: "Batch",
                price: "$399",
                per: "NZD",
                desc: "12 Reels. 7 days, 1 round edits, captions + covers.",
                list: ["12 Reels", "Delivered in 7 days", "Captions + covers + CTA"],
                plan: "Batch $399",
                cta: "Get my batch",
                dark: true,
                badge: "MOST BOOKED",
              },
              {
                name: "Monthly",
                price: "$499",
                per: "NZD / mo",
                desc: "12 Reels / month. No contract. Cancel anytime.",
                list: ["12 Reels / month", "Same 7-day rhythm", "Cancel anytime"],
                plan: "Monthly $499",
                cta: "Go monthly after batch",
                dark: false,
                badge: "",
              },
            ].map((p, i) => (
              <Reveal key={p.name} delay={i === 1 ? "reveal-delay-1" : i === 2 ? "reveal-delay-2" : ""}>
                <article
                  className={`relative flex h-full flex-col rounded-[24px] border-2 border-[#0F0F0F] p-6 transition-transform duration-300 hover:-translate-y-2 hover:rotate-[-1deg] sm:p-7 ${
                    p.dark ? "bg-[#0F0F0F] text-[#FFF8EC] hard-shadow-lg" : "bg-white hard-shadow"
                  }`}
                >
                  {p.badge && (
                    <span className="animate-wiggle absolute -top-4 right-5 -rotate-3 rounded-full border-2 border-[#0F0F0F] bg-[#FFE600] px-3 py-1.5 text-[11px] font-extrabold tracking-[0.14em] text-[#0F0F0F]">
                      {p.badge}
                    </span>
                  )}
                  <p className="eyebrow opacity-60">{p.name}</p>
                  <h3 className="font-black-type mt-4 text-2xl">{p.name}</h3>
                  <p className="mt-3">
                    <span className="font-black-type text-[56px] leading-none">{p.price}</span>{" "}
                    <span className="text-sm font-extrabold opacity-55">{p.per}</span>
                  </p>
                  <p className="mt-4 leading-relaxed opacity-75">{p.desc}</p>
                  <ul className="mt-5 space-y-2 text-sm font-bold opacity-85">
                    {p.list.map((l) => (
                      <li key={l}>— {l}</li>
                    ))}
                  </ul>
                  {form.plan === p.plan && (
                    <p className="mt-4 w-fit rounded-full bg-[#FF3D00] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white">
                      Selected
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => choosePlan(p.plan)}
                    className={`mt-auto pt-7 ${
                      p.dark
                        ? "w-full rounded-full bg-[#FFE600] py-3.5 text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#0F0F0F] hover:bg-[#FF3D00] hover:text-white"
                        : "w-full rounded-full border-2 border-[#0F0F0F] py-3.5 text-[12px] font-extrabold uppercase tracking-[0.14em] hover:bg-[#0F0F0F] hover:text-white"
                    }`}
                  >
                    {p.cta}
                  </button>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* WORK — BLANK */}
        <section id="work" className="mx-auto max-w-[1360px] px-4 pb-16 sm:px-8 sm:pb-24">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-black-type text-[clamp(2.2rem,6vw,4.4rem)] leading-[0.9]">
                YOUR WORK
                <br />
                GOES HERE<span className="text-[#FF3D00]">.</span>
              </h2>
              <span className="rounded-full border-2 border-dashed border-[#0F0F0F] px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.16em]">
                Intentionally blank
              </span>
            </div>
            <p className="mt-4 max-w-xl font-bold leading-relaxed text-[#0F0F0F]/70">
              This space is intentionally blank. Add your own work below.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <article
                key={n}
                aria-label={`Empty portfolio slot ${n}`}
                className="rounded-[20px] border-2 border-dashed border-[#0F0F0F]/40 bg-white/40 p-3"
              >
                <div className="flex aspect-[9/16] w-full flex-col items-center justify-center gap-3 px-5 text-center">
                  <span className="font-black-type text-sm text-[#0F0F0F]/40">0{n}</span>
                  <p className="eyebrow">Your work here</p>
                  <p className="text-[11px] font-extrabold uppercase leading-relaxed tracking-[0.16em] text-[#0F0F0F]/50">
                    Add your own photo / video
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-[1360px] px-4 pb-16 sm:px-8 sm:pb-24">
          <Reveal>
            <h2 className="font-black-type text-[clamp(2.2rem,6vw,4.4rem)] leading-[0.9]">
              QUESTIONS,
              <br />
              ANSWERED<span className="text-[#FF3D00]">.</span>
            </h2>
          </Reveal>
          <div className="mt-10 overflow-hidden rounded-[24px] border-2 border-[#0F0F0F] bg-white hard-shadow">
            {FAQS.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q} className="border-b-2 border-[#0F0F0F]/10 last:border-b-0">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : i)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7"
                  >
                    <span className="flex min-w-0 items-baseline gap-4">
                      <span className="font-black-type text-sm text-[#FF3D00]">0{i + 1}</span>
                      <span className="font-black-type text-lg leading-tight [overflow-wrap:anywhere] sm:text-[22px]">
                        {f.q}
                      </span>
                    </span>
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-[#0F0F0F] transition-transform duration-300 ${
                        open ? "rotate-180 bg-[#FFE600]" : ""
                      }`}
                    >
                      <ChevronDown className="h-5 w-5" />
                    </span>
                  </button>
                  {open && (
                    <div className="faq-in">
                      <p className="max-w-2xl px-5 pb-6 pl-[52px] leading-relaxed text-[#0F0F0F]/70 [overflow-wrap:anywhere] sm:px-7 sm:pl-[60px]">
                        {f.a}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* INQUIRY */}
        <section id="inquiry" className="border-t-2 border-[#0F0F0F] bg-[#FFE600]/40">
          <div className="mx-auto grid max-w-[1360px] gap-10 px-4 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <span className="inline-block -rotate-2 rounded-full border-2 border-[#0F0F0F] bg-[#FF3D00] px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-white">
                Start your batch
              </span>
              <h2 className="font-black-type mt-5 text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.92]">
                TELL US ABOUT YOUR STUDIO.
              </h2>
              <p className="mt-4 max-w-md leading-relaxed text-[#0F0F0F]/70">
                Tell us about your studio and the plan you want. We reply within 24 hours. NZ time.
              </p>
              <div className="mt-7 space-y-2 text-sm font-extrabold">
                <p>— Delivered in 7 days</p>
                <p>— Captions + trending audio included</p>
                <p>— No contract</p>
              </div>
              <div className="mt-7 rounded-[20px] border-2 border-[#0F0F0F] bg-white p-5 hard-shadow-sm">
                <p className="eyebrow text-[#0F0F0F]/55">Cities</p>
                <h3 className="font-black-type mt-3 text-xl leading-snug">
                  NOW TAKING DETAILING STUDIOS IN HAMILTON, CHRISTCHURCH + DUNEDIN
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#0F0F0F]/65">
                  Now taking 3 studios per city for the first batch to keep delivery at 7 days.
                </p>
              </div>
              <div className="mt-4 space-y-2">
                {["Hamilton — Waikato", "Christchurch — Canterbury", "Dunedin — Otago"].map((place, i) => (
                  <div
                    key={place}
                    className="flex items-center gap-4 rounded-full border-2 border-[#0F0F0F] bg-white px-4 py-3"
                  >
                    <span className="font-black-type text-[#FF3D00]">0{i + 1}</span>
                    <span className="font-bold [overflow-wrap:anywhere]">{place}</span>
                    <span className="ml-auto shrink-0 rounded-full bg-[#0F0F0F] px-2 py-1 text-[10px] font-extrabold tracking-[0.12em] text-white">
                      3 SPOTS
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <form
              onSubmit={submitInquiry}
              className="h-fit rounded-[24px] border-2 border-[#0F0F0F] bg-white p-6 hard-shadow sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className={labelCls}>Your name</span>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={inputCls}
                    placeholder="Sam"
                  />
                </label>
                <label className="block">
                  <span className={labelCls}>Instagram handle</span>
                  <input
                    required
                    value={form.instagram}
                    onChange={(e) => setForm({ ...form, instagram: e.target.value })}
                    className={inputCls}
                    placeholder="@yourstudio"
                  />
                </label>
                <label className="block">
                  <span className={labelCls}>City</span>
                  <select
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className={inputCls}
                  >
                    <option>Hamilton</option>
                    <option>Christchurch</option>
                    <option>Dunedin</option>
                    <option>Other</option>
                  </select>
                </label>
                <label className="block">
                  <span className={labelCls}>What you do</span>
                  <select
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className={inputCls}
                  >
                    <option>Ceramic</option>
                    <option>Correction</option>
                    <option>PPF</option>
                    <option>Interior</option>
                  </select>
                </label>
                <label className="block sm:col-span-2">
                  <span className={labelCls}>Plan</span>
                  <select
                    value={form.plan}
                    onChange={(e) => setForm({ ...form, plan: e.target.value })}
                    className={inputCls}
                  >
                    <option>Batch $399</option>
                    <option>Monthly $499</option>
                    <option>Test $99</option>
                  </select>
                </label>
                <label className="block sm:col-span-2">
                  <span className={labelCls}>Message</span>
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
                  className="mt-4 rounded-xl border-2 border-red-700 bg-red-50 px-4 py-3 text-sm font-bold text-red-700"
                  role="alert"
                >
                  {formError}
                </p>
              )}
              {formSent && (
                <div className="mt-4 rounded-xl border-2 border-[#0F0F0F] bg-[#FFE600]/40 px-4 py-3 text-sm" role="status">
                  <p className="font-bold">Opened WhatsApp! We reply within 24 hours, NZ time.</p>
                </div>
              )}
              <button
                type="submit"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#0F0F0F] bg-[#0F0F0F] py-4 text-[12px] font-extrabold uppercase tracking-[0.14em] text-white shadow-[4px_4px_0_#FF3D00] transition-transform hover:-translate-y-0.5 hover:scale-[1.01]"
              >
                Send inquiry <ArrowRight className="h-4 w-4" />
              </button>
              <p className="mt-3 text-center text-xs font-bold text-[#0F0F0F]/50">
                We reply within 24 hours, NZ time. · hello@designoo.xyz
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="overflow-x-clip bg-[#0F0F0F] text-[#FFF8EC]">
        <div className="mx-auto max-w-[1360px] px-4 pb-10 pt-16 sm:px-8 sm:pt-20">
          <Reveal>
            <h2 className="font-black-type text-[clamp(2.6rem,8vw,6.5rem)] leading-[0.88]">
              LET&apos;S MAKE
              <br />
              YOUR SHOP <span className="text-[#FFE600]">FAMOUS</span>
            </h2>
          </Reveal>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#inquiry"
              onClick={() => choosePlan("Test $99")}
              className="animate-bounce-soft inline-flex items-center gap-2 rounded-full bg-[#FF3D00] px-7 py-4 text-[13px] font-extrabold uppercase tracking-[0.12em] text-white shadow-[5px_5px_0_#FFE600] transition-transform hover:scale-105"
            >
              Start $99 Test <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="mailto:hello@designoo.xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-white px-6 py-4 text-[13px] font-extrabold uppercase tracking-[0.12em] [overflow-wrap:anywhere] hover:bg-white hover:text-black"
            >
              hello@designoo.xyz
            </a>
          </div>
          <div className="mt-12 flex flex-wrap items-end justify-between gap-6 border-t border-white/20 pt-8">
            <p className="font-black-type text-[clamp(2.5rem,7vw,5rem)] leading-none">
              DESIGNOO<span className="text-[#FF3D00]">*</span>
            </p>
            <div className="space-y-2 text-sm font-bold">
              <a href="#inquiry" className="block underline underline-offset-4 hover:text-[#FFE600]">
                Instagram DM @designoo.xyz
              </a>
              <p className="text-white/60">Short-form video for NZ detailing.</p>
            </div>
          </div>
          <div className="flex flex-col gap-3 pt-8 text-[11px] font-extrabold uppercase tracking-[0.16em] text-white/55 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Designoo — designoo.xyz</p>
            <p>Bank Transfer · Wise · PayPal</p>
          </div>
          <p className="pt-4 text-xs leading-relaxed text-white/45">
            Replies within 24h, NZ time. Clips via Google Drive / Email.
          </p>
        </div>
        <div className="no-scrollbar overflow-x-auto border-t-2 border-[#FFE600] py-3" aria-hidden="true">
          <div className="animate-marquee-slow flex w-max whitespace-nowrap">
            <span className="font-black-type text-[18px] text-[#FFE600]">
              DETAIL IN MOTION • DESIGNOO • DETAIL IN MOTION • DESIGNOO •&nbsp;
            </span>
            <span className="font-black-type text-[18px] text-[#FFE600]">
              DETAIL IN MOTION • DESIGNOO • DETAIL IN MOTION • DESIGNOO •&nbsp;
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
