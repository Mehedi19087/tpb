import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { AdSlot } from "@/components/common/NewsElements";
import PhotoGallery from "@/components/PhotoGallery";
import EditorialStory from "@/components/news/EditorialStory";
import { getNewsDataset } from "@/lib/news";
import NewsState from "@/components/news/NewsState";
import Link from "next/link";
import { Camera, Clock } from "lucide-react";

export const metadata = {
  title: "ফটো গ্যালারী | দ্য পলিটিক্যাল ব্রিফ (TPB NEWS)",
  description:
    "দ্য পলিটিক্যাল ব্রিফ (TPB NEWS)-এর সংবাদ ও বিশ্লেষণধর্মী ছবির গ্যালারী — শিরোনামের বাইরে বিশ্লেষণের গভীরে।",
};

const PHOTO_LINKS = [
  { label: "সব ছবি", href: "/photostory" },
  { label: "বাংলাদেশ", href: "/category/national" },
  { label: "রাজনীতি", href: "/category/politics" },
  { label: "খেলা", href: "/category/sports" },
  { label: "জীবনযাপন", href: "/category/lifestyle" },
];

export default async function PhotoPage() {
  const { articles: mockNews, error } = await getNewsDataset();
  const stories = mockNews.filter(
    (n) => (n.category === "photostory" && n.image) || n.photos?.length,
  );
  const lead = stories[0];
  const pictureNews = mockNews.filter((n) => n.image).slice(0, 8);

  return (
    <>
      <Header />
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 pt-3">
        <AdSlot />
      </div>

      <main className="max-w-[1320px] mx-auto px-4 sm:px-6 pt-4 pb-14">
        {/* Centered Crimson Ribbon Header */}
        <div className="relative flex items-center justify-center my-5">
          <div
            className="absolute inset-x-0 top-1/2 h-[1px] bg-[#E2E8F0]"
            aria-hidden="true"
          />
          <h1 className="relative z-10 bg-[#C8102E] text-white px-7 py-2 text-[22px] sm:text-[26px] font-bold tracking-tight rounded-[4px] inline-flex items-center gap-2 shadow-xs">
            <Camera size={21} aria-hidden="true" />
            ফটো গ্যালারী
          </h1>
        </div>

        {/* Sub-navigation Links */}
        <nav
          aria-label="ছবি বিভাগ"
          className="flex flex-wrap items-center justify-center gap-2 mb-7"
        >
          {PHOTO_LINKS.map((l, idx) => (
            <Link
              key={l.label}
              href={l.href}
              className={`px-4 py-1.5 rounded-[4px] text-[14px] font-semibold border transition-colors ${
                idx === 0
                  ? "bg-[#111315] text-white border-[#111315]"
                  : "bg-[#F8F9FA] text-[#111315] border-[#E5E7EB] hover:border-[#C8102E] hover:text-[#C8102E]"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {error && <NewsState error />}
        {!error && !lead && (
          <NewsState title="ছবির গল্প এখনো প্রকাশিত হয়নি" />
        )}

        {lead && (
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_340px] gap-8 items-start mb-12">
            <div className="min-w-0">
              <PhotoGallery
                photos={lead.photos?.length ? lead.photos : [lead.image]}
                title={lead.title}
              />
              <div className="mt-5 pb-5 border-b border-[#E5E7EB]">
                <Link
                  href={`/news/${encodeURIComponent(lead.id)}`}
                  className="group block"
                >
                  <h2 className="text-[24px] sm:text-[28px] font-bold leading-[1.3] text-[#111315] group-hover:text-[#C8102E] transition-colors">
                    {lead.title}
                  </h2>
                </Link>
                {lead.subtitle && (
                  <p className="mt-2.5 text-[16px] leading-relaxed text-[#4A5568]">
                    {lead.subtitle}
                  </p>
                )}
                {lead.publishedAt && (
                  <time className="mt-3 inline-flex items-center gap-1.5 text-[13px] text-[#6B7280] !mt-3">
                    <Clock size={13} className="text-[#C8102E]" aria-hidden="true" />
                    {lead.publishedAt}
                  </time>
                )}
              </div>
            </div>

            <aside className="space-y-6">
              <AdSlot rail />
              <section className="rounded-[4px] border border-[#E5E7EB] bg-[#F8F9FA] overflow-hidden">
                <div className="bg-[#111315] text-white px-4 py-3 flex items-center justify-between">
                  <h2 className="text-[17px] font-bold">আরও ছবির গল্প</h2>
                  <Link
                    href="/photostory"
                    className="text-[12.5px] font-semibold text-gray-300 hover:text-white"
                  >
                    সব ছবি →
                  </Link>
                </div>
                <div className="p-4 space-y-4">
                  {stories.slice(0, 5).map((n) => (
                    <EditorialStory key={n.id} story={n} variant="horizontal" />
                  ))}
                </div>
              </section>
            </aside>
          </div>
        )}

        {/* Picture News 4-Column Grid */}
        {pictureNews.length > 0 && (
          <section className="pt-7 border-t-2 border-[#111315]">
            <div className="flex items-center justify-between mb-5 pb-2 border-b border-[#E5E7EB]">
              <h2 className="text-[22px] font-bold text-[#111315] border-l-4 border-[#C8102E] pl-3 leading-none">
                চিত্রে সংবাদ
              </h2>
              <Link
                href="/archive"
                className="text-[14px] font-bold text-[#C8102E] hover:text-[#111315] transition-colors"
              >
                সব সংবাদ →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {pictureNews.slice(0, 4).map((n) => (
                <EditorialStory key={n.id} story={n} variant="card" />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
