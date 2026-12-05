import Link from "next/link";

const footerLinkClass =
  "relative inline-block pb-0.5 exact-body text-[#153f2b] after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-[#153f2b] after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200";

const TRUST_BADGES = [
  {
    name: "Charity Navigator",
    src: "/images/trust-charity-navigator.png",
  },
  {
    name: "Candid Platinum Transparency",
    src: "/images/trust-candid-platinum.png",
  },
  {
    name: "Charity Watch Top-Rated",
    src: "/images/charity-watch.svg",
  },
  {
    name: "BBB Accredited Charity",
    src: "/images/trust-bbb-give.png",
  },
];

function FooterLogo() {
  return (
    <Link
      href="/"
      className="inline-flex flex-row items-center gap-3.5 group select-none"
    >
      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-[18px] sm:rounded-[20px] -rotate-6 bg-[#FF6B2B] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3">
        <img
          src="/images/sema-logo.png"
          alt="Grant Swap emblem"
          className="w-10 h-10 sm:w-12 sm:h-12 object-contain rotate-6"
        />
      </div>

      <div className="flex flex-col -space-y-0.5 leading-none text-left">
        <span className="relative inline-block pb-0.5 displayFont text-[28px] sm:text-[36px] font-extrabold leading-[1.08] tracking-[-1.2px] sm:tracking-[-1.5px] text-[#153f2b] after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-[#153f2b] after:origin-left after:scale-x-0 group-hover:after:scale-x-100 after:transition-transform after:duration-200">
          Grant Swap
        </span>

        <span className="block mt-0.5">
          <span className="relative inline-block pb-0.5 bodyFont text-xs sm:text-[15px] text-[#4A6656] font-medium leading-tight after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1px] after:bg-[#153f2b] after:origin-left after:scale-x-0 group-hover:after:scale-x-100 after:transition-transform after:duration-200">
            by Semaform
          </span>
        </span>
      </div>
    </Link>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#FAF8F2] text-[#153f2b] pt-14 sm:pt-16 pb-12 border-t border-[#153f2b]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between gap-10 pb-12 border-b border-[#153f2b]/10">
          <div className="max-w-xl space-y-4">
            <FooterLogo />
            <p className="exact-body text-[#4A6656] text-[13px]! font-medium leading-relaxed">
              Semaform Foundation brings changemakers together to turn good
              intentions into lasting impact. We identify critical needs,
              connect people and organizations with the right expertise and
              resources, and build partnerships that deliver measurable results
              across climate resilience, health equity, youth empowerment, and
              grassroots innovation.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-x-6 gap-y-2 exact-body text-xs text-[#4A6656] font-medium">
              <span>hello@grantswap.org</span>
              <span>press@grantswap.org</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 sm:gap-8 items-start text-[13px]! font-bold!">
            <Link href="/explore" className={footerLinkClass}>
              Explore grants
            </Link>
            <Link href="/our-team" className={footerLinkClass}>
              Our Team
            </Link>
            <Link href="/for-volunteers" className={footerLinkClass}>
              For volunteers
            </Link>
            <Link href="/about" className={footerLinkClass}>
              About us
            </Link>
            <Link href="/login" className={footerLinkClass}>
              Log in
            </Link>
          </div>
        </div>

        {/* First Four Nonprofit Rating Images */}
        <div className="py-9 border-b border-[#153f2b]/10">
          <div className="flex flex-wrap items-center justify-between gap-6 sm:gap-10">
            {TRUST_BADGES.map((badge) => (
              <div key={badge.name} className="group p-1">
                <img
                  src={badge.src}
                  alt={badge.name}
                  className="h-18 sm:h-22 w-auto object-contain scale-100 group-hover:scale-110 transition-transform duration-300 ease-out"
                />
              </div>
            ))}
          </div>
        </div>

        <p className="mt-10 border-t border-[#153f2b]/10 pt-6 text-[13px] leading-relaxed text-[#4A6656]">Semaform Foundation is a 501(c)(3) tax-exempt organisation (IRS ruling September 2025), Tulsa, Oklahoma, USA. Determination letter and Form 990-N available on request: hello@semaformfoundation.org.</p><div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 exact-body text-xs text-[#4A6656] font-medium">
          <p>© 2026 Grant Swap, an initiative of Semaform Foundation</p>
          <p>Built for people. Made for possibility.</p>
          <p>Community imagery is AI-generated.</p>
        </div>
      </div>
    </footer>
  );
}
