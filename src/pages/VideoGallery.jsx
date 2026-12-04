import { useEffect, useRef, useState } from "react";
import { Clock, Play, Tv, X } from "lucide-react";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { AdSlot } from "@/components/common/NewsElements";
import { useNews } from "@/components/news/NewsProvider";
import NewsState from "@/components/news/NewsState";
import NewsLoading from "@/components/news/NewsLoading";
import PageMetadata from "@/components/common/PageMetadata";
import VideoPlayer from "@/components/news/VideoPlayer";

export default function VideoPage() {
  const { articles: mockNews, error, loading } = useNews();
  const [selectedId, setSelectedId] = useState(null);
  const [modalVideo, setModalVideo] = useState(null);
  const [tab, setTab] = useState("সব ভিডিও");
  const closeRef = useRef(null);

  const videos = mockNews.filter((n) => n.videoUrl || n.mediaType === "video");
  const filtered = videos.filter(
    (n) => tab === "সব ভিডিও" || n.categoryLabel === tab,
  );
  const featured =
    filtered.find((v) => v.id === selectedId) || filtered[0] || null;
  const tabs = [
    "সব ভিডিও",
    ...new Set(videos.map((n) => n.categoryLabel).filter(Boolean)),
  ];

  useEffect(() => {
    if (!modalVideo) return;
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const key = (e) => {
      if (e.key === "Escape") setModalVideo(null);
    };
    document.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", key);
      previous?.focus();
    };
  }, [modalVideo]);

  function handleSelectVideo(v) {
    setSelectedId(v.id);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <>
      <PageMetadata title="ভিডিও | দ্য পলিটিক্যাল ব্রিফ (TPB NEWS)" path="/tube" />
      <Header />
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 pt-3">
        <AdSlot />
      </div>

      <main className="max-w-[1320px] mx-auto px-4 sm:px-6 pt-4 pb-14">
        {/* Page heading */}
        <div className="tpb-page-heading tone-purple">
          <h1 className="text-[26px] sm:text-[32px] font-bold tracking-tight inline-flex items-center justify-center gap-2">
            <Tv size={22} aria-hidden="true" />
            ভিডিও
          </h1>
        </div>

        {/* Category Filter Tabs */}
        {tabs.length > 1 && (
          <nav
            className="flex flex-wrap items-center justify-center gap-2 mb-7"
            aria-label="ভিডিও বিভাগ"
          >
            {tabs.map((t) => {
              const active = t === tab;
              return (
                <button
                  key={t}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setTab(t);
                    setSelectedId(null);
                  }}
                  className={`px-4 py-1.5 rounded-[4px] text-[14.5px] font-semibold border transition-colors ${
                    active
                      ? "bg-[#111315] text-white border-[#111315]"
                      : "bg-[#F8F9FA] text-[#111315] border-[#E5E7EB] hover:border-[#C8102E] hover:text-[#C8102E]"
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </nav>
        )}

        {error && <NewsState error />}

        {loading ? <NewsLoading /> : !error && !featured ? (
          <NewsState title="এই বিভাগে এখনো কোনো ভিডিও প্রকাশিত হয়নি" />
        ) : (
          featured && (
            <>
              {/* Featured Full-Width Video Player */}
              <section className="mb-10 rounded-[4px] overflow-hidden bg-[#111315] text-white border border-[#22252A]">
                <div className="w-full">
                  {featured.videoUrl ? (
                    <VideoPlayer
                      key={featured.id}
                      url={featured.videoUrl}
                      title={featured.title}
                      poster={featured.image}
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setModalVideo(featured)}
                      className="relative w-full aspect-video block group overflow-hidden bg-black"
                      aria-label={`ভিডিও দেখুন: ${featured.title}`}
                    >
                      {featured.image && (
                        <img
                          src={featured.image}
                          alt={featured.title}
                          fetchPriority="high"
                          className="w-full h-full object-cover opacity-90 group-hover:scale-[1.02] transition-transform duration-300"
                        />
                      )}
                      <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <span className="w-16 h-16 rounded-full bg-[#C8102E] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                          <Play size={28} fill="currentColor" className="ml-1" />
                        </span>
                      </span>
                    </button>
                  )}
                </div>

                <div className="p-5 sm:p-6 border-t border-white/10">
                  <div className="flex flex-wrap items-center gap-3 text-[13px] text-gray-300 mb-2">
                    {featured.categoryLabel && (
                      <span className="bg-[#C8102E] text-white px-2.5 py-0.5 rounded-[4px] font-bold">
                        {featured.categoryLabel}
                      </span>
                    )}
                    {featured.publishedAt && (
                      <span className="inline-flex items-center gap-1">
                        <Clock size={13} aria-hidden="true" />
                        {featured.publishedAt}
                      </span>
                    )}
                    {featured.duration && (
                      <span className="text-gray-400">
                        সময়কাল: {featured.duration}
                      </span>
                    )}
                  </div>
                  <h2 className="text-[22px] sm:text-[28px] font-bold leading-[1.32] text-white">
                    {featured.title}
                  </h2>
                  {featured.subtitle && (
                    <p className="mt-2 text-[15.5px] text-gray-300 leading-relaxed max-w-4xl">
                      {featured.subtitle}
                    </p>
                  )}
                </div>
              </section>

              {/* 4-Column Grid of Video Cards */}
              <section aria-label="সব ভিডিও">
                <div className="flex items-center justify-between mb-5 pb-2 border-b border-[#E5E7EB]">
                  <h2 className="text-[22px] font-bold text-[#111315] border-l-4 border-[#C8102E] pl-3 leading-none">
                    সব ভিডিও
                  </h2>
                  <span className="text-[13.5px] text-[#6B7280]">
                    {filtered.length.toLocaleString("bn-BD")}টি ভিডিও
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {filtered.map((v) => {
                    const isSelected = featured?.id === v.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => handleSelectVideo(v)}
                        className={`group text-left flex flex-col rounded-[4px] border overflow-hidden bg-white transition-all ${
                          isSelected
                            ? "border-[#C8102E] ring-1 ring-[#C8102E]"
                            : "border-[#E5E7EB] hover:border-[#C8102E]"
                        }`}
                      >
                        <div className="relative aspect-video w-full overflow-hidden bg-[#111315]">
                          {v.image && (
                            <img
                              src={v.image}
                              alt={v.title}
                              loading="lazy"
                              className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
                            />
                          )}
                          <span className="absolute inset-0 bg-black/20 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                            <span className="w-11 h-11 rounded-full bg-[#C8102E] text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                              <Play
                                size={18}
                                fill="currentColor"
                                className="ml-0.5"
                              />
                            </span>
                          </span>
                          {v.duration && (
                            <span className="absolute bottom-2 right-2 bg-[#111315]/90 text-white text-[11px] font-bold px-2 py-0.5 rounded-[4px]">
                              {v.duration}
                            </span>
                          )}
                        </div>

                        <div className="p-3.5 flex-1 flex flex-col">
                          {v.categoryLabel && (
                            <span className="text-[11px] font-bold text-[#C8102E] mb-1">
                              {v.categoryLabel}
                            </span>
                          )}
                          <h3 className="text-[16px] font-bold leading-[1.4] text-[#111315] group-hover:text-[#C8102E] transition-colors line-clamp-3">
                            {v.title}
                          </h3>
                          {v.publishedAt && (
                            <span className="mt-auto pt-2 text-[12px] text-[#6B7280]">
                              {v.publishedAt}
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            </>
          )
        )}
      </main>

      {/* Fallback Video Modal */}
      {modalVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={modalVideo.title}
          onClick={() => setModalVideo(null)}
        >
          <div
            className="w-full max-w-4xl rounded-[4px] bg-[#111315] text-white overflow-hidden border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10">
              <h2 className="text-[18px] font-bold truncate">
                {modalVideo.title}
              </h2>
              <button
                ref={closeRef}
                type="button"
                aria-label="ভিডিও বন্ধ করুন"
                onClick={() => setModalVideo(null)}
                className="w-8 h-8 rounded-[4px] bg-white/10 hover:bg-[#C8102E] text-white flex items-center justify-center transition-colors shrink-0"
              >
                <X size={18} />
              </button>
            </div>
            {modalVideo.videoUrl ? (
              <VideoPlayer
                key={modalVideo.videoUrl}
                url={modalVideo.videoUrl}
                title={modalVideo.title}
                poster={modalVideo.image}
                autoPlay
              />
            ) : (
              <div className="p-6 text-center">
                {modalVideo.image && (
                  <img
                    src={modalVideo.image}
                    alt={modalVideo.title}
                    className="w-full max-h-[420px] object-cover rounded-[4px] mb-4"
                  />
                )}
                <p className="text-[15px] text-gray-300">
                  এই প্রতিবেদনের ভিডিও এখনো প্রকাশ করা হয়নি।
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
