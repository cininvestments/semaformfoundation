"use client";

import { useState } from "react";
import Link from "next/link";
import FadeIn from "./FadeIn";

type IconProps = { className?: string };

const ArrowUpRight = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" /></svg>
);
const CheckCircle2 = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="m8 12 3 3 5-6" /></svg>
);
const Clock = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
);
const Code2 = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m16 18 6-6-6-6M8 6l-6 6 6 6m6-16-4 20" /></svg>
);
const FileText = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M8 13h8m-8 4h8" /></svg>
);
const HandHeart = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11.5 20.5 3 15l2-3 5 2h3l3-2a2 2 0 0 1 2 3l-5 5.5z" /><path d="M12 11 8.5 7.5a2.1 2.1 0 0 1 3-3L12 5l.5-.5a2.1 2.1 0 0 1 3 3z" /></svg>
);
const MapPin = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>
);
const Scale = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v18m-7 0h14M5 6h14M7 6l-4 7h8L7 6Zm10 0-4 7h8l-4-7Z" /></svg>
);
const Wallet = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 8V5a2 2 0 0 0-2-2H5a3 3 0 0 0 0 6h15v11H5a3 3 0 0 1-3-3V6" /><path d="M20 12h-4a2 2 0 0 0 0 4h4z" /><path d="M16 14h.01" /></svg>
);

interface VolunteerOpportunity {
  id: string;
  orgName: string;
  region: "Africa" | "North America" | "Europe";
  location: string;
  skillTrack: string;
  commitment: string;
  summary: string;
  icon: "grant" | "finance" | "tech" | "legal";
}

const OPPORTUNITIES: VolunteerOpportunity[] = [
  {
    id: "vol-1",
    orgName: "Coastal Canopy Collective",
    region: "Africa",
    location: "Lagos, Nigeria",
    skillTrack: "Grant Writing & Proposal Readiness",
    commitment: "6 hrs · 2 weeks",
    summary:
      "Help structure a staged milestone climate adaptation proposal and align budget line items with funder criteria.",
    icon: "grant",
  },
  {
    id: "vol-2",
    orgName: "Nairobi Women's Enterprise Guild",
    region: "Africa",
    location: "Nairobi, Kenya",
    skillTrack: "Finance & Audit Preparation",
    commitment: "5 hrs · 2 weeks",
    summary:
      "Review financial tracking templates and internal controls ahead of an upcoming grant application.",
    icon: "finance",
  },
  {
    id: "vol-3",
    orgName: "BrightPath Learning Network",
    region: "North America",
    location: "Chicago, United States",
    skillTrack: "Software & Data Reporting",
    commitment: "8 hrs · 3 weeks",
    summary:
      "Set up a simple outcome tracking sheet and beneficiary reporting summary for quarterly funder updates.",
    icon: "tech",
  },
  {
    id: "vol-4",
    orgName: "CivicGrid Open Data",
    region: "Europe",
    location: "Berlin, Germany",
    skillTrack: "Legal & Governance Checklist",
    commitment: "4 hrs · 1 week",
    summary:
      "Review partnership agreement templates and data stewardship notes for cross-border project collaborators.",
    icon: "legal",
  },
];

function TrackIcon({ name }: { name: VolunteerOpportunity["icon"] }) {
  const cls = "w-5 h-5 text-[#153f2b] shrink-0";
  switch (name) {
    case "grant":
      return <FileText className={cls} />;
    case "finance":
      return <Wallet className={cls} />;
    case "tech":
      return <Code2 className={cls} />;
    case "legal":
      return <Scale className={cls} />;
  }
}

