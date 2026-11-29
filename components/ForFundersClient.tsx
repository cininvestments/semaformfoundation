"use client";

import { useState, type SVGProps } from "react";
import Link from "next/link";
import FadeIn from "./FadeIn";

type IconProps = SVGProps<SVGSVGElement>;

function Icon({
  name,
  ...props
}: IconProps & { name: string }) {
  let content;

  switch (name) {
    case "arrow-right":
      content = <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>;
      break;
    case "arrow-up-right":
      content = <><path d="M7 17 17 7" /><path d="M7 7h10v10" /></>;
      break;
    case "bar-chart":
      content = <><path d="M3 3v18h18" /><path d="M7 16v-5" /><path d="M12 16V8" /><path d="M17 16V5" /></>;
      break;
    case "building":
      content = <><path d="M3 21h18" /><path d="M6 21V5l6-2v18" /><path d="M12 8h6v13" /><path d="M9 9h.01M9 13h.01M9 17h.01M15 12h.01M15 16h.01" /></>;
      break;
    case "check-circle":
      content = <><circle cx="12" cy="12" r="9" /><path d="m8 12 2.5 2.5L16 9" /></>;
      break;
    case "clipboard":
      content = <><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4V2h6v2M8 9h8M8 13h8M8 17h5" /></>;
      break;
    case "globe":
      content = <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></>;
      break;
    case "handshake":
      content = <><path d="m8 12 2-2 2 2 3-3 4 4-5 5-2-2-2 2-5-5 3-3Z" /><path d="m3 8 4-3 4 2M21 8l-3-3-3 2" /></>;
      break;
    case "layers":
      content = <><path d="m12 2 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 17l9 5 9-5" /></>;
      break;
    case "map-pin":
      content = <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>;
      break;
    default:
      content = <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></>;
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {content}
    </svg>
  );
}

const ArrowRight = (props: IconProps) => <Icon name="arrow-right" {...props} />;
const ArrowUpRight = (props: IconProps) => <Icon name="arrow-up-right" {...props} />;
const BarChart3 = (props: IconProps) => <Icon name="bar-chart" {...props} />;
const Building2 = (props: IconProps) => <Icon name="building" {...props} />;
const CheckCircle2 = (props: IconProps) => <Icon name="check-circle" {...props} />;
const ClipboardList = (props: IconProps) => <Icon name="clipboard" {...props} />;
const Globe2 = (props: IconProps) => <Icon name="globe" {...props} />;
const Handshake = (props: IconProps) => <Icon name="handshake" {...props} />;
const Layers = (props: IconProps) => <Icon name="layers" {...props} />;
const MapPin = (props: IconProps) => <Icon name="map-pin" {...props} />;
const ShieldCheck = (props: IconProps) => <Icon name="shield-check" {...props} />;

interface FunderApplication {
  id: string;
  orgName: string;
  region: "Africa" | "North America" | "Europe";
  location: string;
  focus: string;
  requestedAmount: string;
  matchScore: string;
  readiness: string;
  status: "Incoming" | "Shortlisted" | "Awarded";
}

interface MilestoneStage {
  id: string;
  stageLabel: string;
  title: string;
  allocation: string;
  evidenceSummary: string;
  approved: boolean;
}

const INITIAL_APPLICATIONS: FunderApplication[] = [
  {
    id: "app-1",
    orgName: "Coastal Canopy Collective",
    region: "Africa",
    location: "Lagos, Nigeria",
    focus: "Climate & Coastal Resilience",
    requestedAmount: "$45,000",
    matchScore: "94% match",
    readiness: "Verified · Audit & Safeguard Ready",
    status: "Incoming",
  },
  {
    id: "app-2",
    orgName: "BrightPath Learning Network",
    region: "North America",
    location: "Chicago, United States",
    focus: "Youth & Education Access",
    requestedAmount: "$75,000",
    matchScore: "89% match",
    readiness: "Verified · Financial Controls Checked",
    status: "Shortlisted",
  },
  {
    id: "app-3",
    orgName: "CivicGrid Open Data",
    region: "Europe",
    location: "Berlin, Germany",
    focus: "Digital & Civic Infrastructure",
    requestedAmount: "$60,000",
    matchScore: "87% match",
    readiness: "Verified · Impact Indicators Ready",
    status: "Incoming",
  },
];

