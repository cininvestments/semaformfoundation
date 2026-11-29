import Link from "next/link";

const footerLinkClass =
  "relative inline-block pb-0.5 exact-body text-[#153f2b] after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-[#153f2b] after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200";

function FooterLogo() {
  return (
    <Link href="/" className="inline-flex items-center gap-3 group select-none">
      <img
        src="/images/sema-logo.png"
        alt="Grant Swap emblem"
        className="w-11 h-11 object-contain shrink-0 transition-transform duration-200 group-hover:scale-105"
      />

      <div className="leading-none">
        <span className="relative inline-block pb-0.5 displayFont text-[24px] font-extrabold leading-[25px] tracking-[-0.84px] text-[#153f2b] after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-[#153f2b] after:origin-left after:scale-x-0 group-hover:after:scale-x-100 after:transition-transform after:duration-200">
          Grant Swap
        </span>

        <span className="block mt-0.5">
          <span className="relative inline-block pb-0.5 bodyFont text-[11px] text-[#4A6656] font-medium leading-tight after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1px] after:bg-[#153f2b] after:origin-left after:scale-x-0 group-hover:after:scale-x-100 after:transition-transform after:duration-200">
            by Semaform
          </span>
        </span>
      </div>
    </Link>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#FAF8F2] text-[#153f2b] pt-16 pb-12 border-t border-[#153f2b]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between gap-10 pb-12 border-b border-[#153f2b]/10">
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
              <span>hello@grantswap.com</span>
              <span>press@grantswap.com</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 sm:gap-8 items-start text-[13px]! font-bold!">
            <Link href="/explore" className={footerLinkClass}>
              Explore grants
            </Link>
            <Link href="/handshake-summit" className={footerLinkClass}>
              Handshake Summit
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

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 exact-body text-xs text-[#4A6656] font-medium">
          <p>© 2026 Grant Swap, an initiative of Semaform Foundation</p>
          <p>Built for people. Made for possibility.</p>
          <p>Community imagery is AI-generated.</p>
        </div>
      </div>
    </footer>
  );
}
