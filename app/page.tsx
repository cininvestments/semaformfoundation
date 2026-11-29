import Link from "next/link";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";

type IconProps = { className?: string; strokeWidth?: number };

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

function Heart({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
    </svg>
  );
}

function HandHeart({ className, strokeWidth = 2 }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16" />
      <path d="m14.45 13.39 5.05-4.694C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95" />
      <path d="m2 15 6 6" />
      <path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91" />
    </svg>
  );
}

function Sprout({ className }: IconProps) {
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
      <path d="M7 20h10M12 20v-8m0 0c0-5 3-8 8-8 0 5-3 8-8 8Zm0 3c0-4-2-6-7-6 0 4 2 6 7 6Z" />
    </svg>
  );
}

function BookOpen({ className }: IconProps) {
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
      <path d="M12 7v14m0-14C9 4 5 4 2 5v14c3-1 7-1 10 2m0-14c3-3 7-3 10-2v14c-3-1-7-1-10 2" />
    </svg>
  );
}

function Sparkles({ className }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
      <path d="M20 2v4" />
      <path d="M22 4h-4" />
      <circle cx="4" cy="20" r="2" />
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
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F2]">
      <ScrollProgressBar />
      <Navbar />

      <main className="flex-1">
        {/* 1. HERO SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 md:pt-16 md:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            <FadeIn className="lg:col-span-6 space-y-5 sm:space-y-6">
              <p className="inline-flex items-center gap-2.5 exact-body text-xs font-bold tracking-[0.18em] uppercase text-[#153f2b]">
                <span
                  className="w-2.5 h-2.5 rounded-full bg-[#FF6B2B] shrink-0"
                  aria-hidden="true"
                />
                <span>For the people making a difference</span>
              </p>

              <h1 className="hero-display">
                Big heart.
                <br />
                Bold mission.
                <span className="block hero-editorial mt-1">
                  Your next grant.
                </span>
              </h1>

              <p className="exact-body text-[#4A6656] max-w-md">
                You see a world that could be better. We help you find the
                funding and people to make it happen.
              </p>

              <div className="flex flex-wrap items-center gap-5 sm:gap-6 pt-2">
                <Link
                  href="/explore"
                  className="inline-flex items-center gap-2.5 bg-[#D4F07D] hover:bg-[#C5E663] text-[#153f2b] exact-body font-semibold px-6 sm:px-7 py-3.5 rounded-full transition-colors"
                >
                  <span>Explore grants</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/how-it-works"
                  className="group inline-flex items-center gap-2 exact-body font-semibold text-[#153f2b] transition-colors"
                >
                  <span className="relative inline-block pb-0.5 after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-[#153f2b] after:origin-left after:scale-x-0 group-hover:after:scale-x-100 after:transition-transform after:duration-200">
                    See how it works
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <p className="inline-flex items-start sm:items-center gap-2.5 exact-body text-xs sm:text-sm text-[#4A6656] font-medium">
                  <svg
                    className="w-4 h-4 text-[#4A6656] shrink-0 mt-0.5 sm:mt-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>Your cause. Your region. Grants you qualify for.</span>
                </p>
              </div>
            </FadeIn>

            {/* Right Collage: Tighter Spacing & Responsive Across Mobile/Desktop */}
            <FadeIn
              delay={0.15}
              className="lg:col-span-6 relative pt-2 pr-2 sm:pr-3 pb-4 sm:pb-5"
            >
              {/* Top-Left Orange Starburst */}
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

              {/* Dark Forest Green Offset Backing Shape */}
              <div
                className="absolute bottom-2 sm:bottom-3 right-0 w-[94%] sm:w-[92%] h-[82%] sm:h-[84%] bg-[#153f2b] rounded-tl-[160px] sm:rounded-tl-[230px] rounded-tr-[160px] sm:rounded-tr-[230px] rounded-br-[24px] sm:rounded-br-[34px] rounded-bl-[20px] sm:rounded-bl-[24px] z-0"
                aria-hidden="true"
              />

              {/* Dome-Top Photo Container */}
              <div className="relative overflow-hidden aspect-[4/3.3] sm:aspect-[5/4] bg-[#E5F3D4] rounded-tl-[160px] sm:rounded-tl-[230px] rounded-tr-[160px] sm:rounded-tr-[230px] rounded-br-[20px] sm:rounded-br-[28px] rounded-bl-[20px] sm:rounded-bl-[24px] z-10">
                <img
                  src="/images/hero.png"
                  alt="Community volunteers planting together"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Top-Right Tilted Lime Sticker */}
              <div className="absolute top-0 right-0 sm:-right-1 w-20 h-20 sm:w-26 sm:h-26 rounded-full bg-[#D4F07D] text-[#153f2b] border border-[#153f2b] flex flex-col items-center justify-center text-center p-2 shadow-sm rotate-12 z-20">
                <Heart className="w-8! h-8! sm:w-5 sm:h-5 fill-[#153f2b] text-[#153f2b] mb-0.5" />
                <span className="exact-body text-[10px] sm:text-[13px] font-bold leading-[1.15]">
                  Good grows
                  <br />
                  together.
                </span>
              </div>

              {/* Bottom-Left Offset Shadow Card */}
              <div className="relative sm:absolute bottom-0 sm:-bottom-1 left-1 sm:-left-3 -mt-5 sm:mt-0 bg-[#FAF8F2] border border-[#153f2b]/25 shadow-[3px_3px_0px_#153f2b] sm:shadow-[4px_4px_0px_#153f2b] rounded-2xl px-3.5 py-2.5 sm:px-5 sm:py-3.5 flex items-center gap-3 w-[94%] sm:w-auto sm:max-w-sm z-20">
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#FF6B2B] flex items-center justify-center shrink-0">
                  <Sprout className="w-4 h-4 sm:w-5 sm:h-5 text-[#153f2b]" />
                </div>
                <div className="leading-snug">
                  <p className="exact-body text-xs sm:text-[13px] font-bold text-[#153f2b]">
                    Behind every cause, there&apos;s a community.
                  </p>
                  <p className="exact-body text-[11px] sm:text-xs text-[#4A6656] font-medium mt-0.5">
                    Let&apos;s help yours flourish.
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
              <span>People first</span>
              <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-[#153f2b] shrink-0" />
              <span>Purpose always</span>
              <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-[#153f2b] shrink-0" />
              <span>Possibility everywhere</span>
              <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-[#153f2b] shrink-0 hidden sm:inline" />
            </div>
          </div>
        </FadeIn>

        {/* 3. 3-CARD CAUSE SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <FadeIn className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="exact-body text-xs font-bold tracking-[0.14em] uppercase text-[#4A6656] mb-3">
                Different causes. A shared belief.
              </p>
              <h2 className="displayFont text-4xl sm:text-5xl lg:text-[47px] font-bold leading-[1.06] tracking-[-2.2px] text-[#153f2b]">
                A better world starts
                <br />
                with people like you.
              </h2>
            </div>
            <p className="exact-body text-[#4A6656] text-15px! max-w-sm">
              From a neighborhood initiative to a mission that crosses borders,
              your work deserves the chance to grow.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
            {/* Card 1 */}
            <FadeIn
              delay={0.05}
              className="group rounded-[24px] sm:rounded-[28px] overflow-hidden bg-[#E5F3D4] flex flex-col"
            >
              <div className="relative h-52 sm:h-60 overflow-hidden">
                <img
                  src="/images/01-img.png"
                  alt="A greener tomorrow"
                  className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <span className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 bg-[#153f2b] text-[#FAF8F2] bodyFont text-[11px] sm:text-xs font-medium px-3 py-1.5 rounded-lg">
                  01 / A world worth working for
                </span>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                <Sprout className="w-10 h-10 text-[#153f2b]" />
                <div>
                  <h3 className="displayFont text-[22px]! sm:text-[22px] font-bold tracking-[-0.02em] text-[#153f2b] mb-2">
                    A greener tomorrow
                  </h3>
                  <p className="exact-body text-[#4A6656] font-medium">
                    For the people restoring our planet, one community at a
                    time.
                  </p>
                </div>
              </div>
            </FadeIn>

            {/* Card 2 */}
            <FadeIn
              delay={0.15}
              className="group rounded-[24px] sm:rounded-[28px] overflow-hidden bg-[#FCE4D6] flex flex-col"
            >
              <div className="relative h-52 sm:h-60 overflow-hidden">
                <img
                  src="/images/02-img.png"
                  alt="A chance to learn"
                  className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <span className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 bg-[#153f2b] text-[#FAF8F2] bodyFont text-[11px] sm:text-xs font-medium px-3 py-1.5 rounded-lg">
                  02 / A world worth working for
                </span>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                <BookOpen
                  className="w-10 h-10 text-[#153f2b]"
                  strokeWidth={1.75}
                />
                <div>
                  <h3 className="displayFont text-[22px]! sm:text-[22px] font-bold tracking-[-0.02em] text-[#153f2b] mb-2">
                    A chance to learn
                  </h3>
                  <p className="exact-body text-[#4A6656] font-medium">
                    For the people opening doors through education and
                    opportunity.
                  </p>
                </div>
              </div>
            </FadeIn>

            {/* Card 3 */}
            <FadeIn
              delay={0.25}
              className="group rounded-[24px] sm:rounded-[28px] overflow-hidden bg-[#F7F1C6] flex flex-col"
            >
              <div className="relative h-52 sm:h-60 overflow-hidden">
                <img
                  src="/images/03-imgs.png"
                  alt="Stronger communities"
                  className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <span className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 bg-[#153f2b] text-[#FAF8F2] bodyFont text-[11px] sm:text-xs font-medium px-3 py-1.5 rounded-lg">
                  03 / A world worth working for
                </span>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                <HandHeart
                  className="w-10 h-10 text-[#153f2b]"
                  strokeWidth={1.75}
                />
                <div>
                  <h3 className="displayFont text-[22px]! sm:text-[22px] font-bold tracking-[-0.02em] text-[#153f2b] mb-2">
                    Stronger communities
                  </h3>
                  <p className="exact-body text-[#4A6656] font-medium">
                    For the people building places where everyone belongs.
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.2} className="text-center mt-12">
            <p className="exact-body text-[#4A6656] text-[14px] font-medium gap-3 flex items-center justify-center">
              Whatever moves you, there’s a place to begin.
              <Link
                href="/explore"
                className="exact-body font-bold underline-offset-4 hover:text-[#FF6B2B]"
              >
                Tell us about your mission →
              </Link>
            </p>
          </FadeIn>
        </section>

        {/* 4. VIBRANT ORANGE STATEMENT BANNER */}
        <section className="relative bg-[#FF6B2B] py-24 md:py-32 overflow-hidden">
          <div
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full border-[34px] border-[#FF8C42]/75"
            aria-hidden="true"
          />

          <FadeIn className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <p className="exact-body text-xs font-bold tracking-[0.14em] uppercase text-[10px]! text-[#153f2b]/80 mb-4">
              Not just applications. Real possibility.
            </p>

            <h2 className="hero-display lg:text-[102px]! text-[46px]!">
              More hands.
              <span className="block hero-editorial text-[#153f2b] lg:text-[102px]! text-[46px]! lg:my-3">
                More heart.
              </span>
              <span className="block lg:inline-flex items-center gap-4 lg:text-[102px]! text-[46px]!">
                More happening.
                <Sparkles className="w-10 h-10 sm:w-17 sm:h-17 text-[#153f2b] shrink-0" />
              </span>
            </h2>

            <p className="exact-body mt-7 text-[#153f2b]/90 max-w-md">
              Behind every application is something worth making possible. A
              classroom. A coastline. A community’s next chapter.
            </p>
          </FadeIn>
        </section>

        {/* 5. DARK FOREST GREEN SECTION */}
        <section className="bg-[#153f2b] text-[#FAF8F2] py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12">
              <div>
                <p className="exact-body tracking-[0.14em] uppercase text-[11px] !text-[#D4F07D] mb-3">
                  Less paperwork. More possibility.
                </p>
                <h2 className="displayFont text-[#FAF8F2] text-4xl sm:text-5xl lg:text-[47px] font-bold leading-[1.06] tracking-[-2.4px]">
                  Make room for
                  <br />
                  the work that matters.
                </h2>
              </div>
              <p className="exact-body !text-[#FAF8F2]/75 font-medium max-w-sm">
                One place to find the right opportunities, track your progress,
                and move your mission forward with confidence.
              </p>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
              <FadeIn
                delay={0.05}
                className="border-t border-[#FAF8F2]/20 pt-7 space-y-3.5"
              >
                <span className="block exact-body text-xs font-bold !text-[#D4F07D] tracking-wider">
                  01
                </span>
                <h3 className="displayFont text-2xl sm:text-[26px] font-bold tracking-[-0.02em] !text-white">
                  Bring your mission.
                </h3>
                <p className="exact-body !text-[#FAF8F2]/75 font-medium leading-relaxed">
                  Tell us about your organization, the work you do, and where
                  you want to make a difference.
                </p>
              </FadeIn>

              <FadeIn
                delay={0.15}
                className="border-t border-[#FAF8F2]/20 pt-7 space-y-3.5"
              >
                <span className="block exact-body text-xs font-bold !text-[#D4F07D] tracking-wider">
                  02
                </span>
                <h3 className="displayFont text-2xl sm:text-[26px] font-bold tracking-[-0.02em] !text-white">
                  Find your fit.
                </h3>
                <p className="exact-body !text-[#FAF8F2]/75 font-medium leading-relaxed">
                  Discover grants that match confirmed eligibility and your
                  chosen regions. Save the ones that feel right.
                </p>
              </FadeIn>

              <FadeIn
                delay={0.25}
                className="border-t border-[#FAF8F2]/20 pt-7 space-y-3.5"
              >
                <span className="block exact-body text-xs font-bold !text-[#D4F07D] tracking-wider">
                  03
                </span>
                <h3 className="displayFont text-2xl sm:text-[26px] font-bold tracking-[-0.02em] !text-white">
                  Move it forward.
                </h3>
                <p className="exact-body !text-[#FAF8F2]/75 font-medium leading-relaxed">
                  Build your application with AI and volunteer support. Your
                  team reviews, approves, and stays in control.
                </p>
              </FadeIn>
            </div>

            <FadeIn delay={0.3} className="mt-12">
              <Link
                href="/explore"
                className="inline-flex items-center gap-2.5 bg-[#D4F07D] hover:bg-[#C5E663] text-[#153f2b] exact-body font-semibold px-7 py-4 rounded-full transition-colors"
              >
                <span>Let&apos;s find your next opportunity</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </FadeIn>
          </div>
        </section>

        {/* 5B. HANDSHAKE SUMMIT & AWARDS CONVENING SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 border-b border-[#153f2b]/10">
          <FadeIn className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="inline-flex items-center gap-2.5 exact-body text-xs font-bold tracking-[0.16em] uppercase text-[#153f2b] mb-3">
                <span
                  className="w-2.5 h-2.5 rounded-full bg-[#FF6B2B] shrink-0"
                  aria-hidden="true"
                />
                <span>FLAGSHIP CONVENING &amp; RECOGNITION</span>
              </p>
              <h2 className="displayFont text-4xl sm:text-5xl lg:text-[50px] font-bold leading-[1.05] tracking-[-2.2px] text-[#153f2b]">
                Handshake Summit
                <span className="block editorialFont text-3xl sm:text-4xl lg:text-[44px] leading-tight mt-1">
                  &amp; Awards across global stages.
                </span>
              </h2>
            </div>

            <div className="space-y-4 max-w-md">
              <p className="exact-body text-[#4A6656] font-medium leading-relaxed">
                Held on the sidelines of major global gatherings, Handshake
                editions spotlight honorees, spark Deal Circles introductions,
                and connect verified changemakers directly to capital.
              </p>
              <Link
                href="/handshake-summit"
                className="inline-flex items-center gap-2 bg-[#153f2b] hover:bg-[#0E2B1B] text-[#FAF8F2] exact-body font-semibold px-6 py-3 rounded-full transition-colors"
              >
                <span>Explore Handshake editions</span>
                <ArrowUpRight className="w-4 h-4 text-[#D4F07D]" />
              </Link>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <FadeIn
              delay={0.05}
              className="rounded-[24px] bg-[#E5F3D4] p-6 sm:p-7 flex flex-col justify-between space-y-5"
            >
              <span className="inline-block self-start bg-[#153f2b] text-[#FAF8F2] bodyFont text-[11px] font-semibold px-3 py-1 rounded-full">
                UN Climate Sideline
              </span>
              <div>
                <h3 className="displayFont text-2xl font-bold tracking-[-0.02em] text-[#153f2b] mb-2">
                  Handshake COP
                </h3>
                <p className="exact-body text-[#4A6656] font-medium">
                  Climate finance, local adaptation, and frontline community
                  innovation.
                </p>
              </div>
            </FadeIn>

            <FadeIn
              delay={0.12}
              className="rounded-[24px] bg-[#FCE4D6] p-6 sm:p-7 flex flex-col justify-between space-y-5"
            >
              <span className="inline-block self-start bg-[#153f2b] text-[#FAF8F2] bodyFont text-[11px] font-semibold px-3 py-1 rounded-full">
                UN CSW Sideline
              </span>
              <div>
                <h3 className="displayFont text-2xl font-bold tracking-[-0.02em] text-[#153f2b] mb-2">
                  Handshake CSW
                </h3>
                <p className="exact-body text-[#4A6656] font-medium">
                  Women&apos;s economic empowerment, leadership recognition, and
                  gender-aligned capital.
                </p>
              </div>
            </FadeIn>

            <FadeIn
              delay={0.2}
              className="rounded-[24px] bg-[#F7F1C6] p-6 sm:p-7 flex flex-col justify-between space-y-5"
            >
              <span className="inline-block self-start bg-[#153f2b] text-[#FAF8F2] bodyFont text-[11px] font-semibold px-3 py-1 rounded-full">
                UNGA, WEF &amp; Cannes Lions
              </span>
              <div>
                <h3 className="displayFont text-2xl font-bold tracking-[-0.02em] text-[#153f2b] mb-2">
                  Global Editions &amp; Awards
                </h3>
                <p className="exact-body text-[#4A6656] font-medium">
                  Honoring Global Pioneers and Elite Humanitarian Hall of Fame
                  leaders with Deal Circles access.
                </p>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* 6. VOLUNTEER / COMMUNITY SPLIT SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <FadeIn className="lg:col-span-6 relative pt-4 pr-3 pb-4">
              {/* Rounded Rectangular Photo Container */}
              <div className="overflow-hidden aspect-[4/3.6] rounded-2xl sm:rounded-3xl bg-[#E5F3D4]">
                <img
                  src="/images/04-img.png"
                  alt="Volunteers smiling outdoors"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Top-Right Orange Circle Sticker with HandHeart */}
              <div className="absolute -top-2 right-0 sm:-right-3 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#FF6B2B] border border-[#153f2b] text-[#153f2b] flex flex-col items-center justify-center text-center p-2.5 shadow-sm -rotate-12 z-10">
                <HandHeart
                  className="w-10 h-10 text-[#153f2b] mb-1"
                  strokeWidth={2}
                />
                <span className="exact-body text-[11px] sm:text-xs font-bold leading-[1.15] text-[#153f2b]">
                  Better
                  <br />
                  together.
                </span>
              </div>

              {/* Bottom-Left Tilted Rectangular Lime Strip */}
              <div className="absolute bottom-1 -left-2 sm:-left-4 bg-[#D4F07D] text-[#153f2b] shadow-[-3px_3px_0px_#153f2b] exact-body text-xs sm:text-sm font-bold px-4 sm:px-5 py-2.5 sm:py-3 -rotate-3 z-10">
                A little time. A lasting difference.
              </div>
            </FadeIn>

            <FadeIn
              delay={0.15}
              className="lg:col-span-6 space-y-5 sm:space-y-6"
            >
              <p className="exact-body text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase text-[#4A6656]">
                YOU DON&apos;T HAVE TO DO IT ALONE
              </p>

              <h2 className="displayFont text-4xl sm:text-5xl lg:text-[52px] font-bold leading-[1.06] tracking-[-2.2px] text-[#153f2b]">
                A little of your time.
                <br />A world of difference.
              </h2>

              <p className="exact-body text-[#4A6656] font-medium max-w-lg leading-relaxed">
                Great causes need more than funding. Share your skills, help
                write a grant, or join a project you believe in. There&apos;s
                more than one way to move a mission forward.
              </p>

              <div className="pt-2">
                <Link
                  href="/get-started"
                  className="inline-flex items-center gap-2.5 bg-[#D4F07D] hover:bg-[#C5E663] text-[#153f2b] exact-body font-semibold px-7 py-3.5 rounded-full transition-colors"
                >
                  <span>Find my way to help</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* 7. FULL-BLEED LIME GREEN CLOSING CTA BANNER */}
        <section className="bg-[#D4F07D] py-24 md:py-28 px-4 text-center">
          <FadeIn className="max-w-4xl mx-auto space-y-6">
            <p className="exact-body text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase text-[#153f2b]">
              HERE&apos;S TO WHAT YOU&apos;LL MAKE POSSIBLE
            </p>

            <h2 className="hero-display">
              The world needs
              <span className="block hero-editorial !text-[#153f2b] mt-1">
                what you&apos;re here to do.
              </span>
            </h2>

            <div className="pt-3">
              <Link
                href="/get-started"
                className="inline-flex items-center gap-2.5 bg-[#153f2b] hover:bg-[#0E2B1B] text-[#FAF8F2] exact-body font-semibold px-8 py-4 rounded-full transition-colors shadow-sm"
              >
                <span>Give your mission its next chapter</span>
                <ArrowUpRight className="w-4 h-4 text-[#FAF8F2]" />
              </Link>
            </div>

            <p className="exact-body text-xs sm:text-[13px] text-[#153f2b]/85 font-medium">
              Start with your organization. Build from there.
            </p>
          </FadeIn>
        </section>

        {/* 8. NONPROFIT CREDIBILITY, TRANSPARENCY & TRUST STRIP */}
        <section className="bg-[#FAF8F2] py-16 md:py-20 px-4 sm:px-6 lg:px-8 border-t border-[#153f2b]/10">
          <FadeIn className="max-w-6xl mx-auto text-center space-y-8">
            <div className="space-y-2">
              <p className="exact-body text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase text-[#4A6656]">
                ACCOUNTABILITY &amp; TRANSPARENCY
              </p>
              <h2 className="displayFont text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#153f2b]">
                Built for verified impact and clear governance.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
              <div className="rounded-2xl border border-[#153f2b]/15 bg-white p-5 space-y-2">
                <div className="flex items-center gap-2 text-[#153f2b]">
                  <ShieldCheck className="w-4 h-4 text-[#16a34a] shrink-0" />
                  <span className="exact-body text-xs font-bold uppercase tracking-wider">
                    Document Verification
                  </span>
                </div>
                <p className="exact-body text-xs text-[#4A6656] font-medium">
                  Registration certificates, tax-exempt status, proof of
                  address, and board checks.
                </p>
              </div>

              <div className="rounded-2xl border border-[#153f2b]/15 bg-white p-5 space-y-2">
                <div className="flex items-center gap-2 text-[#153f2b]">
                  <ShieldCheck className="w-4 h-4 text-[#16a34a] shrink-0" />
                  <span className="exact-body text-xs font-bold uppercase tracking-wider">
                    Geo-Tagged Regions
                  </span>
                </div>
                <p className="exact-body text-xs text-[#4A6656] font-medium">
                  Structured across Africa, North America, and Europe by country
                  and city.
                </p>
              </div>

              <div className="rounded-2xl border border-[#153f2b]/15 bg-white p-5 space-y-2">
                <div className="flex items-center gap-2 text-[#153f2b]">
                  <ShieldCheck className="w-4 h-4 text-[#16a34a] shrink-0" />
                  <span className="exact-body text-xs font-bold uppercase tracking-wider">
                    Staged Milestones
                  </span>
                </div>
                <p className="exact-body text-xs text-[#4A6656] font-medium">
                  Evidence-backed funding stages and transparent impact
                  reporting dashboards.
                </p>
              </div>

              <div className="rounded-2xl border border-[#153f2b]/15 bg-white p-5 space-y-2">
                <div className="flex items-center gap-2 text-[#153f2b]">
                  <ShieldCheck className="w-4 h-4 text-[#16a34a] shrink-0" />
                  <span className="exact-body text-xs font-bold uppercase tracking-wider">
                    Semaform Foundation
                  </span>
                </div>
                <p className="exact-body text-xs text-[#4A6656] font-medium">
                  Clear simulated demo indicators on AI matching, payments, and
                  disbursements.
                </p>
              </div>
            </div>
          </FadeIn>
        </section>
      </main>

      <Footer />
    </div>
  );
}