const INITIAL_MILESTONES: MilestoneStage[] = [
  {
    id: "ms-1",
    stageLabel: "Stage 01",
    title: "Baseline governance, site geo-pin & procurement setup",
    allocation: "$15,000 (33%)",
    evidenceSummary:
      "Registration docs verified, community sites mapped, budget approved.",
    approved: true,
  },
  {
    id: "ms-2",
    stageLabel: "Stage 02",
    title: "Field deployment & mid-point beneficiary verification",
    allocation: "$15,000 (33%)",
    evidenceSummary:
      "Field logs, photos, and volunteer finance review uploaded.",
    approved: false,
  },
  {
    id: "ms-3",
    stageLabel: "Stage 03",
    title: "Final outcome report & Handshake pipeline recap",
    allocation: "$15,000 (34%)",
    evidenceSummary: "Awaiting final beneficiary metrics and outcome summary.",
    approved: false,
  },
];

export default function ForFundersClient() {
  const [applications, setApplications] =
    useState<FunderApplication[]>(INITIAL_APPLICATIONS);
  const [regionFilter, setRegionFilter] = useState<string>("All");
  const [milestones, setMilestones] =
    useState<MilestoneStage[]>(INITIAL_MILESTONES);

  // Quick Grant Publish state (Simulated)
  const [grantTitle, setGrantTitle] = useState("");
  const [grantRegion, setGrantRegion] = useState("Africa");
  const [grantBudget, setGrantBudget] = useState("$50,000");
  const [publishedGrant, setPublishedGrant] = useState<{
    title: string;
    region: string;
    budget: string;
  } | null>(null);

  const visibleApplications =
    regionFilter === "All"
      ? applications
      : applications.filter((a) => a.region === regionFilter);

  const updateApplicationStatus = (
    id: string,
    nextStatus: FunderApplication["status"],
  ) => {
    setApplications((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: nextStatus } : item,
      ),
    );
  };

  const approveMilestone = (id: string) => {
    setMilestones((prev) =>
      prev.map((m) => (m.id === id ? { ...m, approved: true } : m)),
    );
  };

  const approvedMilestonesCount = milestones.filter((m) => m.approved).length;

  const handlePublishGrant = (e: React.FormEvent) => {
    e.preventDefault();
    if (!grantTitle.trim()) return;
    setPublishedGrant({
      title: grantTitle.trim(),
      region: grantRegion,
      budget: grantBudget.trim() || "$50,000",
    });
    setGrantTitle("");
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
              <span>FOR FUNDERS · STAGED CAPITAL &amp; OUTCOMES</span>
            </p>

            <h1 className="hero-display">
              Fund with clarity.
              <span className="block hero-editorial mt-1">
                Track every milestone.
              </span>
            </h1>

            <p className="exact-body text-sm sm:text-base text-[#4A6656] font-medium max-w-2xl leading-relaxed">
              Connect with document-verified, geo-tagged nonprofits across
              Africa, North America, and Europe—review matched applications,
              approve staged milestones with evidence, and follow outcomes
              without spreadsheet sprawl.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#review-queue"
                className="inline-flex items-center gap-2 bg-[#D4F07D] hover:bg-[#C5E663] text-[#153f2b] exact-body font-semibold px-6 py-3.5 rounded-full transition-colors"
              >
                <span>Review applications</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <Link
                href="/handshake-summit"
                className="inline-flex items-center gap-2 bg-[#153f2b] hover:bg-[#0E2B1B] text-[#FAF8F2] exact-body font-semibold px-6 py-3.5 rounded-full transition-colors"
              >
                <Handshake className="w-4 h-4 text-[#D4F07D]" />
                <span>Handshake Deal Circles</span>
              </Link>
            </div>
          </FadeIn>

          <FadeIn
            delay={0.12}
            className="lg:col-span-5 rounded-[28px] bg-[#153f2b] text-[#FAF8F2] p-6 sm:p-8 space-y-5"
          >
            <div className="flex items-center justify-between">
              <span className="exact-body text-xs font-bold uppercase tracking-wider !text-[#D4F07D]">
                FUNDER WORKFLOW SNAPSHOT
              </span>
              <span className="exact-body text-[10px] font-bold uppercase tracking-wider bg-[#FAF8F2]/15 px-2.5 py-1 rounded-full">
                Simulated Demo
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#FAF8F2]/10 p-4">
                <p className="displayFont text-2xl sm:text-3xl font-extrabold !text-white">
                  {applications.length}
                </p>
                <p className="exact-body text-xs !text-[#FAF8F2]/75 mt-1">
                  Matched proposals in queue
                </p>
              </div>
              <div className="rounded-2xl bg-[#FAF8F2]/10 p-4">
                <p className="displayFont text-2xl sm:text-3xl font-extrabold !text-[#D4F07D]">
                  {approvedMilestonesCount}/{milestones.length}
                </p>
                <p className="exact-body text-xs !text-[#FAF8F2]/75 mt-1">
                  Milestones approved
                </p>
              </div>
            </div>

            <div className="space-y-2.5 pt-1 border-t border-[#FAF8F2]/15 text-xs exact-body !text-[#FAF8F2]/85">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#D4F07D] shrink-0" />
                <span>Verified registration, tax &amp; readiness signals</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Layers className="w-4 h-4 text-[#D4F07D] shrink-0" />
                <span>Milestone evidence reviewed before stage release</span>
              </div>
              <div className="flex items-center gap-2.5">
                <BarChart3 className="w-4 h-4 text-[#D4F07D] shrink-0" />
                <span>Outcome &amp; beneficiary reporting across regions</span>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2. APPLICATION REVIEW QUEUE + PUBLISH GRANT */}
      <section
        id="review-queue"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        {/* Applications List */}
        <FadeIn className="lg:col-span-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="exact-body text-xs font-bold tracking-[0.16em] uppercase text-[#4A6656] mb-1.5">
                FUNDER DASHBOARD · APPLICATION REVIEW
              </p>
              <h2 className="displayFont text-3xl sm:text-4xl font-bold tracking-[-1.6px] text-[#153f2b]">
                Geo-matched nonprofit proposals.
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {["All", "Africa", "North America", "Europe"].map((region) => (
                <button
                  key={region}
                  type="button"
                  onClick={() => setRegionFilter(region)}
                  className={`exact-body text-xs font-bold px-3.5 py-2 rounded-full transition-colors cursor-pointer ${
                    regionFilter === region
                      ? "bg-[#153f2b] text-[#FAF8F2]"
                      : "bg-white text-[#153f2b] border border-[#153f2b]/15 hover:bg-[#E5F3D4]"
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {visibleApplications.map((app) => (
              <div
                key={app.id}
                className="rounded-[24px] bg-white border border-[#153f2b]/12 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#E5F3D4] text-[#153f2b] exact-body text-[11px] font-bold px-3 py-0.5">
                      {app.matchScore}
                    </span>
                    <span className="inline-flex items-center gap-1 exact-body text-xs text-[#4A6656] font-medium">
                      <MapPin className="w-3.5 h-3.5 text-[#FF6B2B]" />
                      {app.location}
                    </span>
                    <span className="exact-body text-xs font-bold text-[#153f2b]">
                      · {app.requestedAmount}
                    </span>
                  </div>

                  <h3 className="displayFont text-xl font-bold text-[#153f2b]">
                    {app.orgName}
                  </h3>

                  <p className="exact-body text-xs sm:text-sm text-[#4A6656] font-medium">
                    {app.focus} — {app.readiness}
                  </p>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                  <span className="rounded-full bg-[#FAF8F2] border border-[#153f2b]/15 px-3 py-1 exact-body text-xs font-bold text-[#153f2b]">
                    {app.status}
                  </span>

                  <div className="flex items-center gap-2">
                    {app.status !== "Shortlisted" &&
                      app.status !== "Awarded" && (
                        <button
                          type="button"
                          onClick={() =>
                            updateApplicationStatus(app.id, "Shortlisted")
                          }
                          className="exact-body text-xs font-bold bg-[#FAF8F2] hover:bg-[#E5F3D4] text-[#153f2b] border border-[#153f2b]/20 px-3.5 py-2 rounded-full transition-colors cursor-pointer"
                        >
                          Shortlist
                        </button>
                      )}
                    {app.status !== "Awarded" && (
                      <button
                        type="button"
                        onClick={() =>
                          updateApplicationStatus(app.id, "Awarded")
                        }
                        className="exact-body text-xs font-bold bg-[#D4F07D] hover:bg-[#C5E663] text-[#153f2b] px-3.5 py-2 rounded-full transition-colors cursor-pointer"
                      >
                        Award
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Publish Opportunity Card */}
        <FadeIn
          delay={0.1}
          className="lg:col-span-4 rounded-[28px] bg-[#FCE4D6] border border-[#153f2b]/12 p-6 sm:p-7 space-y-4"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 text-[#153f2b]">
              <ClipboardList className="w-4 h-4 text-[#FF6B2B]" />
              <span className="exact-body text-xs font-bold uppercase tracking-wider">
                PUBLISH GRANT
              </span>
            </div>
            <span className="exact-body text-[10px] font-bold uppercase bg-white/85 px-2.5 py-1 rounded-full">
              Simulated
            </span>
          </div>

          <h3 className="displayFont text-2xl font-bold tracking-[-0.02em] text-[#153f2b]">
            Post a funding call.
          </h3>
          <p className="exact-body text-xs sm:text-sm text-[#4A6656] font-medium">
            Define target regions and funding size to match verified nonprofits.
          </p>

          {publishedGrant ? (
            <div className="rounded-2xl bg-white border border-[#153f2b]/15 p-4 space-y-2.5">
              <p className="exact-body text-xs font-bold text-[#16a34a]">
                Draft Call Created (Simulated)
              </p>
              <p className="displayFont text-lg font-bold text-[#153f2b]">
                {publishedGrant.title}
              </p>
              <p className="exact-body text-xs text-[#4A6656] font-medium">
                Region: <strong>{publishedGrant.region}</strong> · Pool:{" "}
                <strong>{publishedGrant.budget}</strong>
              </p>
              <button
                type="button"
                onClick={() => setPublishedGrant(null)}
                className="exact-body text-xs font-bold bg-[#153f2b] text-[#FAF8F2] px-4 py-2 rounded-full cursor-pointer"
              >
                Create another call
              </button>
            </div>
          ) : (
            <form onSubmit={handlePublishGrant} className="space-y-3.5">
              <input
                type="text"
                required
                value={grantTitle}
                onChange={(e) => setGrantTitle(e.target.value)}
                placeholder="Grant programme title *"
                className="w-full rounded-xl border border-[#153f2b]/20 bg-white px-4 py-2.5 exact-body text-sm text-[#153f2b]"
              />

              <select
                value={grantRegion}
                onChange={(e) => setGrantRegion(e.target.value)}
                className="w-full rounded-xl border border-[#153f2b]/20 bg-white px-4 py-2.5 exact-body text-sm text-[#153f2b]"
              >
                <option value="Africa">Africa</option>
                <option value="North America">North America</option>
                <option value="Europe">Europe</option>
                <option value="Global">Global</option>
              </select>

              <input
                type="text"
                value={grantBudget}
                onChange={(e) => setGrantBudget(e.target.value)}
                placeholder="Award size (e.g., $50,000)"
                className="w-full rounded-xl border border-[#153f2b]/20 bg-white px-4 py-2.5 exact-body text-sm text-[#153f2b]"
              />

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#153f2b] hover:bg-[#0E2B1B] text-[#FAF8F2] exact-body text-xs sm:text-sm font-bold px-6 py-3 rounded-full transition-colors cursor-pointer"
              >
                <span>Publish call</span>
                <ArrowUpRight className="w-4 h-4 text-[#D4F07D]" />
              </button>
            </form>
          )}
        </FadeIn>
      </section>

      {/* 3. STAGED FUNDING MILESTONES & OUTCOME REPORTING */}
      <section className="bg-[#153f2b] text-[#FAF8F2] py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <FadeIn className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="exact-body text-xs font-bold tracking-[0.16em] uppercase !text-[#D4F07D] mb-2">
                STAGED FUNDING &amp; IMPACT
              </p>
              <h2 className="displayFont text-3xl sm:text-5xl font-bold leading-[1.06] tracking-[-2px] !text-white">
                Release capital as milestones are proven.
              </h2>
            </div>

            <div className="inline-flex items-center gap-2 exact-body text-xs !text-[#FAF8F2]/80 font-medium">
              <Globe2 className="w-4 h-4 text-[#D4F07D]" />
              <span>Disbursement &amp; evidence review simulated in demo</span>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {milestones.map((m) => (
              <div
                key={m.id}
                className="rounded-[24px] bg-[#FAF8F2]/10 border border-[#FAF8F2]/15 p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="exact-body text-xs font-extrabold uppercase tracking-wider !text-[#D4F07D]">
                      {m.stageLabel} · {m.allocation}
                    </span>
                    {m.approved ? (
                      <span className="inline-flex items-center gap-1 exact-body text-[11px] font-bold bg-[#D4F07D] text-[#153f2b] px-2.5 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Approved
                      </span>
                    ) : (
                      <span className="exact-body text-[11px] font-semibold bg-[#FAF8F2]/15 !text-[#FAF8F2]/80 px-2.5 py-0.5 rounded-full">
                        Pending review
                      </span>
                    )}
                  </div>

                  <h3 className="displayFont text-xl font-bold !text-white leading-snug">
                    {m.title}
                  </h3>

                  <p className="exact-body text-xs sm:text-sm !text-[#FAF8F2]/75 leading-relaxed">
                    {m.evidenceSummary}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#FAF8F2]/15">
                  {m.approved ? (
                    <span className="exact-body text-xs font-semibold !text-[#D4F07D]">
                      Milestone evidence confirmed (Simulated)
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => approveMilestone(m.id)}
                      className="inline-flex items-center gap-2 bg-[#D4F07D] hover:bg-[#C5E663] text-[#153f2b] exact-body text-xs font-bold px-4 py-2.5 rounded-full transition-colors cursor-pointer"
                    >
                      <span>Approve milestone</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CLOSING LINK TO EXPLORE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="rounded-[28px] bg-[#E5F3D4] border border-[#153f2b]/12 p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <div className="inline-flex items-center gap-2 exact-body text-xs font-bold uppercase tracking-[0.14em] text-[#153f2b]">
              <Building2 className="w-4 h-4 text-[#FF6B2B]" />
              <span>SEMAFORM FOUNDATION · GRANT SWAP</span>
            </div>
            <h2 className="displayFont text-2xl sm:text-3xl font-bold tracking-[-1.2px] text-[#153f2b]">
              Explore active opportunities across regions.
            </h2>
          </div>

          <Link
            href="/explore"
            className="inline-flex items-center gap-2 bg-[#153f2b] hover:bg-[#0E2B1B] text-[#FAF8F2] exact-body text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-full transition-colors shrink-0"
          >
            <span>Explore grants</span>
            <ArrowUpRight className="w-4 h-4 text-[#D4F07D]" />
          </Link>
        </FadeIn>
      </section>
    </div>
  );
}
