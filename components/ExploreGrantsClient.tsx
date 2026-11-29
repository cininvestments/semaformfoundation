"use client";

import { useMemo, useState } from "react";
import type { ReactNode, SVGProps } from "react";
import grantsData from "@/data/grantswipe-demo-grants.json";
import FadeIn from "./FadeIn";

function Icon({
  children,
  ...props
}: SVGProps<SVGSVGElement> & { children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {children}
    </svg>
  );
}

const ArrowUpRight = (props: SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <path d="M7 17 17 7M7 7h10v10" />
  </Icon>
);
const Bookmark = (props: SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <path d="M6 4.75A1.75 1.75 0 0 1 7.75 3h8.5A1.75 1.75 0 0 1 18 4.75V21l-6-4-6 4z" />
  </Icon>
);
const BookmarkCheck = (props: SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <path d="M6 4.75A1.75 1.75 0 0 1 7.75 3h8.5A1.75 1.75 0 0 1 18 4.75V21l-6-4-6 4zM9 10l2 2 4-4" />
  </Icon>
);
const CalendarClock = (props: SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <rect x="3" y="4" width="18" height="17" rx="2" />
    <path d="M16 2v4M8 2v4M3 9h18M12 13v3l2 1" />
  </Icon>
);
const ChevronDown = (props: SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <path d="m6 9 6 6 6-6" />
  </Icon>
);
const ChevronUp = (props: SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <path d="m18 15-6-6-6 6" />
  </Icon>
);
const Download = (props: SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
  </Icon>
);
const Filter = (props: SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <path d="M4 7h16M7 12h10m-7 5h4" />
    <circle cx="8" cy="7" r="1" />
    <circle cx="15" cy="12" r="1" />
    <circle cx="11" cy="17" r="1" />
  </Icon>
);
const MapPin = (props: SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
    <circle cx="12" cy="10" r="2.5" />
  </Icon>
);
const RotateCcw = (props: SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <path d="M3 11a9 9 0 1 1 2.6 6.4M3 4v7h7" />
  </Icon>
);
const Search = (props: SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-4-4" />
  </Icon>
);
const Sparkles = (props: SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3ZM19 14l1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14ZM5 2l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" />
  </Icon>
);
const Tag = (props: SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z" />
    <circle cx="7.5" cy="7.5" r="1" />
  </Icon>
);

export interface GrantItem {
  id: string;
  title: string;
  funder: string;
  summary: string;
  currency: string;
  minAmount: number | null;
  maxAmount: number | null;
  regions: string[];
  geography: string;
  sectors: string[];
  sourceUrl: string;
  deadline: string | null;
  deadlineLabel: string;
  sourceStatus: string;
  eligibilityNotes: string;
  demo?: boolean;
}

const ALL_GRANTS = grantsData.grants as GrantItem[];

function formatAmount(grant: GrantItem): string {
  const symbolMap: Record<string, string> = {
    USD: "$",
    GBP: "£",
    EUR: "€",
  };
  const sym = symbolMap[grant.currency] || `${grant.currency} `;
  const fmt = (n: number) => n.toLocaleString("en-US");

  if (grant.minAmount != null && grant.maxAmount != null) {
    return `${sym}${fmt(grant.minAmount)} – ${sym}${fmt(grant.maxAmount)}`;
  }
  if (grant.maxAmount != null) {
    return `Up to ${sym}${fmt(grant.maxAmount)}`;
  }
  if (grant.minAmount != null) {
    return `From ${sym}${fmt(grant.minAmount)}`;
  }
  return "See source details";
}

function getInitials(funder: string): string {
  const cleaned = funder.replace(/\n/g, " ").trim();
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length === 0) return "GS";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

function getSimulatedMatchReason(grant: GrantItem): string {
  const regionText =
    grant.regions.length > 0
      ? grant.regions.join(", ")
      : "Regional/Global check";
  const sectorText = grant.sectors[0] || "Impact";
  return `Simulated match: ${sectorText} focus · ${regionText}`;
}

