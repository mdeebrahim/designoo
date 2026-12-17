"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Calculator,
  Check,
  ChevronDown,
  Clock3,
  Film,
  Layers,
  Menu,
  MessageCircle,
  Play,
  Send,
  Sparkles,
  Star,
  UploadCloud,
  Video,
  Wand2,
  X,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";

const HERO_CARDS = [
  {
    label: "Paint Correction",
    time: "0:15",
    metric: "Swirl Removal",
    hook: "“Watch 4 years of tunnel-wash swirls vanish under the scan light.”",
    structure: "2s 50/50 tape pull → DA rotary close-up → LED reflection reveal → DM CTA",
    image: "/assets/d6d1de76b1c00fb0-image_search_1_car_paint_correction_polishing_detailing_studio.png",
  },
  {
    label: "PPF Install",
    time: "0:18",
    metric: "Stone Chip Shield",
    hook: "“This Porsche bumper will never see a rock chip again.”",
    structure: "Slip spray macro → seamless squeegee pass → tucked edge check → Quote CTA",
    image: "/assets/9765cb0644483049-image_search_3_paint_protection_film_ppf_installation_car.png",
  },
  {
    label: "Ceramic Coating",
    time: "0:12",
    metric: "Hydrophobic Beads",
    hook: "“Watch water run straight off a fresh 5-year ceramic coat.”",
    structure: "High-pressure hose bead test → gloss depth pan → package booking callout",
    image: "/assets/fcfc90a3bad0c859-image_search_0_ceramic_coating_water_beading_black_car_close_up.png",
  },
  {
    label: "Interior Steam",
    time: "0:15",
    metric: "Cabin Reset",
    hook: "“This family SUV took 3 hours — watch the cabin reset in 15 seconds.”",
    structure: "ASMR brush + steam extraction → matte leather wipe → clean reveal",
    image: "/assets/0eaf888cd473cb0b-image_search_2_car_interior_detailing_steam_cleaning.png",
  },
  {
    label: "Mirror Gloss",
    time: "0:11",
    metric: "Showroom Finish",
    hook: "“Uncut reflection walkaround straight out of our coating bay.”",
    structure: "Beat-drop roll-out → fender mirror reflection → handover booking CTA",
    image: "/assets/d6d1de76b1c00fb0-image_search_1_car_paint_correction_polishing_detailing_studio.png",
  },
];

const TRUST_SERVICES = [
  "Done-For-You Editing",
  "Ceramic Coating Reels",
  "Paint Correction Reveals",
  "PPF Wrap Edits",
  "Scheduled Publishing",
  "Interior Steam ASMR",
  "Custom Covers & Hooks",
  "Meta & TikTok Ads",
];

