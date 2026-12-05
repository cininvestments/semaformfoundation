"use client";

import Link from "next/link";
import FadeIn from "./FadeIn";

type IconName =
  | "arrow-up-right"
  | "award"
  | "building"
  | "check"
  | "globe"
  | "handshake"
  | "map-pin"
  | "shield"
  | "sparkles"
  | "users";

function Icon({ name, className }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    "arrow-up-right": <><path d="M7 17 17 7" /><path d="M7 7h10v10" /></>,
    award: <><circle cx="12" cy="8" r="6" /><path d="m8 13-1 8 5-3 5 3-1-8" /></>,
    building: <><path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" /><path d="M8 9v.01M8 12v.01M8 15v.01M16 14v.01M16 17v.01" /></>,
    check: <><circle cx="12" cy="12" r="10" /><path d="m8 12 3 3 5-6" /></>,
    globe: <><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20Z" /></>,
    handshake: <><path d="m11 17 2 2a2 2 0 0 0 3-3l-2-2m-5-4 5 5m-3 2-2 2a2 2 0 0 1-3-3l-4-4 5-5 3 2 4-1 7 7a2 2 0 0 1-3 3l-2-2" /></>,
    "map-pin": <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
    sparkles: <><path d="m12 3 2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6ZM19 15l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3Z" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /></>,
  };

  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

const ArrowUpRight = (props: { className?: string }) => <Icon name="arrow-up-right" {...props} />;
const Award = (props: { className?: string }) => <Icon name="award" {...props} />;
const Building2 = (props: { className?: string }) => <Icon name="building" {...props} />;
const CheckCircle2 = (props: { className?: string }) => <Icon name="check" {...props} />;
const Globe2 = (props: { className?: string }) => <Icon name="globe" {...props} />;
const Handshake = (props: { className?: string }) => <Icon name="handshake" {...props} />;
const MapPin = (props: { className?: string }) => <Icon name="map-pin" {...props} />;
const ShieldCheck = (props: { className?: string }) => <Icon name="shield" {...props} />;
const Sparkles = (props: { className?: string }) => <Icon name="sparkles" {...props} />;
const Users = (props: { className?: string }) => <Icon name="users" {...props} />;

const PILLARS = [
  {
    title: "Geo-Matched Funding",
    description:
      "Connects grassroots and social impact organizations with relevant grants across regions, countries, and cities with clear match reasons.",
    icon: "globe",
  },
  {
    title: "Skilled Volunteer Support",
    description:
      "Pairs nonprofits with corporate volunteers in finance, grant writing, audit readiness, legal, software, AI, and impact measurement.",
    icon: "users",
  },
  {
    title: "Staged Milestones & Campaigns",
    description:
      "Supports public community campaigns alongside milestone-based funding stages where progress is backed by evidence.",
    icon: "shield",
  },
  {
    title: "Handshake Summit & Awards",
    description:
      "Convenes leaders on the sidelines of COP, World Bank Meetings, CSW, UNGA, WEF, and Cannes Lions with honors and Deal Circles.",
    icon: "handshake",
  },
] as const;

function PillarIcon({ name }: { name: (typeof PILLARS)[number]["icon"] }) {
  const cls = "w-5 h-5 text-[#153f2b] shrink-0";
  switch (name) {
    case "globe":
      return <Globe2 className={cls} />;
    case "users":
      return <Users className={cls} />;
    case "shield":
      return <ShieldCheck className={cls} />;
    case "handshake":
      return <Handshake className={cls} />;
  }
}

