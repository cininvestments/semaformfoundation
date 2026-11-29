import Link from "next/link";
import type { SVGProps } from "react";
import Logo from "./Logo";

function Earth(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M21.54 15H17a2 2 0 0 0-2 2v4.54" />
      <path d="M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17" />
      <path d="M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05" />
      <circle cx="12" cy="12" r="10" />
    </svg>
  );
}

function ArrowUpRight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

const navLinkClass =
  "relative py-1 exact-body text-[#153f2b] after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-[#153f2b] after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200";

export default function Navbar() {
  return (
    <header className="bg-[#FAF8F2] border-b border-[#153f2b]/5">
      <div className="bg-[#153f2b] text-[#FAF8F2] text-xs py-2 px-4 text-center flex items-center justify-center gap-2">
        <Earth className="w-3.5 h-3.5 text-[#D4F07D] shrink-0" />
        <span className="exact-body !text-white text-xs font-normal">
          Local changemakers. Global possibilities.
        </span>
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-2">
        <Logo />

        {/* Desktop Nav Links with Forest Green Underline */}
        <div className="hidden md:flex items-center gap-9">
          <Link href="/explore" className={navLinkClass}>
            Explore grants
          </Link>
          <Link href="/handshake-summit" className={navLinkClass}>
            Handshake Summit
          </Link>
          <Link href="/how-it-works" className={navLinkClass}>
            How it works
          </Link>
          <Link href="/for-funders" className={navLinkClass}>
            For funders
          </Link>
        </div>

        {/* Right Actions: Log in is hidden on mobile; Get started remains visible */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <Link
            href="/login"
            className="hidden sm:inline-flex group px-3 sm:px-5 py-2 sm:py-2.5 rounded-full hover:bg-[#E7E4D8] transition-colors"
          >
            <span className="relative inline-block pb-0.5 exact-body text-xs sm:text-sm text-[#153f2b] after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-[#153f2b] after:origin-left after:scale-x-0 group-hover:after:scale-x-100 after:transition-transform after:duration-200">
              Log in
            </span>
          </Link>

          <Link
            href="/get-started"
            className="group inline-flex items-center gap-1.5 sm:gap-2 bg-[#D4F07D] hover:bg-[#C5E663] text-[#153f2b] exact-body text-xs sm:text-sm px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full transition-colors"
          >
            <span className="relative inline-block pb-0.5 after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-[#153f2b] after:origin-left after:scale-x-0 group-hover:after:scale-x-100 after:transition-transform after:duration-200">
              Get started
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </Link>
        </div>
      </nav>
    </header>
  );
}
