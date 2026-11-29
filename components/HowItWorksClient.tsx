"use client";

import { useState } from "react";
import Link from "next/link";
import FadeIn from "./FadeIn";

const iconPaths = {
  arrowRight: "M5 12h14m-7-7 7 7-7 7",
  arrowUpRight: "M7 17 17 7M7 7h10v10",
  award: "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM8.2 14.6 7 22l5-3 5 3-1.2-7.4",
  briefcase: "M3 8h18v13H3zM8 8V5h8v3M3 13h18m-11 0v2h4v-2",
  building: "M4 21V4l8-2 8 2v17M2 21h20M8 7h1m6 0h1M8 11h1m6 0h1M10 21v-5h4v5",
  check: "m5 12 4 4L19 6",
  clipboard: "M9 4h6l1 2h3v15H5V6h3l1-2ZM9 12l2 2 4-4",
  file: "M14 2H6v20h12V6ZM14 2v4h4m-9 5 2 2 4-4",
  globe: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20",
  layers: "m12 2 9 5-9 5-9-5 9-5Zm-9 10 9 5 9-5m-18 5 9 5 9-5",
  pin: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM12 10h.01",
  sparkles: "m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Zm7 11 1 2.5 2.5 1-2.5 1L19 21l-1-2.5-2.5-1 2.5-1L19 14ZM5 2l.8 2.2L8 5l-2.2.8L5 8l-.8-2.2L2 5l2.2-.8L5 2Z",
  users: "M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m6-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm6-7a4 4 0 0 1 0 8m2 3a4 4 0 0 1 3 4v2",
} as const;

type IconName = keyof typeof iconPaths;

function InlineIcon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}

const ArrowRight = (props: { className?: string }) => <InlineIcon name="arrowRight" {...props} />;
const ArrowUpRight = (props: { className?: string }) => <InlineIcon name="arrowUpRight" {...props} />;
const Award = (props: { className?: string }) => <InlineIcon name="award" {...props} />;
const Briefcase = (props: { className?: string }) => <InlineIcon name="briefcase" {...props} />;
const Building2 = (props: { className?: string }) => <InlineIcon name="building" {...props} />;
const CheckCircle2 = (props: { className?: string }) => <InlineIcon name="check" {...props} />;
const ClipboardCheck = (props: { className?: string }) => <InlineIcon name="clipboard" {...props} />;
const FileCheck2 = (props: { className?: string }) => <InlineIcon name="file" {...props} />;
const Globe2 = (props: { className?: string }) => <InlineIcon name="globe" {...props} />;
const Layers = (props: { className?: string }) => <InlineIcon name="layers" {...props} />;
const MapPin = (props: { className?: string }) => <InlineIcon name="pin" {...props} />;
const Sparkles = (props: { className?: string }) => <InlineIcon name="sparkles" {...props} />;
const Users = (props: { className?: string }) => <InlineIcon name="users" {...props} />;

interface OperatingStep {
  step: string;
  title: string;
  summary: string;
  detail: string;
  simulatedNote?: boolean;
  icon:
    | "verify"
    | "geo"
    | "match"
    | "volunteer"
    | "apply"
    | "milestones"
    | "raise"
    | "handshake";
}

const STEPS: OperatingStep[] = [
  {
    step: "01",
    title: "Onboard & verify",
    summary:
      "Complete your profile and upload registration, tax-exempt, proof of address, board, and financial documents.",
    detail:
      "Simulated plain-language document checks and admin review award a Verified badge.",
    simulatedNote: true,
    icon: "verify",
  },
  {
    step: "02",
    title: "Geo-tag locations",
    summary:
      "Pin headquarters and programme sites by region (Africa, North America, or Europe), country, and city.",
    detail:
      "Discovery, matching, and volunteer requests rank around your active geography.",
    icon: "geo",
  },
  {
    step: "03",
    title: "Match opportunities",
    summary:
      "Surface grants, volunteers, campaigns, and Handshake editions aligned with focus area, size, and eligibility.",
    detail:
      "Every match displays clear plain-language reasons so teams see why a fit makes sense.",
    simulatedNote: true,
    icon: "match",
  },
  {
    step: "04",
    title: "Collaborate with volunteers",
    summary:
      "Close readiness gaps in finance, grant writing, audit prep, legal, software, or safeguarding.",
    detail:
      "Corporate volunteers accept geo-matched requests and log hours in a shared workspace.",
    icon: "volunteer",
  },
  {
    step: "05",
    title: "Prepare & submit",
    summary:
      "Track required documents, application sections, and volunteer comments from Draft to Submitted.",
    detail:
      "Keep your team in control while moving cleanly from discovery to review.",
    icon: "apply",
  },
  {
    step: "06",
    title: "Fund in stages",
    summary:
      "Approved awards release capital against milestones as nonprofits upload evidence and funders confirm.",
    detail:
      "Stage disbursements and milestone progress remain clearly visible and simulated for demo scope.",
    simulatedNote: true,
    icon: "milestones",
  },
  {
    step: "07",
    title: "Raise & report impact",
    summary:
      "Run public campaigns with progress bars, donor updates, and rolled-up outcome indicators.",
    detail:
      "Connect supporter activity and impact metrics into clear, exportable summaries.",
    simulatedNote: true,
    icon: "raise",
  },
  {
    step: "08",
    title: "Get recognized at Handshake",
    summary:
      "Nominate and spotlight changemakers at COP, World Bank Meetings, CSW, UNGA, WEF, and Cannes Lions sidelines.",
    detail:
      "Deal Circles introductions flow back into grant and volunteer pipelines.",
    icon: "handshake",
  },
];

