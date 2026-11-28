import Link from "next/link";

interface LogoProps {
  className?: string;
}

export default function Logo({ className = "" }: LogoProps) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-3 group select-none ${className}`}
    >
      {/* LOGO IMAGE PLACEHOLDER: Put your background-removed image at public/images/sema-logo.png */}
      <img
        src="/images/sema-logo.png"
        alt="Grant Swap emblem"
        className="w-11 h-11 object-contain shrink-0 transition-transform duration-200 group-hover:scale-105"
      />

      <div className="leading-none">
        <span className="flex displayFont text-[24px] font-extrabold leading-[25px] tracking-[-0.84px] text-[#153f2b]">
          Grant Swap
        </span>

        <span className="block bodyFont text-[11px] text-[#4A6656] font-medium leading-tight mt-0.5">
          by Semaform
        </span>
      </div>
    </Link>
  );
}
