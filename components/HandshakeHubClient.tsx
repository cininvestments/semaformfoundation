"use client";

import { useState } from "react";
import Link from "next/link";
import FadeIn from "./FadeIn";

const PARTNER_LOGOS: { name: string; src: string; dark?: boolean }[] = [
  { name: "COP31 Turkiye Antalya", src: "/images/partners/partner-cop31-turkiye.png" },
  { name: "Semaform Foundation", src: "/images/partners/partner-semaform-foundation.png", dark: true },
  { name: "Grant Swap by Semaform", src: "/images/partners/partner-grant-swap.png" },
  { name: "Bank of Agriculture", src: "/images/partners/partner-boa-bank-of-agriculture.png" },
  { name: "CSDevNet", src: "/images/partners/partner-csdevnet.png" },
  { name: "Brisa Women Foundation", src: "/images/partners/partner-brisa-women-foundation.png" },
  { name: "Nigerian House of Representatives", src: "/images/partners/partner-house-of-representatives.png" },
  { name: "Office of the Special Adviser, Climate Change and Circular Economy", src: "/images/partners/partner-special-adviser-climate-change.png" },
  { name: "Office of the Special Assistant to the President on Climate Change Matters", src: "/images/partners/partner-special-assistant-president-climate.png" },
  { name: "LASEPA", src: "/images/partners/partner-lasepa.png" },
  { name: "CCIS - Center for Community Impact and Sustainability", src: "/images/partners/partner-ccis.png" },
  { name: "World Impact Initiative", src: "/images/partners/partner-world-impact-initiative.png" },
  { name: "The Ebaidebheki Initiative", src: "/images/partners/partner-ebaidebheki-initiative.png" },
  { name: "Eavesdrop Communication Services Ltd", src: "/images/partners/partner-eavesdrop.png" },
  { name: "BudgIT", src: "/images/partners/partner-budgit.png" },
];

const PARTNER_NAMES: string[] = [
  "United Nations Climate Change",
  "ConcordeApp",
  "Glazia",
  "Clean Cyclers",
  "Sustainability Unscripted",
  "G-SEL Network",
  "Ghana Pavilion",
  "Environmental Protection Authority, Ghana",
];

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
  cardBg: string;
  image: string;
  imageAlt: string;
  hasBgOverlay?: boolean;
  highlight: string;
  mediaLabel?: string;
  mediaUrl?: string;
}

const EDITIONS: SummitEdition[] = [
  {
    id: "handshake-cop",
    name: "Handshake COP",
    sidelineOf: "UN Climate Conference",
    focus: "Climate finance, adaptation and community innovation.",
    category: "Climate & Finance",
    region: "Global",
    cardBg: "bg-[#E5F3D4]",
    image:
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Community climate leaders collaborating outdoors",
    hasBgOverlay: true,
    highlight: "Frontline adaptation showcases & Deal Circles tables",
  },
  {
    id: "handshake-world-bank",
    name: "Handshake World Bank Meetings",
    sidelineOf: "World Bank Spring & Annual Meetings",
    focus: "Development finance, trade and inclusive growth.",
    category: "Climate & Finance",
    region: "North America",
    cardBg: "bg-[#FCE4D6]",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Development finance partners in a roundtable session",
    highlight: "Staged milestone roundtables & regional readiness briefs",
  },
  {
    id: "handshake-csw",
    name: "Handshake CSW",
    sidelineOf: "UN Commission on the Status of Women",
    focus: "Women's economic empowerment and gender finance.",
    category: "Gender & Global Goals",
    region: "North America",
    cardBg: "bg-[#F7F1C6]",
    image:
      "https://drive.google.com/thumbnail?id=1BMGIH4JbGJ_xuscUdlQ1fP46oSSlWBZy&sz=w1000",
    imageAlt: "Handshake Summit panel at the Ghana Pavilion, COP31",
    hasBgOverlay: true,
    highlight: "Women-led grantee spotlight & gender-lens introductions",
    mediaLabel: "Watch ChannelsTV report — COP31",
    mediaUrl:
      "https://www.instagram.com/reel/DgLcEm2hYcm/?knvt=MXcxMmRndGV4aGtmaQ==",
  },
  {
    id: "handshake-unga",
    name: "Handshake UNGA",
    sidelineOf: "UN General Assembly",
    focus: "Global goals, partnerships and philanthropy.",
    category: "Gender & Global Goals",
    region: "North America",
    cardBg: "bg-[#E5F3D4]",
    image:
      "https://i.ytimg.com/vi/HJvOENTtZTU/maxresdefault.jpg",
    imageAlt: "Still from the Grant Swap demo video",
    highlight: "Cross-sector partnership pledges & post-summit pipeline",
    mediaLabel: "Watch Grant Swap demo — COP31 launch",
    mediaUrl: "https://www.youtube.com/watch?v=HJvOENTtZTU",
  },
  {
    id: "handshake-wef",
    name: "Handshake WEF",
    sidelineOf: "World Economic Forum, Davos",
    focus: "Trust, technology, AI and capital.",
    category: "Tech, Capital & Creativity",
    region: "Europe",
    cardBg: "bg-[#FCE4D6]",
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Technology team reviewing digital solutions",
    hasBgOverlay: true,
    highlight: "Responsible AI dialogues & corporate tech volunteer matching",
  },
  {
    id: "handshake-cannes-lions",
    name: "Handshake Lions Cannes Festival",
    sidelineOf: "Cannes Lions",
    focus: "Creativity, brands and purpose driven storytelling.",
    category: "Tech, Capital & Creativity",
    region: "Europe",
    cardBg: "bg-[#F7F1C6]",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Storytellers and strategists in a creative session",
    highlight: "Purpose storytelling & verified campaign amplification",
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
  },
  {
    id: "dc-2",
    title: "Women's Enterprise & Health Equity Circle",
    region: "North America & Africa",
    focus: "Impact Capital + Finance & Legal Volunteers",
  },
  {
    id: "dc-3",
    title: "Civic AI & Digital Resilience Circle",
    region: "Europe & Global",
    focus: "Technical Pro-Bono + Co-Funding Partners",
  },
];