type RoleKey = "nonprofit" | "volunteer" | "funder";

const ROLE_JOURNEYS: Record<
  RoleKey,
  {
    label: string;
    subtitle: string;
    ctaLabel: string;
    ctaHref: string;
    steps: { title: string; desc: string }[];
  }
> = {
  nonprofit: {
    label: "Nonprofits",
    subtitle:
      "From verification and readiness to matched grants, volunteers, and milestone reporting.",
    ctaLabel: "Explore grants",
    ctaHref: "/explore",
    steps: [
      {
        title: "Verify & geo-tag",
        desc: "Upload core documents, check readiness, and set your region, country, and city.",
      },
      {
        title: "Match & get support",
        desc: "Review simulated grant matches and pair with skilled volunteers where gaps appear.",
      },
      {
        title: "Deliver & report",
        desc: "Track milestones, run community campaigns, and earn Handshake recognition.",
      },
    ],
  },
  volunteer: {
    label: "Corporate Volunteers",
    subtitle:
      "Deploy finance, legal, tech, AI, and impact skills where grassroots teams need them most.",
    ctaLabel: "Find ways to help",
    ctaHref: "/get-started",
    steps: [
      {
        title: "Build a skills profile",
        desc: "Highlight expertise, availability, languages, and preferred regions.",
      },
      {
        title: "Accept matched requests",
        desc: "Join geo-aligned nonprofit scopes for proposals, budgets, systems, or governance.",
      },
      {
        title: "Log hours & impact",
        desc: "Collaborate in a shared workspace and track hours and outcomes.",
      },
    ],
  },
  funder: {
    label: "Funders & Partners",
    subtitle:
      "Discover geo-tagged initiatives, support milestone accountability, and connect at Handshake.",
    ctaLabel: "View for funders",
    ctaHref: "/for-funders",
    steps: [
      {
        title: "Publish & review",
        desc: "Set regional and sector criteria and review shortlisted applications.",
      },
      {
        title: "Release by milestone",
        desc: "Confirm milestone evidence before advancing subsequent funding stages.",
      },
      {
        title: "Track outcomes",
        desc: "Review beneficiary indicators, regional reach, and Deal Circle introductions.",
      },
    ],
  },
};

function StepIcon({ name }: { name: OperatingStep["icon"] }) {
  const cls = "w-5 h-5 text-[#153f2b] shrink-0";
  switch (name) {
    case "verify":
      return <FileCheck2 className={cls} />;
    case "geo":
      return <MapPin className={cls} />;
    case "match":
      return <Sparkles className={cls} />;
    case "volunteer":
      return <Users className={cls} />;
    case "apply":
      return <ClipboardCheck className={cls} />;
    case "milestones":
      return <Layers className={cls} />;
    case "raise":
      return <Globe2 className={cls} />;
    case "handshake":
      return <Award className={cls} />;
  }
}

