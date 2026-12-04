import { Link } from "react-router-dom";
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
    <section aria-label="প্রধান সংবাদ" className="py-7 border-b border-(--tpb-home-line)">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,30fr)_minmax(0,47fr)_minmax(0,23fr)] gap-6 lg:gap-7 items-start">
        {/* Left Column (~30%): হাইলাইটস */}
        <div className="tpb-news-panel tone-purple order-2 lg:order-1">
          <SectionRibbon title="হাইলাইটস" compact />

          {highlights.length > 0 ? (
            <div className="divide-y divide-(--tpb-home-line)">
              {highlights.slice(0, 5).map((story) => (
                <article key={story.id} className="group py-3.5 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] leading-none mb-2">
                    {story.category ? (
                      <Link
                        to={`/category/${encodeURIComponent(story.category)}`}
                        className="font-bold text-(--tpb-home-accent) hover:underline"
                      >
                        {story.categoryLabel || "সংবাদ"}
                      </Link>
                    ) : (
                      <span className="font-bold text-(--tpb-home-accent)">
                        {story.categoryLabel || "সংবাদ"}
                      </span>
                    )}
                    {formatMetaDate(story) && (
                      <>
                        <span className="text-[#D1D5DB]">/</span>
                        <span className="inline-flex items-center gap-1 text-(--tpb-home-muted)">
                          <Clock size={12} className="shrink-0" />
                          <time
                            dateTime={story.publishedISO}
                            className="m-0 inline text-[12.5px] leading-none text-(--tpb-home-muted)"
                          >
                            {formatMetaDate(story)}
                          </time>
                        </span>
                      </>
                    )}
                  </div>

                  <Link to={`/news/${encodeURIComponent(story.id)}`} className="block">
                    <h3 className="text-[18px] sm:text-[19px] leading-[1.38] font-bold text-slate-100 group-hover:text-(--tpb-home-accent) transition-colors line-clamp-3">
                      {story.isLive && (
                        <span className="text-(--tpb-home-accent) mr-1">সরাসরি:</span>
                      )}
                      {story.title}
                    </h3>
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <p className="text-[15px] text-(--tpb-home-muted)">
              আরও হাইলাইট সংবাদ যুক্ত হলে এখানে দেখাবে।
            </p>
          )}
        </div>

        {/* Center Column (~47%): Featured Lead + 2x2 Sub-Lead Grid */}
        <div className="order-1 lg:order-2">
          {/* Primary Lead Story */}
          <article className="group">
            <Link
              to={`/news/${encodeURIComponent(lead.id)}`}
              className="block"
            >
              <div className="aspect-[16/10] w-full rounded-[4px] overflow-hidden bg-(--tpb-home-inset) relative">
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

              <h2 className="mt-4 text-[26px] sm:text-[30px] lg:text-[32px] leading-[1.28] font-extrabold text-slate-100 group-hover:text-(--tpb-home-accent) transition-colors">
                {lead.title}
              </h2>
            </Link>

            {lead.subtitle && (
              <p className="mt-2.5 text-[16px] sm:text-[17px] leading-[1.6] text-slate-300 line-clamp-3">
                {lead.subtitle}
              </p>
            )}

            {formatMetaDate(lead) && (
              <div className="mt-2.5 flex items-center gap-2 text-[13px] text-(--tpb-home-muted)">
                <Clock size={13} className="text-(--tpb-home-accent)" />
                <time dateTime={lead.publishedISO}>{formatMetaDate(lead)}</time>
              </div>
            )}
          </article>

          {/* 2x2 Sub-Lead Grid */}
          {subLeads.length > 0 && (
            <div className="mt-6 pt-6 border-t border-(--tpb-home-line) grid grid-cols-1 sm:grid-cols-2 gap-5">
              {subLeads.slice(0, 4).map((story) => (
                <article key={story.id} className="group flex flex-col">
                  <Link
                    to={`/news/${encodeURIComponent(story.id)}`}
                    className="block"
                  >
                    <div className="aspect-[16/10] w-full rounded-[4px] overflow-hidden bg-(--tpb-home-inset)">
                      {story.image ? (
                        <img
                          src={story.image}
                          alt={story.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-(--tpb-home-muted)">
                          <Newspaper size={24} />
                        </div>
                      )}
                    </div>

                    <h3 className="mt-2.5 text-[17px] sm:text-[18px] leading-[1.38] font-bold text-slate-100 group-hover:text-(--tpb-home-accent) transition-colors line-clamp-3">
                      {story.title}
                    </h3>
                  </Link>

                  {story.publishedAt && (
                    <time
                      dateTime={story.publishedISO}
                      className="mt-1.5 text-[12px] text-(--tpb-home-muted)"
                    >
                      {story.publishedAt}
                    </time>
                  )}
                </article>
              ))}
            </div>
          )}

          {subLeads.length >= 4 && <PublicAd slot="HOME_IN_FEED" />}
        </div>

        {/* Right Column (~23%): সর্বশেষ Compact List + Sidebar Ad */}
        <aside className="tpb-news-panel tone-blue order-3">
          <SectionRibbon title="সর্বশেষ" href="/archive" compact />

          {latest.length > 0 && (
            <div className="divide-y divide-(--tpb-home-line)">
              {latest.slice(0, 6).map((story) => (
                <article key={story.id} className="group py-3 first:pt-0">
                  <Link
                    to={`/news/${encodeURIComponent(story.id)}`}
                    className="flex items-start gap-3"
                  >
                    {story.image && (
                      <div className="w-[82px] h-[60px] rounded-[4px] overflow-hidden bg-(--tpb-home-inset) shrink-0">
                        <img
                          src={story.image}
                          alt={story.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <h3 className="text-[15px] leading-[1.38] font-bold text-slate-100 group-hover:text-(--tpb-home-accent) transition-colors line-clamp-3">
                        {story.title}
                      </h3>
                      {(story.publishedTime || story.publishedAt) && (
                        <time
                          dateTime={story.publishedISO}
                          className="mt-1 block text-[11px] text-(--tpb-home-muted)"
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
            to="/archive"
            className="mt-3 pt-3 border-t border-(--tpb-home-line) flex items-center justify-center gap-1 text-[14px] font-bold text-(--tpb-home-accent) hover:text-white transition-colors"
          >
            সর্বশেষ সব খবর
            <ChevronRight size={15} />
          </Link>

          <PublicAd slot="SIDEBAR" />
        </aside>
      </div>
    </section>
  );
}
