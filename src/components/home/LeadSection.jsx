import Link from "next/link";
import { Clock, Newspaper, ChevronRight } from "lucide-react";
import PublicAd from "@/components/news/PublicAd";
import SectionRibbon from "@/components/home/SectionRibbon";

function formatMetaDate(story) {
  if (!story) return "";
  if (story.publishedTime && story.publishedAt) {
    return `${story.publishedAt} • ${story.publishedTime}`;
  }
  return story.publishedAt || story.publishedTime || "";
}

export default function LeadSection({
  lead,
  highlights = [],
  subLeads = [],
  latest = [],
}) {
  if (!lead) return null;

  return (
    <section aria-label="প্রধান সংবাদ" className="py-7 border-b border-[#E5E7EB] dark:border-slate-800">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,30fr)_minmax(0,47fr)_minmax(0,23fr)] gap-6 lg:gap-7 items-start">
        {/* Left Column (~30%): হাইলাইটস */}
        <div className="order-2 lg:order-1 lg:border-r lg:border-[#E5E7EB] dark:lg:border-slate-800 lg:pr-6">
          <SectionRibbon title="হাইলাইটস" compact />

          {highlights.length > 0 ? (
            <div className="divide-y divide-[#E5E7EB] dark:divide-slate-800">
              {highlights.slice(0, 5).map((story) => (
                <article key={story.id} className="group py-3.5 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] leading-none mb-2">
                    {story.category ? (
                      <Link
                        href={`/category/${encodeURIComponent(story.category)}`}
                        className="font-bold text-[#C8102E] hover:underline"
                      >
                        {story.categoryLabel || "সংবাদ"}
                      </Link>
                    ) : (
                      <span className="font-bold text-[#C8102E]">
                        {story.categoryLabel || "সংবাদ"}
                      </span>
                    )}
                    {formatMetaDate(story) && (
                      <>
                        <span className="text-[#D1D5DB]">/</span>
                        <span className="inline-flex items-center gap-1 text-[#6B7280] dark:text-slate-400">
                          <Clock size={12} className="shrink-0" />
                          <time
                            dateTime={story.publishedISO}
                            className="m-0 inline text-[12.5px] leading-none text-[#6B7280] dark:text-slate-400"
                          >
                            {formatMetaDate(story)}
                          </time>
                        </span>
                      </>
                    )}
                  </div>

                  <Link href={`/news/${encodeURIComponent(story.id)}`} className="block">
                    <h3 className="text-[18px] sm:text-[19px] leading-[1.38] font-bold text-[#111315] dark:text-slate-100 group-hover:text-[#C8102E] dark:group-hover:text-[#FF4D6A] transition-colors line-clamp-3">
                      {story.isLive && (
                        <span className="text-[#C8102E] mr-1">সরাসরি:</span>
                      )}
                      {story.title}
                    </h3>
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <p className="text-[15px] text-[#6B7280] dark:text-slate-400">
              আরও হাইলাইট সংবাদ যুক্ত হলে এখানে দেখাবে।
            </p>
          )}
        </div>

        {/* Center Column (~47%): Featured Lead + 2x2 Sub-Lead Grid */}
        <div className="order-1 lg:order-2">
          {/* Primary Lead Story */}
          <article className="group">
            <Link
              href={`/news/${encodeURIComponent(lead.id)}`}
              className="block"
            >
              <div className="aspect-[16/10] w-full rounded-[4px] overflow-hidden bg-[#F3F4F6] dark:bg-slate-800 relative">
                {lead.image ? (
                  <img
                    src={lead.image}
                    alt={lead.title}
                    loading="eager"
                    fetchPriority="high"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#181A1E] text-white/40">
                    <Newspaper size={44} />
                  </div>
                )}

                {lead.isLive && (
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-[#C8102E] text-white text-[12px] font-bold px-2.5 py-1 rounded-[4px] shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                    সরাসরি
                  </span>
                )}
              </div>

              <h2 className="mt-4 text-[26px] sm:text-[30px] lg:text-[32px] leading-[1.28] font-extrabold text-[#111315] dark:text-white group-hover:text-[#C8102E] dark:group-hover:text-[#FF4D6A] transition-colors">
                {lead.title}
              </h2>
            </Link>

            {lead.subtitle && (
              <p className="mt-2.5 text-[16px] sm:text-[17px] leading-[1.6] text-[#4B5563] dark:text-slate-300 line-clamp-3">
                {lead.subtitle}
              </p>
            )}

            {formatMetaDate(lead) && (
              <div className="mt-2.5 flex items-center gap-2 text-[13px] text-[#6B7280] dark:text-slate-400">
                <Clock size={13} className="text-[#C8102E]" />
                <time dateTime={lead.publishedISO}>{formatMetaDate(lead)}</time>
              </div>
            )}
          </article>

          {/* 2x2 Sub-Lead Grid */}
          {subLeads.length > 0 && (
            <div className="mt-6 pt-6 border-t border-[#E5E7EB] dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {subLeads.slice(0, 4).map((story) => (
                <article key={story.id} className="group flex flex-col">
                  <Link
                    href={`/news/${encodeURIComponent(story.id)}`}
                    className="block"
                  >
                    <div className="aspect-[16/10] w-full rounded-[4px] overflow-hidden bg-[#F3F4F6] dark:bg-slate-800">
                      {story.image ? (
                        <img
                          src={story.image}
                          alt={story.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[#9CA3AF]">
                          <Newspaper size={24} />
                        </div>
                      )}
                    </div>

                    <h3 className="mt-2.5 text-[17px] sm:text-[18px] leading-[1.38] font-bold text-[#111315] dark:text-slate-100 group-hover:text-[#C8102E] dark:group-hover:text-[#FF4D6A] transition-colors line-clamp-3">
                      {story.title}
                    </h3>
                  </Link>

                  {story.publishedAt && (
                    <time
                      dateTime={story.publishedISO}
                      className="mt-1.5 text-[12px] text-[#6B7280] dark:text-slate-400"
                    >
                      {story.publishedAt}
                    </time>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Right Column (~23%): সর্বশেষ Compact List + Sidebar Ad */}
        <aside className="order-3 lg:border-l lg:border-[#E5E7EB] dark:lg:border-slate-800 lg:pl-6">
          <SectionRibbon title="সর্বশেষ" href="/archive" compact />

          {latest.length > 0 && (
            <div className="divide-y divide-[#E5E7EB] dark:divide-slate-800">
              {latest.slice(0, 6).map((story) => (
                <article key={story.id} className="group py-3 first:pt-0">
                  <Link
                    href={`/news/${encodeURIComponent(story.id)}`}
                    className="flex items-start gap-3"
                  >
                    {story.image && (
                      <div className="w-[82px] h-[60px] rounded-[4px] overflow-hidden bg-[#F3F4F6] dark:bg-slate-800 shrink-0">
                        <img
                          src={story.image}
                          alt={story.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <h3 className="text-[15px] leading-[1.38] font-bold text-[#111315] dark:text-slate-100 group-hover:text-[#C8102E] dark:group-hover:text-[#FF4D6A] transition-colors line-clamp-3">
                        {story.title}
                      </h3>
                      {(story.publishedTime || story.publishedAt) && (
                        <time
                          dateTime={story.publishedISO}
                          className="mt-1 block text-[11px] text-[#6B7280] dark:text-slate-400"
                        >
                          {story.publishedTime || story.publishedAt}
                        </time>
                      )}
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}

          <Link
            href="/archive"
            className="mt-3 pt-3 border-t border-[#E5E7EB] dark:border-slate-800 flex items-center justify-center gap-1 text-[14px] font-bold text-[#C8102E] hover:text-[#A30D25] transition-colors"
          >
            সর্বশেষ সব খবর
            <ChevronRight size={15} />
          </Link>

          <div className="mt-5">
            <PublicAd slot="SIDEBAR" />
          </div>
        </aside>
      </div>
    </section>
  );
}
