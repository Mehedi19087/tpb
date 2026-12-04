import { getCategoryTone } from "@/lib/category-tone";
import Link from "next/link";
import { Clock, Newspaper } from "lucide-react";
import PublicAd from "@/components/news/PublicAd";
import SectionRibbon from "@/components/home/SectionRibbon";

function OverlayFeatureCard({ story, large = false }) {
  return (
    <article className="group relative h-full rounded-[4px] overflow-hidden bg-[#181A1E]">
      <Link
        href={`/news/${encodeURIComponent(story.id)}`}
        className={`block relative w-full h-full ${
          large
            ? "aspect-[16/11] lg:aspect-auto lg:min-h-[380px]"
            : "aspect-[16/10]"
        }`}
      >
        {story.image ? (
          <img
            src={story.image}
            alt={story.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-[#181A1E] text-white/25">
            <Newspaper size={44} />
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white">
          <h3
            className={`${
              large
                ? "text-[22px] sm:text-[26px]"
                : "text-[20px] sm:text-[23px]"
            } leading-[1.32] font-bold text-white group-hover:text-[#FFD6DC] transition-colors line-clamp-3`}
          >
            {story.title}
          </h3>
          {large && story.subtitle && (
            <p className="mt-2 text-[14px] sm:text-[15px] text-white/80 line-clamp-2 leading-[1.55] hidden sm:block">
              {story.subtitle}
            </p>
          )}
          {story.publishedAt && (
            <time
              dateTime={story.publishedISO}
              className="mt-2 inline-flex items-center gap-1 text-[12px] text-white/75"
            >
              <Clock size={11} />
              {story.publishedAt}
            </time>
          )}
        </div>
      </Link>
    </article>
  );
}

function HorizontalThumbCard({ story, dark = false }) {
  return (
    <article
      className={`group py-3.5 first:pt-0 last:pb-0 ${
        dark
          ? "border-b border-white/10 last:border-b-0"
          : "border-b border-[#E5E7EB] dark:border-slate-800 last:border-b-0"
      }`}
    >
      <Link
        href={`/news/${encodeURIComponent(story.id)}`}
        className="flex items-start gap-3.5"
      >
        <div
          className={`w-[112px] sm:w-[122px] aspect-[4/3] rounded-[4px] overflow-hidden shrink-0 ${
            dark ? "bg-white/10" : "bg-[#F3F4F6] dark:bg-slate-800"
          }`}
        >
          {story.image ? (
            <img
              src={story.image}
              alt={story.title}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[#9CA3AF]">
              <Newspaper size={20} />
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h4
            className={`text-[16px] sm:text-[17px] leading-[1.38] font-bold transition-colors line-clamp-3 ${
              dark
                ? "text-[#F9FAFB] group-hover:text-[#FF4D6A]"
                : "text-[#111315] dark:text-slate-100 group-hover:text-[#C8102E] dark:group-hover:text-[#FF4D6A]"
            }`}
          >
            {story.title}
          </h4>
          {story.publishedAt && (
            <time
              dateTime={story.publishedISO}
              className={`mt-1.5 inline-flex items-center gap-1 text-[12px] ${
                dark ? "text-[#9CA3AF]" : "text-[#6B7280] dark:text-slate-400"
              }`}
            >
              <Clock size={11} />
              {story.publishedAt}
            </time>
          )}
        </div>
      </Link>
    </article>
  );
}

function CompactSideList({ stories = [] }) {
  return (
    <div className="space-y-4">
      <PublicAd slot="SIDEBAR" />
      {stories.length > 0 && (
        <div className="divide-y divide-[#E5E7EB] dark:divide-slate-800 bg-[#F9FAFB] dark:bg-slate-900/60 border border-[#E5E7EB] dark:border-slate-800 rounded-[4px] p-4">
          {stories.map((story) => (
            <article key={story.id} className="group py-2.5 first:pt-0 last:pb-0">
              <Link
                href={`/news/${encodeURIComponent(story.id)}`}
                className="block"
              >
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
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default function CategoryBlock({
  category,
  stories = [],
  variant = "standard",
}) {
  if (!category || stories.length === 0) return null;

  const categoryHref = `/category/${encodeURIComponent(category.slug)}`;

  const tone = getCategoryTone(category.slug);

  /* Variant 3: Full-width dark showcase band */
  if (variant === "dark") {
    const featured = stories[0];
    const sideList = stories.slice(1, 5);

    return (
      <section
        id={`section-${category.slug}`}
        data-category={category.slug}
        className={`tpb-showcase ${tone} w-full text-white py-10 sm:py-12 my-8`}
      >
        <div className="max-w-[1320px] mx-auto px-4">
          <SectionRibbon
            title={category.name}
            href={categoryHref}
            moreHref={categoryHref}
            dark
          />

          {sideList.length === 0 ? (
            <div className="max-w-3xl mx-auto">
              <OverlayFeatureCard story={featured} large />
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-start">
              {/* Left 50%: Large Featured Card with White Title */}
              <article className="group">
                <Link
                  href={`/news/${encodeURIComponent(featured.id)}`}
                  className="block"
                >
                  <div className="aspect-[16/10] w-full rounded-[4px] overflow-hidden bg-white/10">
                    {featured.image ? (
                      <img
                        src={featured.image}
                        alt={featured.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white/30">
                        <Newspaper size={40} />
                      </div>
                    )}
                  </div>
                  <h3 className="mt-4 text-[24px] sm:text-[28px] leading-[1.32] font-bold text-white group-hover:text-[#FF4D6A] transition-colors">
                    {featured.title}
                  </h3>
                </Link>

                {featured.subtitle && (
                  <p className="mt-2.5 text-[15px] sm:text-[16px] leading-[1.6] text-[#D1D5DB] line-clamp-3">
                    {featured.subtitle}
                  </p>
                )}

                {featured.publishedAt && (
                  <time
                    dateTime={featured.publishedISO}
                    className="mt-2.5 inline-flex items-center gap-1.5 text-[13px] text-[#9CA3AF]"
                  >
                    <Clock size={12} className="text-[#C8102E]" />
                    {featured.publishedAt}
                  </time>
                )}
              </article>

              {/* Right 50%: 4 Horizontal Cards with Light Titles */}
              <div className="lg:border-l lg:border-white/10 lg:pl-7">
                {sideList.map((story) => (
                  <HorizontalThumbCard key={story.id} story={story} dark />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    );
  }

  /* Variant 4: 2+4 Grid */
  if (variant === "grid24") {
    const topCards = stories.slice(0, 2);
    const bottomCards = stories.slice(2, 6);
    const bottomGridCols =
      bottomCards.length === 1
        ? "lg:grid-cols-1"
        : bottomCards.length === 2
        ? "sm:grid-cols-2"
        : bottomCards.length === 3
        ? "sm:grid-cols-2 lg:grid-cols-3"
        : "sm:grid-cols-2 lg:grid-cols-4";

    return (
      <section
        id={`section-${category.slug}`}
        data-category={category.slug}
        className={`tpb-category-panel ${tone} mx-auto px-4 sm:px-6 py-7`}
      >
        <SectionRibbon
          title={category.name}
          href={categoryHref}
          moreHref={categoryHref}
        />

        {/* Row 1: 2 Large 50% Gradient-Overlay Cards */}
        <div
          className={`grid grid-cols-1 ${
            topCards.length > 1 ? "md:grid-cols-2" : ""
          } gap-5`}
        >
          {topCards.map((story) => (
            <OverlayFeatureCard key={story.id} story={story} />
          ))}
        </div>

        {/* Row 2: Up to 4 Equal Vertical Photo Cards */}
        {bottomCards.length > 0 && (
          <div className={`grid grid-cols-1 ${bottomGridCols} gap-5 mt-6`}>
            {bottomCards.map((story) => (
              <article key={story.id} className="group flex flex-col">
                <Link
                  href={`/news/${encodeURIComponent(story.id)}`}
                  className="block"
                >
                  <div className="aspect-[4/3] w-full rounded-[4px] overflow-hidden bg-[#F3F4F6] dark:bg-slate-800">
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
                  <h4 className="mt-2.5 text-[17px] sm:text-[18px] leading-[1.38] font-bold text-[#111315] dark:text-slate-100 group-hover:text-[#C8102E] dark:group-hover:text-[#FF4D6A] transition-colors line-clamp-3">
                    {story.title}
                  </h4>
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
      </section>
    );
  }

  /* Variants 1 & 2: standard (46% | 31% | 23%) and mirrored (31% | 46% | 23%) */
  const featured = stories[0];
  const hasThirdCol = stories.length >= 5;
  const stacked = hasThirdCol ? stories.slice(1, 4) : stories.slice(1, 4);
  const extraSide = hasThirdCol ? stories.slice(4, 8) : [];
  const isMirrored = variant === "mirrored";

  return (
    <section
      id={`section-${category.slug}`}
      data-category={category.slug}
      className={`tpb-category-panel ${tone} mx-auto px-4 sm:px-6 py-7`}
    >
      <SectionRibbon
        title={category.name}
        href={categoryHref}
        moreHref={categoryHref}
      />

      {stories.length === 1 ? (
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] gap-6 items-center">
          <OverlayFeatureCard story={featured} />
          <div className="space-y-3">
            <Link href={`/news/${encodeURIComponent(featured.id)}`}>
              <h3 className="text-[24px] sm:text-[28px] leading-[1.32] font-bold text-[#111315] dark:text-white hover:text-[#C8102E] transition-colors">
                {featured.title}
              </h3>
            </Link>
            {featured.subtitle && (
              <p className="text-[16px] text-[#4B5563] dark:text-slate-300 leading-[1.65]">
                {featured.subtitle}
              </p>
            )}
            <Link
              href={`/news/${encodeURIComponent(featured.id)}`}
              className="inline-block text-[14px] font-bold text-[#C8102E] hover:underline"
            >
              বিস্তারিত পড়ুন →
            </Link>
          </div>
        </div>
      ) : hasThirdCol ? (
        <div
          className={`grid grid-cols-1 gap-6 items-start ${
            isMirrored
              ? "lg:grid-cols-[minmax(0,31fr)_minmax(0,46fr)_minmax(0,23fr)]"
              : "lg:grid-cols-[minmax(0,46fr)_minmax(0,31fr)_minmax(0,23fr)]"
          }`}
        >
          {isMirrored ? (
            <>
              <div>
                {stacked.map((story) => (
                  <HorizontalThumbCard key={story.id} story={story} />
                ))}
              </div>
              <OverlayFeatureCard story={featured} large />
              <CompactSideList stories={extraSide} />
            </>
          ) : (
            <>
              <OverlayFeatureCard story={featured} large />
              <div>
                {stacked.map((story) => (
                  <HorizontalThumbCard key={story.id} story={story} />
                ))}
              </div>
              <CompactSideList stories={extraSide} />
            </>
          )}
        </div>
      ) : (
        <div
          className={`grid grid-cols-1 gap-6 items-start ${
            isMirrored
              ? "lg:grid-cols-[minmax(0,44fr)_minmax(0,56fr)]"
              : "lg:grid-cols-[minmax(0,56fr)_minmax(0,44fr)]"
          }`}
        >
          {isMirrored ? (
            <>
              <div>
                {stacked.map((story) => (
                  <HorizontalThumbCard key={story.id} story={story} />
                ))}
              </div>
              <OverlayFeatureCard story={featured} large />
            </>
          ) : (
            <>
              <OverlayFeatureCard story={featured} large />
              <div>
                {stacked.map((story) => (
                  <HorizontalThumbCard key={story.id} story={story} />
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </section>
  );
}
