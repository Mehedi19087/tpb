import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function SectionRibbon({
  title,
  href,
  moreHref,
  moreLabel = "সব খবর",
  dark = false,
  compact = false,
}) {
  const lineClass = dark
    ? "bg-white/15"
    : "bg-[#E5E7EB] dark:bg-slate-700/80";

  const pillClass = compact
    ? "inline-flex items-center justify-center bg-[#C8102E] hover:bg-[#A30D25] text-white font-bold text-[15px] sm:text-[16px] leading-none px-4 py-2 rounded-[4px] tracking-wide transition-colors whitespace-nowrap"
    : "inline-flex items-center justify-center bg-[#C8102E] hover:bg-[#A30D25] text-white font-bold text-[17px] sm:text-[19px] leading-none px-5 py-2.5 rounded-[4px] tracking-wide transition-colors whitespace-nowrap";

  return (
    <div className={`relative flex items-center justify-center ${compact ? "mb-4" : "mb-6"}`}>
      <span aria-hidden="true" className={`flex-1 h-[2px] ${lineClass}`} />
      <div className="px-3 shrink-0">
        {href ? (
          <Link href={href} className={pillClass}>
            {title}
          </Link>
        ) : (
          <span className={pillClass}>{title}</span>
        )}
      </div>
      <span aria-hidden="true" className={`flex-1 h-[2px] ${lineClass}`} />

      {moreHref && !compact && (
        <Link
          href={moreHref}
          className={`hidden sm:inline-flex items-center gap-1 text-[13px] font-bold pl-3 shrink-0 transition-colors ${
            dark
              ? "text-gray-300 hover:text-white"
              : "text-[#4B5563] hover:text-[#C8102E] dark:text-slate-300 dark:hover:text-[#FF4D6A]"
          }`}
        >
          {moreLabel}
          <ChevronRight size={14} />
        </Link>
      )}
    </div>
  );
}
