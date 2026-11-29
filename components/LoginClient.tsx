"use client";

import { useState } from "react";
import Link from "next/link";
import FadeIn from "./FadeIn";

type IconProps = { className?: string };

function ArrowRight({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7" /></svg>;
}

function ArrowUpRight({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" /></svg>;
}

function Building2({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18M6 12H4a2 2 0 0 0-2 2v8h20v-8a2 2 0 0 0-2-2h-2M10 6h4M10 10h4M10 14h4M10 18h4" /></svg>;
}

function CheckCircle2({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="m8 12 2.5 2.5L16 9" /></svg>;
}

function HandHeart({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11.5 12.5 9 10a2 2 0 0 0-3 2.5l4.5 5a4 4 0 0 0 3 1.5H18a3 3 0 0 0 3-3v-2a2 2 0 0 0-2-2h-3" /><path d="M2 12h3M2 16h4M15 5a2.5 2.5 0 0 0-4 3l2 2 2-2a2.5 2.5 0 0 0 4-3 2.5 2.5 0 0 0-4 0Z" /></svg>;
}

function Landmark({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m3 9 9-7 9 7M4 10h16M5 10v9M9 10v9M15 10v9M19 10v9M3 22h18M3 19h18" /></svg>;
}

function Lock({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>;
}

function Mail({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-9 6a2 2 0 0 1-2 0L2 7" /></svg>;
}

function ShieldCheck({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></svg>;
}

type RoleId = "nonprofit" | "volunteer" | "funder";

interface RoleOption {
  id: RoleId;
  label: string;
  tagline: string;
  demoEmail: string;
  destinationHref: string;
  destinationLabel: string;
  cardBg: string;
  perks: string[];
}

const ROLES: RoleOption[] = [
  {
    id: "nonprofit",
    label: "Nonprofit Organization",
    tagline:
      "Discover geo-matched grants, verify documents, and track milestones.",
    demoEmail: "team@coastalcanopy.org",
    destinationHref: "/explore",
    destinationLabel: "Continue to Explore Grants",
    cardBg: "bg-[#E5F3D4]",
    perks: [
      "Document verification & readiness checklist",
      "Geo-matched grants across Africa, North America & Europe",
      "Corporate volunteer support & Handshake nominations",
    ],
  },
  {
    id: "volunteer",
    label: "Corporate Volunteer",
    tagline:
      "Contribute finance, tech, legal, or strategy skills to verified causes.",
    demoEmail: "chidi.mensah@partnercorp.com",
    destinationHref: "/how-it-works",
    destinationLabel: "View Volunteer Journey",
    cardBg: "bg-[#FCE4D6]",
    perks: [
      "Geo-matched nonprofit support requests",
      "Shared workspace & logged volunteer hours",
      "Skills showcase across finance, AI, legal & M&E",
    ],
  },
  {
    id: "funder",
    label: "Funder & Partner",
    tagline:
      "Review vetted applications, fund staged milestones, and join Deal Circles.",
    demoEmail: "grants@horizonimpact.org",
    destinationHref: "/for-funders",
    destinationLabel: "Open Funder Workspace",
    cardBg: "bg-[#F7F1C6]",
    perks: [
      "Pre-screened, geo-tagged nonprofit proposals",
      "Evidence-backed staged milestone approvals",
      "Direct introductions via Handshake Deal Circles",
    ],
  },
];

function RoleIcon({ id }: { id: RoleId }) {
  const cls = "w-5 h-5 text-[#153f2b] shrink-0";
  switch (id) {
    case "nonprofit":
      return <Building2 className={cls} />;
    case "volunteer":
      return <HandHeart className={cls} />;
    case "funder":
      return <Landmark className={cls} />;
  }
}

export default function LoginClient() {
  const [selectedRole, setSelectedRole] = useState<RoleId>("nonprofit");
  const [email, setEmail] = useState(ROLES[0].demoEmail);
  const [password, setPassword] = useState("••••••••••••");
  const [signedInRole, setSignedInRole] = useState<RoleOption | null>(null);

  const activeRole = ROLES.find((role) => role.id === selectedRole) || ROLES[0];

  const handleSelectRole = (role: RoleOption) => {
    setSelectedRole(role.id);
    setEmail(role.demoEmail);
    setSignedInRole(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSignedInRole(activeRole);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 md:pt-16 md:pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* LEFT COLUMN: ROLE SELECTOR */}
        <FadeIn className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <p className="inline-flex items-center gap-2.5 exact-body text-xs font-bold tracking-[0.18em] uppercase text-[#153f2b]">
              <span
                className="w-2.5 h-2.5 rounded-full bg-[#FF6B2B] shrink-0"
                aria-hidden="true"
              />
              <span>GRANT SWAP · ROLE ACCESS</span>
            </p>

            <h1 className="hero-display">
              Welcome back
              <span className="block hero-editorial mt-1">
                to your mission.
              </span>
            </h1>

            <p className="exact-body text-sm sm:text-base text-[#4A6656] font-medium max-w-lg leading-relaxed">
              Choose your role to sign in or preview a connected Grant Swap
              workspace. Demo authentication is simulated for preview purposes.
            </p>
          </div>

          <div className="space-y-3.5">
            {ROLES.map((role) => {
              const isSelected = role.id === selectedRole;
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => handleSelectRole(role)}
                  className={`w-full text-left rounded-[24px] p-5 border transition-all cursor-pointer ${
                    isSelected
                      ? `${role.cardBg} border-[#153f2b] shadow-[3px_3px_0px_#153f2b]`
                      : "bg-white border-[#153f2b]/12 hover:border-[#153f2b]/35"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-white/90 border border-[#153f2b]/10 flex items-center justify-center shrink-0 mt-0.5">
                        <RoleIcon id={role.id} />
                      </div>
                      <div className="space-y-1">
                        <h2 className="displayFont text-lg sm:text-xl font-bold text-[#153f2b]">
                          {role.label}
                        </h2>
                        <p className="exact-body text-xs sm:text-sm text-[#4A6656] font-medium">
                          {role.tagline}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`exact-body text-[11px] font-bold px-3 py-1 rounded-full shrink-0 ${
                        isSelected
                          ? "bg-[#153f2b] text-[#D4F07D]"
                          : "bg-[#FAF8F2] text-[#4A6656]"
                      }`}
                    >
                      {isSelected ? "Selected" : "Select"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </FadeIn>

        {/* RIGHT COLUMN: SIGN IN FORM */}
        <FadeIn
          delay={0.12}
          className="lg:col-span-6 rounded-[28px] bg-white border border-[#153f2b]/15 p-6 sm:p-8 md:p-10 space-y-6 shadow-2xs"
        >
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#153f2b]/10">
            <div>
              <p className="exact-body text-xs font-bold uppercase tracking-wider text-[#4A6656]">
                SIGNING IN AS
              </p>
              <h2 className="displayFont text-2xl font-bold text-[#153f2b] mt-0.5">
                {activeRole.label}
              </h2>
            </div>

            <span className="inline-flex items-center gap-1.5 exact-body text-[11px] font-bold uppercase tracking-wider bg-[#E5F3D4] text-[#153f2b] px-3 py-1 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5 text-[#16a34a]" />
              Simulated Demo
            </span>
          </div>

          {signedInRole ? (
            <div className="rounded-2xl bg-[#E5F3D4] border border-[#153f2b]/20 p-6 space-y-4">
              <div className="flex items-center gap-2.5 text-[#153f2b]">
                <CheckCircle2 className="w-5 h-5 text-[#16a34a] shrink-0" />
                <h3 className="displayFont text-xl font-bold">
                  Signed in as {signedInRole.label}
                </h3>
              </div>

              <p className="exact-body text-xs sm:text-sm text-[#4A6656] font-medium leading-relaxed">
                Demo session active for <strong>{email}</strong>. Jump directly
                into your role workspace below:
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href={signedInRole.destinationHref}
                  className="inline-flex items-center gap-2 bg-[#153f2b] hover:bg-[#0E2B1B] text-[#FAF8F2] exact-body text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition-colors"
                >
                  <span>{signedInRole.destinationLabel}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D4F07D]" />
                </Link>

                <button
                  type="button"
                  onClick={() => setSignedInRole(null)}
                  className="exact-body text-xs font-bold text-[#153f2b] underline underline-offset-4 cursor-pointer"
                >
                  Switch account
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block exact-body text-xs font-bold uppercase tracking-wider text-[#153f2b] mb-1.5">
                  Work or Organization Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#4A6656] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@organization.org"
                    className="w-full rounded-xl border border-[#153f2b]/20 bg-[#FAF8F2] pl-10 pr-4 py-3 exact-body text-sm text-[#153f2b] focus:outline-none focus:border-[#153f2b]"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block exact-body text-xs font-bold uppercase tracking-wider text-[#153f2b]">
                    Password
                  </label>
                  <span className="exact-body text-[11px] font-medium text-[#4A6656]">
                    Pre-filled for demo preview
                  </span>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#4A6656] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-[#153f2b]/20 bg-[#FAF8F2] pl-10 pr-4 py-3 exact-body text-sm text-[#153f2b] focus:outline-none focus:border-[#153f2b]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#D4F07D] hover:bg-[#C5E663] text-[#153f2b] exact-body text-sm font-bold px-6 py-3.5 rounded-full transition-colors cursor-pointer"
              >
                <span>Sign in as {activeRole.label}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* Role Highlights */}
          <div className="rounded-2xl bg-[#FAF8F2] border border-[#153f2b]/10 p-4 space-y-2">
            <p className="exact-body text-xs font-bold text-[#153f2b]">
              Included in this workspace:
            </p>
            <ul className="space-y-1.5">
              {activeRole.perks.map((perk) => (
                <li
                  key={perk}
                  className="flex items-center gap-2 exact-body text-xs text-[#4A6656] font-medium"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#16a34a] shrink-0" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#153f2b]/10 exact-body text-xs text-[#4A6656] font-medium">
            <span>New to Grant Swap?</span>
            <Link
              href="/get-started"
              className="inline-flex items-center gap-1 font-bold text-[#153f2b] hover:text-[#FF6B2B]"
            >
              <span>Create a free organization or volunteer profile</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
