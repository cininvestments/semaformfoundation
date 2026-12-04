"use client";

import { useState } from "react";
import Link from "next/link";
import FadeIn from "./FadeIn";

type IconProps = { className?: string };

function ArrowUpRight({ className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

function Award({ className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="8" r="6" />
      <path d="m8.2 13-1.3 8 5.1-3 5.1 3-1.3-8" />
    </svg>
  );
}

function Briefcase({ className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="3" y="7" width="18" height="14" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18m-11 0v2h4v-2" />
    </svg>
  );
}

function Building2({ className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18M4 22h16M9 6h1m4 0h1m-6 4h1m4 0h1m-6 4h1m4 0h1m-4 8v-4h2v4" />
    </svg>
  );
}

function Code2({ className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m16 18 6-6-6-6M8 6l-6 6 6 6m6-16-4 20" />
    </svg>
  );
}

function Handshake({ className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m11 17 2 2a2 2 0 0 0 3-1l1-1 1-1a2 2 0 0 0 0-3l-5-5-3 1-3-2-5 5a2 2 0 0 0 0 3l2 2a2 2 0 0 0 3 0l1-1m3-8 2-2a2 2 0 0 1 3 0l3 3m-14-1 2-2a2 2 0 0 1 3 0l1 1m-7 9 2 2m2-4 3 3" />
    </svg>
  );
}

function Users({ className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m6-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm10 10v-2a4 4 0 0 0-3-3.87m-1-12.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

type TeamTrack = "All" | "Leadership & Strategy" | "Technology & Operations";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  track: Exclude<TeamTrack, "All">;
  bio: string;
  portraitFrameBg: string;
  image: string;
  imageAlt: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "adamu-ad-maikori",
    name: "Adamu Ad Maikori",
    role: "Chief Operations Officer (COO)",
    track: "Technology & Operations",
    bio: "IT and digital media specialist with 15+ years of experience delivering web, branding, marketing, IT, and creative digital solutions.",
    portraitFrameBg: "bg-[#9AD97A]",
    image: "/images/team-leadership1.png",
    imageAlt: "Portrait of Adamu Ad Maikori",
  },
  {
    id: "folasade-albana",
    name: "Folasade Albana",
    role: "Chief Executive Officer (CEO)",
    track: "Leadership & Strategy",
    bio: "People operations and project management executive bringing 15+ years of cross-sector experience to strategic leadership, technology, and innovation.",
    portraitFrameBg: "bg-[#9AD97A]",
    image: "/images/team-leadership2.png",
    imageAlt: "Portrait of Folasade Albana",
  },
  {
    id: "ekah-francis-ayomide",
    name: "Ekah Francis Ayomide",
    role: "Managing Partner & Chief Technology Officer (CTO)",
    track: "Technology & Operations",
    bio: "Technology Lead at Semaform Foundation, building Grant Swap so nonprofits can find the right grants faster, with AI help to check fit, instead of searching alone and guessing.",
    portraitFrameBg: "bg-[#9AD97A]",
    image: "/images/team-ekah-francis-ayomide.jpg",
    imageAlt: "Portrait of Ekah Francis Ayomide",
  },
  {
    id: "ifeyinwa-inegbedion",
    name: "Ifeyinwa Inegbedion",
    role: "Deal Execution Lead / Strategic Projects Director",
    track: "Leadership & Strategy",
    bio: "Management and strategic human resources leader with expertise in talent acquisition, employee relations, and organizational development.",
    portraitFrameBg: "bg-[#9AD97A]",
    image: "/images/team-leadership4.png",
    imageAlt: "Portrait of Ifeyinwa Inegbedion",
  },
  {
    id: "chaste-inegbedion",
    name: "Chaste Inegbedion",
    role: "Head of Happiness",
    track: "Leadership & Strategy",
    bio: "Chief strategist focused on decisions that maximize measurable global impact and revenue.",
    portraitFrameBg: "bg-[#9AD97A]",
    image: "/images/team-people1.png",
    imageAlt: "Portrait of Chaste Inegbedion",
  },
];

const TRACKS: TeamTrack[] = [
  "All",
  "Leadership & Strategy",
  "Technology & Operations",
];

export default function OurTeamClient() {
  const [selectedTrack, setSelectedTrack] = useState<TeamTrack>("All");

  const visibleMembers =
    selectedTrack === "All"
      ? TEAM_MEMBERS
      : TEAM_MEMBERS.filter((member) => member.track === selectedTrack);

  return (
    <div className="space-y-16 md:space-y-24 pb-16">
      {/* 1. HEADER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-2 md:pt-14">
        <FadeIn className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-4">
            <p className="inline-flex items-center gap-2 exact-body text-xs font-bold tracking-[0.18em] uppercase text-[#4A6656]">
              <Users className="w-3.5 h-3.5 text-[#FF6B2B] shrink-0" />
              <span>
                THE PEOPLE BEHIND THE MISSION · GRANT SWAP BY SEMAFORM
              </span>
            </p>

            <h1 className="hero-display">Meet our team.</h1>

            <p className="exact-body text-sm sm:text-base text-[#4A6656] font-medium max-w-2xl leading-relaxed">
              We bring together experience in operations, technology, strategy,
              and community building to help good missions go further across
              Grant Swap and the Handshake Summit &amp; Awards.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            {TRACKS.map((track) => {
              const active = selectedTrack === track;
              return (
                <button
                  key={track}
                  type="button"
                  onClick={() => setSelectedTrack(track)}
                  className={`exact-body text-xs font-bold px-4 py-2.5 rounded-full transition-colors cursor-pointer ${
                    active
                      ? "bg-[#153f2b] text-[#FAF8F2]"
                      : "bg-white text-[#153f2b] border border-[#153f2b]/15 hover:bg-[#E5F3D4]"
                  }`}
                >
                  {track}
                </button>
              );
            })}
          </div>
        </FadeIn>
      </section>

      {/* 2. TEAM CARDS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {visibleMembers.map((member, idx) => (
            <FadeIn
              key={member.id}
              delay={idx * 0.05}
              className="group rounded-[24px] bg-white border border-[#153f2b]/12 p-5 sm:p-6 flex flex-col justify-between space-y-5 shadow-2xs"
            >
              <div className="space-y-4">
                <div
                  className={`relative aspect-[4/3.6] overflow-hidden rounded-2xl ${member.portraitFrameBg}`}
                >
                  <img
                    src={member.image}
                    alt={member.imageAlt}
                    className="w-full h-full object-cover object-top scale-100 group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                </div>

                <div className="space-y-1.5">
                  <h2 className="displayFont text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#153f2b]">
                    {member.name}
                  </h2>
                  <p className="inline-flex items-center gap-1.5 exact-body text-xs sm:text-sm font-bold text-[#153f2b]">
                    {member.track === "Technology & Operations" ? (
                      <Code2 className="w-3.5 h-3.5 text-[#16a34a] shrink-0" />
                    ) : (
                      <Briefcase className="w-3.5 h-3.5 text-[#FF6B2B] shrink-0" />
                    )}
                    <span>{member.role}</span>
                  </p>
                </div>

                <p className="exact-body text-xs sm:text-sm text-[#4A6656] font-medium leading-relaxed">
                  {member.bio}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* 3. FOCUSED CLOSING BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="rounded-[28px] bg-[#E5F3D4] border border-[#153f2b]/12 p-7 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <div className="inline-flex items-center gap-2 exact-body text-xs font-bold uppercase tracking-[0.14em] text-[#153f2b]">
              <Building2 className="w-4 h-4 text-[#FF6B2B]" />
              <span>SEMAFORM FOUNDATION · GRANT SWAP</span>
            </div>
            <h2 className="displayFont text-2xl sm:text-3xl font-bold tracking-[-1.2px] text-[#153f2b]">
              Partner with our team or join a Handshake edition.
            </h2>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/handshake-summit"
              className="inline-flex items-center gap-2 bg-[#153f2b] hover:bg-[#0E2B1B] text-[#FAF8F2] exact-body text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-full transition-colors"
            >
              <Handshake className="w-4 h-4 text-[#D4F07D]" />
              <span>Handshake Summit</span>
              <ArrowUpRight className="w-4 h-4 text-[#D4F07D]" />
            </Link>
            <Link
              href="/get-started"
              className="inline-flex items-center gap-2 bg-white hover:bg-[#FAF8F2] text-[#153f2b] border border-[#153f2b]/20 exact-body text-xs sm:text-sm font-bold px-5 py-3.5 rounded-full transition-colors"
            >
              <Award className="w-4 h-4" />
              <span>Get started</span>
            </Link>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