export default function ForVolunteersClient() {
  const [selectedRegion, setSelectedRegion] = useState<string>("All");
  const [acceptedIds, setAcceptedIds] = useState<Record<string, boolean>>({});
  const [loggedHours, setLoggedHours] = useState<number>(12);

  const visibleOpps =
    selectedRegion === "All"
      ? OPPORTUNITIES
      : OPPORTUNITIES.filter((opp) => opp.region === selectedRegion);

  const acceptedCount = Object.values(acceptedIds).filter(Boolean).length;

  const toggleAccept = (id: string) => {
    setAcceptedIds((prev) => {
      const next = !prev[id];
      setLoggedHours((h) => (next ? h + 5 : Math.max(12, h - 5)));
      return { ...prev, [id]: next };
    });
  };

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
              <span>FOR CORPORATE VOLUNTEERS · SKILLED IMPACT</span>
            </p>

            <h1 className="hero-display">
              A little of your time.
              <span className="block hero-editorial mt-1">
                A world of difference.
              </span>
            </h1>

            <p className="exact-body text-sm sm:text-base text-[#4A6656] font-medium max-w-2xl leading-relaxed">
              Verified grassroots nonprofits often need practical expertise in
              finance, proposal structuring, systems, or governance just as much
              as capital. Accept geo-matched requests and help missions move
              forward.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#requests"
                className="inline-flex items-center gap-2 bg-[#D4F07D] hover:bg-[#C5E663] text-[#153f2b] exact-body font-semibold px-6 py-3.5 rounded-full transition-colors"
              >
                <span>Browse support requests</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <Link
                href="/get-started"
                className="inline-flex items-center gap-2 bg-[#153f2b] hover:bg-[#0E2B1B] text-[#FAF8F2] exact-body font-semibold px-6 py-3.5 rounded-full transition-colors"
              >
                <HandHeart className="w-4 h-4 text-[#D4F07D]" />
                <span>Join as a volunteer</span>
              </Link>
            </div>
          </FadeIn>

          <FadeIn
            delay={0.12}
            className="lg:col-span-5 rounded-[28px] bg-[#153f2b] text-[#FAF8F2] p-6 sm:p-8 space-y-5"
          >
            <div className="flex items-center justify-between">
              <span className="exact-body text-xs font-bold uppercase tracking-wider !text-[#D4F07D]">
                VOLUNTEER WORKSPACE SNAPSHOT
              </span>
              <span className="exact-body text-[10px] font-bold uppercase tracking-wider bg-[#FAF8F2]/15 px-2.5 py-1 rounded-full">
                Simulated Demo
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#FAF8F2]/10 p-4">
                <p className="displayFont text-2xl sm:text-3xl font-extrabold !text-white">
                  {acceptedCount}
                </p>
                <p className="exact-body text-xs !text-[#FAF8F2]/75 mt-1">
                  Active scopes joined
                </p>
              </div>
              <div className="rounded-2xl bg-[#FAF8F2]/10 p-4">
                <p className="displayFont text-2xl sm:text-3xl font-extrabold !text-[#D4F07D]">
                  {loggedHours}h
                </p>
                <p className="exact-body text-xs !text-[#FAF8F2]/75 mt-1">
                  Logged pro-bono hours
                </p>
              </div>
            </div>

            <p className="exact-body text-xs !text-[#FAF8F2]/80 leading-relaxed pt-2 border-t border-[#FAF8F2]/15">
              Accepting a request in this demo updates your active scope and
              estimated volunteer hours so you can preview how collaboration
              flows.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* 2. FILTERABLE SUPPORT REQUESTS */}
      <section
        id="requests"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8"
      >
        <FadeIn className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="exact-body text-xs font-bold tracking-[0.16em] uppercase text-[#4A6656] mb-2">
              GEO-MATCHED NONPROFIT REQUESTS
            </p>
            <h2 className="displayFont text-3xl sm:text-5xl font-bold tracking-[-2px] text-[#153f2b]">
              Where your skills make an immediate difference.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {["All", "Africa", "North America", "Europe"].map((region) => (
              <button
                key={region}
                type="button"
                onClick={() => setSelectedRegion(region)}
                className={`exact-body text-xs font-bold px-4 py-2 rounded-full transition-colors cursor-pointer ${
                  selectedRegion === region
                    ? "bg-[#153f2b] text-[#FAF8F2]"
                    : "bg-white text-[#153f2b] border border-[#153f2b]/15 hover:bg-[#E5F3D4]"
                }`}
              >
                {region}
              </button>
            ))}
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleOpps.map((opp, idx) => {
            const isAccepted = !!acceptedIds[opp.id];
            return (
              <FadeIn
                key={opp.id}
                delay={idx * 0.05}
                className="rounded-[24px] bg-white border border-[#153f2b]/12 p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-xl bg-[#E5F3D4] flex items-center justify-center shrink-0">
                        <TrackIcon name={opp.icon} />
                      </div>
                      <div>
                        <p className="exact-body text-xs font-bold text-[#153f2b]">
                          {opp.orgName}
                        </p>
                        <p className="inline-flex items-center gap-1 exact-body text-[11px] text-[#4A6656] font-medium">
                          <MapPin className="w-3 h-3 text-[#FF6B2B]" />
                          <span>{opp.location}</span>
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF8F2] border border-[#153f2b]/15 px-3 py-1 exact-body text-[11px] font-semibold text-[#153f2b] shrink-0">
                      <Clock className="w-3 h-3 text-[#4A6656]" />
                      <span>{opp.commitment}</span>
                    </span>
                  </div>

                  <h3 className="displayFont text-xl font-bold text-[#153f2b]">
                    {opp.skillTrack}
                  </h3>

                  <p className="exact-body text-xs sm:text-sm text-[#4A6656] font-medium leading-relaxed">
                    {opp.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#153f2b]/10 flex items-center justify-between gap-3">
                  <span className="exact-body text-xs font-semibold text-[#4A6656]">
                    Region:{" "}
                    <strong className="text-[#153f2b]">{opp.region}</strong>
                  </span>

                  <button
                    type="button"
                    onClick={() => toggleAccept(opp.id)}
                    className={`inline-flex items-center gap-1.5 exact-body text-xs font-bold px-4 py-2.5 rounded-full transition-colors cursor-pointer ${
                      isAccepted
                        ? "bg-[#153f2b] text-[#D4F07D]"
                        : "bg-[#D4F07D] hover:bg-[#C5E663] text-[#153f2b]"
                    }`}
                  >
                    {isAccepted ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Joined Scope</span>
                      </>
                    ) : (
                      <>
                        <span>Accept request</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </section>

      {/* 3. CLOSING CALLOUT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="rounded-[28px] bg-[#D4F07D] border border-[#153f2b]/12 p-7 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="displayFont text-2xl sm:text-4xl font-bold tracking-[-1.4px] text-[#153f2b]">
              See how volunteers connect with grants and Deal Circles.
            </h2>
            <p className="exact-body text-xs sm:text-sm text-[#153f2b]/85 font-medium">
              Explore live grant opportunities or step through the full
              operating model.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 bg-[#153f2b] hover:bg-[#0E2B1B] text-[#FAF8F2] exact-body text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-full transition-colors"
            >
              <span>Explore grants</span>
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
