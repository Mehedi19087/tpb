import Link from "next/link";
import { Clock, Newspaper, ChevronRight } from "lucide-react";
import PublicAd from "@/components/news/PublicAd";
import SectionRibbon from "@/components/home/SectionRibbon";

export default function MoreNewsFeed({ articles = [], popular = [] }) {
  if (articles.length === 0) return null;

  const feedItems = articles.slice(0, 10);
  const popularItems = (popular.length > 0 ? popular : articles).slice(0, 6);

  return (
    <section
      aria-label="আরও খবর"
      className="max-w-[1320px] mx-auto px-4 py-8 sm:py-10"
    >
      <SectionRibbon
        title="আরও খবর"
        href="/archive"
        moreHref="/archive"
        moreLabel="আর্কাইভ"
      />

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,75fr)_minmax(0,25fr)] gap-8 items-start">
        {/* Left (~75%): Wide Horizontal News Feed */}
        <div>
          <div className="divide-y divide-[#E5E7EB] dark:divide-slate-800">
            {feedItems.map((story) => (
              <article key={story.id} className="group py-5 first:pt-0">
                <Link
                  href={`/news/${encodeURIComponent(story.id)}`}
                  className="flex flex-col sm:flex-row gap-4 sm:gap-5 items-start"
                >
                  {/* Left Thumbnail */}
                  <div className="w-full sm:w-[240px] md:w-[265px] aspect-[16/10] rounded-[4px] overflow-hidden bg-[#F3F4F6] dark:bg-slate-800 shrink-0">
                    {story.image ? (
                      <img
                        src={story.image}
                        alt={story.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#9CA3AF]">
                        <Newspaper size={28} />
                      </div>
                    )}
                  </div>

                  {/* Right Headline, Excerpt & Date */}
                  <div className="min-w-0 flex-1">
                    {story.categoryLabel && (
                      <span className="inline-block text-[13px] font-bold text-[#C8102E] mb-1">
                        {story.categoryLabel}
                      </span>
                    )}

                    <h3 className="text-[22px] sm:text-[24px] leading-[1.34] font-bold text-[#111315] dark:text-slate-100 group-hover:text-[#C8102E] dark:group-hover:text-[#FF4D6A] transition-colors line-clamp-2">
                      {story.title}
                    </h3>

                    {story.subtitle && (
                      <p className="mt-2 text-[15px] sm:text-[16px] leading-[1.6] text-[#4B5563] dark:text-slate-300 line-clamp-2">
                        {story.subtitle}
                      </p>
                    )}

                    {(story.publishedAt || story.publishedTime) && (
                      <div className="mt-2.5 flex items-center gap-1.5 text-[13px] text-[#6B7280] dark:text-slate-400">
                        <Clock size={12} className="text-[#C8102E]" />
                        <time dateTime={story.publishedISO}>
                          {story.publishedAt}
                          {story.publishedTime ? ` • ${story.publishedTime}` : ""}
                        </time>
                      </div>
                    )}
                  </div>
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-[#E5E7EB] dark:border-slate-800 text-center">
            <Link
              href="/archive"
              className="inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-[4px] border border-[#C8102E] text-[#C8102E] hover:bg-[#C8102E] hover:text-white font-bold text-[15px] transition-colors"
            >
              আর্কাইভ থেকে আরও খবর দেখুন
              <ChevronRight size={16} />
            </Link>
          </div>
        </div>

        {/* Right (~25%): Sticky Sidebar Ad + Popular List */}
        <aside className="lg:sticky lg:top-24 space-y-6">
          <PublicAd slot="SIDEBAR" />

          <div className="bg-[#F9FAFB] dark:bg-slate-900/70 border border-[#E5E7EB] dark:border-slate-800 rounded-[4px] p-4">
            <SectionRibbon title="জনপ্রিয় সংবাদ" compact />

            <ol className="divide-y divide-[#E5E7EB] dark:divide-slate-800 list-none m-0 p-0">
              {popularItems.map((story, idx) => (
                <li key={story.id} className="group py-3 first:pt-0 last:pb-0">
                  <Link
                    href={`/news/${encodeURIComponent(story.id)}`}
                    className="flex items-start gap-3"
                  >
                    <span className="text-[22px] leading-none font-extrabold text-[#C8102E]/80 shrink-0 w-6 text-center pt-0.5">
                      {(idx + 1).toLocaleString("bn-BD")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-[15px] leading-[1.4] font-bold text-[#111315] dark:text-slate-100 group-hover:text-[#C8102E] dark:group-hover:text-[#FF4D6A] transition-colors line-clamp-2">
                        {story.title}
                      </h4>
                      {story.publishedAt && (
                        <time
                          dateTime={story.publishedISO}
                          className="mt-1 block text-[11px] text-[#6B7280] dark:text-slate-400"
                        >
                          {story.publishedAt}
                        </time>
                      )}
                    </div>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </div>
    </section>
  );
}