export default function HowItWorksClient() {
  const [activeRole, setActiveRole] = useState<RoleKey>("nonprofit");
  const currentJourney = ROLE_JOURNEYS[activeRole];

  return (
    <div className="space-y-16 md:space-y-24 pb-16">
      {/* 1. HERO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4 md:pt-14">
        <FadeIn className="max-w-4xl space-y-5">
          <p className="inline-flex items-center gap-2.5 exact-body text-xs font-bold tracking-[0.18em] uppercase text-[#153f2b]">
            <span
              className="w-2.5 h-2.5 rounded-full bg-[#FF6B2B] shrink-0"
              aria-hidden="true"
            />
            <span>HOW GRANT SWAP WORKS · CONNECTED JOURNEY</span>
          </p>

          <h1 className="hero-display">
            One connected flow
            <span className="block hero-editorial mt-1">
              from mission to impact.
            </span>
          </h1>

          <p className="exact-body text-sm sm:text-base text-[#4A6656] font-medium max-w-2xl leading-relaxed">
            Grant Swap connects verified grassroots nonprofits, skilled
            corporate volunteers, funders, community campaigns, and the
            Handshake Summit &amp; Awards in a clear, step-by-step operating
            model.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 bg-[#D4F07D] hover:bg-[#C5E663] text-[#153f2b] exact-body font-semibold px-6 py-3.5 rounded-full transition-colors"
            >
              <span>Explore grants</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/handshake-summit"
              className="inline-flex items-center gap-2 bg-[#153f2b] hover:bg-[#0E2B1B] text-[#FAF8F2] exact-body font-semibold px-6 py-3.5 rounded-full transition-colors"
            >
              <span>Handshake Summit</span>
              <ArrowRight className="w-4 h-4 text-[#D4F07D]" />
            </Link>
          </div>
        </FadeIn>
      </section>

      {/* 2. ROLE JOURNEY SWITCHER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="rounded-[28px] bg-white border border-[#153f2b]/12 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="exact-body text-xs font-bold tracking-[0.16em] uppercase text-[#4A6656]">
                ROLE JOURNEYS AT A GLANCE
              </p>
              <h2 className="displayFont text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#153f2b]">
                {currentJourney.subtitle}
              </h2>
            </div>

            <div className="inline-flex flex-wrap gap-2 shrink-0">
              {(["nonprofit", "volunteer", "funder"] as RoleKey[]).map(
                (key) => {
                  const isActive = activeRole === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveRole(key)}
                      className={`exact-body text-xs font-bold px-4 py-2.5 rounded-full transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#153f2b] text-[#FAF8F2]"
                          : "bg-[#FAF8F2] text-[#153f2b] border border-[#153f2b]/15 hover:bg-[#E5F3D4]"
                      }`}
                    >
                      {ROLE_JOURNEYS[key].label}
                    </button>
                  );
                },
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {currentJourney.steps.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl bg-[#FAF8F2] border border-[#153f2b]/10 p-5 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="exact-body text-xs font-extrabold text-[#FF6B2B]">
                    STEP 0{idx + 1}
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-[#16a34a]" />
                </div>
                <h3 className="displayFont text-xl font-bold text-[#153f2b]">
                  {item.title}
                </h3>
                <p className="exact-body text-xs sm:text-sm text-[#4A6656] font-medium leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-1">
            <Link
              href={currentJourney.ctaHref}
              className="inline-flex items-center gap-2 exact-body text-xs sm:text-sm font-bold text-[#153f2b] hover:text-[#FF6B2B]"
            >
              <span>{currentJourney.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </FadeIn>
      </section>

      {/* 3. 8-STEP OPERATING MODEL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <FadeIn className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="exact-body text-xs font-bold tracking-[0.16em] uppercase text-[#4A6656] mb-2">
              OPERATING MODEL
            </p>
            <h2 className="displayFont text-3xl sm:text-5xl font-bold tracking-[-2px] text-[#153f2b]">
              Eight steps built for trust.
            </h2>
          </div>
          <p className="exact-body text-xs sm:text-sm text-[#4A6656] font-medium max-w-sm">
            AI matching, verification checks, and capital disbursements in the
            demo are clearly labeled as simulated.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEPS.map((item, idx) => (
            <FadeIn
              key={item.step}
              delay={idx * 0.04}
              className="rounded-[24px] bg-white border border-[#153f2b]/12 p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="displayFont text-2xl font-extrabold text-[#153f2b]">
                    {item.step}
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-[#E5F3D4] flex items-center justify-center">
                    <StepIcon name={item.icon} />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="displayFont text-xl font-bold tracking-[-0.02em] text-[#153f2b]">
                    {item.title}
                  </h3>
                  {item.simulatedNote && (
                    <span className="exact-body text-[10px] font-bold uppercase tracking-wider bg-[#FCE4D6] text-[#153f2b] px-2 py-0.5 rounded-full">
                      Simulated
                    </span>
                  )}
                </div>

                <p className="exact-body text-xs sm:text-sm text-[#4A6656] font-medium leading-relaxed">
                  {item.summary}
                </p>
              </div>

              <p className="pt-3 border-t border-[#153f2b]/10 exact-body text-xs text-[#153f2b]/85 font-medium">
                {item.detail}
              </p>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* 4. CLOSING CALLOUT */}
      <section className="bg-[#D4F07D] py-16 md:py-20 px-4 text-center border-t border-[#153f2b]/10">
        <FadeIn className="max-w-3xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-2 exact-body text-xs font-bold uppercase tracking-[0.16em] text-[#153f2b]">
            <Building2 className="w-4 h-4" />
            <span>SEMAFORM FOUNDATION · GRANT SWAP</span>
          </div>

          <h2 className="displayFont text-3xl sm:text-5xl font-bold tracking-[-1.8px] text-[#153f2b]">
            Ready to start your journey?
          </h2>

          <p className="exact-body text-xs sm:text-sm text-[#153f2b]/85 font-medium max-w-lg mx-auto">
            Browse matched opportunities, connect with corporate volunteers, or
            explore upcoming Handshake Summit editions.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 bg-[#153f2b] hover:bg-[#0E2B1B] text-[#FAF8F2] exact-body text-xs sm:text-sm font-semibold px-7 py-3.5 rounded-full transition-colors"
            >
              <span>Explore grants</span>
              <ArrowUpRight className="w-4 h-4 text-[#D4F07D]" />
            </Link>
            <Link
              href="/get-started"
              className="inline-flex items-center gap-2 bg-white hover:bg-[#FAF8F2] text-[#153f2b] border border-[#153f2b]/20 exact-body text-xs sm:text-sm font-bold px-6 py-3.5 rounded-full transition-colors"
            >
              <Briefcase className="w-4 h-4" />
              <span>Get started</span>
            </Link>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