function WhyIllustration({ variant }: { variant: "roi" | "niche" | "bespoke" | "dfy" }) {
  if (variant === "roi") {
    return (
      <svg viewBox="0 0 64 64" className="h-16 w-16" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="whyRoiGrad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF4777" />
            <stop offset="1" stopColor="#AA53FE" />
          </linearGradient>
        </defs>
        <rect x="6" y="6" width="52" height="52" rx="16" fill="url(#whyRoiGrad)" fillOpacity="0.12" />
        <rect x="12" y="12" width="40" height="40" rx="12" fill="#FFFFFF" stroke="#FF4777" strokeOpacity="0.25" />
        <path
          d="M21 38L28 31L33 35L43 24"
          stroke="url(#whyRoiGrad)"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M37 24H43V30" stroke="#FF4777" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="21" cy="38" r="2.5" fill="#AA53FE" />
        <circle cx="43" cy="24" r="2.5" fill="#FF4777" />
      </svg>
    );
  }
  if (variant === "niche") {
    return (
      <svg viewBox="0 0 64 64" className="h-16 w-16" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="whyNicheGrad" x1="10" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF7C53" />
            <stop offset="1" stopColor="#FF4777" />
          </linearGradient>
        </defs>
        <rect x="6" y="6" width="52" height="52" rx="16" fill="url(#whyNicheGrad)" fillOpacity="0.12" />
        <rect x="12" y="12" width="40" height="40" rx="12" fill="#FFFFFF" stroke="#FF4777" strokeOpacity="0.25" />
        <path
          d="M32 19L43 23.5V31.5C43 38.5 38.2 43.8 32 45.5C25.8 43.8 21 38.5 21 31.5V23.5L32 19Z"
          fill="url(#whyNicheGrad)"
          fillOpacity="0.16"
          stroke="url(#whyNicheGrad)"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M27.5 32L30.8 35.2L37 28.8" stroke="#111114" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (variant === "bespoke") {
    return (
      <svg viewBox="0 0 64 64" className="h-16 w-16" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="whyCutGrad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
            <stop stopColor="#AA53FE" />
            <stop offset="1" stopColor="#FF4777" />
          </linearGradient>
        </defs>
        <rect x="6" y="6" width="52" height="52" rx="16" fill="url(#whyCutGrad)" fillOpacity="0.12" />
        <rect x="12" y="12" width="40" height="40" rx="12" fill="#FFFFFF" stroke="#AA53FE" strokeOpacity="0.25" />
        <rect x="20" y="21" width="24" height="17" rx="4" fill="url(#whyCutGrad)" fillOpacity="0.15" stroke="url(#whyCutGrad)" strokeWidth="2.2" />
        <path d="M29.5 26.2L36 29.5L29.5 32.8V26.2Z" fill="#FF4777" />
        <path d="M21 43H43" stroke="#111114" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="34" cy="43" r="2.5" fill="#FF4777" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="whySpeedGrad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF4777" />
          <stop offset="1" stopColor="#FF7C53" />
        </linearGradient>
      </defs>
      <rect x="6" y="6" width="52" height="52" rx="16" fill="url(#whySpeedGrad)" fillOpacity="0.12" />
      <rect x="12" y="12" width="40" height="40" rx="12" fill="#FFFFFF" stroke="#FF4777" strokeOpacity="0.25" />
      <circle cx="32" cy="32" r="11" fill="url(#whySpeedGrad)" fillOpacity="0.14" stroke="url(#whySpeedGrad)" strokeWidth="2.4" />
      <path d="M32 26V32.5L36.5 35" stroke="#111114" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="43" cy="21" r="3" fill="#FF4777" />
    </svg>
  );
}

const WHY_CHOOSE: {
  num: string;
  tag: string;
  title: string;
  desc: string;
  variant: "roi" | "niche" | "bespoke" | "dfy";
}[] = [
  {
    num: "01",
    tag: "BOOKING ROI",
    title: "Conversion-First Edits",
    desc: "We don't just slap filters on raw video. Every hook, sound cue, and reveal is engineered to pull ceramic and PPF quote DMs.",
    variant: "roi",
  },
  {
    num: "02",
    tag: "AUTO SPECIALISTS",
    title: "100% Detailing Fluency",
    desc: "We know 2-stage paint correction, SiO₂ flash times, tucked PPF edges, and steam extraction—zero hand-holding required.",
    variant: "niche",
  },
  {
    num: "03",
    tag: "HANDS-OFF DFY",
    title: "Done-For-You Publishing",
    desc: "From scripting hooks and custom covers to writing captions and scheduling posts—you stay in the bay while your feed grows.",
    variant: "bespoke",
  },
  {
    num: "04",
    tag: "24H FIRST EDIT",
    title: "Built For Busy Shops",
    desc: "Drop raw smartphone clips in WhatsApp or Drive in 5 minutes a week. First Reel ready in 24 hours—zero long-term contracts.",
    variant: "dfy",
  },
];

type VideoFormat = {
  title: string;
  desc: string;
  tag: string;
  hook: string;
  sequence: string;
  goal: string;
  image: string;
};

const VIDEO_TYPES: VideoFormat[] = [
  {
    title: "Ceramic Water-Beading Reels",
    desc: "Macro hydrophobic close-ups paired with retention hooks that convince daily drivers and enthusiasts to book coating packages.",
    tag: "4 Reels / Batch",
    hook: "“Watch why ceramic-coated paint practically washes itself.”",
    sequence: "0–2s: High-pressure bead macro → 2–8s: Paint gloss walkaround → 8–12s: DM quote callout",
    goal: "Drives $800–$1,500 Ceramic Coating Inquiries",
    image: "/assets/fcfc90a3bad0c859-image_search_0_ceramic_coating_water_beading_black_car_close_up.png",
  },
  {
    title: "50/50 Paint Correction Reveals",
    desc: "Satisfying tape-line swirl comparisons under studio inspection lights that visually prove why pro machine polishing is worth paying for.",
    tag: "3 Reels / Batch",
    hook: "“Think automatic car washes don't hurt your paint? Look closely.”",
    sequence: "0–3s: Scangrip swirl reveal → 3–10s: Rotary cutting & jeweling → 10–15s: Mirror peel",
    goal: "Books Multi-Stage Paint Correction Bays",
    image: "/assets/d6d1de76b1c00fb0-image_search_1_car_paint_correction_polishing_detailing_studio.png",
  },
  {
    title: "PPF Installation Showcases",
    desc: "Crisp slip-solution squeegee passes and edge-tuck details engineered to attract new-car buyers and exotic owners.",
    tag: "2 Reels / Batch",
    hook: "“First stop straight from the dealership: full-front PPF protection.”",
    sequence: "0–3s: Film stretch over hood → 3–12s: Squeegee & razorless tuck → 12–18s: Invisible finish",
    goal: "Attracts $1,800+ Front & Track PPF Buyers",
    image: "/assets/9765cb0644483049-image_search_3_paint_protection_film_ppf_installation_car.png",
  },
  {
    title: "Interior Steam Transformations",
    desc: "High-retention before-and-after extraction cuts that consistently pull organic views and keep your mid-week schedule booked.",
    tag: "3 Reels / Batch",
    hook: "“3 kids, 2 dogs, and 4 years of coffee spills—fixed in one afternoon.”",
    sequence: "0–2s: Stained seat close-up → 2–10s: ASMR steam extractor pass → 10–15s: OEM matte finish",
    goal: "Drives High-Volume Organic Local Reach",
    image: "/assets/0eaf888cd473cb0b-image_search_2_car_interior_detailing_steam_cleaning.png",
  },
  {
    title: "Paid Social Ad Creatives",
    desc: "Sub-20-second Meta, Instagram, and TikTok ad hooks structured with clear problem-proof-CTA pacing to lower your cost per quote.",
    tag: "Ad-Ready 9:16",
    hook: "“Picked up a new car this month? Protect the clearcoat before rock chips start.”",
    sequence: "0–3s: Target car callout → 3–13s: Fast bay proof montage → 13–18s: Free Quote button CTA",
    goal: "Lowers Cost Per Lead on Meta & TikTok Ads",
    image: "/assets/d6d1de76b1c00fb0-image_search_1_car_paint_correction_polishing_detailing_studio.png",
  },
  {
    title: "Showroom Reveal & Handover",
    desc: "Dramatic final walkarounds that showcase reflection depth and build instant buyer trust for premium protection packages.",
    tag: "Trust Builder",
    hook: "“Why this 5-year ceramic package comes out deeper than factory paint.”",
    sequence: "0–3s: Bay doors opening → 3–9s: Slow-pan fender depth → 9–12s: Key handover & warranty note",
    goal: "Builds Authority & Closes High-Ticket Leads",
    image: "/assets/fcfc90a3bad0c859-image_search_0_ceramic_coating_water_beading_black_car_close_up.png",
  },
];

const SPECIALTIES = [
  {
    title: "Ceramic Coatings & Sealants",
    desc: "Car owners don't buy 'SiO₂ chemistry'—they buy deep wet gloss and effortless washing. We cut your beading tests, infrared curing clips, and gloss meter checks into tight visual stories and publish them for consistent coating leads.",
    bullets: ["Hydrophobic water-sheet hooks", "Maintenance vs. 5-year education", "Done-for-you captions & CTA"],
    primaryImage: "/assets/fcfc90a3bad0c859-image_search_0_ceramic_coating_water_beading_black_car_close_up.png",
    topImage: "/assets/d6d1de76b1c00fb0-image_search_1_car_paint_correction_polishing_detailing_studio.png",
    bottomImage: "/assets/9765cb0644483049-image_search_3_paint_protection_film_ppf_installation_car.png",
  },
  {
    title: "Paint Correction & Swirl Removal",
    desc: "Scratches and hologram damage sell your service the moment viewers see the contrast. We pace your compounding and jeweling passes with crisp LED inspection reveals so car owners immediately trust your craftsmanship.",
    bullets: ["50/50 tape reveal pacing", "Rotary & DA pass cuts", "Clearcoat gloss comparisons"],
    primaryImage: "/assets/d6d1de76b1c00fb0-image_search_1_car_paint_correction_polishing_detailing_studio.png",
    topImage: "/assets/fcfc90a3bad0c859-image_search_0_ceramic_coating_water_beading_black_car_close_up.png",
    bottomImage: "/assets/0eaf888cd473cb0b-image_search_2_car_interior_detailing_steam_cleaning.png",
  },
  {
    title: "Paint Protection Film (PPF)",
    desc: "PPF is a high-ticket decision. Our edits highlight seamless film tensioning, tucked edges, and rock-chip protection clarity—giving dealership buyers and performance owners the confidence to lock in full-front or full-body wraps.",
    bullets: ["Blade-free tuck highlights", "Self-healing heat demos", "Matte vs. gloss conversions"],
    primaryImage: "/assets/9765cb0644483049-image_search_3_paint_protection_film_ppf_installation_car.png",
    topImage: "/assets/d6d1de76b1c00fb0-image_search_1_car_paint_correction_polishing_detailing_studio.png",
    bottomImage: "/assets/fcfc90a3bad0c859-image_search_0_ceramic_coating_water_beading_black_car_close_up.png",
  },
  {
    title: "Interior Restoration & Steam",
    desc: "Satisfying foam agitation, stain extraction, and matte leather conditioning naturally trigger saves and shares. We turn messy seat rescues into fast-paced organic reach engines that feed your shop's booking pipeline.",
    bullets: ["ASMR brush & steam audio", "Before / after split frames", "Family & daily driver hooks"],
    primaryImage: "/assets/0eaf888cd473cb0b-image_search_2_car_interior_detailing_steam_cleaning.png",
    topImage: "/assets/9765cb0644483049-image_search_3_paint_protection_film_ppf_installation_car.png",
    bottomImage: "/assets/d6d1de76b1c00fb0-image_search_1_car_paint_correction_polishing_detailing_studio.png",
  },
];

const WORKFLOW_TABS: Record<
  string,
  { step: string; title: string; desc: string; icon: "upload" | "wand" | "film" | "layers" | "send" }[]
> = {
  "Done-For-You Monthly": [
    { step: "01", title: "1-Hour Shot Guide", desc: "Get a simple filming checklist tailored to cars rolling into your bays this week.", icon: "upload" },
    { step: "02", title: "Drop Raw Clips", desc: "Send 10–15 casual smartphone clips via Google Drive or WhatsApp—zero editing by you.", icon: "wand" },
    { step: "03", title: "Pro Edit & Color", desc: "Retention hooks, paint-pop color grading, sound design, and dynamic captions.", icon: "film" },
    { step: "04", title: "Covers & Copy", desc: "Bespoke cover frames, SEO captions, hashtags, and quote CTA optimization.", icon: "layers" },
    { step: "05", title: "Scheduled & Posted", desc: "We schedule and publish across IG Reels, TikTok & FB via secure partner access.", icon: "send" },
  ],
  "12-Reel Batch": [
    { step: "01", title: "Send Bay Clips", desc: "Drop 10–15 raw clips from your shop into a shared Drive folder or WhatsApp.", icon: "upload" },
    { step: "02", title: "Hook & Sequence", desc: "We script retention-tested openers across Ceramic, PPF, Correction, and Interior.", icon: "wand" },
    { step: "03", title: "Pro Edit & Grade", desc: "Beat-synced cuts, metallic paint pop, speed ramps, and tactile detailing audio.", icon: "film" },
    { step: "04", title: "1 Revision Round", desc: "Quick tweaks on pacing, overlay wording, or clip choices until every frame pops.", icon: "layers" },
    { step: "05", title: "Published or Ready", desc: "We schedule them for you via Meta/TikTok access or deliver ready-to-post files.", icon: "send" },
  ],
  "Paid Ad Creatives": [
    { step: "01", title: "Offer Brief", desc: "Pick your highest-margin package—ceramic coating, PPF, or 2-stage correction.", icon: "upload" },
    { step: "02", title: "3-Hook Variants", desc: "We cut 3 distinct scroll-stoppers so you can test what pulls the cheapest leads.", icon: "wand" },
    { step: "03", title: "Proof Assembly", desc: "Visual proof stacking beading tests, LED swirl reveals, and shop trust shots.", icon: "film" },
    { step: "04", title: "Booking CTA", desc: "Clean on-screen offer callouts built for Instagram DM and WhatsApp lead forms.", icon: "layers" },
    { step: "05", title: "Ad-Ready 9:16", desc: "Delivered ready to launch in Meta Ads Manager or TikTok Spark Ads.", icon: "send" },
  ],
};

function WorkflowStepIcon({ kind }: { kind: "upload" | "wand" | "film" | "layers" | "send" }) {
  const cls = "h-5 w-5 text-white";
  if (kind === "upload") return <UploadCloud className={cls} />;
  if (kind === "wand") return <Wand2 className={cls} />;
  if (kind === "film") return <Film className={cls} />;
  if (kind === "layers") return <Layers className={cls} />;
  return <Send className={cls} />;
}

const ROI_PACKAGES = [
  { id: "correction", label: "Paint Correction", ticket: 750 },
  { id: "ceramic", label: "Ceramic Coating", ticket: 1200 },
  { id: "ppf", label: "Front / Full PPF", ticket: 2200 },
];

const FAQS = [
  {
    q: "How does 'Done-For-You' work without disrupting our detailing bays?",
    a: "You spend ~5 minutes a week capturing quick vertical clips on any phone while working on cars, then drop them in your shared folder or WhatsApp. We handle scripting, editing, captions, covers, and scheduled publishing.",
  },
  {
    q: "How do you post for us without needing my personal password?",
    a: "We use Meta Business Suite / Partner Access (or official scheduling tools) so you grant publishing permission cleanly without ever handing over your personal login credentials. Prefer to post yourself? We can also hand over the ready-to-post queue.",
  },
  {
    q: "Do I need a professional camera or lighting rig?",
    a: "No. Modern smartphones filmed under your regular bay scan lights work great for hydrophobic beading, polishing passes, steam extraction, and final reflections.",
  },
  {
    q: "What if I don't have clips filmed yet?",
    a: "Right after onboarding, we send you a concise 1-hour detailing shot list so anyone in your shop can capture 10–15 high-converting clips during normal jobs.",
  },
  {
    q: "How fast do we see our first edited Reel?",
    a: "Your first edited Reel arrives within 24 hours so you can approve the pacing, font style, and color look before we roll out the rest of your batch.",
  },
  {
    q: "Do you work with detailing shops in any country?",
    a: "Yes. We partner with independent bays and multi-bay detailing studios worldwide—everything is tailored to your brand name, currency/packages, and target car owners.",
  },
  {
    q: "Are revisions included if we want a caption or clip adjusted?",
    a: "Yes. Every batch and monthly plan includes dedicated revisions so hooks, technical detailing terms, and clip choices match your exact shop standards.",
  },
  {
    q: "How do payments and contracts work?",
    a: "Upfront via Bank Transfer, Wise, or PayPal. Zero long-term lock-in contracts—start with a $99 test or $399 batch and cancel monthly anytime.",
  },
];

type Inquiry = {
  name: string;
  studio: string;
  city: string;
  instagram: string;
  service: string;
  plan: string;
  message: string;
};

export function DesignooAgencyHome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeWorkflow, setActiveWorkflow] = useState<string>("Done-For-You Monthly");
  const [showAllSpecialties, setShowAllSpecialties] = useState(false);
  const [selectedHeroIdx, setSelectedHeroIdx] = useState<number>(2);
  const [modalFormat, setModalFormat] = useState<VideoFormat | null>(null);
  const [selectedRoiId, setSelectedRoiId] = useState<string>("ceramic");
  const [extraJobsPerMonth, setExtraJobsPerMonth] = useState<number>(2);
  const [quickWaMsg, setQuickWaMsg] = useState("");
  const [form, setForm] = useState<Inquiry>({
    name: "",
    studio: "",
    city: "",
    instagram: "",
    service: "Ceramic Coating",
    plan: "Batch $399",
    message: "",
  });
  const [formSent, setFormSent] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  function goTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  }

  function choosePlan(plan: string, note?: string) {
    setForm((f) => ({
      ...f,
      plan,
      message: note ?? f.message,
    }));
    setModalFormat(null);
    goTo("inquiry");
  }

  function sendQuickWhatsApp(e: React.FormEvent) {
    e.preventDefault();
    const text =
      quickWaMsg.trim() ||
      "Hi Designoo! I run a car detailing studio and want your Done-For-You Reels + social management.";
    window.open(buildWhatsAppUrl(text), "_blank", "noopener,noreferrer");
  }

  function submitInquiry(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    setFormSent(false);
    if (!form.name.trim() || !form.instagram.trim()) {
      setFormError("Please add your name and Instagram handle.");
      return;
    }

    const msg = `Hi Designoo! I'd like to get started with Done-For-You car detailing Reels.\n\n• Name: ${form.name.trim()}${
      form.studio.trim() ? `\n• Studio: ${form.studio.trim()}` : ""
    }${form.city.trim() ? `\n• City: ${form.city.trim()}` : ""}\n• Instagram: ${form.instagram.trim()}\n• Focus: ${form.service}\n• Plan: ${form.plan}${
      form.message.trim() ? `\n• Notes: ${form.message.trim()}` : ""
    }`;

    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
    setFormSent(true);
    setForm({
      name: "",
      studio: "",
      city: "",
      instagram: "",
      service: "Ceramic Coating",
      plan: "Batch $399",
      message: "",
    });
  }

  const visibleSpecialties = showAllSpecialties ? SPECIALTIES : SPECIALTIES.slice(0, 3);
  const workflowSteps = WORKFLOW_TABS[activeWorkflow];
  const activeCard = HERO_CARDS[selectedHeroIdx];
  const activeRoiPkg = ROI_PACKAGES.find((p) => p.id === selectedRoiId) ?? ROI_PACKAGES[1];
  const projectedRevenue = activeRoiPkg.ticket * extraJobsPerMonth;
  const roiMultiple = (projectedRevenue / 499).toFixed(1);

  const inputCls =
    "w-full rounded-2xl border border-[#DDD] bg-white px-4 py-3.5 text-[15px] font-normal text-black outline-none placeholder:text-[#898989] focus:border-[#FF4777] focus:ring-2 focus:ring-[#FF4777]/15";
  const selectCls = `${inputCls}`;

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F9F7F7] text-black">
      {/* STICKY FROSTED GLASS HEADER */}
      <header className="sticky top-0 z-50 border-b border-black/5 bg-white/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <a href="#top" className="block shrink-0" aria-label="Designoo Home">
            <img
              src="/designoo-logo.png"
              alt="Designoo"
              style={{
                height: "42px",
                width: "145px",
                objectFit: "cover",
                objectPosition: "center",
                display: "block",
                filter: "brightness(0)",
              }}
            />
          </a>

          <nav className="hidden items-center gap-8 text-[15px] font-normal text-black/85 lg:flex">
            <a href="#formats" className="transition-colors hover:text-[#FF4777]">
              Formats
            </a>
            <a href="#why" className="inline-flex items-center gap-1.5 transition-colors hover:text-[#FF4777]">
              Done-For-You <span className="h-1.5 w-1.5 rounded-full bg-[#FF4777]" />
            </a>
            <a href="#workflow" className="transition-colors hover:text-[#FF4777]">
              Workflow
            </a>
            <a href="#pricing" className="transition-colors hover:text-[#FF4777]">
              Pricing
            </a>
            <a href="#faq" className="transition-colors hover:text-[#FF4777]">
              FAQs
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="#inquiry"
              className="hidden rounded-full border-2 border-black px-6 py-2.5 text-sm font-medium text-black transition-all hover:bg-black hover:text-white sm:inline-flex"
            >
              Start a Batch
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="grid h-10 w-10 place-items-center rounded-full border border-black/15 bg-white text-black lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-black/10 bg-white/95 px-4 py-4 backdrop-blur-xl lg:hidden">
            <div className="flex flex-col gap-1 text-[15px] font-normal">
              <button
                type="button"
                onClick={() => goTo("formats")}
                className="rounded-xl px-3 py-3 text-left hover:bg-black/5"
              >
                Formats
              </button>
              <button
                type="button"
                onClick={() => goTo("why")}
                className="rounded-xl px-3 py-3 text-left hover:bg-black/5"
              >
                Done-For-You
              </button>
              <button
                type="button"
                onClick={() => goTo("workflow")}
                className="rounded-xl px-3 py-3 text-left hover:bg-black/5"
              >
                Workflow
              </button>
              <button
                type="button"
                onClick={() => goTo("pricing")}
                className="rounded-xl px-3 py-3 text-left hover:bg-black/5"
              >
                Pricing
              </button>
              <button
                type="button"
                onClick={() => goTo("faq")}
                className="rounded-xl px-3 py-3 text-left hover:bg-black/5"
              >
                FAQs
              </button>
              <button
                type="button"
                onClick={() => goTo("inquiry")}
                className="mt-2 rounded-full bg-black px-5 py-3.5 text-center font-medium text-white"
              >
                Start a Batch — $399
              </button>
            </div>
          </nav>
        )}
      </header>

      <main id="top">
        {/* HERO SECTION — BURNWE WHITE-PEACH-PINK VERTICAL GRADIENT */}
        <section className="burnwe-hero-gradient relative overflow-hidden pt-12 sm:pt-16">
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-4 py-1.5 text-xs font-medium text-black shadow-sm backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-[#FF4777]" />
              Done-For-You Video Agency For Car Detailing Studios
            </div>

            <h1 className="mx-auto mt-6 max-w-4xl text-[clamp(2.2rem,5.5vw,3.85rem)] font-normal leading-[1.12] tracking-[-0.02em] text-black">
              Done-For-You Video Marketing For{" "}
              <span className="font-semibold">Car Detailing Studios</span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-[17px] font-light leading-[1.6] text-[#27272A] sm:text-lg">
              You focus on detailing cars. Send us raw smartphone bay clips and we handle everything—hooks, editing, covers, captions, and scheduled posting to bring in ceramic, correction, and PPF bookings.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#inquiry"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-black px-8 py-4 text-[15px] font-medium text-white transition-all hover:bg-black/85 sm:w-auto"
              >
                Start Batch — $399 <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => goTo("formats")}
                className="inline-flex items-center gap-3 text-[15px] font-medium text-black transition-opacity hover:opacity-75"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full border-2 border-black bg-white/40 backdrop-blur-sm">
                  <Play className="ml-0.5 h-4 w-4 fill-black text-black" />
                </span>
                See Reel Formats
              </button>
            </div>

            <p className="mt-5 text-xs font-normal text-black/75 [overflow-wrap:anywhere]">
              Done-For-You Editing + Publishing · First Reel in 24 hours · No Long-Term Contracts
            </p>
          </div>

          {/* STAGGERED INTERACTIVE OVERLAPPING VIDEO CARD SHOWCASE */}
          <div className="mx-auto mt-10 max-w-6xl px-4 pb-8 sm:mt-14 sm:px-6 sm:pb-12">
            <div className="no-scrollbar flex snap-x snap-mandatory items-end gap-3 overflow-x-auto px-2 pb-4 pt-4 sm:justify-center sm:gap-0">
              {HERO_CARDS.map((card, idx) => {
                const isSelected = idx === selectedHeroIdx;
                const isNear = Math.abs(idx - selectedHeroIdx) === 1;
                return (
                  <button
                    type="button"
                    key={card.label}
                    onClick={() => setSelectedHeroIdx(idx)}
                    className={`group relative w-[165px] shrink-0 snap-center overflow-hidden rounded-[22px] border text-left shadow-2xl transition-all duration-300 sm:w-[205px] ${
                      isSelected
                        ? "z-30 aspect-[9/15] border-[#FF4777] ring-4 ring-white/40 sm:mx-[-14px]"
                        : isNear
                        ? "z-20 aspect-[9/14] border-white/40 opacity-95 hover:-translate-y-1 sm:mx-[-10px] sm:translate-y-4"
                        : "z-10 aspect-[9/13] border-white/30 opacity-85 hover:-translate-y-1 sm:translate-y-8"
                    }`}
                  >
                    <img
                      src={card.image}
                      alt={card.label}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/25 to-black/35"
                      aria-hidden="true"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur">
                      9:16
                    </span>
                    <span className="absolute right-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
                      {card.time}
                    </span>
                    <div className="absolute inset-0 grid place-items-center">
                      <span
                        className={`grid place-items-center rounded-full transition-transform duration-300 group-hover:scale-110 ${
                          isSelected
                            ? "burnwe-pink-shadow h-12 w-12 bg-[#FF4777] text-white"
                            : "h-10 w-10 bg-white/95 text-black"
                        }`}
                      >
                        <Play className="ml-0.5 h-4 w-4 fill-current" />
                      </span>
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-3.5 text-white">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-white/75">
                        {card.metric}
                      </p>
                      <p className="text-sm font-semibold">{card.label}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Interactive Reel Script Pill */}
            <div className="mx-auto mt-2 flex max-w-3xl flex-col items-start justify-between gap-3 rounded-2xl border border-black/10 bg-white/85 px-5 py-3.5 text-left shadow-lg backdrop-blur-md sm:flex-row sm:items-center">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#FF4777]">
                  Selected Format · {activeCard.label} ({activeCard.time})
                </p>
                <p className="mt-0.5 text-sm font-medium text-black">{activeCard.hook}</p>
                <p className="mt-0.5 text-xs font-light text-[#40434B]">{activeCard.structure}</p>
              </div>
              <button
                type="button"
                onClick={() => choosePlan("Batch $399", `Interested in ${activeCard.label} Reel formats`)}
                className="shrink-0 rounded-full bg-black px-4 py-2 text-xs font-medium text-white transition-opacity hover:opacity-85"
              >
                Use This Format →
              </button>
            </div>
          </div>
        </section>

        {/* TRUST / DETAILING SPECIALTY MARQUEE */}
        <section className="border-b border-black/5 bg-white py-12">
          <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
            <p className="text-sm font-normal text-[#40434B]">
              Full Done-For-You Social Media &amp; Video Production For Detailing Bays Worldwide
            </p>
            <div className="burnwe-marquee-mask mt-6 overflow-hidden py-2">
              <div className="animate-burnwe-marquee items-center gap-4">
                {[...TRUST_SERVICES, ...TRUST_SERVICES].map((item, i) => (
                  <span
                    key={`${item}-${i}`}
                    className="inline-flex shrink-0 items-center gap-2 rounded-full border border-black/10 bg-[#F9F7F7] px-4 py-2 text-sm font-medium text-black/85"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF4777]" />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-col items-center justify-center gap-2">
              <div className="flex items-center gap-1" aria-label="5 star rating">
                {[0, 1, 2, 3, 4].map((s) => (
                  <Star key={s} className="h-5 w-5 fill-[#FF4777] text-[#FF4777]" />
                ))}
              </div>
              <p className="text-sm font-medium text-black">
                Done-For-You Editing, Captions, Covers &amp; Scheduled Posting
              </p>
            </div>
          </div>
        </section>

        {/* WHY CHOOSE DESIGNOO? — RICH FROSTED GLASS + LAYERED SVG ARTWORK OVER AMBIENT GLOW */}
        <section id="why" className="burnwe-ambient-wash relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF4777]/20 bg-white/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#FF4777] backdrop-blur">
              Done-For-You Agency
            </span>
            <h2 className="mt-4 text-[clamp(2rem,4.5vw,2.875rem)] font-normal leading-tight text-black">
              Why Choose Designoo?
            </h2>
            <p className="mt-4 text-[17px] font-light leading-relaxed text-[#40434B]">
              You run the polishers and coat the paint—we handle the entire video &amp; social media pipeline from raw clips to posted Reels.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE.map((item) => (
              <article
                key={item.title}
                className="burnwe-glass-card group relative flex flex-col overflow-hidden rounded-[24px] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
              >
                <div className="flex items-start justify-between gap-3">
                  <WhyIllustration variant={item.variant} />
                  <span className="rounded-full border border-black/10 bg-white/90 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#40434B]">
                    {item.num} · {item.tag}
                  </span>
                </div>
                <h3 className="mt-6 text-[20px] font-bold leading-snug text-black">{item.title}</h3>
                <p className="mt-3 text-[15px] font-light leading-relaxed text-[#40434B]">{item.desc}</p>
                <div className="mt-auto pt-6" aria-hidden="true">
                  <div className="h-[3px] w-10 rounded-full bg-gradient-to-r from-[#AA53FE] via-[#FF4777] to-[#FF7C53] opacity-50 transition-all duration-300 group-hover:w-full group-hover:opacity-100" />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* DONE-FOR-YOU SPLIT BANNER: 5 MINS FROM YOU vs EVERYTHING HANDLED BY US */}
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24">
          <div className="relative overflow-hidden rounded-[26px] bg-[#0D0E11] px-6 py-12 text-white shadow-2xl sm:px-12 sm:py-16">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-gradient-to-br from-[#AA53FE]/30 via-[#FF4777]/30 to-[#FF7C53]/20 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative grid items-center gap-8 lg:grid-cols-2">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#AA53FE] via-[#FF4777] to-[#FF7C53] px-4 py-1.5 text-xs font-semibold text-white">
                  100% Done-For-You Detailing Engine
                </span>
                <h3 className="mt-5 text-[clamp(1.75rem,3.5vw,2.35rem)] font-semibold leading-tight">
                  5 Minutes From Your Bay. Everything Else Handled By Us.
                </h3>
                <p className="mt-4 text-[16px] font-light leading-relaxed text-white/75">
                  Detailing owners shouldn’t stay up late editing videos or figuring out captions. Drop raw clips from your phone—we turn them into a full month of booked-bay content and publish on schedule.
                </p>
                <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/60">
                    Your Only Job (5 Mins / Week)
                  </p>
                  <p className="mt-1.5 text-sm font-normal text-white">
                    Shoot 10–15 raw clips on your phone between jobs → Drop them in WhatsApp or Google Drive.
                  </p>
                </div>
              </div>

              <div className="rounded-[22px] border border-white/15 bg-white/[0.06] p-6 backdrop-blur sm:p-7">
                <div className="flex items-center justify-between text-xs text-white/70">
                  <span>HANDLED DONE-FOR-YOU BY DESIGNOO</span>
                  <span className="font-semibold text-[#FF4777]">FIRST EDIT IN 24H</span>
                </div>
                <ul className="mt-5 space-y-3 text-sm font-light text-white/95">
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#FF4777]" /> Hook Scripting &amp; Story Pacing
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#FF4777]" /> Pro 9:16 Editing, Paint-Pop Color &amp; Audio
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#FF4777]" /> Custom Reel Covers, Dynamic Captions &amp; Tags
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#FF4777]" /> Scheduled Publishing via Secure Partner Access
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#FF4777]" /> Dedicated Revision Round Included
                  </li>
                </ul>
                <button
                  type="button"
                  onClick={() => goTo("pricing")}
                  className="mt-6 w-full rounded-full bg-white py-3.5 text-sm font-medium text-black transition-opacity hover:opacity-90"
                >
                  See Done-For-You Plans
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* VIDEOS THAT DRIVE RESULTS (3x2 CLICKABLE FORMAT CARDS -> OPENS PREVIEW MODAL) */}
        <section id="formats" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-[clamp(2rem,4.5vw,2.875rem)] font-normal leading-tight text-black">
              Videos That Drive Bookings
            </h2>
            <p className="mt-4 text-[17px] font-light leading-relaxed text-[#40434B]">
              Click any format below to preview the exact hook script, shot breakdown, and booking goal we produce for your shop.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {VIDEO_TYPES.map((card) => (
              <article
                key={card.title}
                onClick={() => setModalFormat(card)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setModalFormat(card);
                  }
                }}
                className="group cursor-pointer overflow-hidden rounded-[22px] border border-[#E5E5E5] bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF4777]/40 hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-[16px] bg-[#0D0E11]">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/15"
                    aria-hidden="true"
                  />
                  <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-black shadow-sm">
                    {card.tag}
                  </span>
                  <span className="burnwe-pink-shadow absolute bottom-3 left-3 grid h-11 w-11 place-items-center rounded-full bg-white text-black transition-all duration-300 group-hover:scale-110 group-hover:bg-[#FF4777] group-hover:text-white">
                    <Play className="ml-0.5 h-4 w-4 fill-current" />
                  </span>
                </div>
                <div className="px-2 pb-2 pt-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[20px] font-bold leading-snug text-black">{card.title}</h3>
                  </div>
                  <p className="mt-2.5 text-[15px] font-light leading-relaxed text-[#40434B]">{card.desc}</p>
                  <p className="mt-3 text-xs font-semibold text-[#FF4777]">Preview Hook Breakdown →</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* DARK RESULTS / NUMBERS BAND */}
        <section className="bg-[#0D0E12] py-16 text-white sm:py-20">
          <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
            <h2 className="text-[clamp(1.85rem,4vw,2.75rem)] font-normal">
              Built for Detailing Results
            </h2>
            <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="burnwe-stat-gradient text-5xl font-extralight tracking-tight sm:text-6xl">
                  12
                </p>
                <p className="mt-3 text-[16px] font-light text-white/80">
                  Finished vertical Reels per batch
                </p>
              </div>
              <div>
                <p className="burnwe-stat-gradient text-5xl font-extralight tracking-tight sm:text-6xl">
                  24h
                </p>
                <p className="mt-3 text-[16px] font-light text-white/80">
                  First Reel edited &amp; ready to review
                </p>
              </div>
              <div>
                <p className="burnwe-coral-gradient text-5xl font-extralight tracking-tight sm:text-6xl">
                  5m
                </p>
                <p className="mt-3 text-[16px] font-light text-white/80">
                  Your weekly time to drop raw clips
                </p>
              </div>
              <div>
                <p className="burnwe-coral-gradient text-5xl font-extralight tracking-tight sm:text-6xl">
                  100%
                </p>
                <p className="mt-3 text-[16px] font-light text-white/80">
                  Done-for-you editing &amp; scheduling
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* DETAILING SPECIALTIES — ALTERNATING 50/50 MEDIA COLLAGE + TEXT PANEL */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-[clamp(2rem,4.5vw,2.875rem)] font-normal leading-tight text-black">
              Video Expertise Across Every Detailing Service
            </h2>
            <p className="mt-4 text-[17px] font-light leading-relaxed text-[#40434B]">
              Whether you specialize in exotic paint protection or high-volume ceramic shops, we frame your craftsmanship so car owners immediately understand the value.
            </p>
          </div>

          <div className="mt-12 space-y-8">
            {visibleSpecialties.map((spec, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <div key={spec.title} className="grid items-stretch gap-6 lg:grid-cols-2">
                  {/* 3-Tile Media Collage */}
                  <div className={`grid grid-cols-2 gap-3 ${reversed ? "lg:order-2" : "lg:order-1"}`}>
                    <div className="overflow-hidden rounded-[20px] border border-black/5 bg-[#0D0E11]">
                      <img
                        src={spec.primaryImage}
                        alt={spec.title}
                        className="h-full min-h-[260px] w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                    <div className="grid grid-rows-2 gap-3">
                      <div className="overflow-hidden rounded-[20px] border border-black/5 bg-[#0D0E11]">
                        <img
                          src={spec.topImage}
                          alt={`${spec.title} detail`}
                          className="h-full min-h-[125px] w-full object-cover transition-transform duration-500 hover:scale-105"
                        />
                      </div>
                      <div className="overflow-hidden rounded-[20px] border border-black/5 bg-[#0D0E11]">
                        <img
                          src={spec.bottomImage}
                          alt={`${spec.title} finish`}
                          className="h-full min-h-[125px] w-full object-cover transition-transform duration-500 hover:scale-105"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Spacious Frosted Text Panel */}
                  <div
                    className={`burnwe-glass-card flex flex-col justify-center rounded-[22px] p-7 sm:p-10 ${
                      reversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <span className="w-fit rounded-full bg-[#FF4777]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#FF4777]">
                      Detailing Vertical
                    </span>
                    <h3 className="mt-4 text-[28px] font-bold leading-[1.2] text-black sm:text-[32px]">
                      {spec.title}
                    </h3>
                    <p className="mt-4 text-[16px] font-light leading-relaxed text-[#40434B]">
                      {spec.desc}
                    </p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {spec.bullets.map((b) => (
                        <li
                          key={b}
                          className="rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-xs font-medium text-black shadow-sm"
                        >
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAllSpecialties(!showAllSpecialties)}
              className="rounded-full border border-black/20 bg-white px-7 py-3 text-sm font-medium text-black transition-colors hover:bg-black hover:text-white"
            >
              {showAllSpecialties ? "Show Less" : "Load More Services"}
            </button>
          </div>
        </section>

        {/* SKIP THE FORM, LET'S TALK — WHATSAPP SPLIT */}
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24">
          <div className="burnwe-ambient-wash rounded-[28px] border border-[#E5E5E5] bg-white p-6 shadow-sm sm:p-10 lg:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-2">
              <div>
                <div className="inline-flex items-center gap-3 rounded-full border border-[#FF4777]/20 bg-white/90 px-4 py-1.5 text-xs font-semibold text-[#FF4777] shadow-sm">
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Direct WhatsApp Studio Line</span>
                  <span className="flex items-end gap-0.5" aria-hidden="true">
                    <span className="h-2 w-0.5 rounded-full bg-[#FF4777]" />
                    <span className="h-3.5 w-0.5 rounded-full bg-[#AA53FE]" />
                    <span className="h-2.5 w-0.5 rounded-full bg-[#FF4777]" />
                    <span className="h-3 w-0.5 rounded-full bg-[#FF7C53]" />
                  </span>
                </div>
                <h2 className="mt-4 text-[clamp(1.9rem,4vw,2.6rem)] font-normal leading-tight text-black">
                  Skip the Form, Let’s Talk
                </h2>
                <p className="mt-3 text-[16px] font-light leading-relaxed text-[#40434B]">
                  Send us a quick WhatsApp message with your studio Instagram or detailing packages. We reply in minutes with honest feedback on what Reels will book fastest for you.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {[
                    "Full Done-For-You Monthly ($499)",
                    "12-Reel Batch ($399)",
                    "Try 3 Reels for $99",
                  ].map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => setQuickWaMsg(`Hi Designoo! Interested in: ${prompt}`)}
                      className="rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-xs font-medium text-black/85 shadow-sm transition-all hover:border-[#FF4777] hover:text-[#FF4777]"
                    >
                      + {prompt}
                    </button>
                  ))}
                </div>
              </div>

              <form
                onSubmit={sendQuickWhatsApp}
                className="rounded-[24px] bg-[#0D0E11] p-6 text-white shadow-2xl sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    <span className="text-sm font-medium">WhatsApp Message</span>
                  </div>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] text-white/75">
                    Replies in minutes
                  </span>
                </div>
                <textarea
                  rows={3}
                  value={quickWaMsg}
                  onChange={(e) => setQuickWaMsg(e.target.value)}
                  placeholder="Tell us about your detailing shop or ask a quick question..."
                  className="mt-4 w-full resize-none rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/45 focus:border-[#FF4777] focus:outline-none"
                />
                <div className="mt-4 flex items-center justify-between gap-3">
                  <span className="text-xs text-white/55">Continues in WhatsApp App / Web</span>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-semibold text-black transition-opacity hover:opacity-90"
                  >
                    Send Message <Send className="h-3.5 w-3.5" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* WORKFLOW TABS + DIMENSIONAL STEP CARDS */}
        <section id="workflow" className="burnwe-ambient-wash mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pb-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-[clamp(2rem,4.5vw,2.875rem)] font-normal leading-tight text-black">
              Done-For-You Reel Workflow
            </h2>
            <p className="mt-4 text-[17px] font-light leading-relaxed text-[#40434B]">
              A clean, hands-off pipeline from raw bay footage to published detailing Reels—with clear revisions and zero guesswork.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {Object.keys(WORKFLOW_TABS).map((tab) => {
              const active = activeWorkflow === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveWorkflow(tab)}
                  className={`rounded-full px-6 py-2.5 text-sm font-medium transition-all ${
                    active
                      ? "bg-black text-white shadow-lg"
                      : "border border-black/15 bg-white/80 text-black/80 backdrop-blur hover:border-black/40"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="relative mt-12 grid gap-4 md:grid-cols-5">
            <div
              className="pointer-events-none absolute left-10 right-10 top-12 hidden h-[2px] bg-gradient-to-r from-[#AA53FE]/30 via-[#FF4777]/45 to-[#FF7C53]/30 md:block"
              aria-hidden="true"
            />
            {workflowSteps.map((item, idx) => (
              <div key={item.step} className="relative flex flex-col">
                <article className="burnwe-glass-card relative z-10 flex flex-1 flex-col rounded-[22px] p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="flex items-center justify-between">
                    <span className="burnwe-pink-shadow grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-[#AA53FE] via-[#FF4777] to-[#FF7C53]">
                      <WorkflowStepIcon kind={item.icon} />
                    </span>
                    <span className="text-xs font-semibold tracking-widest text-black/40">
                      STEP {item.step}
                    </span>
                  </div>
                  <h3 className="mt-5 text-[17px] font-bold text-black">{item.title}</h3>
                  <p className="mt-2 text-sm font-light leading-relaxed text-[#40434B]">{item.desc}</p>
                </article>
                {idx < workflowSteps.length - 1 && (
                  <span
                    className="hidden place-items-center md:absolute md:-right-3.5 md:top-1/2 md:z-20 md:grid md:h-7 md:w-7 md:-translate-y-1/2 md:rounded-full md:bg-black md:text-white md:shadow-md"
                    aria-hidden="true"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* PRICING SECTION + INTERACTIVE BAY ROI CALCULATOR */}
        <section id="pricing" className="border-y border-black/5 bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#FF4777]">
                Simple Pricing
              </p>
              <h2 className="mt-3 text-[clamp(2rem,4.5vw,2.875rem)] font-normal leading-tight text-black">
                Pick Your Done-For-You Package
              </h2>
              <p className="mt-3 text-[17px] font-light text-[#40434B]">
                One ceramic coating or PPF booking pays for your entire content engine.
              </p>
            </div>

            {/* Interactive Bay ROI Estimator */}
            <div className="mx-auto mt-10 max-w-4xl rounded-[24px] border border-black/10 bg-[#F9F7F7] p-5 sm:p-7">
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                <div className="flex-1">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FF4777]">
                    <Calculator className="h-3.5 w-3.5" /> Quick Bay ROI Check
                  </div>
                  <p className="mt-2 text-sm font-medium text-black">Select your core detailing ticket:</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {ROI_PACKAGES.map((pkg) => {
                      const active = pkg.id === selectedRoiId;
                      return (
                        <button
                          key={pkg.id}
                          type="button"
                          onClick={() => setSelectedRoiId(pkg.id)}
                          className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                            active
                              ? "bg-black text-white shadow"
                              : "border border-black/15 bg-white text-black hover:border-black/40"
                          }`}
                        >
                          {pkg.label} (~${pkg.ticket.toLocaleString()})
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-medium text-[#40434B]">
                    <span>Extra monthly bookings from Reels:</span>
                    <div className="inline-flex rounded-full border border-black/10 bg-white p-0.5">
                      {[1, 2, 4].map((count) => (
                        <button
                          key={count}
                          type="button"
                          onClick={() => setExtraJobsPerMonth(count)}
                          className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                            extraJobsPerMonth === count ? "bg-[#FF4777] text-white" : "text-black/75"
                          }`}
                        >
                          +{count} {count === 1 ? "job" : "jobs"}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="rounded-[18px] bg-[#0D0E11] px-6 py-5 text-white md:min-w-[260px]">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-white/60">
                    Estimated Added Revenue
                  </p>
                  <p className="burnwe-coral-gradient mt-1 text-3xl font-semibold">
                    +${projectedRevenue.toLocaleString()} / mo
                  </p>
                  <p className="mt-1.5 text-xs font-light text-white/75">
                    Covers the $499/mo plan <strong className="font-semibold text-white">{roiMultiple}x over</strong>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3 lg:items-stretch">
              <article className="flex flex-col rounded-[26px] border border-[#E5E5E5] bg-[#F9F7F7] p-7 transition-shadow hover:shadow-lg">
                <span className="w-fit rounded-full border border-black/15 bg-white px-3.5 py-1 text-xs font-semibold text-[#40434B]">
                  PAID TEST
                </span>
                <h3 className="mt-5 text-2xl font-bold text-black">Test</h3>
                <p className="mt-2 text-5xl font-light tracking-tight text-black">$99</p>
                <p className="mt-3 text-[15px] font-light leading-relaxed text-[#40434B]">
                  Try our editing speed &amp; hooks on 3 bay Reels before scaling.
                </p>
                <ul className="mt-6 space-y-2.5 border-t border-black/10 pt-5 text-sm font-normal text-[#40434B]">
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#FF4777]" /> 3 Custom Detailing Reels
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#FF4777]" /> First Edit Ready in 24 Hours
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#FF4777]" /> 100% Credited Toward Full Batch
                  </li>
                </ul>
                <button
                  type="button"
                  onClick={() => choosePlan("Test $99")}
                  className="mt-auto pt-8"
                >
                  <span className="block w-full rounded-full border-2 border-black py-3.5 text-sm font-medium text-black transition-colors hover:bg-black hover:text-white">
                    Try 3 Reels for $99
                  </span>
                </button>
              </article>

              <article className="relative flex flex-col rounded-[26px] bg-[#0D0E11] p-7 text-white shadow-2xl ring-2 ring-[#FF4777]/40">
                <span className="w-fit rounded-full bg-gradient-to-r from-[#AA53FE] to-[#FF4777] px-3.5 py-1 text-xs font-semibold text-white">
                  MOST POPULAR
                </span>
                <h3 className="mt-5 text-2xl font-bold">Batch</h3>
                <p className="burnwe-coral-gradient mt-2 text-5xl font-light tracking-tight">$399</p>
                <p className="mt-3 text-[15px] font-light leading-relaxed text-white/80">
                  Complete 12-Reel content drop ready to book ceramic &amp; PPF bays.
                </p>
                <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-sm font-light text-white/90">
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#FF4777]" /> 12 Reels (Ceramic, Correction, PPF, Interior)
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#FF4777]" /> Custom Covers, Captions &amp; Audio
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#FF4777]" /> Optional Done-For-You Scheduling Included
                  </li>
                </ul>
                <button
                  type="button"
                  onClick={() => choosePlan("Batch $399")}
                  className="mt-auto pt-8"
                >
                  <span className="burnwe-pink-shadow block w-full rounded-full bg-[#FF4777] py-3.5 text-sm font-medium text-white transition-opacity hover:opacity-90">
                    Get My 12-Reel Batch
                  </span>
                </button>
              </article>

              <article className="flex flex-col rounded-[26px] border border-[#E5E5E5] bg-[#F9F7F7] p-7 transition-shadow hover:shadow-lg">
                <span className="w-fit rounded-full border border-black/15 bg-white px-3.5 py-1 text-xs font-semibold text-[#40434B]">
                  FULL DONE-FOR-YOU
                </span>
                <h3 className="mt-5 text-2xl font-bold text-black">Monthly</h3>
                <p className="mt-2 text-5xl font-light tracking-tight text-black">
                  $499 <span className="text-base font-normal text-[#40434B]">/ mo</span>
                </p>
                <p className="mt-3 text-[15px] font-light leading-relaxed text-[#40434B]">
                  Hands-off editing, captions &amp; publishing engine for busy shops.
                </p>
                <ul className="mt-6 space-y-2.5 border-t border-black/10 pt-5 text-sm font-normal text-[#40434B]">
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#FF4777]" /> 12 Fresh Reels + Scheduled Publishing
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#FF4777]" /> IG, TikTok &amp; FB Reel Optimization
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#FF4777]" /> Priority 24h Queue · Cancel Anytime
                  </li>
                </ul>
                <button
                  type="button"
                  onClick={() => choosePlan("Monthly $499")}
                  className="mt-auto pt-8"
                >
                  <span className="block w-full rounded-full border-2 border-black py-3.5 text-sm font-medium text-black transition-colors hover:bg-black hover:text-white">
                    Start Done-For-You Monthly
                  </span>
                </button>
              </article>
            </div>
          </div>
        </section>

        {/* DARK GLOBAL COUNTER BAND */}
        <section className="bg-[#0D0E12] py-14 text-white">
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
            <h2 className="text-[clamp(1.6rem,3.5vw,2.35rem)] font-normal">
              Ready to Turn Bay Footage Into Consistent Bookings?
            </h2>
            <div className="mt-10 grid gap-8 sm:grid-cols-3">
              <div className="flex flex-col items-center">
                <Film className="h-7 w-7 stroke-[1.5] text-white/80" />
                <p className="burnwe-stat-gradient mt-3 text-4xl font-extralight sm:text-5xl">12 Reels</p>
                <p className="mt-1 text-sm font-light text-white/75">Per Content Batch</p>
              </div>
              <div className="flex flex-col items-center">
                <Video className="h-7 w-7 stroke-[1.5] text-white/80" />
                <p className="burnwe-stat-gradient mt-3 text-4xl font-extralight sm:text-5xl">Done-For-You</p>
                <p className="mt-1 text-sm font-light text-white/75">Editing · Captions · Publishing</p>
              </div>
              <div className="flex flex-col items-center">
                <Clock3 className="h-7 w-7 stroke-[1.5] text-white/80" />
                <p className="burnwe-coral-gradient mt-3 text-4xl font-extralight sm:text-5xl">24 Hours</p>
                <p className="mt-1 text-sm font-light text-white/75">First Reel Turnaround</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQS — 2-COLUMN ROUNDED PILL ACCORDIONS */}
        <section id="faq" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="text-center">
            <h2 className="text-[clamp(2rem,4.5vw,2.875rem)] font-normal text-black">FAQs</h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {FAQS.map((f, i) => {
              const open = openFaq === i;
              return (
                <div
                  key={f.q}
                  className="h-fit overflow-hidden rounded-[20px] border border-[#DDD] bg-white transition-colors hover:border-black/30"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : i)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-[15px] font-medium text-[#111111] [overflow-wrap:anywhere]">
                      {f.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#FF4777] transition-transform ${
                        open ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {open && (
                    <p className="border-t border-[#EEE] px-6 pb-5 pt-4 text-[14px] font-light leading-relaxed text-[#40434B] [overflow-wrap:anywhere]">
                      {f.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* INQUIRY / START YOUR BATCH */}
        <section id="inquiry" className="border-t border-black/5 bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#FF4777]">
                  Start Done-For-You
                </p>
                <h2 className="mt-3 text-[clamp(1.9rem,4vw,2.75rem)] font-normal leading-tight text-black">
                  Let’s Turn Your Bay Clips Into Bookings
                </h2>
                <p className="mt-4 text-[16px] font-light leading-relaxed text-[#40434B]">
                  Tell us about your car detailing studio and the package you want. Think of this as a quick chat—no sales pitch, just clarity.
                </p>

                <div className="mt-7 space-y-3 text-sm font-medium text-black">
                  <p className="flex items-center gap-2.5">
                    <Clock3 className="h-4 w-4 text-[#FF4777]" /> First edited Reel delivered in 24 hours
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-[#FF4777]" /> Hooks, captions, covers &amp; publishing handled
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-[#FF4777]" /> Secure partner access · No personal passwords
                  </p>
                </div>

                <div className="burnwe-glass-card mt-8 rounded-[22px] p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#FF4777]">
                    Cities
                  </p>
                  <h3 className="mt-2 text-lg font-bold text-black">
                    Now taking detailing studios across New Zealand
                  </h3>
                  <p className="mt-2 text-sm font-light leading-relaxed text-[#40434B]">
                    Now taking 9 studios for the first batch to keep delivery at 7 days.
                  </p>
                </div>
              </div>

              <form
                onSubmit={submitInquiry}
                className="h-fit rounded-[24px] border border-[#E5E5E5] bg-[#F9F7F7] p-6 sm:p-8"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium text-black">Your name</span>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={inputCls}
                      placeholder="Sam"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium text-black">Instagram handle</span>
                    <input
                      required
                      value={form.instagram}
                      onChange={(e) => setForm({ ...form, instagram: e.target.value })}
                      className={inputCls}
                      placeholder="@yourstudio"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium text-black">City</span>
                    <input
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      className={inputCls}
                      placeholder="Your city / town"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium text-black">Primary service</span>
                    <select
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className={selectCls}
                    >
                      <option>Ceramic Coating</option>
                      <option>Paint Correction</option>
                      <option>PPF</option>
                      <option>Full Interior</option>
                      <option>All Detailing Services</option>
                    </select>
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="mb-1.5 block text-sm font-medium text-black">Plan</span>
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
                    <span className="mb-1.5 block text-sm font-medium text-black">Message</span>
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
                    className="mt-4 rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm font-medium text-rose-700"
                    role="alert"
                  >
                    {formError}
                  </p>
                )}

                {formSent && (
                  <div
                    className="mt-4 rounded-2xl border border-emerald-600/25 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-900"
                    role="status"
                  >
                    <p className="font-semibold">Opened WhatsApp! We reply in minutes.</p>
                  </div>
                )}

                <button
                  type="submit"
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-black py-4 text-sm font-medium text-white transition-opacity hover:opacity-90"
                >
                  Send Inquiry on WhatsApp <ArrowRight className="h-4 w-4" />
                </button>
                <p className="mt-3 text-center text-xs font-normal text-[#40434B]">
                  We reply in minutes. · hello@designoo.xyz
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* BURNWE-STYLE LIGHT FOOTER */}
      <footer className="border-t border-black/10 bg-[#F4F2F2] text-black">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <a href="#top" className="inline-block" aria-label="Designoo Home">
                <img
                  src="/designoo-logo.png"
                  alt="Designoo"
                  style={{
                    height: "40px",
                    width: "140px",
                    objectFit: "cover",
                    objectPosition: "center",
                    display: "block",
                    filter: "brightness(0)",
                  }}
                />
              </a>
              <p className="mt-4 max-w-xs text-sm font-light leading-relaxed text-[#40434B]">
                Done-For-You Short-Form Video &amp; Social Media Agency built exclusively for car detailing shops.
              </p>
              <div className="mt-5 flex items-center gap-3">
                <a
                  href="https://www.facebook.com/Designooxyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-white text-black/75 transition-colors hover:border-[#FF4777] hover:text-[#FF4777]"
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
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-white text-black/75 transition-colors hover:border-[#FF4777] hover:text-[#FF4777]"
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
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-white text-black/75 transition-colors hover:border-[#FF4777] hover:text-[#FF4777]"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52V6.79a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-black">Services</h3>
              <div className="mt-4 space-y-2.5 text-sm font-light text-[#40434B]">
                <a href="#formats" className="block transition-colors hover:text-[#FF4777]">
                  Ceramic Coating Reels
                </a>
                <a href="#formats" className="block transition-colors hover:text-[#FF4777]">
                  Paint Correction Reveals
                </a>
                <a href="#formats" className="block transition-colors hover:text-[#FF4777]">
                  PPF &amp; Wrap Videos
                </a>
                <a href="#formats" className="block transition-colors hover:text-[#FF4777]">
                  Done-For-You Publishing
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-black">Plans</h3>
              <div className="mt-4 space-y-2.5 text-sm font-light text-[#40434B]">
                <button
                  type="button"
                  onClick={() => choosePlan("Test $99")}
                  className="block transition-colors hover:text-[#FF4777]"
                >
                  Test Pack — $99
                </button>
                <button
                  type="button"
                  onClick={() => choosePlan("Batch $399")}
                  className="block transition-colors hover:text-[#FF4777]"
                >
                  12-Reel Batch — $399
                </button>
                <button
                  type="button"
                  onClick={() => choosePlan("Monthly $499")}
                  className="block transition-colors hover:text-[#FF4777]"
                >
                  Done-For-You Monthly — $499
                </button>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-black">Cities</h3>
              <div className="mt-4 space-y-2.5 text-sm font-light text-[#40434B]">
                <a href="#inquiry" className="block transition-colors hover:text-[#FF4777]">
                  NZ-wide
                </a>
                <p className="text-xs text-[#40434B]/80">
                  First batch includes shops in Hamilton, Christchurch &amp; Dunedin
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-black">Contact Us</h3>
              <div className="mt-4 space-y-2.5 text-sm font-light text-[#40434B]">
                <a
                  href="mailto:hello@designoo.xyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block [overflow-wrap:anywhere] transition-colors hover:text-[#FF4777]"
                >
                  hello@designoo.xyz
                </a>
                <a
                  href="https://instagram.com/designooxyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block transition-colors hover:text-[#FF4777]"
                >
                  Instagram DM @designooxyz
                </a>
                <a href="#inquiry" className="inline-block font-medium text-[#FF4777] hover:underline">
                  Start a Batch →
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-black/10 pt-6 text-xs text-[#40434B] sm:flex-row">
            <p className="[overflow-wrap:anywhere]">Copyright © 2026 Designoo — designoo.xyz</p>
            <div className="flex items-center gap-6">
              <a href="#formats" className="transition-colors hover:text-black">
                Formats
              </a>
              <a href="#workflow" className="transition-colors hover:text-black">
                Workflow
              </a>
              <a href="#pricing" className="transition-colors hover:text-black">
                Pricing
              </a>
              <a href="#faq" className="transition-colors hover:text-black">
                FAQs
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP QUICK-CHAT BUTTON */}
      <a
        href={buildWhatsAppUrl("Hi Designoo! I run a car detailing studio and want to learn about your Done-For-You Reels packages.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0D0E11] px-4 py-3 text-xs font-medium text-white shadow-2xl transition-transform hover:scale-105"
      >
        <span className="h-2 w-2 rounded-full bg-[#25D366]" />
        <span>WhatsApp Chat</span>
      </a>

      {/* INTERACTIVE VIDEO FORMAT PREVIEW MODAL */}
      {modalFormat && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={modalFormat.title}
          onClick={() => setModalFormat(null)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-[26px] bg-white text-black shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 w-full bg-[#0D0E11]">
              <img src={modalFormat.image} alt={modalFormat.title} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <span className="absolute left-5 top-5 rounded-full bg-[#FF4777] px-3 py-1 text-xs font-semibold text-white">
                {modalFormat.tag}
              </span>
              <button
                type="button"
                onClick={() => setModalFormat(null)}
                aria-label="Close modal"
                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-black/60 text-white hover:bg-black"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="absolute inset-x-5 bottom-4 text-white">
                <h3 className="text-xl font-bold">{modalFormat.title}</h3>
                <p className="text-xs font-light text-white/80">{modalFormat.goal}</p>
              </div>
            </div>
            <div className="p-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#FF4777]">
                  Sample Retention Hook
                </p>
                <p className="mt-1 text-base font-medium text-black">{modalFormat.hook}</p>
              </div>
              <div className="mt-4 rounded-2xl border border-black/10 bg-[#F9F7F7] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#40434B]">
                  Done-For-You Edit Sequence
                </p>
                <p className="mt-1 text-sm font-light leading-relaxed text-black">{modalFormat.sequence}</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    choosePlan("Batch $399", `I want to include ${modalFormat.title} in my batch.`)
                  }
                  className="flex-1 rounded-full bg-black py-3 text-sm font-medium text-white hover:opacity-90"
                >
                  Include In My Batch →
                </button>
                <button
                  type="button"
                  onClick={() => setModalFormat(null)}
                  className="rounded-full border border-black/15 px-5 py-3 text-sm font-medium text-black hover:bg-black/5"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
