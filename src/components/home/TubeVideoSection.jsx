import { Link } from "react-router-dom";
import { Play, Clock, Video } from "lucide-react";
import SectionRibbon from "@/components/home/SectionRibbon";

export default function TubeVideoSection({ articles = [] }) {
  const videoTagged = articles.filter(
    (a) => a.videoUrl || a.category === "tube" || a.category === "videos"
  );

  const seen = new Set(videoTagged.map((a) => a.id));
  const fallbackWithImage = articles.filter((a) => a.image && !seen.has(a.id));
  const items = [...videoTagged, ...fallbackWithImage].slice(0, 4);

  if (items.length === 0) return null;

  const gridCols =
    items.length === 1
      ? "sm:grid-cols-1 max-w-md mx-auto"
      : items.length === 2
      ? "sm:grid-cols-2"
      : items.length === 3
      ? "sm:grid-cols-2 lg:grid-cols-3"
      : "sm:grid-cols-2 lg:grid-cols-4";

  return (
    <section
      aria-label="ভিডিও ও প্রোগ্রাম"
      className="tpb-showcase tone-purple w-full text-white py-10 sm:py-12 my-8"
    >
      <div className="max-w-[1320px] mx-auto px-4">
        <SectionRibbon
          title="ভিডিও ও প্রোগ্রাম"
          href="/tube"
          moreHref="/tube"
          moreLabel="সব ভিডিও"
          dark
        />

        <div className={`grid grid-cols-1 ${gridCols} gap-5`}>
          {items.map((item) => {
            const targetHref = item.id
              ? `/news/${encodeURIComponent(item.id)}`
              : "/tube";

            return (
              <article key={item.id} className="group flex flex-col">
                <Link to={targetHref} className="block">
                  <div className="relative aspect-[16/10] w-full rounded-[4px] overflow-hidden bg-black/60">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white/30">
                        <Video size={32} />
                      </div>
                    )}

                    {/* Subtle dark scrim */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                    {/* Crimson Play Button Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="w-12 h-12 rounded-full tpb-topic-badge text-white flex items-center justify-center shadow-lg ring-4 ring-white/20 group-hover:scale-110 group-hover:bg-[#A30D25] transition-all duration-200">
                        <Play size={20} fill="currentColor" className="ml-0.5" />
                      </span>
                    </div>

                    {item.categoryLabel && (
                      <span className="absolute bottom-2.5 left-2.5 bg-black/75 text-white text-[11px] font-bold px-2 py-0.5 rounded-[4px]">
                        {item.categoryLabel}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-[17px] sm:text-[18px] leading-[1.38] font-bold text-[#F9FAFB] group-hover:text-[#FF4D6A] transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                </Link>

                {item.publishedAt && (
                  <time
                    dateTime={item.publishedISO}
                    className="mt-1.5 inline-flex items-center gap-1 text-[12px] text-[#9CA3AF]"
                  >
                    <Clock size={11} />
                    {item.publishedAt}
                  </time>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
