"use client";

import { getCategoryTone } from "@/lib/category-tone";
import { useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Newspaper } from "lucide-react";

export default function FeatureCarousel({ articles = [] }) {
  const trackRef = useRef(null);
  const items = articles.slice(0, 10);

  if (items.length === 0) return null;

  const scrollTrack = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.6, 260);
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section
      aria-label="শীর্ষ সংবাদ ক্যারোসেল"
      className="relative py-5"
    >
      <div className="relative group/carousel">
        {/* Prev button */}
        {items.length > 1 && (
          <button
            type="button"
            onClick={() => scrollTrack("prev")}
            aria-label="পূর্ববর্তী সংবাদ"
            className="absolute left-2 top-[34%] -translate-y-1/2 z-10 w-8 h-8 rounded-[4px] bg-[#111315]/80 hover:bg-[#C8102E] text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
          >
            <ChevronLeft size={18} />
          </button>
        )}

        {/* Horizontal 5-card strip */}
        <div
          ref={trackRef}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item) => (
            <article
              key={item.id}
              className={`tpb-feature-card ${getCategoryTone(item.category, item.categoryLabel)} group snap-start shrink-0 w-[78%] sm:w-[calc((100%-16px)/2)] md:w-[calc((100%-32px)/3)] lg:w-[calc((100%-64px)/5)] flex flex-col`}
            >
              <Link
                href={`/news/${encodeURIComponent(item.id)}`}
                className="block"
              >
                <div className="aspect-[4/3] w-full rounded-[4px] overflow-hidden bg-[#F3F4F6] dark:bg-slate-800 relative">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#9CA3AF] bg-[#F3F4F6] dark:bg-slate-800">
                      <Newspaper size={28} />
                    </div>
                  )}
                </div>

                {item.categoryLabel && (
                  <span className="tpb-topic-chip mt-3">{item.categoryLabel}</span>
                )}

                <h3 className="mt-2.5 text-[18px] sm:text-[19px] leading-[1.38] font-bold text-[#111315] dark:text-slate-100 group-hover:text-[#C8102E] dark:group-hover:text-[#FF4D6A] transition-colors line-clamp-3">
                  {item.isLive && (
                    <span className="text-[#C8102E] mr-1">● সরাসরি:</span>
                  )}
                  {item.title}
                </h3>
              </Link>
            </article>
          ))}
        </div>

        {/* Next button */}
        {items.length > 1 && (
          <button
            type="button"
            onClick={() => scrollTrack("next")}
            aria-label="পরবর্তী সংবাদ"
            className="absolute right-2 top-[34%] -translate-y-1/2 z-10 w-8 h-8 rounded-[4px] bg-[#111315]/80 hover:bg-[#C8102E] text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
          >
            <ChevronRight size={18} />
          </button>
        )}
      </div>
    </section>
  );
}