export default function ExploreGrantsClient() {
  const [search, setSearch] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("All regions");
  const [selectedSector, setSelectedSector] = useState("All sectors");
  const [selectedStatus, setSelectedStatus] = useState("All statuses");
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(9);

  const regions = useMemo(() => {
    const set = new Set<string>();
    ALL_GRANTS.forEach((g) => g.regions.forEach((r) => set.add(r)));
    return ["All regions", ...Array.from(set).sort()];
  }, []);

  const sectors = useMemo(() => {
    const set = new Set<string>();
    ALL_GRANTS.forEach((g) => g.sectors.forEach((s) => set.add(s)));
    return ["All sectors", ...Array.from(set).sort()];
  }, []);

  const statuses = useMemo(() => {
    const set = new Set<string>();
    ALL_GRANTS.forEach((g) => {
      if (g.sourceStatus) set.add(g.sourceStatus);
    });
    return ["All statuses", ...Array.from(set)];
  }, []);

  const filteredGrants = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_GRANTS.filter((grant) => {
      const matchesSearch =
        !q ||
        grant.title.toLowerCase().includes(q) ||
        grant.funder.toLowerCase().includes(q) ||
        grant.summary.toLowerCase().includes(q) ||
        grant.geography.toLowerCase().includes(q) ||
        grant.sectors.some((s) => s.toLowerCase().includes(q));

      const matchesRegion =
        selectedRegion === "All regions" ||
        grant.regions.includes(selectedRegion);

      const matchesSector =
        selectedSector === "All sectors" ||
        grant.sectors.includes(selectedSector);

      const matchesStatus =
        selectedStatus === "All statuses" ||
        grant.sourceStatus === selectedStatus;

      return matchesSearch && matchesRegion && matchesSector && matchesStatus;
    });
  }, [search, selectedRegion, selectedSector, selectedStatus]);

  const visibleGrants = filteredGrants.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredGrants.length - visibleCount);
  const savedCount = Object.values(savedIds).filter(Boolean).length;

  const toggleSave = (id: string) => {
    setSavedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetFilters = () => {
    setSearch("");
    setSelectedRegion("All regions");
    setSelectedSector("All sectors");
    setSelectedStatus("All statuses");
    setVisibleCount(9);
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(grantsData, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "grantswap-demo-grants.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20 space-y-8">
      {/* TOP HEADER BANNER */}
      <FadeIn className="rounded-[28px] bg-[#FCE4D6]/85 border border-[#153f2b]/10 p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="space-y-3 max-w-2xl">
          <p className="inline-flex items-center gap-2 exact-body text-xs font-bold tracking-[0.16em] uppercase text-[#4A6656]">
            <Sparkles className="w-3.5 h-3.5 text-[#FF6B2B] shrink-0" />
            <span>GEO-TAGGED DISCOVERY · SIMULATED MATCHING</span>
          </p>
          <h1 className="hero-display">
            Big missions deserve
            <span className="block hero-editorial mt-1">
              real possibilities.
            </span>
          </h1>
          <p className="exact-body text-sm sm:text-base text-[#4A6656] font-medium max-w-xl">
            Browse source-backed grant listings across regions and sectors, save
            strong fits to your pipeline, and review eligibility details before
            applying.
          </p>
        </div>

        <div className="self-start lg:self-center rounded-[24px] bg-[#D4F07D] border border-[#153f2b]/15 px-7 py-6 text-center shrink-0 min-w-[180px]">
          <p className="displayFont text-4xl sm:text-5xl font-extrabold text-[#153f2b] leading-none">
            {ALL_GRANTS.length}
          </p>
          <p className="exact-body text-xs font-bold text-[#153f2b] mt-2">
            Demo grant listings
          </p>
          <p className="exact-body text-[11px] text-[#4A6656] font-medium mt-1">
            {savedCount} saved in pipeline
          </p>
        </div>
      </FadeIn>

      {/* SNAPSHOT NOTICE BAR */}
      <div className="rounded-2xl bg-[#E5F3D4]/75 border border-[#153f2b]/12 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-0.5">
          <p className="exact-body text-xs font-bold text-[#153f2b]">
            Demo dataset snapshot · Collected Sept 7, 2026
          </p>
          <p className="exact-body text-xs text-[#4A6656] font-medium">
            {grantsData.description} Always verify current eligibility and
            deadlines on the funder&apos;s official page.
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownloadJson}
          className="self-start sm:self-center inline-flex items-center gap-2 exact-body text-xs font-bold bg-white hover:bg-[#FAF8F2] text-[#153f2b] border border-[#153f2b]/20 px-4 py-2.5 rounded-full transition-colors shrink-0 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download JSON</span>
        </button>
      </div>

      {/* SEARCH & FILTERS */}
      <div className="rounded-2xl bg-white border border-[#153f2b]/12 p-4 sm:p-5 space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-[#4A6656] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setVisibleCount(9);
            }}
            placeholder="Search by mission, sector, funder, or geography..."
            aria-label="Search grants"
            className="w-full rounded-xl border border-[#153f2b]/15 bg-[#FAF8F2] pl-11 pr-4 py-3 exact-body text-sm text-[#153f2b] focus:outline-none focus:border-[#153f2b]"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 exact-body text-xs font-bold text-[#4A6656] mr-1">
              <Filter className="w-3.5 h-3.5" />
              <span>Filters:</span>
            </span>

            <select
              value={selectedRegion}
              onChange={(e) => {
                setSelectedRegion(e.target.value);
                setVisibleCount(9);
              }}
              aria-label="Filter by region"
              className="rounded-xl border border-[#153f2b]/15 bg-[#FAF8F2] px-3.5 py-2 exact-body text-xs font-semibold text-[#153f2b]"
            >
              {regions.map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>

            <select
              value={selectedSector}
              onChange={(e) => {
                setSelectedSector(e.target.value);
                setVisibleCount(9);
              }}
              aria-label="Filter by sector"
              className="rounded-xl border border-[#153f2b]/15 bg-[#FAF8F2] px-3.5 py-2 exact-body text-xs font-semibold text-[#153f2b]"
            >
              {sectors.map((sector) => (
                <option key={sector} value={sector}>
                  {sector}
                </option>
              ))}
            </select>

            <select
              value={selectedStatus}
              onChange={(e) => {
                setSelectedStatus(e.target.value);
                setVisibleCount(9);
              }}
              aria-label="Filter by status"
              className="rounded-xl border border-[#153f2b]/15 bg-[#FAF8F2] px-3.5 py-2 exact-body text-xs font-semibold text-[#153f2b]"
            >
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 exact-body text-xs font-bold text-[#4A6656] hover:text-[#153f2b] underline underline-offset-4 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset filters</span>
          </button>
        </div>
      </div>

      {/* RESULTS SUMMARY */}
      <div className="flex flex-wrap items-center justify-between gap-2 exact-body text-xs font-medium text-[#4A6656]">
        <span>
          Showing{" "}
          <strong className="text-[#153f2b]">{visibleGrants.length}</strong> of{" "}
          <strong className="text-[#153f2b]">{filteredGrants.length}</strong>{" "}
          grants
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#FF6B2B]" />
          <span>Simulated eligibility &amp; regional matching</span>
        </span>
      </div>

      {/* GRANT CARDS GRID */}
      {visibleGrants.length === 0 ? (
        <div className="rounded-2xl bg-white border border-[#153f2b]/12 p-10 text-center space-y-4">
          <p className="displayFont text-2xl font-bold text-[#153f2b]">
            No matching grants found
          </p>
          <p className="exact-body text-sm text-[#4A6656] max-w-md mx-auto">
            Try clearing a filter or searching a broader keyword like Climate,
            Education, Health, or Africa.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 exact-body text-xs font-bold bg-[#D4F07D] text-[#153f2b] px-5 py-2.5 rounded-full cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Show all grants</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleGrants.map((grant) => {
            const isSaved = !!savedIds[grant.id];
            const isExpanded = expandedId === grant.id;
            const cleanFunder = grant.funder.replace(/\n/g, " · ");

            return (
              <article
                key={grant.id}
                className="rounded-[24px] bg-white border border-[#153f2b]/12 p-6 flex flex-col justify-between space-y-5 shadow-2xs"
              >
                <div className="space-y-4">
                  {/* Top Row: Funder Initials & Status + Save */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-9 h-9 rounded-xl bg-[#E5F3D4] text-[#153f2b] displayFont text-xs font-extrabold flex items-center justify-center shrink-0">
                      {getInitials(grant.funder)}
                    </span>

                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-[#FAF8F2] border border-[#153f2b]/15 px-3 py-1 exact-body text-[11px] font-semibold text-[#153f2b]">
                        {grant.sourceStatus}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleSave(grant.id)}
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 exact-body text-[11px] font-bold transition-colors cursor-pointer ${
                          isSaved
                            ? "bg-[#153f2b] text-[#D4F07D]"
                            : "bg-[#FAF8F2] hover:bg-[#E5F3D4] text-[#153f2b] border border-[#153f2b]/15"
                        }`}
                      >
                        {isSaved ? (
                          <>
                            <BookmarkCheck className="w-3.5 h-3.5" />
                            <span>Saved</span>
                          </>
                        ) : (
                          <>
                            <Bookmark className="w-3.5 h-3.5" />
                            <span>Save</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Funder & Title */}
                  <div>
                    <p className="exact-body text-xs font-medium text-[#4A6656] line-clamp-1">
                      {cleanFunder}
                    </p>
                    <h2 className="displayFont text-xl font-bold tracking-[-0.02em] text-[#153f2b] mt-1 leading-snug">
                      {grant.title}
                    </h2>
                  </div>

                  {/* Summary */}
                  <p className="exact-body text-xs sm:text-sm text-[#4A6656] font-medium line-clamp-3 leading-relaxed">
                    {grant.summary}
                  </p>

                  {/* Sectors */}
                  <div className="flex flex-wrap gap-1.5">
                    {grant.sectors.slice(0, 3).map((sector) => (
                      <span
                        key={sector}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#FAF8F2] border border-[#153f2b]/10 px-2.5 py-1 exact-body text-[11px] font-medium text-[#153f2b] truncate max-w-[200px]"
                      >
                        <Tag className="w-3 h-3 text-[#4A6656] shrink-0" />
                        <span className="truncate">{sector}</span>
                      </span>
                    ))}
                  </div>

                  {/* Amount & Key Metadata */}
                  <div className="pt-3 border-t border-[#153f2b]/10 space-y-1.5">
                    <p className="displayFont text-lg font-extrabold text-[#153f2b]">
                      {formatAmount(grant)}
                    </p>
                    <p className="flex items-start gap-1.5 exact-body text-xs text-[#4A6656] font-medium line-clamp-1">
                      <MapPin className="w-3.5 h-3.5 text-[#FF6B2B] shrink-0 mt-0.5" />
                      <span className="truncate">{grant.geography}</span>
                    </p>
                    <p className="flex items-start gap-1.5 exact-body text-xs text-[#4A6656] font-medium line-clamp-1">
                      <CalendarClock className="w-3.5 h-3.5 text-[#4A6656] shrink-0 mt-0.5" />
                      <span className="truncate">{grant.deadlineLabel}</span>
                    </p>
                    <p className="flex items-center gap-1.5 exact-body text-[11px] font-semibold text-[#153f2b] pt-0.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#16a34a] shrink-0" />
                      <span className="truncate">
                        {getSimulatedMatchReason(grant)}
                      </span>
                    </p>
                  </div>

                  {/* Expandable Eligibility Notes */}
                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId(isExpanded ? null : grant.id)
                      }
                      className="inline-flex items-center gap-1 exact-body text-xs font-bold text-[#153f2b] hover:text-[#FF6B2B] cursor-pointer"
                    >
                      {isExpanded ? (
                        <>
                          <ChevronUp className="w-3.5 h-3.5" />
                          <span>Hide eligibility &amp; notes</span>
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-3.5 h-3.5" />
                          <span>Eligibility &amp; source notes</span>
                        </>
                      )}
                    </button>

                    {isExpanded && (
                      <div className="mt-2.5 rounded-xl bg-[#FAF8F2] border border-[#153f2b]/10 p-3.5 exact-body text-xs text-[#4A6656] leading-relaxed">
                        {grant.eligibilityNotes}
                      </div>
                    )}
                  </div>
                </div>

                {/* Primary CTA */}
                <a
                  href={grant.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#D4F07D] hover:bg-[#C5E663] text-[#153f2b] exact-body text-xs font-bold py-3 px-4 transition-colors"
                >
                  <span>View official source</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </article>
            );
          })}
        </div>
      )}

      {/* LOAD MORE BUTTON */}
      {remainingCount > 0 && (
        <div className="pt-4 text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + 9)}
            className="inline-flex items-center gap-2 rounded-full bg-[#D4F07D] hover:bg-[#C5E663] text-[#153f2b] exact-body text-xs sm:text-sm font-bold px-7 py-3.5 transition-colors cursor-pointer"
          >
            <ChevronDown className="w-4 h-4" />
            <span>Show more grants ({remainingCount} remaining)</span>
          </button>
        </div>
      )}
    </div>
  );
}
