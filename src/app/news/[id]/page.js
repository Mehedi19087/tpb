import { getCategoryTone } from "@/lib/category-tone";
import Link from "next/link";
import { decodeSegment } from "@/lib/news-format";
import { notFound } from "next/navigation";
import { BookOpen, Clock, Eye, PenLine } from "lucide-react";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import ArticleTools from "@/components/ArticleTools";
import { getNewsDataset, getArticle } from "@/lib/news";
import ArticleReader from "@/components/news/ArticleReader";
import NewsState from "@/components/news/NewsState";
import PublicAd from "@/components/news/PublicAd";
import NewsSidebar from "@/components/news/NewsSidebar";
import EditorialStory from "@/components/news/EditorialStory";
import VideoPlayer from "@/components/news/VideoPlayer";

export async function generateMetadata({ params }) {
  const id = decodeSegment((await params).id);
  const { article } = await getArticle(id);
  const title = article?.title
    ? `${article.title} | দ্য পলিটিক্যাল ব্রিফ (TPB NEWS)`
    : "সংবাদ পাওয়া যায়নি | দ্য পলিটিক্যাল ব্রিফ (TPB NEWS)";
  const description =
    article?.subtitle ||
    article?.aiSummary ||
    (article?.content?.[0]
      ? article.content[0].slice(0, 160)
      : "দ্য পলিটিক্যাল ব্রিফ — শিরোনামের বাইরে বিশ্লেষণের গভীরে।");
  const articleUrl = `https://thepoliticalbrief.com/news/${encodeURIComponent(id)}`;
  const imageUrl = article?.image || "https://thepoliticalbrief.com/og-default.png";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: articleUrl,
      siteName: "The Political Brief (TPB NEWS)",
      type: "article",
      images: [
        {
          url: imageUrl,
          secureUrl: imageUrl,
          width: 1200,
          height: 650,
          alt: article?.title || "দ্য পলিটিক্যাল ব্রিফ (TPB NEWS)",
          type: "image/jpeg",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    alternates: {
      canonical: articleUrl,
    },
  };
}

export default async function Article({ params }) {
  const id = decodeSegment((await params).id);
  const [{ article, error, notFound: missing }, { articles, categories }] =
    await Promise.all([getArticle(id), getNewsDataset()]);
  if (missing) notFound();
  if (error || !article) {
    return (
      <>
        <Header />
        <main className="max-w-[1320px] mx-auto px-4 sm:px-6 py-8">
          <NewsState error />
        </main>
        <Footer />
      </>
    );
  }

  const otherArticles = articles.filter((a) => a.id !== id);
  const related = otherArticles
    .filter((a) => a.category === article.category)
    .slice(0, 3);
  const mostRead = [...otherArticles]
    .sort((a, b) => (b.views || 0) - (a.views || 0))
    .slice(0, 5);
  const minutes = Math.max(
    1,
    Math.ceil(article.content.join(" ").split(/\s+/).length / 180),
  );

  return (
    <>
      <Header />
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 pt-3">
        <PublicAd slot="BANNER_TOP" />
      </div>

      <main className="max-w-[1320px] mx-auto px-4 sm:px-6 pt-4 pb-14">
        {/* Breadcrumb */}
        <nav
          className="flex flex-wrap items-center gap-2 text-[13.5px] text-[#6B7280] mb-5 print:hidden"
          aria-label="পাতার অবস্থান"
        >
          <Link href="/" className="hover:text-[#C8102E] transition-colors">
            প্রচ্ছদ
          </Link>
          <span aria-hidden="true">›</span>
          <Link
            href={`/category/${article.category}`}
            className="hover:text-[#C8102E] transition-colors"
          >
            {article.categoryLabel}
          </Link>
          <span aria-hidden="true">›</span>
          <span className="text-[#111315] font-semibold">বিস্তারিত সংবাদ</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_340px] gap-8 items-start">
          {/* Main Article Column (~74%) */}
          <article className={`tpb-article-panel ${getCategoryTone(article.category, article.categoryLabel)} min-w-0 bg-white`}>
            {/* Print-Only Header */}
            <div
              className="hidden print:block border-b-2 border-[#111315] pb-3 mb-5"
              aria-hidden="true"
            >
              <strong className="block text-[22px] text-[#111315]">
                দ্য পলিটিক্যাল ব্রিফ — The Political Brief (TPB NEWS)
              </strong>
              <span className="text-[13px] text-[#4A5568]">
                শিরোনামের বাইরে বিশ্লেষণের গভীরে • thepoliticalbrief.com
              </span>
            </div>

            <header className="mb-6">
              {/* Category badge */}
              <div className="mb-3.5">
                <Link
                  href={`/category/${article.category}`}
                  className="tpb-topic-badge inline-block text-white px-4 py-1.5 rounded-md transition-colors"
                >
                  <span className="inline-block text-[13.5px] font-bold tracking-wide">
                    {article.categoryLabel}
                  </span>
                </Link>
              </div>

              {/* Bold 32-40px Bangla Headline */}
              <h1 className="text-[30px] sm:text-[35px] md:text-[40px] font-bold leading-[1.26] text-[#111315] tracking-tight">
                {article.title}
              </h1>

              {article.subtitle && (
                <p className="mt-3 text-[18px] leading-[1.6] text-[#4A5568]">
                  {article.subtitle}
                </p>
              )}

              {/* Clean Metadata Row + Compact ArticleTools */}
              <div className="mt-5 py-3.5 border-y border-[#E5E7EB] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[14px] text-[#4A5568]">
                  <span className="inline-flex items-center gap-1.5 text-[#111315] font-medium">
                    <Clock
                      size={14}
                      className="text-[#C8102E]"
                      aria-hidden="true"
                    />
                    {article.publishedAt}
                    {article.publishedTime ? ` • ${article.publishedTime}` : ""}
                  </span>

                  <span
                    className="h-3.5 w-[1px] bg-[#D1D5DB]"
                    aria-hidden="true"
                  />

                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#111315]">
                    <PenLine
                      size={14}
                      className="text-[#C8102E]"
                      aria-hidden="true"
                    />
                    {article.author || "নিজস্ব প্রতিবেদক"}
                  </span>

                  <span
                    className="hidden sm:inline-block h-3.5 w-[1px] bg-[#D1D5DB] print:hidden"
                    aria-hidden="true"
                  />

                  <span className="inline-flex items-center gap-1 text-[13px] text-[#6B7280] print:hidden">
                    <BookOpen size={13} aria-hidden="true" />
                    {minutes.toLocaleString("bn-BD")} মিনিট পাঠ
                  </span>

                  {typeof article.views === "number" && (
                    <span className="inline-flex items-center gap-1 text-[13px] text-[#6B7280] print:hidden">
                      <Eye size={13} aria-hidden="true" />
                      {article.views.toLocaleString("bn-BD")} বার পঠিত
                    </span>
                  )}
                </div>

                <ArticleTools id={id} title={article.title} />
              </div>
            </header>

            {/* Featured Image */}
            {article.image && (
              <figure className="mb-6">
                <div className="overflow-hidden rounded-[4px] bg-[#F8F9FA] border border-[#E5E7EB]">
                  <img
                    src={article.image}
                    alt={article.title}
                    width={1200}
                    height={650}
                    fetchPriority="high"
                    className="w-full h-auto object-cover"
                  />
                </div>
                {(article.caption || article.photoCredit) && (
                  <figcaption className="mt-2 px-1 text-[13.5px] text-[#6B7280] leading-snug">
                    {article.caption}
                    {article.photoCredit && ` · ছবি: ${article.photoCredit}`}
                  </figcaption>
                )}
              </figure>
            )}

            {/* Embedded / Native Video */}
            {article.videoUrl && (
              <div className="mb-6">
                <VideoPlayer
                  key={article.videoUrl}
                  url={article.videoUrl}
                  title={article.title}
                  poster={article.image}
                />
              </div>
            )}

            {/* Audio Player & AI Summary */}
            <ArticleReader
              key={id}
              id={id}
              audioUrl={article.audioUrl}
              audioStatus={article.audioStatus}
              audioDelayed={article.audioDelayed}
              summary={article.aiSummary}
            />

            {/* Clean 19px Bangla Body Typography */}
            {article.contentHtml ? (
              <div
                className="journal-article-body prose max-w-none text-[19px] leading-relaxed text-[#1F2937] space-y-5 [&_p]:leading-[1.85] [&_h2]:text-[24px] [&_h2]:font-bold [&_h2]:text-[#111315] [&_h3]:text-[21px] [&_h3]:font-bold [&_h3]:text-[#111315] [&_blockquote]:border-l-4 [&_blockquote]:border-[#C8102E] [&_blockquote]:bg-[#F8F9FA] [&_blockquote]:px-4 [&_blockquote]:py-3 [&_blockquote]:rounded-[4px]"
                dangerouslySetInnerHTML={{ __html: article.contentHtml }}
              />
            ) : (
              <div className="journal-article-body prose max-w-none text-[19px] leading-relaxed text-[#1F2937] space-y-5">
                {article.content.map((p, i) => (
                  <p key={i} className="leading-[1.85]">
                    {p}
                  </p>
                ))}
              </div>
            )}

            <div className="my-7 print:hidden">
              <PublicAd slot="IN_ARTICLE" />
            </div>

            {/* Related Topic Tags */}
            <div className="mt-8 pt-5 border-t border-[#E5E7EB] flex flex-wrap items-center gap-2 print:hidden">
              <span className="text-[14px] font-bold text-[#111315] mr-1">
                সম্পর্কিত বিষয়:
              </span>
              <Link
                href={`/category/${article.category}`}
                className="px-3 py-1 rounded-[4px] bg-[#F8F9FA] border border-[#E5E7EB] text-[13.5px] font-semibold text-[#111315] hover:bg-[#C8102E] hover:text-white hover:border-[#C8102E] transition-colors"
              >
                {article.categoryLabel}
              </Link>
              {article.districts.map((d) => (
                <Link
                  key={d.slug}
                  href={`/category/${article.category}?district=${encodeURIComponent(d.slug)}`}
                  className="px-3 py-1 rounded-[4px] bg-[#F8F9FA] border border-[#E5E7EB] text-[13.5px] font-semibold text-[#111315] hover:bg-[#C8102E] hover:text-white hover:border-[#C8102E] transition-colors"
                >
                  {d.name}
                </Link>
              ))}
            </div>

            {/* Related Articles Grid at Bottom */}
            {related.length > 0 && (
              <section className="mt-10 pt-7 border-t-2 border-[#111315] print:hidden">
                <div className="flex items-center justify-between mb-5 pb-2 border-b border-[#E5E7EB]">
                  <h2 className="text-[22px] font-bold text-[#111315] border-l-4 border-[#C8102E] pl-3 leading-none">
                    আরও পড়ুন
                  </h2>
                  <Link
                    href={`/category/${article.category}`}
                    className="text-[14px] font-bold text-[#C8102E] hover:text-[#111315] transition-colors"
                  >
                    সব খবর →
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {related.map((a) => (
                    <EditorialStory key={a.id} story={a} variant="card" />
                  ))}
                </div>
              </section>
            )}
          </article>

          {/* Right Sidebar (~26%): Latest (NewsSidebar) + Most Read + Related News */}
          <div className="space-y-6 print:hidden">
            <NewsSidebar articles={otherArticles} categories={categories} />

            {mostRead.length > 0 && (
              <section className="rounded-[4px] border border-[#E5E7EB] bg-white overflow-hidden">
                <div className="bg-[#111315] text-white px-4 py-3 flex items-center justify-between">
                  <h2 className="text-[17px] font-bold">সর্বাধিক পঠিত</h2>
                  <span className="w-2 h-2 rounded-full bg-[#C8102E]" />
                </div>
                <ol className="divide-y divide-[#E5E7EB] px-4">
                  {mostRead.map((a, idx) => (
                    <li key={a.id} className="py-3">
                      <Link
                        href={`/news/${encodeURIComponent(a.id)}`}
                        className="group flex items-start gap-3"
                      >
                        <span className="text-[20px] font-extrabold text-[#C8102E]/80 leading-none mt-0.5 tabular-nums">
                          {(idx + 1).toLocaleString("bn-BD")}
                        </span>
                        <h3 className="text-[15px] font-semibold leading-[1.4] text-[#111315] group-hover:text-[#C8102E] transition-colors">
                          {a.title}
                        </h3>
                      </Link>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {related.length > 0 && (
              <section className="rounded-[4px] border border-[#E5E7EB] bg-[#F8F9FA] overflow-hidden">
                <div className="bg-[#C8102E] text-white px-4 py-2.5">
                  <h2 className="text-[16px] font-bold">সম্পর্কিত সংবাদ</h2>
                </div>
                <div className="p-4 space-y-3.5">
                  {related.map((a) => (
                    <EditorialStory key={a.id} story={a} variant="horizontal" />
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
