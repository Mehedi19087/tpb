import Link from "next/link";
import { Camera } from "lucide-react";
import SectionRibbon from "@/components/home/SectionRibbon";

export default function PhotoStorySection({ articles = [] }) {
  const photoTagged = articles.filter(
    (a) =>
      a.category === "photostory" ||
      (Array.isArray(a.photos) && a.photos.length > 0)
  );

  const seen = new Set(photoTagged.map((a) => a.id));
  const fallbackWithImage = articles.filter((a) => a.image && !seen.has(a.id));
  const items = [...photoTagged, ...fallbackWithImage].slice(0, 4);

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
      aria-label="ফটো গ্যালারি"
      className="max-w-[1320px] mx-auto px-4 py-7 border-b border-[#E5E7EB] dark:border-slate-800"
    >
      <SectionRibbon
        title="ফটো গ্যালারি"
        href="/photostory"
        moreHref="/photostory"
        moreLabel="সব ছবি"
      />

      <div className={`grid grid-cols-1 ${gridCols} gap-5`}>
        {items.map((story) => {
          const targetHref = story.id
            ? `/news/${encodeURIComponent(story.id)}`
            : "/photostory";
          const photoCount = Array.isArray(story.photos)
            ? story.photos.length
            : null;

          return (
            <article
              key={story.id}
              className="group relative rounded-[4px] overflow-hidden bg-[#181A1E]"
            >
              <Link href={targetHref} className="block relative aspect-[4/3]">
                {story.image ? (
                  <img
                    src={story.image}
                    alt={story.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white/30">
                    <Camera size={32} />
                  </div>
                )}

                {/* Camera badge */}
                <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 bg-black/75 text-white text-[11px] font-bold px-2 py-1 rounded-[4px]">
                  <Camera size={13} className="text-[#FF4D6A]" />
                  {photoCount ? `${photoCount.toLocaleString("bn-BD")} ছবি` : "ফটো"}
                </span>

                {/* Bottom Gradient Title Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3.5 text-white">
                  {story.categoryLabel && (
                    <span className="text-[11px] font-bold text-[#FF4D6A] block mb-1">
                      {story.categoryLabel}
                    </span>
                  )}
                  <h3 className="text-[16px] sm:text-[17px] leading-[1.36] font-bold text-white group-hover:text-[#FFD6DC] transition-colors line-clamp-2">
                    {story.title}
                  </h3>
                </div>
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
