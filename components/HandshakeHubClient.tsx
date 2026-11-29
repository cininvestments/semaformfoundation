"use client";

import { useState } from "react";
import Link from "next/link";
import FadeIn from "./FadeIn";

type EditionCategory =
  | "All"
  | "Climate & Finance"
  | "Gender & Global Goals"
  | "Tech, Capital & Creativity";

interface SummitEdition {
  id: string;
  name: string;
  sidelineOf: string;
  focus: string;
  category: Exclude<EditionCategory, "All">;
  region: "Africa" | "North America" | "Europe" | "Global";
  location: string;
  dates: string;
  cardBg: string;
  image: string;
  imageAlt: string;
  hasBgOverlay?: boolean;
  agenda: string[];
  featuredHonoree: string;
  highlights: string[];
}

const EDITIONS: SummitEdition[] = [
  {
    id: "handshake-cop",
    name: "Handshake COP",
    sidelineOf: "UN Climate Conference (COP Sideline)",
    focus: "Climate finance, adaptation and community innovation.",
    category: "Climate & Finance",
    region: "Global",
    location: "Global Climate Sideline",
    dates: "Annual Sideline Edition",
    cardBg: "bg-[#E5F3D4]",
    image:
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "Community climate and sustainability leaders collaborating outdoors",
    hasBgOverlay: true,
    agenda: [
      "Morning briefing: Frontline climate adaptation & staged milestone grants",
      "Midday Deal Circles: Verified community projects with climate funds",
      "Evening recognition: Global Pioneers climate honoree showcase",
    ],
    featuredHonoree: "Coastal Canopy Collective · Community Resilience",
    highlights: [
      "Frontline adaptation grant showcases",
      "Deal Circles climate capital tables",
      "Global Pioneers climate honorees",
    ],
  },
  {
    id: "handshake-world-bank",
    name: "Handshake World Bank Spring & Annual Meetings",
    sidelineOf: "World Bank Group Meetings Sideline",
    focus: "Development finance, trade and inclusive growth.",
    category: "Climate & Finance",
    region: "North America",
    location: "Washington, D.C. & Global Editions",
    dates: "Spring & Annual Meetings",
    cardBg: "bg-[#FCE4D6]",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Development finance partners in a roundtable discussion",
    hasBgOverlay: false,
    agenda: [
      "Blended capital & milestone-based grant roundtables",
      "Regional readiness & geo-matched pipeline review (Africa, Americas, Europe)",
      "Funder & corporate finance/legal volunteer matching",
    ],
    featuredHonoree: "Lagos Civic Finance Lab · Inclusive Growth",
    highlights: [
      "Blended & milestone-based grant roundtables",
      "Regional resilience briefs (Africa, Americas, Europe)",
      "Funder & technical volunteer pairings",
    ],
  },
  {
    id: "handshake-csw",
    name: "Handshake CSW",
    sidelineOf: "UN Commission on the Status of Women Sideline",
    focus: "Women's economic empowerment and gender finance.",
    category: "Gender & Global Goals",
    region: "North America",
    location: "New York Sideline",
    dates: "March Annual Gathering",
    cardBg: "bg-[#F7F1C6]",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Women founders and mentors collaborating around a laptop",
    hasBgOverlay: true,
    agenda: [
      "Women-led grassroots grantee spotlight & readiness clinics",
      "Gender-lens philanthropy & community campaign showcases",
      "Elite Humanitarian Hall of Fame citations",
    ],
    featuredHonoree: "Nairobi Women's Enterprise Guild · Economic Equity",
    highlights: [
      "Women-led grassroots grantee spotlight",
      "Gender-lens philanthropy introductions",
      "Elite Humanitarian Hall of Fame citations",
    ],
  },
  {
    id: "handshake-unga",
    name: "Handshake UNGA",
    sidelineOf: "UN General Assembly Sideline",
    focus: "Global goals, partnerships and philanthropy.",
    category: "Gender & Global Goals",
    region: "North America",
    location: "New York Sideline",
    dates: "September High-Level Week",
    cardBg: "bg-[#E5F3D4]",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Community leaders smiling together across borders",
    hasBgOverlay: false,
    agenda: [
      "Cross-sector SDG partnership pledges & impact reporting",
      "Verified nonprofit & supporter campaign briefings",
      "Post-summit grant & volunteer pipeline introductions",
    ],
    featuredHonoree: "Sahel Youth Bridge · Cross-Border Impact",
    highlights: [
      "Cross-sector SDG partnership pledges",
      "Verified nonprofit & donor briefings",
      "Post-summit grant pipeline fast-track",
    ],
  },
  {
    id: "handshake-wef",
    name: "Handshake WEF",
    sidelineOf: "World Economic Forum, Davos Sideline",
    focus: "Trust, technology, AI and capital.",
    category: "Tech, Capital & Creativity",
    region: "Europe",
    location: "Davos & Partner Hubs",
    dates: "Winter Convening",
    cardBg: "bg-[#FCE4D6]",
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Technology and strategy team reviewing digital tools",
    hasBgOverlay: true,
    agenda: [
      "Responsible AI, data trust & digital public goods dialogues",
      "Corporate tech, cybersecurity & automation volunteer matching",
      "Institutional Deal Circles & co-funding introductions",
    ],
    featuredHonoree: "CivicGrid Open Data · Digital Resilience",
    highlights: [
      "Responsible AI & digital public goods dialogues",
      "Corporate skills & pro-bono tech matching",
      "Institutional Deal Circles introductions",
    ],
  },
  {
    id: "handshake-cannes-lions",
    name: "Handshake Lions Cannes Festival",
    sidelineOf: "Cannes Lions Sideline",
    focus: "Creativity, brands and purpose driven storytelling.",
    category: "Tech, Capital & Creativity",
    region: "Europe",
    location: "Cannes Sideline",
    dates: "June Festival Edition",
    cardBg: "bg-[#F7F1C6]",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Creative storytellers and campaign strategists in workshop",
    hasBgOverlay: false,
    agenda: [
      "Impact storytelling & public campaign amplification labs",
      "Purpose-led brand & sponsor partnerships",
      "Community campaign spotlight & Handshake awards",
    ],
    featuredHonoree: "StoryBridge Collective · Purpose Storytelling",
    highlights: [
      "Impact storytelling & campaign amplification",
      "Purpose-led brand & sponsor partnerships",
      "Community campaign spotlight & awards",
    ],
  },
];