export default function HandshakeHubClient() {
  const [selectedCategory, setSelectedCategory] =
    useState<EditionCategory>("All");
  const [rsvps, setRsvps] = useState<Record<string, boolean>>({});
  const [requestedCircles, setRequestedCircles] = useState<
    Record<string, boolean>
  >({});

  // Nomination form state
  const [nomineeName, setNomineeName] = useState("");
  const [awardCategory, setAwardCategory] = useState<
    "Global Pioneers" | "Elite Humanitarian Hall of Fame"
  >("Global Pioneers");
  const [preferredEdition, setPreferredEdition] = useState("Handshake COP");
  const [statement, setStatement] = useState("");
  const [nominationSubmitted, setNominationSubmitted] = useState(false);

  // Sponsor / Direct Invoice state
  const [sponsorTier, setSponsorTier] = useState("Convening Partner — $15,000");
  const [sponsorOrg, setSponsorOrg] = useState("");
  const [invoiceGenerated, setInvoiceGenerated] = useState<string | null>(null);

  const filteredEditions =
    selectedCategory === "All"
      ? EDITIONS
      : EDITIONS.filter((edition) => edition.category === selectedCategory);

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
    if (!sponsorOrg.trim()) return;
    const code = Math.floor(1000 + Math.random() * 9000);
    setInvoiceGenerated(`HSA-2026-${code}`);
  };

  return (
    <div className="space-y-16 md:space-y-24 pb-16">
      {/* 1. HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-6 md:pt-14 md:pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <FadeIn className="lg:col-span-6 space-y-5">
            <p className="inline-flex items-center gap-2.5 exact-body text-xs font-bold tracking-[0.18em] uppercase text-[#153f2b]">
              <span
                className="w-2.5 h-2.5 rounded-full bg-[#FF6B2B] shrink-0"
                aria-hidden="true"
              />
              <span>GRANT SWAP FLAGSHIP · CONVENING &amp; RECOGNITION</span>
            </p>

            <h1 className="hero-display">
              Handshake
              <span className="block hero-editorial mt-1">
                Summit &amp; Awards.
              </span>
            </h1>

            <p className="exact-body text-[#4A6656] font-medium max-w-lg leading-relaxed">
              Held on the sidelines of global conferences, Handshake connects
              verified changemakers, funders, and partners through editions,
              honors, and Deal Circles.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#editions"
                className="inline-flex items-center gap-2 bg-[#D4F07D] hover:bg-[#C5E663] text-[#153f2b] exact-body font-semibold px-6 py-3 rounded-full transition-colors"
              >
                <span>Browse editions</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href="#nominate"
                className="inline-flex items-center gap-2 bg-[#153f2b] hover:bg-[#0E2B1B] text-[#FAF8F2] exact-body font-semibold px-6 py-3 rounded-full transition-colors"
              >
                <span>Nominate</span>
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.12} className="lg:col-span-6">
            <div className="overflow-hidden aspect-[16/10] rounded-[28px] bg-[#E5F3D4] border border-[#153f2b]/10">
              <img
                src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1100&q=80"
                alt="Global leaders and changemakers at a Handshake convening"
                className="w-full h-full object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* PREVIOUS EVENT — COP31 MEDIA RECAP */}
      <section
        id="previous-event"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6"
      >
        <FadeIn className="space-y-3">
          <p className="exact-body text-xs font-bold tracking-[0.16em] uppercase text-[#4A6656]">
            PREVIOUS EVENT · COP31
          </p>
          <h2 className="displayFont text-3xl sm:text-5xl font-bold tracking-[-2px] text-[#153f2b]">
            Handshake at COP31: the Grant Swap launch.
          </h2>
          <p className="exact-body text-[#4A6656] font-medium max-w-2xl leading-relaxed">
            On 13 November 2026, the Handshake Summit &amp; Awards met at the
            Ghana Pavilion, A270, in the Blue Zone at COP31 in Antalya,
            Türkiye, presented by Semaform Foundation and ConcordeApp.
            The summit honoured 20 African climate leaders and launched
            Grant Swipe — now Grant Swap — endorsed by Enebi Opaluwa of
            BudgIT Foundation.
          </p>
          <p className="exact-body text-sm text-[#4A6656] font-medium">
            Keynote: Ayo Sotinrin, Managing Director, Bank of Agriculture,
            Nigeria. “Happy and Hungry” panel moderated by Chaste Inegbedion.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <a href="https://youtu.be/zsuAFXFHdiE" className="space-y-2 block">
            <div className="overflow-hidden aspect-video rounded-[28px] bg-[#E5F3D4] border border-[#153f2b]/10">
              <img
                src="https://i.ytimg.com/vi/zsuAFXFHdiE/maxresdefault.jpg"
                alt="Youth Leadership Award presentation at the Handshake Summit & Awards at COP31"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="exact-body text-xs text-[#4A6656] font-medium">
              Prince Osawemwenhio Uwagboe, Youth Leadership Award, at COP31.
              Still from the summit recap video — tap to watch.
            </p>
          </a>

          <a href="https://youtu.be/MwUDysNgAKA" className="space-y-2 block">
            <div className="overflow-hidden aspect-video rounded-[28px] bg-[#E5F3D4] border border-[#153f2b]/10">
              <img
                src="https://i.ytimg.com/vi/MwUDysNgAKA/maxresdefault.jpg"
                alt="Attendees at the Handshake Summit & Awards at COP31"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="exact-body text-xs text-[#4A6656] font-medium">
              At the Handshake Summit &amp; Awards at COP31. Still from the
              BusinessDay TV video — tap to watch. Photo credit: BusinessDay TV.
            </p>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <div className="overflow-hidden aspect-video rounded-[28px] bg-[#E5F3D4] border border-[#153f2b]/10">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/zsuAFXFHdiE"
                title="COP31 Handshake Summit Recap: AI Grant Swipe Launch & 20 African Climate Leaders"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <p className="exact-body text-xs text-[#4A6656] font-medium">
              COP31 Handshake Summit recap — Grant Swipe launch and the 20
              honourees.{" "}
              <a
                className="font-bold text-[#153f2b] underline underline-offset-4"
                href="https://youtu.be/zsuAFXFHdiE"
              >
                Watch on YouTube
              </a>
            </p>
          </div>

          <div className="space-y-2">
            <div className="overflow-hidden aspect-video rounded-[28px] bg-[#E5F3D4] border border-[#153f2b]/10">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/MwUDysNgAKA"
                title="Semaform launches AI grant platform, honours 20 African climate leaders at COP31"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <p className="exact-body text-xs text-[#4A6656] font-medium">
              Semaform launches its AI grant platform at COP31.{" "}
              <a
                className="font-bold text-[#153f2b] underline underline-offset-4"
                href="https://youtu.be/MwUDysNgAKA"
              >
                Watch on YouTube
              </a>
            </p>
          </div>
        </div>

        <p className="exact-body text-xs text-[#4A6656] font-medium">
          Photos in the event report are credited to AdeRoyal Media Hub. Read
          the report:{" "}
          <a
            className="font-bold text-[#153f2b] underline underline-offset-4"
            href="https://glaziang.com/cop31-celebrates-20-african-climate-leaders/"
          >
            Handshake Summit &amp; Awards at COP31 celebrates 20 African
            climate leaders — Glazia
          </a>
          . Launched as Grant Swipe; now Grant Swap.
        </p>
      </section>


      {/* 2. EDITIONS HUB */}
      <section
        id="editions"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8"
      >
        <FadeIn className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="exact-body text-xs font-bold tracking-[0.16em] uppercase text-[#4A6656] mb-2">
              GLOBAL SIDELINE EDITIONS
            </p>
            <h2 className="displayFont text-3xl sm:text-5xl font-bold tracking-[-2px] text-[#153f2b]">
              Six conferences. One shared handshake.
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
                  className={`exact-body text-xs font-bold px-4 py-2 rounded-full transition-colors cursor-pointer ${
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEditions.map((edition, idx) => {
            const hasRsvp = !!rsvps[edition.id];
            return (
              <FadeIn
                key={edition.id}
                delay={idx * 0.05}
                className={`group relative rounded-[24px] overflow-hidden ${edition.cardBg} flex flex-col justify-between border border-[#153f2b]/10`}
              >
                {edition.hasBgOverlay && (
                  <img
                    src={edition.image}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover opacity-15 group-hover:opacity-20 transition-opacity pointer-events-none"
                  />
                )}

                <div className="relative h-44 overflow-hidden z-10">
                  <img
                    src={edition.image}
                    alt={edition.imageAlt}
                    className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute bottom-3 left-3 bg-[#153f2b] text-[#FAF8F2] bodyFont text-[11px] font-medium px-3 py-1 rounded-lg">
                    {edition.sidelineOf}
                  </span>
                </div>

                <div className="relative z-10 p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <span className="inline-block exact-body text-[11px] font-bold uppercase tracking-wider text-[#4A6656]">
                      {edition.region}
                    </span>
                    <h3 className="displayFont text-2xl font-bold tracking-[-0.02em] text-[#153f2b]">
                      {edition.name}
                    </h3>
                    <p className="exact-body text-sm text-[#4A6656] font-medium">
                      {edition.focus}
                    </p>
                    <p className="exact-body text-xs font-semibold text-[#153f2b] pt-1">
                      {edition.highlight}
                    </p>
                    {edition.mediaUrl && (
                      <a
                        href={edition.mediaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="exact-body text-xs font-bold text-[#153f2b] underline underline-offset-4"
                      >
                        {edition.mediaLabel} ↗
                      </a>
                    )}
                  </div>

                  <div className="pt-3 border-t border-[#153f2b]/10 flex items-center justify-end">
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

      {/* 3. NOMINATIONS SECTION */}
      <section
        id="nominate"
        className="bg-[#153f2b] text-[#FAF8F2] py-16 md:py-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <FadeIn className="lg:col-span-5 space-y-5">
            <p className="exact-body text-xs font-bold tracking-[0.16em] uppercase !text-[#D4F07D]">
              AWARDS &amp; RECOGNITION
            </p>
            <h2 className="displayFont text-3xl sm:text-5xl font-bold leading-[1.06] tracking-[-2px] !text-white">
              Nominate changemakers.
            </h2>
            <p className="exact-body !text-[#FAF8F2]/80 font-medium leading-relaxed">
              Honorees earn a profile badge and priority introductions in Deal
              Circles across two flagship categories:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#FAF8F2]/10 border border-[#FAF8F2]/15 p-4 space-y-1">
                <h3 className="displayFont text-lg font-bold !text-white">
                  Global Pioneers
                </h3>
                <p className="exact-body text-xs !text-[#FAF8F2]/75">
                  Grassroots leaders driving climate, learning, and community
                  impact.
                </p>
              </div>
              <div className="rounded-2xl bg-[#FAF8F2]/10 border border-[#FAF8F2]/15 p-4 space-y-1">
                <h3 className="displayFont text-lg font-bold !text-white">
                  Elite Humanitarian Hall of Fame
                </h3>
                <p className="exact-body text-xs !text-[#FAF8F2]/75">
                  Long-standing leaders advancing dignity, equity, and public
                  good.
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn
            delay={0.1}
            className="lg:col-span-7 rounded-[28px] bg-[#FAF8F2] text-[#153f2b] p-6 sm:p-8"
          >
            <div className="flex items-center justify-between gap-2 mb-5">
              <h3 className="displayFont text-2xl font-bold tracking-[-0.02em]">
                Submit Nomination
              </h3>
              <span className="exact-body text-[11px] font-bold bg-[#E5F3D4] px-3 py-1 rounded-full">
                Simulated
              </span>
            </div>

            {nominationSubmitted ? (
              <div className="rounded-2xl bg-[#E5F3D4] p-5 space-y-3">
                <p className="displayFont text-lg font-bold text-[#153f2b]">
                  Nomination recorded for {nomineeName}
                </p>
                <p className="exact-body text-xs sm:text-sm text-[#4A6656]">
                  {awardCategory} · {preferredEdition}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setNominationSubmitted(false);
                    setNomineeName("");
                    setStatement("");
                  }}
                  className="exact-body text-xs font-bold bg-[#153f2b] text-[#FAF8F2] px-4 py-2 rounded-full cursor-pointer"
                >
                  New nomination
                </button>
              </div>
            ) : (
              <form onSubmit={handleNominationSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input
                    type="text"
                    required
                    value={nomineeName}
                    onChange={(e) => setNomineeName(e.target.value)}
                    placeholder="Nominee or organization *"
                    className="rounded-xl border border-[#153f2b]/20 bg-white px-4 py-2.5 exact-body text-sm text-[#153f2b]"
                  />
                  <select
                    value={awardCategory}
                    onChange={(e) =>
                      setAwardCategory(
                        e.target.value as
                          | "Global Pioneers"
                          | "Elite Humanitarian Hall of Fame",
                      )
                    }
                    className="rounded-xl border border-[#153f2b]/20 bg-white px-4 py-2.5 exact-body text-sm text-[#153f2b]"
                  >
                    <option value="Global Pioneers">Global Pioneers</option>
                    <option value="Elite Humanitarian Hall of Fame">
                      Elite Humanitarian Hall of Fame
                    </option>
                  </select>
                  <select
                    value={preferredEdition}
                    onChange={(e) => setPreferredEdition(e.target.value)}
                    className="rounded-xl border border-[#153f2b]/20 bg-white px-4 py-2.5 exact-body text-sm text-[#153f2b]"
                  >
                    {EDITIONS.map((ed) => (
                      <option key={ed.id} value={ed.name}>
                        {ed.name}
                      </option>
                    ))}
                  </select>
                </div>

                <textarea
                  rows={3}
                  required
                  value={statement}
                  onChange={(e) => setStatement(e.target.value)}
                  placeholder="Why should this nominee be recognized? *"
                  className="w-full rounded-xl border border-[#153f2b]/20 bg-white px-4 py-2.5 exact-body text-sm text-[#153f2b]"
                />

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#D4F07D] hover:bg-[#C5E663] text-[#153f2b] exact-body text-xs sm:text-sm font-bold px-6 py-3 rounded-full transition-colors cursor-pointer"
                >
                  <span>Submit nomination</span>
                  <span aria-hidden="true">↗</span>
                </button>
              </form>
            )}
          </FadeIn>
        </div>
      </section>

      {/* 4. DEAL CIRCLES & SPONSOR INVOICE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <FadeIn className="lg:col-span-7 space-y-4">
          <div>
            <p className="exact-body text-xs font-bold tracking-[0.16em] uppercase text-[#4A6656] mb-1">
              DEAL CIRCLES
            </p>
            <h2 className="displayFont text-2xl sm:text-4xl font-bold tracking-[-1.4px] text-[#153f2b]">
              Matchmaking into grant &amp; volunteer pipelines.
            </h2>
          </div>

          <div className="space-y-3">
            {DEAL_CIRCLES.map((circle) => {
              const requested = !!requestedCircles[circle.id];
              return (
                <div
                  key={circle.id}
                  className="rounded-2xl bg-white border border-[#153f2b]/15 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <span className="exact-body text-[11px] font-bold uppercase tracking-wider text-[#FF6B2B]">
                      {circle.region}
                    </span>
                    <h3 className="displayFont text-lg font-bold text-[#153f2b]">
                      {circle.title}
                    </h3>
                    <p className="exact-body text-xs text-[#4A6656] font-medium">
                      {circle.focus}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => requestCircleIntro(circle.id)}
                    className={`exact-body text-xs font-bold px-4 py-2.5 rounded-full transition-colors shrink-0 cursor-pointer ${
                      requested
                        ? "bg-[#D4F07D] text-[#153f2b] border border-[#153f2b]"
                        : "bg-[#153f2b] hover:bg-[#0E2B1B] text-[#FAF8F2]"
                    }`}
                  >
                    {requested ? "Requested ✓" : "Request intro"}
                  </button>
                </div>
              );
            })}
          </div>
        </FadeIn>

        <FadeIn
          delay={0.1}
          className="lg:col-span-5 rounded-[28px] bg-[#FCE4D6] border border-[#153f2b]/15 p-6 sm:p-7 space-y-4"
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="displayFont text-2xl font-bold text-[#153f2b]">
              Sponsor &amp; Invoice
            </h3>
            <span className="exact-body text-[11px] font-bold bg-white/80 px-2.5 py-1 rounded-full">
              Simulated
            </span>
          </div>
          <p className="exact-body text-xs sm:text-sm text-[#4A6656] font-medium">
            Generate a direct sponsorship invoice in the name of Handshake
            Summit &amp; Awards (Semaform Foundation).
          </p>

          {invoiceGenerated ? (
            <div className="rounded-2xl bg-white p-4 space-y-2 border border-[#153f2b]/15">
              <p className="exact-body text-xs font-bold text-[#16a34a]">
                Invoice {invoiceGenerated} generated for {sponsorOrg}
              </p>
              <p className="exact-body text-xs text-[#4A6656]">{sponsorTier}</p>
              <button
                type="button"
                onClick={() => {
                  setInvoiceGenerated(null);
                  setSponsorOrg("");
                }}
                className="exact-body text-xs font-bold bg-[#153f2b] text-[#FAF8F2] px-4 py-2 rounded-full cursor-pointer"
              >
                Create another
              </button>
            </div>
          ) : (
            <form onSubmit={handleInvoiceSubmit} className="space-y-3">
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

              <input
                type="text"
                required
                value={sponsorOrg}
                onChange={(e) => setSponsorOrg(e.target.value)}
                placeholder="Sponsor organization name *"
                className="w-full rounded-xl border border-[#153f2b]/20 bg-white px-4 py-2.5 exact-body text-sm text-[#153f2b]"
              />

              <button
                type="submit"
                className="w-full bg-[#153f2b] hover:bg-[#0E2B1B] text-[#FAF8F2] exact-body text-xs sm:text-sm font-bold px-6 py-3 rounded-full transition-colors cursor-pointer"
              >
                Generate invoice ↗
              </button>
            </form>
          )}

          <div className="pt-2">
            <Link
              href="/explore"
              className="exact-body text-xs font-bold text-[#153f2b] underline underline-offset-4 hover:text-[#FF6B2B]"
            >
              Continue to matched grants →
            </Link>
          </div>
        </FadeIn>
      </section>
      {/* 5. PARTNERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16">
        <FadeIn className="space-y-6">
          <div className="space-y-3">
            <p className="exact-body text-xs font-bold tracking-[0.16em] uppercase text-[#4A6656]">
              PARTNERS · COP31
            </p>
            <h2 className="displayFont text-2xl sm:text-4xl font-bold tracking-[-1.4px] text-[#153f2b]">
              Organisations that worked with us at COP31.
            </h2>
            <p className="exact-body text-[#4A6656] font-medium max-w-2xl leading-relaxed">
              The logos below are from the COP31 partner banner. Names without a logo are shown as text for now, and will be replaced with logos when clean files arrive.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {PARTNER_LOGOS.map((partner) => (
              <div
                key={partner.name}
                className={`rounded-2xl border border-[#153f2b]/15 p-4 h-28 flex items-center justify-center ${partner.dark ? "bg-[#004B34]" : "bg-white"}`}
              >
                <img
                  src={partner.src}
                  alt={partner.name}
                  loading="lazy"
                  className="max-h-16 w-auto max-w-full object-contain"
                />
              </div>
            ))}
            {PARTNER_NAMES.map((name) => (
              <div
                key={name}
                className="rounded-2xl bg-white border border-[#153f2b]/15 p-4 h-28 flex items-center justify-center"
              >
                <p className="exact-body text-sm font-bold text-center text-[#153f2b]">
                  {name}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
