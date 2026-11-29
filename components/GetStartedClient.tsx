"use client";

import { useState } from "react";
import Link from "next/link";
import FadeIn from "./FadeIn";

type IconProps = { className?: string };

function ArrowRight({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

function ArrowUpRight({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

function Building2({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" />
      <path d="M8 9v.01M8 12v.01M8 15v.01M8 18v.01M16 14v.01M16 17v.01" />
    </svg>
  );
}

function CheckCircle2({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m8 12 3 3 5-6" />
    </svg>
  );
}

function FileCheck2({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M8 14l2.5 2.5L16 11" />
    </svg>
  );
}

function HandHeart({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 14h2a2 2 0 0 0 2-2 2 2 0 0 0-2-2h-3c-1.7 0-2.5.5-3.5 1.5L4 14" />
      <path d="m4 14-2 2 6 6 2-2h6l6-6a2 2 0 0 0-3-3l-4 3" />
      <path d="M12 8s-3-1.8-3-4a2 2 0 0 1 4-1 2 2 0 0 1 4 1c0 2.2-3 4-3 4l-1 1z" />
    </svg>
  );
}

function Landmark({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m3 10 9-7 9 7M4 10h16M5 21h14M7 10v8M12 10v8M17 10v8M3 21h18" />
    </svg>
  );
}

function MapPin({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function ShieldCheck({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function Sparkles({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3ZM19 14l1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14ZM5 2l.8 2.2L8 5l-2.2.8L5 8l-.8-2.2L2 5l2.2-.8L5 2Z" />
    </svg>
  );
}

type OnboardingRole = "nonprofit" | "volunteer" | "funder";

interface RoleConfig {
  id: OnboardingRole;
  title: string;
  badge: string;
  description: string;
  cardBg: string;
  orgLabel: string;
  orgPlaceholder: string;
  focusLabel: string;
  focusOptions: string[];
  nextHref: string;
  nextLabel: string;
  checklist: string[];
}

const ROLE_CONFIGS: Record<OnboardingRole, RoleConfig> = {
  nonprofit: {
    id: "nonprofit",
    title: "Nonprofit Organization",
    badge: "Free for nonprofits",
    description:
      "Create your profile, geo-tag your headquarters and programme sites, verify registration documents, and match with grants and corporate volunteers.",
    cardBg: "bg-[#E5F3D4]",
    orgLabel: "Organization Legal Name *",
    orgPlaceholder: "e.g., Coastal Canopy Collective",
    focusLabel: "Primary Cause Area",
    focusOptions: [
      "Climate & Environmental Resilience",
      "Education & Youth Empowerment",
      "Community Health & Wellbeing",
      "Women's Economic Equity",
      "Civic Tech & Governance",
    ],
    nextHref: "/explore",
    nextLabel: "Browse matched grants",
    checklist: [
      "Registration certificate & tax-exempt status (EIN, CAC, Charity Commission)",
      "Headquarters & programme city geo-tagging",
      "Readiness check & corporate volunteer matching",
    ],
  },
  volunteer: {
    id: "volunteer",
    title: "Corporate Volunteer",
    badge: "Pro-bono impact",
    description:
      "Showcase your finance, technology, legal, AI, or grant-writing skills and accept geo-matched requests from verified grassroots nonprofits.",
    cardBg: "bg-[#FCE4D6]",
    orgLabel: "Company / Employer *",
    orgPlaceholder: "e.g., Horizon Technologies",
    focusLabel: "Primary Skill Track",
    focusOptions: [
      "Grant Writing & Proposal Development",
      "Budgeting, Audit & Financial Modelling",
      "Software, Web & AI Automation",
      "Legal, Compliance & Governance",
      "Monitoring, Evaluation & Data Storytelling",
    ],
    nextHref: "/how-it-works",
    nextLabel: "Explore volunteer workflow",
    checklist: [
      "Skills profile & monthly hours availability",
      "Geo-matched nonprofit support scopes",
      "Shared workspace & verified CSR hours log",
    ],
  },
  funder: {
    id: "funder",
    title: "Funder & Partner",
    badge: "Staged accountability",
    description:
      "Publish regional or global funding calls, review document-verified applications, release staged milestones, and join Handshake Deal Circles.",
    cardBg: "bg-[#F7F1C6]",
    orgLabel: "Foundation / Institution Name *",
    orgPlaceholder: "e.g., Meridian Impact Foundation",
    focusLabel: "Funding Focus",
    focusOptions: [
      "Climate Finance & Adaptation",
      "Grassroots Community Development",
      "Education & Workforce Pathways",
      "Gender-Lens & Inclusive Growth",
      "Digital Public Goods & Civic AI",
    ],
    nextHref: "/for-funders",
    nextLabel: "Open funder workspace",
    checklist: [
      "Regional & sector eligibility criteria",
      "Evidence-backed staged milestone approvals",
      "Direct introductions via Handshake Deal Circles",
    ],
  },
};

const REGIONS = ["Africa", "North America", "Europe", "Global"] as const;

export default function GetStartedClient() {
  const [role, setRole] = useState<OnboardingRole>("nonprofit");
  const [orgName, setOrgName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [region, setRegion] = useState<string>("Africa");
  const [cityCountry, setCityCountry] = useState("");
  const [focus, setFocus] = useState(ROLE_CONFIGS.nonprofit.focusOptions[0]);
  const [regNumber, setRegNumber] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const activeConfig = ROLE_CONFIGS[role];

  const handleRoleChange = (nextRole: OnboardingRole) => {
    setRole(nextRole);
    setFocus(ROLE_CONFIGS[nextRole].focusOptions[0]);
    setSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orgName.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20 md:pt-14 md:pb-24 space-y-12">
      {/* HEADER */}
      <FadeIn className="max-w-3xl space-y-4">
        <p className="inline-flex items-center gap-2.5 exact-body text-xs font-bold tracking-[0.18em] uppercase text-[#153f2b]">
          <span
            className="w-2.5 h-2.5 rounded-full bg-[#FF6B2B] shrink-0"
            aria-hidden="true"
          />
          <span>START YOUR JOURNEY · GRANT SWAP BY SEMAFORM</span>
        </p>

        <h1 className="hero-display">
          Bring your mission.
          <span className="block hero-editorial mt-1">Build from here.</span>
        </h1>

        <p className="exact-body text-sm sm:text-base text-[#4A6656] font-medium max-w-2xl leading-relaxed">
          Select how you want to participate, set your region and focus area,
          and launch your simulated Grant Swap workspace in under two minutes.
        </p>
      </FadeIn>

      {/* ROLE SELECTION CARDS */}
      <FadeIn delay={0.05} className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {(["nonprofit", "volunteer", "funder"] as OnboardingRole[]).map(
          (key) => {
            const item = ROLE_CONFIGS[key];
            const isSelected = role === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleRoleChange(key)}
                className={`text-left rounded-[24px] p-6 border transition-all flex flex-col justify-between space-y-4 cursor-pointer ${
                  isSelected
                    ? `${item.cardBg} border-[#153f2b] shadow-[4px_4px_0px_#153f2b]`
                    : "bg-white border-[#153f2b]/12 hover:border-[#153f2b]/35"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-xl bg-white/90 border border-[#153f2b]/10 flex items-center justify-center">
                      {key === "nonprofit" && (
                        <Building2 className="w-5 h-5 text-[#153f2b]" />
                      )}
                      {key === "volunteer" && (
                        <HandHeart className="w-5 h-5 text-[#153f2b]" />
                      )}
                      {key === "funder" && (
                        <Landmark className="w-5 h-5 text-[#153f2b]" />
                      )}
                    </div>

                    <span className="exact-body text-[11px] font-bold px-3 py-1 rounded-full bg-white/85 text-[#153f2b]">
                      {item.badge}
                    </span>
                  </div>

                  <h2 className="displayFont text-xl font-bold text-[#153f2b]">
                    {item.title}
                  </h2>

                  <p className="exact-body text-xs sm:text-sm text-[#4A6656] font-medium leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between exact-body text-xs font-bold text-[#153f2b]">
                  <span>{isSelected ? "Active selection" : "Choose role"}</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </button>
            );
          },
        )}
      </FadeIn>

      {/* ONBOARDING FORM + LIVE PREVIEW */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <FadeIn
          delay={0.1}
          className="lg:col-span-7 rounded-[28px] bg-white border border-[#153f2b]/15 p-6 sm:p-8 md:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-[#153f2b]/10">
            <div>
              <p className="exact-body text-xs font-bold uppercase tracking-wider text-[#4A6656]">
                STEP 1 · PROFILE &amp; GEO-TAGGING
              </p>
              <h2 className="displayFont text-2xl font-bold text-[#153f2b] mt-0.5">
                {activeConfig.title} Setup
              </h2>
            </div>

            <span className="inline-flex items-center gap-1.5 exact-body text-[11px] font-bold uppercase tracking-wider bg-[#E5F3D4] text-[#153f2b] px-3 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-[#FF6B2B]" />
              Simulated Onboarding
            </span>
          </div>

          {submitted ? (
            <div className="rounded-2xl bg-[#E5F3D4] border border-[#153f2b]/20 p-6 sm:p-7 space-y-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#16a34a] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h3 className="displayFont text-2xl font-bold text-[#153f2b]">
                    Workspace ready for {orgName}
                  </h3>
                  <p className="exact-body text-xs sm:text-sm text-[#4A6656] font-medium">
                    Tagged to <strong>{region}</strong>
                    {cityCountry ? ` (${cityCountry})` : ""} · Focus:{" "}
                    <strong>{focus}</strong>
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-white/85 border border-[#153f2b]/10 p-4 space-y-1.5 exact-body text-xs text-[#153f2b]">
                <p className="font-bold flex items-center gap-1.5">
                  <FileCheck2 className="w-4 h-4 text-[#16a34a]" />
                  <span>Simulated Verification &amp; Match Status</span>
                </p>
                <p className="text-[#4A6656]">
                  {role === "nonprofit"
                    ? "Initial profile checks passed. Geo-matched grants and volunteer requests are ready to browse."
                    : role === "volunteer"
                      ? "Skills profile indexed. Geo-matched nonprofit scopes are ready for collaboration."
                      : "Funder criteria saved. Incoming verified nonprofit proposals are ready for review."}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href={activeConfig.nextHref}
                  className="inline-flex items-center gap-2 bg-[#153f2b] hover:bg-[#0E2B1B] text-[#FAF8F2] exact-body text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-full transition-colors"
                >
                  <span>{activeConfig.nextLabel}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D4F07D]" />
                </Link>

                <Link
                  href="/handshake-summit"
                  className="inline-flex items-center gap-2 bg-white hover:bg-[#FAF8F2] text-[#153f2b] border border-[#153f2b]/20 exact-body text-xs sm:text-sm font-bold px-5 py-3.5 rounded-full transition-colors"
                >
                  <span>Explore Handshake Summit</span>
                </Link>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="exact-body text-xs font-bold text-[#153f2b] underline underline-offset-4 ml-auto cursor-pointer"
                >
                  Edit details
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block exact-body text-xs font-bold uppercase tracking-wider text-[#153f2b] mb-1.5">
                    {activeConfig.orgLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    placeholder={activeConfig.orgPlaceholder}
                    className="w-full rounded-xl border border-[#153f2b]/20 bg-[#FAF8F2] px-4 py-2.5 exact-body text-sm text-[#153f2b] focus:outline-none focus:border-[#153f2b]"
                  />
                </div>

                <div>
                  <label className="block exact-body text-xs font-bold uppercase tracking-wider text-[#153f2b] mb-1.5">
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="e.g., Amara Okafor"
                    className="w-full rounded-xl border border-[#153f2b]/20 bg-[#FAF8F2] px-4 py-2.5 exact-body text-sm text-[#153f2b] focus:outline-none focus:border-[#153f2b]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block exact-body text-xs font-bold uppercase tracking-wider text-[#153f2b] mb-1.5">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@organization.org"
                    className="w-full rounded-xl border border-[#153f2b]/20 bg-[#FAF8F2] px-4 py-2.5 exact-body text-sm text-[#153f2b] focus:outline-none focus:border-[#153f2b]"
                  />
                </div>

                <div>
                  <label className="block exact-body text-xs font-bold uppercase tracking-wider text-[#153f2b] mb-1.5">
                    {activeConfig.focusLabel}
                  </label>
                  <select
                    value={focus}
                    onChange={(e) => setFocus(e.target.value)}
                    className="w-full rounded-xl border border-[#153f2b]/20 bg-[#FAF8F2] px-4 py-2.5 exact-body text-sm text-[#153f2b] focus:outline-none focus:border-[#153f2b]"
                  >
                    {activeConfig.focusOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block exact-body text-xs font-bold uppercase tracking-wider text-[#153f2b] mb-1.5">
                    Primary Region Tag
                  </label>
                  <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="w-full rounded-xl border border-[#153f2b]/20 bg-[#FAF8F2] px-4 py-2.5 exact-body text-sm text-[#153f2b] focus:outline-none focus:border-[#153f2b]"
                  >
                    {REGIONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block exact-body text-xs font-bold uppercase tracking-wider text-[#153f2b] mb-1.5">
                    City &amp; Country
                  </label>
                  <input
                    type="text"
                    value={cityCountry}
                    onChange={(e) => setCityCountry(e.target.value)}
                    placeholder="e.g., Lagos, Nigeria"
                    className="w-full rounded-xl border border-[#153f2b]/20 bg-[#FAF8F2] px-4 py-2.5 exact-body text-sm text-[#153f2b] focus:outline-none focus:border-[#153f2b]"
                  />
                </div>
              </div>

              {role === "nonprofit" && (
                <div>
                  <label className="block exact-body text-xs font-bold uppercase tracking-wider text-[#153f2b] mb-1.5">
                    Registration / Tax ID (Optional in Demo)
                  </label>
                  <input
                    type="text"
                    value={regNumber}
                    onChange={(e) => setRegNumber(e.target.value)}
                    placeholder="e.g., CAC IT/142890, US 501(c)(3) EIN, or UK Charity No."
                    className="w-full rounded-xl border border-[#153f2b]/20 bg-[#FAF8F2] px-4 py-2.5 exact-body text-sm text-[#153f2b] focus:outline-none focus:border-[#153f2b]"
                  />
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#D4F07D] hover:bg-[#C5E663] text-[#153f2b] exact-body text-sm font-bold px-7 py-3.5 rounded-full transition-colors cursor-pointer"
                >
                  <span>Create demo profile</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <Link
                  href="/login"
                  className="exact-body text-xs font-bold text-[#4A6656] hover:text-[#153f2b] underline underline-offset-4"
                >
                  Already have an account? Log in
                </Link>
              </div>
            </form>
          )}
        </FadeIn>

        {/* RIGHT SIDEBAR: WHAT UNLOCKS */}
        <FadeIn
          delay={0.15}
          className="lg:col-span-5 rounded-[28px] bg-[#153f2b] text-[#FAF8F2] p-6 sm:p-8 space-y-6"
        >
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 exact-body text-xs font-bold uppercase tracking-wider !text-[#D4F07D]">
              <ShieldCheck className="w-4 h-4" />
              <span>WHAT YOU UNLOCK</span>
            </span>
            <h3 className="displayFont text-2xl sm:text-3xl font-bold tracking-[-0.02em] !text-white">
              Built for verified trust and real follow-through.
            </h3>
          </div>

          <ul className="space-y-3.5">
            {activeConfig.checklist.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 exact-body text-xs sm:text-sm !text-[#FAF8F2]/85 leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 text-[#D4F07D] shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="rounded-2xl bg-[#FAF8F2]/10 border border-[#FAF8F2]/15 p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold !text-[#D4F07D]">
              <MapPin className="w-4 h-4 shrink-0" />
              <span>Geo-Tagging Coverage</span>
            </div>
            <p className="exact-body text-xs !text-[#FAF8F2]/75 leading-relaxed">
              Every organization, grant, volunteer request, and Handshake
              edition is structured across Africa, North America, and Europe.
            </p>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