const CATEGORIES: EditionCategory[] = [
  "All",
  "Climate & Finance",
  "Gender & Global Goals",
  "Tech, Capital & Creativity",
];

const DEAL_CIRCLES = [
  {
    id: "dc-1",
    title: "Frontline Climate & Adaptation Circle",
    region: "Africa · East & West Hubs",
    focus: "Staged Milestone Grants ($25k–$100k)",
    seatsLeft: "4 intro slots open",
    hostNote: "Pairs verified climate nonprofits with milestone-ready funders.",
  },
  {
    id: "dc-2",
    title: "Women's Enterprise & Health Equity Circle",
    region: "North America & Africa",
    focus: "Impact Capital + Finance & Legal Volunteers",
    seatsLeft: "6 intro slots open",
    hostNote:
      "Combines growth grants with audit, legal, and fundraising support.",
  },
  {
    id: "dc-3",
    title: "Civic AI & Digital Resilience Circle",
    region: "Europe & Global",
    focus: "Technical Pro-Bono + Co-Funding Partners",
    seatsLeft: "3 intro slots open",
    hostNote:
      "Connects tech teams and institutional allies with impact builders.",
  },
];

export default function HandshakeHubClient() {
  const [selectedCategory, setSelectedCategory] =
    useState<EditionCategory>("All");
  const [activeEditionId, setActiveEditionId] = useState<string>(
    EDITIONS[0].id,
  );
  const [rsvps, setRsvps] = useState<Record<string, boolean>>({});
  const [requestedCircles, setRequestedCircles] = useState<
    Record<string, boolean>
  >({});

  // Nomination form state
  const [nomineeName, setNomineeName] = useState("");
  const [organizationName, setOrganizationName] = useState("");
  const [awardCategory, setAwardCategory] = useState<
    "Global Pioneers" | "Elite Humanitarian Hall of Fame"
  >("Global Pioneers");
  const [preferredEdition, setPreferredEdition] = useState("Handshake COP");
  const [statement, setStatement] = useState("");
  const [nominationSubmitted, setNominationSubmitted] = useState(false);

  // Sponsor / Direct Invoice state
  const [sponsorTier, setSponsorTier] = useState("Convening Partner — $15,000");
  const [sponsorOrg, setSponsorOrg] = useState("");
  const [sponsorEmail, setSponsorEmail] = useState("");
  const [invoiceGenerated, setInvoiceGenerated] = useState<{
    ref: string;
    tier: string;
    org: string;
  } | null>(null);

  const filteredEditions =
    selectedCategory === "All"
      ? EDITIONS
      : EDITIONS.filter((edition) => edition.category === selectedCategory);

  const spotlightEdition =
    EDITIONS.find((ed) => ed.id === activeEditionId) || filteredEditions[0];

  const rsvpCount = Object.values(rsvps).filter(Boolean).length;
  const introCount = Object.values(requestedCircles).filter(Boolean).length;

  const toggleRsvp = (id: string) => {
    setRsvps((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const requestCircleIntro = (id: string) => {
    setRequestedCircles((prev) => ({ ...prev, [id]: true }));
  };

  const handleNominationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nomineeName.trim() || !statement.trim()) return;
    setNominationSubmitted(true);
  };

  const handleInvoiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sponsorOrg.trim() || !sponsorEmail.trim()) return;
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setInvoiceGenerated({
      ref: `HSA-2026-${randomCode}`,
      tier: sponsorTier,
      org: sponsorOrg.trim(),
    });
  };

  return (
    <div className="space-y-20 md:space-y-28 pb-20">
      {/* 1. HERO SECTION (SPLIT EDITORIAL COLLAGE LIKE LANDING HERO) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 md:pt-14 md:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <FadeIn className="lg:col-span-6 space-y-5 sm:space-y-6">
            <p className="inline-flex items-center gap-2.5 exact-body text-xs font-bold tracking-[0.18em] uppercase text-[#153f2b]">
              <span
                className="w-2.5 h-2.5 rounded-full bg-[#FF6B2B] shrink-0"
                aria-hidden="true"
              />
              <span>GRANT SWAP FLAGSHIP · CONVENING &amp; RECOGNITION</span>
            </p>

            <h1 className="hero-display">
              Handshake
              <br />
              Summit
              <span className="block hero-editorial mt-1">&amp; Awards.</span>
            </h1>

            <p className="exact-body text-[#4A6656] font-medium max-w-lg leading-relaxed">
              Held on the sidelines of global conferences, Handshake brings
              verified grassroots leaders, funders, corporate volunteers, and
              partners together to turn recognition into real grant and
              partnership momentum.
            </p>

            <div className="flex flex-wrap items-center gap-4 sm:gap-5 pt-2">
              <a
                href="#editions"
                className="inline-flex items-center gap-2 bg-[#D4F07D] hover:bg-[#C5E663] text-[#153f2b] exact-body font-semibold px-6 sm:px-7 py-3.5 rounded-full transition-colors"
              >
                <span>Explore editions</span>
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href="#nominate"
                className="group inline-flex items-center gap-2 exact-body font-semibold text-[#153f2b]"
              >
                <span className="relative inline-block pb-0.5 after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-[#153f2b] after:origin-left after:scale-x-0 group-hover:after:scale-x-100 after:transition-transform after:duration-200">
                  Nominate a honoree
                </span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </FadeIn>

          <FadeIn
            delay={0.15}
            className="lg:col-span-6 relative pt-2 pr-2 sm:pr-3 pb-4 sm:pb-5"
          >
            {/* Orange Starburst Accent */}
            <div
              className="flex items-center justify-center absolute -left-2 sm:-left-7 md:-left-9 top-3 sm:top-5 w-8 h-8 sm:w-12 sm:h-12 md:w-14 md:h-14 z-20 pointer-events-none"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 64 64"
                className="w-full h-full text-[#FF6B2B]"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              >
                <line x1="32" y1="4" x2="32" y2="60" />
                <line x1="4" y1="32" x2="60" y2="32" />
                <line x1="12.2" y1="12.2" x2="51.8" y2="51.8" />
                <line x1="51.8" y1="12.2" x2="12.2" y2="51.8" />
              </svg>
            </div>

            {/* Forest Green Offset Backing Shape */}
            <div
              className="absolute bottom-2 sm:bottom-3 right-0 w-[94%] sm:w-[92%] h-[82%] sm:h-[84%] bg-[#153f2b] rounded-tl-[160px] sm:rounded-tl-[230px] rounded-tr-[160px] sm:rounded-tr-[230px] rounded-br-[24px] sm:rounded-br-[34px] rounded-bl-[20px] sm:rounded-bl-[24px] z-0"
              aria-hidden="true"
            />

            {/* Main Hero Image */}
            <div className="relative overflow-hidden aspect-[4/3.3] sm:aspect-[5/4] bg-[#E5F3D4] rounded-tl-[160px] sm:rounded-tl-[230px] rounded-tr-[160px] sm:rounded-tr-[230px] rounded-br-[20px] sm:rounded-br-[28px] rounded-bl-[20px] sm:rounded-bl-[24px] z-10">
              <img
                src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1100&q=80"
                alt="Global leaders and changemakers gathering at a summit convening"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Top-Right Lime Sticker */}
            <div className="absolute top-0 right-0 sm:-right-1 w-22 h-22 sm:w-28 sm:h-28 rounded-full bg-[#D4F07D] text-[#153f2b] border border-[#153f2b] flex flex-col items-center justify-center text-center p-2 shadow-sm rotate-12 z-20">
              <span className="displayFont text-base sm:text-lg font-extrabold leading-none mb-0.5">
                6+
              </span>
              <span className="exact-body text-[10px] sm:text-[11px] font-bold leading-[1.15]">
                Global
                <br />
                editions.
              </span>
            </div>

            {/* Bottom-Left Offset Shadow Card */}
            <div className="relative sm:absolute bottom-0 sm:-bottom-1 left-1 sm:-left-3 -mt-5 sm:mt-0 bg-[#FAF8F2] border border-[#153f2b]/25 shadow-[3px_3px_0px_#153f2b] sm:shadow-[4px_4px_0px_#153f2b] rounded-2xl px-3.5 py-2.5 sm:px-5 sm:py-3.5 flex items-center gap-3 w-[94%] sm:w-auto sm:max-w-sm z-20">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#FF6B2B] text-[#153f2b] flex items-center justify-center shrink-0 font-bold text-sm">
                ✦
              </div>
              <div className="leading-snug">
                <p className="exact-body text-xs sm:text-[13px] font-bold text-[#153f2b]">
                  Where recognition meets capital.
                </p>
                <p className="exact-body text-[11px] sm:text-xs text-[#4A6656] font-medium mt-0.5">
                  {rsvpCount} RSVPs · {introCount} Deal Circle intros selected
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2. LIME GREEN DIVIDER BANNER */}
      <FadeIn>
        <div className="bg-[#D4F07D] py-4 sm:py-5 px-4 border-y border-[#153f2b]/10">
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-5 sm:gap-11 displayFont text-[17px] sm:text-[21px] font-bold tracking-[-0.02em] text-[#153f2b]">
            <span>Global Sideline Editions</span>
            <span aria-hidden="true">✦</span>
            <span>Global Pioneers &amp; Hall of Fame</span>
            <span aria-hidden="true">✦</span>
            <span>Deal Circles Matchmaking</span>
          </div>
        </div>
      </FadeIn>

      {/* 3. EDITIONS HUB (6 FLAGSHIP CONFERENCES + INTERACTIVE SPOTLIGHT) */}
      <section
        id="editions"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10"
      >
        <FadeIn className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="exact-body text-xs font-bold tracking-[0.16em] uppercase text-[#4A6656] mb-3">
              EVENTS HUB · SIDELINE PROGRAMMES
            </p>
            <h2 className="displayFont text-4xl sm:text-5xl lg:text-[47px] font-bold leading-[1.06] tracking-[-2.2px] text-[#153f2b]">
              Six global stages.
              <br />
              One shared handshake.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`exact-body text-xs font-bold px-4 py-2.5 rounded-full transition-colors cursor-pointer ${
                    active
                      ? "bg-[#153f2b] text-[#FAF8F2]"
                      : "bg-white text-[#153f2b] border border-[#153f2b]/15 hover:bg-[#E5F3D4]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </FadeIn>

        {/* Interactive Spotlight Bar for Selected Edition */}
        {spotlightEdition && (
          <FadeIn className="rounded-[28px] bg-[#153f2b] text-[#FAF8F2] p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 overflow-hidden rounded-2xl aspect-[4/3]">
              <img
                src={spotlightEdition.image}
                alt={spotlightEdition.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="bg-[#D4F07D] text-[#153f2b] exact-body text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  Edition Spotlight
                </span>
                <span className="exact-body text-xs !text-[#FAF8F2]/75 font-medium">
                  {spotlightEdition.sidelineOf} · {spotlightEdition.location}
                </span>
              </div>

              <h3 className="displayFont text-2xl sm:text-4xl font-bold tracking-[-0.02em] !text-white">
                {spotlightEdition.name}
              </h3>

              <p className="exact-body text-sm sm:text-base !text-[#FAF8F2]/85 font-medium">
                {spotlightEdition.focus}
              </p>

              <div className="space-y-2 pt-1">
                <p className="exact-body text-xs font-bold uppercase tracking-wider !text-[#D4F07D]">
                  Programme Flow
                </p>
                <ul className="space-y-1.5">
                  {spotlightEdition.agenda.map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-2.5 exact-body text-xs sm:text-sm !text-[#FAF8F2]/85"
                    >
                      <span className="!text-[#D4F07D] font-bold">→</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-[#FAF8F2]/15">
                <p className="exact-body text-xs !text-[#D4F07D] font-semibold">
                  Featured Honoree: {spotlightEdition.featuredHonoree}
                </p>

                <button
                  type="button"
                  onClick={() => toggleRsvp(spotlightEdition.id)}
                  className="exact-body text-xs font-bold bg-[#D4F07D] hover:bg-[#C5E663] text-[#153f2b] px-5 py-2.5 rounded-full transition-colors cursor-pointer"
                >
                  {rsvps[spotlightEdition.id]
                    ? "RSVP Confirmed ✓"
                    : `RSVP for ${spotlightEdition.name}`}
                </button>
              </div>
            </div>
          </FadeIn>
        )}

        {/* 6 Edition Cards (Some with Subtle Full-Card Background Imagery) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredEditions.map((edition, idx) => {
            const hasRsvp = !!rsvps[edition.id];
            const isSelected = activeEditionId === edition.id;

            return (
              <FadeIn
                key={edition.id}
                delay={idx * 0.05}
                className={`group relative rounded-[24px] sm:rounded-[28px] overflow-hidden ${edition.cardBg} flex flex-col justify-between border transition-all ${
                  isSelected
                    ? "border-[#153f2b] ring-2 ring-[#153f2b]/20"
                    : "border-[#153f2b]/10"
                }`}
              >
                {edition.hasBgOverlay ? (
                  <>
                    <img
                      src={edition.image}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full object-cover opacity-15 group-hover:opacity-20 scale-105 group-hover:scale-100 transition-all duration-500 pointer-events-none"
                    />
                    <div className="relative h-48 sm:h-52 overflow-hidden z-10">
                      <img
                        src={edition.image}
                        alt={edition.imageAlt}
                        className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-500 ease-out"
                      />
                      <span className="absolute bottom-3 left-3 bg-[#153f2b] text-[#FAF8F2] bodyFont text-[11px] font-medium px-3 py-1.5 rounded-lg">
                        0{idx + 1} / {edition.region}
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="relative h-48 sm:h-52 overflow-hidden z-10">
                    <img
                      src={edition.image}
                      alt={edition.imageAlt}
                      className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-500 ease-out"
                    />
                    <span className="absolute bottom-3 left-3 bg-[#153f2b] text-[#FAF8F2] bodyFont text-[11px] font-medium px-3 py-1.5 rounded-lg">
                      0{idx + 1} / {edition.region}
                    </span>
                  </div>
                )}

                <div className="relative z-10 p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <span className="inline-block exact-body text-[11px] font-bold uppercase tracking-wider text-[#153f2b]/80">
                      {edition.sidelineOf}
                    </span>
                    <h3 className="displayFont text-2xl font-bold tracking-[-0.02em] text-[#153f2b]">
                      {edition.name}
                    </h3>
                    <p className="exact-body text-sm text-[#4A6656] font-medium">
                      {edition.focus}
                    </p>
                  </div>

                  <ul className="space-y-1.5">
                    {edition.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 exact-body text-xs text-[#153f2b] font-medium"
                      >
                        <span className="text-[#FF6B2B] font-bold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 border-t border-[#153f2b]/15 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveEditionId(edition.id)}
                      className="exact-body text-xs font-bold underline underline-offset-4 text-[#153f2b] hover:text-[#FF6B2B] cursor-pointer"
                    >
                      {isSelected ? "Viewing spotlight" : "Preview agenda"}
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleRsvp(edition.id)}
                      className={`exact-body text-xs font-bold px-4 py-2.5 rounded-full transition-colors cursor-pointer ${
                        hasRsvp
                          ? "bg-[#153f2b] text-[#D4F07D]"
                          : "bg-[#153f2b] hover:bg-[#0E2B1B] text-[#FAF8F2]"
                      }`}
                    >
                      {hasRsvp ? "RSVP Confirmed ✓" : "RSVP"}
                    </button>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </section>

      {/* 4. VIBRANT ORANGE STATEMENT BANNER (MATCHING LANDING ORANGE BAND) */}
      <section className="relative bg-[#FF6B2B] py-20 md:py-28 overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full border-[34px] border-[#FF8C42]/75"
          aria-hidden="true"
        />

        <FadeIn className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <p className="exact-body font-bold tracking-[0.14em] uppercase text-[10px] text-[#153f2b]/80 mb-4">
            DEAL CIRCLES &amp; HONORS · CONNECTION THAT CONVERTS
          </p>

          <h2 className="hero-display lg:text-[86px] text-[42px]">
            Bold rooms.
            <span className="block hero-editorial text-[#153f2b] lg:text-[86px] text-[42px] lg:my-2">
              Trusted handshakes.
            </span>
            <span className="block lg:inline-flex items-center gap-4 lg:text-[86px] text-[42px]">
              Real momentum.
              <span aria-hidden="true">✦</span>
            </span>
          </h2>

          <p className="exact-body mt-6 text-[#153f2b]/90 max-w-md font-medium">
            Every edition pairs public recognition with structured Deal Circles
            so honorees and verified nonprofits move straight into grant and
            volunteer support.
          </p>
        </FadeIn>
      </section>

      {/* 5. NOMINATIONS & AWARD CATEGORIES (DARK FOREST SECTION) */}
      <section
        id="nominate"
        className="bg-[#153f2b] text-[#FAF8F2] py-20 md:py-28 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <FadeIn className="lg:col-span-5 space-y-6">
            <p className="exact-body text-xs font-bold tracking-[0.16em] uppercase !text-[#D4F07D]">
              RECOGNITION &amp; HONOREES
            </p>
            <h2 className="displayFont text-3xl sm:text-5xl font-bold leading-[1.06] tracking-[-2px] !text-white">
              Nominate changemakers shaping real impact.
            </h2>
            <p className="exact-body !text-[#FAF8F2]/80 font-medium leading-relaxed">
              Verified nonprofits, community leaders, and institutional allies
              can be nominated for Handshake honors. Selected honorees earn a
              profile badge and priority introductions in Deal Circles.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="relative overflow-hidden rounded-2xl bg-[#FAF8F2]/10 border border-[#FAF8F2]/15 p-5 space-y-1.5">
                <img
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=600&q=80"
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover opacity-15 pointer-events-none"
                />
                <div className="relative z-10 space-y-1.5">
                  <span className="exact-body text-[11px] font-bold uppercase tracking-wider !text-[#D4F07D]">
                    Category 01
                  </span>
                  <h3 className="displayFont text-xl font-bold !text-white">
                    Global Pioneers
                  </h3>
                  <p className="exact-body text-xs !text-[#FAF8F2]/80 leading-relaxed">
                    Frontline innovators and community builders driving
                    measurable climate, education, or health impact.
                  </p>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-2xl bg-[#FAF8F2]/10 border border-[#FAF8F2]/15 p-5 space-y-1.5">
                <img
                  src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=600&q=80"
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover opacity-15 pointer-events-none"
                />
                <div className="relative z-10 space-y-1.5">
                  <span className="exact-body text-[11px] font-bold uppercase tracking-wider !text-[#D4F07D]">
                    Category 02
                  </span>
                  <h3 className="displayFont text-xl font-bold !text-white">
                    Elite Humanitarian Hall of Fame
                  </h3>
                  <p className="exact-body text-xs !text-[#FAF8F2]/80 leading-relaxed">
                    Enduring leaders and institutions advancing human dignity,
                    equity, and long-term public good.
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn
            delay={0.12}
            className="lg:col-span-7 rounded-[28px] bg-[#FAF8F2] text-[#153f2b] p-6 sm:p-8 md:p-10 shadow-lg"
          >
            <div className="flex items-center justify-between gap-3 mb-6">
              <h3 className="displayFont text-2xl font-bold tracking-[-0.02em]">
                Submit a Handshake Nomination
              </h3>
              <span className="exact-body text-[11px] font-bold uppercase tracking-wider bg-[#E5F3D4] text-[#153f2b] px-3 py-1 rounded-full">
                Simulated Queue
              </span>
            </div>

            {nominationSubmitted ? (
              <div className="rounded-2xl bg-[#E5F3D4] border border-[#153f2b]/20 p-6 space-y-4">
                <p className="displayFont text-xl font-bold text-[#153f2b]">
                  Nomination logged for {nomineeName}
                </p>
                <p className="exact-body text-sm text-[#4A6656] font-medium">
                  Category: <strong>{awardCategory}</strong> · Edition:{" "}
                  <strong>{preferredEdition}</strong>. Admin reviewers in the
                  platform queue evaluate nominations and publish honoree
                  badges.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setNominationSubmitted(false);
                    setNomineeName("");
                    setOrganizationName("");
                    setStatement("");
                  }}
                  className="exact-body text-xs font-bold bg-[#153f2b] text-[#FAF8F2] px-5 py-2.5 rounded-full cursor-pointer"
                >
                  Submit another nomination
                </button>
              </div>
            ) : (
              <form onSubmit={handleNominationSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block exact-body text-xs font-bold uppercase tracking-wider text-[#153f2b] mb-1.5">
                      Nominee or Leader Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={nomineeName}
                      onChange={(e) => setNomineeName(e.target.value)}
                      placeholder="e.g., Amara Okafor"
                      className="w-full rounded-xl border border-[#153f2b]/20 bg-white px-4 py-2.5 exact-body text-sm text-[#153f2b] focus:outline-none focus:border-[#153f2b]"
                    />
                  </div>

                  <div>
                    <label className="block exact-body text-xs font-bold uppercase tracking-wider text-[#153f2b] mb-1.5">
                      Organization / Initiative
                    </label>
                    <input
                      type="text"
                      value={organizationName}
                      onChange={(e) => setOrganizationName(e.target.value)}
                      placeholder="e.g., Coastal Canopy Collective"
                      className="w-full rounded-xl border border-[#153f2b]/20 bg-white px-4 py-2.5 exact-body text-sm text-[#153f2b] focus:outline-none focus:border-[#153f2b]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block exact-body text-xs font-bold uppercase tracking-wider text-[#153f2b] mb-1.5">
                      Recognition Category
                    </label>
                    <select
                      value={awardCategory}
                      onChange={(e) =>
                        setAwardCategory(
                          e.target.value as
                            | "Global Pioneers"
                            | "Elite Humanitarian Hall of Fame",
                        )
                      }
                      className="w-full rounded-xl border border-[#153f2b]/20 bg-white px-4 py-2.5 exact-body text-sm text-[#153f2b] focus:outline-none focus:border-[#153f2b]"
                    >
                      <option value="Global Pioneers">Global Pioneers</option>
                      <option value="Elite Humanitarian Hall of Fame">
                        Elite Humanitarian Hall of Fame
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block exact-body text-xs font-bold uppercase tracking-wider text-[#153f2b] mb-1.5">
                      Handshake Edition
                    </label>
                    <select
                      value={preferredEdition}
                      onChange={(e) => setPreferredEdition(e.target.value)}
                      className="w-full rounded-xl border border-[#153f2b]/20 bg-white px-4 py-2.5 exact-body text-sm text-[#153f2b] focus:outline-none focus:border-[#153f2b]"
                    >
                      {EDITIONS.map((ed) => (
                        <option key={ed.id} value={ed.name}>
                          {ed.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block exact-body text-xs font-bold uppercase tracking-wider text-[#153f2b] mb-1.5">
                    Impact Statement *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={statement}
                    onChange={(e) => setStatement(e.target.value)}
                    placeholder="Describe the community outcomes, regional footprint, and why this nominee merits Handshake recognition..."
                    className="w-full rounded-xl border border-[#153f2b]/20 bg-white px-4 py-2.5 exact-body text-sm text-[#153f2b] focus:outline-none focus:border-[#153f2b]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#D4F07D] hover:bg-[#C5E663] text-[#153f2b] exact-body font-bold px-7 py-3.5 rounded-full transition-colors cursor-pointer"
                >
                  <span>Submit nomination</span>
                  <span aria-hidden="true">↗</span>
                </button>
              </form>
            )}
          </FadeIn>
        </div>
      </section>

      {/* 6. DEAL CIRCLES & SPONSOR / DIRECT INVOICE PORTAL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Deal Circles */}
        <FadeIn className="lg:col-span-7 space-y-6">
          <div>
            <p className="exact-body text-xs font-bold tracking-[0.16em] uppercase text-[#4A6656] mb-2">
              DEAL CIRCLES MATCHMAKING
            </p>
            <h2 className="displayFont text-3xl sm:text-4xl font-bold tracking-[-1.6px] text-[#153f2b]">
              Structured introductions between verified nonprofits &amp;
              funders.
            </h2>
            <p className="exact-body text-sm text-[#4A6656] font-medium mt-2">
              Request introductions into thematic circles so summit
              conversations flow directly into grant applications, staged
              funding milestones, and corporate volunteer support.
            </p>
          </div>

          <div className="space-y-4">
            {DEAL_CIRCLES.map((circle) => {
              const requested = !!requestedCircles[circle.id];
              return (
                <div
                  key={circle.id}
                  className="rounded-2xl bg-white border border-[#153f2b]/15 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="exact-body text-[11px] font-bold uppercase tracking-wider text-[#FF6B2B]">
                        {circle.region}
                      </span>
                      <span className="text-[#153f2b]/30">·</span>
                      <span className="exact-body text-xs font-semibold text-[#4A6656]">
                        {circle.seatsLeft}
                      </span>
                    </div>
                    <h3 className="displayFont text-xl font-bold text-[#153f2b]">
                      {circle.title}
                    </h3>
                    <p className="exact-body text-xs sm:text-sm text-[#4A6656] font-medium">
                      {circle.focus} — {circle.hostNote}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => requestCircleIntro(circle.id)}
                    className={`exact-body text-xs font-bold px-5 py-3 rounded-full transition-colors shrink-0 cursor-pointer ${
                      requested
                        ? "bg-[#D4F07D] text-[#153f2b] border border-[#153f2b]"
                        : "bg-[#153f2b] hover:bg-[#0E2B1B] text-[#FAF8F2]"
                    }`}
                  >
                    {requested ? "Intro Requested ✓" : "Request introduction"}
                  </button>
                </div>
              );
            })}
          </div>
        </FadeIn>

        {/* Sponsor & Direct Invoice Portal with Subtle Background Photo */}
        <FadeIn
          delay={0.12}
          className="relative overflow-hidden lg:col-span-5 rounded-[28px] bg-[#FCE4D6] border border-[#153f2b]/15 p-6 sm:p-8 flex flex-col justify-between space-y-6"
        >
          <img
            src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=900&q=80"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none"
          />

          <div className="relative z-10 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="exact-body text-xs font-bold uppercase tracking-wider text-[#153f2b]">
                SPONSOR &amp; INVOICE PORTAL
              </span>
              <span className="exact-body text-[11px] font-bold bg-white/85 text-[#153f2b] px-2.5 py-1 rounded-full">
                Simulated Invoice
              </span>
            </div>
            <h3 className="displayFont text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#153f2b]">
              Fund Handshake editions openly.
            </h3>
            <p className="exact-body text-xs sm:text-sm text-[#4A6656] font-medium leading-relaxed">
              Generate a direct sponsorship invoice in the name of the Handshake
              Summit &amp; Awards (Semaform Foundation) and unlock recognition
              and Deal Circle hosting.
            </p>
          </div>

          <div className="relative z-10">
            {invoiceGenerated ? (
              <div className="rounded-2xl bg-white border border-[#153f2b]/20 p-5 space-y-3">
                <p className="exact-body text-xs font-bold uppercase tracking-wider text-[#16a34a]">
                  Draft Invoice Ready · {invoiceGenerated.ref}
                </p>
                <p className="displayFont text-lg font-bold text-[#153f2b]">
                  {invoiceGenerated.org}
                </p>
                <p className="exact-body text-xs text-[#4A6656] font-medium">
                  Package: <strong>{invoiceGenerated.tier}</strong> · Payee:{" "}
                  <strong>Handshake Summit &amp; Awards / Semaform</strong>
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setInvoiceGenerated(null);
                    setSponsorOrg("");
                    setSponsorEmail("");
                  }}
                  className="exact-body text-xs font-bold bg-[#153f2b] text-[#FAF8F2] px-4 py-2 rounded-full cursor-pointer"
                >
                  Create another invoice
                </button>
              </div>
            ) : (
              <form onSubmit={handleInvoiceSubmit} className="space-y-4">
                <div>
                  <label className="block exact-body text-xs font-bold uppercase tracking-wider text-[#153f2b] mb-1.5">
                    Sponsor Tier
                  </label>
                  <select
                    value={sponsorTier}
                    onChange={(e) => setSponsorTier(e.target.value)}
                    className="w-full rounded-xl border border-[#153f2b]/20 bg-white px-4 py-2.5 exact-body text-sm text-[#153f2b]"
                  >
                    <option value="Convening Partner — $15,000">
                      Convening Partner — $15,000
                    </option>
                    <option value="Deal Circle Host — $30,000">
                      Deal Circle Host — $30,000
                    </option>
                    <option value="Global Awards Patron — $50,000">
                      Global Awards Patron — $50,000
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block exact-body text-xs font-bold uppercase tracking-wider text-[#153f2b] mb-1.5">
                    Organization / Foundation Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={sponsorOrg}
                    onChange={(e) => setSponsorOrg(e.target.value)}
                    placeholder="e.g., Horizon Impact Capital"
                    className="w-full rounded-xl border border-[#153f2b]/20 bg-white px-4 py-2.5 exact-body text-sm text-[#153f2b]"
                  />
                </div>

                <div>
                  <label className="block exact-body text-xs font-bold uppercase tracking-wider text-[#153f2b] mb-1.5">
                    Finance or Partner Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={sponsorEmail}
                    onChange={(e) => setSponsorEmail(e.target.value)}
                    placeholder="partners@horizonimpact.org"
                    className="w-full rounded-xl border border-[#153f2b]/20 bg-white px-4 py-2.5 exact-body text-sm text-[#153f2b]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#153f2b] hover:bg-[#0E2B1B] text-[#FAF8F2] exact-body font-bold px-6 py-3.5 rounded-full transition-colors cursor-pointer"
                >
                  <span>Generate direct invoice</span>
                  <span aria-hidden="true">↗</span>
                </button>
              </form>
            )}
          </div>
        </FadeIn>
      </section>

      {/* 7. FULL-BLEED LIME CLOSING BANNER (MATCHING LANDING CLOSING CTA) */}
      <section className="bg-[#D4F07D] py-20 md:py-24 px-4 text-center border-t border-[#153f2b]/10">
        <FadeIn className="max-w-4xl mx-auto space-y-5">
          <p className="exact-body text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase text-[#153f2b]">
            BEYOND THE STAGE · POST-EVENT FOLLOW-UP
          </p>

          <h2 className="hero-display">
            Every handshake
            <span className="block hero-editorial !text-[#153f2b] mt-1">
              feeds into real funding.
            </span>
          </h2>

          <p className="exact-body text-xs sm:text-sm text-[#153f2b]/85 font-medium max-w-xl mx-auto">
            Recaps, honoree citations, and Deal Circle introductions stay
            connected to verified nonprofit profiles, geo-matched grants, and
            staged milestones.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/explore"
              className="inline-flex items-center gap-2.5 bg-[#153f2b] hover:bg-[#0E2B1B] text-[#FAF8F2] exact-body font-semibold px-7 py-3.5 rounded-full transition-colors shadow-sm"
            >
              <span>Explore matched grants</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