export default function AboutClient() {
  return (
    <div className="space-y-16 md:space-y-24 pb-16">
      {/* 1. HERO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4 md:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <FadeIn className="lg:col-span-7 space-y-5">
            <p className="inline-flex items-center gap-2.5 exact-body text-xs font-bold tracking-[0.18em] uppercase text-[#153f2b]">
              <span
                className="w-2.5 h-2.5 rounded-full bg-[#FF6B2B] shrink-0"
                aria-hidden="true"
              />
              <span>ABOUT SEMAFORM FOUNDATION · GRANT SWAP</span>
            </p>

            <h1 className="hero-display">
              Built for changemakers
              <span className="block hero-editorial mt-1">
                turning heart into impact.
              </span>
            </h1>

            <p className="exact-body text-sm sm:text-base text-[#4A6656] font-medium max-w-2xl leading-relaxed">
              Semaform Foundation created Grant Swap to move social impact from
              fragmented discovery to two-way resource exchange—bringing
              geo-matched funding, skilled corporate volunteers, community
              campaigns, and Handshake recognition into one connected platform.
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
                <Award className="w-4 h-4 text-[#D4F07D]" />
                <span>Handshake Summit</span>
              </Link>
            </div>
          </FadeIn>

          <FadeIn
            delay={0.12}
            className="lg:col-span-5 rounded-[28px] bg-[#E5F3D4] border border-[#153f2b]/12 p-6 sm:p-8 space-y-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 exact-body text-xs font-bold uppercase tracking-wider text-[#153f2b]">
                <Building2 className="w-4 h-4 text-[#FF6B2B]" />
                <span>OUR MISSION</span>
              </span>
              <span className="exact-body text-[11px] font-bold bg-white/85 px-3 py-1 rounded-full text-[#153f2b]">
                Semaform Foundation
              </span>
            </div>

            <h2 className="displayFont text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#153f2b]">
              Bridging local leadership with global capital and expertise.
            </h2>

            <p className="exact-body text-xs sm:text-sm text-[#4A6656] font-medium leading-relaxed">
              Grassroots teams in climate resilience, education, health equity,
              women&apos;s empowerment, and community innovation need more than
              a static list of grants. Grant Swap helps organizations verify
              readiness, collaborate with skilled volunteers, track staged
              milestones, and gain global visibility.
            </p>

            <p className="exact-body text-xs sm:text-sm text-[#4A6656] font-medium leading-relaxed">Semaform Foundation is based in Tulsa, Oklahoma, the home of Black Wall Street. Our work begins there, with the churches, founders and neighbourhood institutions of Tulsa, and carries to the global rooms where capital and policy are decided.</p><div className="pt-3 border-t border-[#153f2b]/12 flex flex-wrap items-center gap-4 exact-body text-xs font-semibold text-[#153f2b]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#FF6B2B]" />
                <span>Africa · North America · Europe</span>
              </span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2. FOUR PILLARS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <FadeIn className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="exact-body text-xs font-bold tracking-[0.16em] uppercase text-[#4A6656] mb-2">
              WHAT WE BRING TOGETHER
            </p>
            <h2 className="displayFont text-3xl sm:text-5xl font-bold tracking-[-2px] text-[#153f2b]">
              Four connected pillars.
            </h2>
          </div>
          <p className="exact-body text-xs sm:text-sm text-[#4A6656] font-medium max-w-sm">
            Designed so every workflow has a clear beginning, outcome, and
            accountability trail.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PILLARS.map((pillar, idx) => (
            <FadeIn
              key={pillar.title}
              delay={idx * 0.05}
              className="rounded-[24px] bg-white border border-[#153f2b]/12 p-6 space-y-4"
            >
              <div className="w-10 h-10 rounded-xl bg-[#E5F3D4] flex items-center justify-center">
                <PillarIcon name={pillar.icon} />
              </div>
              <h3 className="displayFont text-xl font-bold text-[#153f2b]">
                {pillar.title}
              </h3>
              <p className="exact-body text-xs sm:text-sm text-[#4A6656] font-medium leading-relaxed">
                {pillar.description}
              </p>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* 3. TRANSPARENCY & DEMO CLARITY */}
      <section className="bg-[#153f2b] text-[#FAF8F2] py-16 md:py-20 px-4 sm:px-6 lg:px-8">
        <FadeIn className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <p className="inline-flex items-center gap-2 exact-body text-xs font-bold uppercase tracking-[0.16em] !text-[#D4F07D]">
              <Sparkles className="w-4 h-4" />
              <span>TRANSPARENCY &amp; DEMO SCOPE</span>
            </p>
            <h2 className="displayFont text-3xl sm:text-4xl font-bold tracking-[-1.6px] !text-white">
              Clear accountability at every step.
            </h2>
            <p className="exact-body text-xs sm:text-sm !text-[#FAF8F2]/80 font-medium leading-relaxed max-w-2xl">
              Grant Swap prioritizes clear verification steps, regional fit, and
              honest labeling. Where workflows simulate AI matching, document
              checks, invoices, or disbursements for demonstration purposes,
              they are clearly marked as simulated.
            </p>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#FAF8F2]/10 border border-[#FAF8F2]/15 p-5 space-y-2.5 text-xs exact-body !text-[#FAF8F2]/85">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#D4F07D] shrink-0" />
              <span>Document-backed organization profiles &amp; geo-tags</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#D4F07D] shrink-0" />
              <span>Plain-language match reasons &amp; readiness guidance</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#D4F07D] shrink-0" />
              <span>Handshake editions &amp; Deal Circles pipeline links</span>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* 4. CLOSING CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="rounded-[28px] bg-[#D4F07D] border border-[#153f2b]/12 p-7 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="displayFont text-2xl sm:text-4xl font-bold tracking-[-1.4px] text-[#153f2b]">
              Start with your mission.
            </h2>
            <p className="exact-body text-xs sm:text-sm text-[#153f2b]/85 font-medium">
              Explore opportunities, join as a volunteer or funder, or discover
              Handshake Summit &amp; Awards.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/get-started"
              className="inline-flex items-center gap-2 bg-[#153f2b] hover:bg-[#0E2B1B] text-[#FAF8F2] exact-body text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-full transition-colors"
            >
              <span>Get started</span>
              <ArrowUpRight className="w-4 h-4 text-[#D4F07D]" />
            </Link>
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-2 bg-white hover:bg-[#FAF8F2] text-[#153f2b] border border-[#153f2b]/20 exact-body text-xs sm:text-sm font-bold px-5 py-3.5 rounded-full transition-colors"
            >
              <span>How it works</span>
            </Link>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
