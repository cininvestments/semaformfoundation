import Link from "next/link";

interface LogoProps {
  className?: string;
}

export default function Logo({ className = "" }: LogoProps) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center group select-none ${className}`}
    >
      {/* Put your background-removed image at public/images/sema-logo.png */}
      <img
        src="/images/sema-logo.png"
        alt="Grant Swap emblem"
        className="w-14 h-14 sm:w-18 sm:h-18 rounded-2xl object-contain shrink-0 transition-transform duration-200 group-hover:scale-105"
      />

      <div className="flex flex-col -space-y-0.5 leading-none text-left">
        <span className="flex displayFont text-[16px]! sm:text-[22px]! font-extrabold leading-[1.08] tracking-[-1.4px] sm:tracking-[-1.6px] text-[#153f2b]">
          Grant Swap
        </span>

        <span className="block bodyFont text-[10px] sm:text-[12px] text-[#4A6656] font-medium leading-tight mt-0.5">
          by Semaform
        </span>
      </div>
    </Link>
  );
}
