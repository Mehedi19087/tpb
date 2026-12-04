import { getCategoryTone } from "@/lib/category-tone";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { AdSlot } from "@/components/common/NewsElements";
import { useCallback } from "react";
import { Link, Navigate, useParams, useSearchParams } from "react-router-dom";
import { getCategoryArticles } from "@/lib/news";
import { useNewsRequest } from "@/lib/use-news-request";
import { useNews } from "@/components/news/NewsProvider";
import NewsLoading from "@/components/news/NewsLoading";
import PageMetadata from "@/components/common/PageMetadata";
import NotFound from "./NotFound";
import { categoryHref } from "@/lib/navigation";
import EditorialStory from "@/components/news/EditorialStory";
import NewsSidebar from "@/components/news/NewsSidebar";
import NewsState from "@/components/news/NewsState";
import RegionFilter from "@/components/RegionFilter";
import { divisions } from "@/data/locations";
import { districtSlug } from "@/lib/districts";

const REGIONAL_SLUGS = new Set([
  "jela-songbad",
  "country",
  "samagrabangladesh",
  "bangladesh",
  "national",
  "saradesh",
]);

export default function CategoryPage() {
  const { slug } = useParams();
  const [query] = useSearchParams();
  const destination = categoryHref(slug);
  const { articles, categories, error, loading } = useNews();
  const category = categories.find((c) => c.slug === slug);
  const district = districtSlug(query.get("district") || "");
  const division = divisions.find((region) => region.name === query.get("division"));
  const divisionDistricts = division && new Set(division.districts.map((d) => districtSlug(d.name)));

  const aliases = {
    sport: "sports",
    glitz: categories.some((c) => c.slug === "culture")
      ? "culture"
      : "entertainment",
    samagrabangladesh: categories.some((c) => c.slug === "jela-songbad")
      ? "jela-songbad"
      : "country",
    national: "bangladesh",
  };
  const canFetch = destination.startsWith("/category/") && !loading && (category || error);
  const loadCategory = useCallback((signal) => getCategoryArticles(slug, "", signal), [slug]);
  const loadDistrict = useCallback((signal) => getCategoryArticles(slug, district, signal), [slug, district]);
  const needsCategory = canFetch && slug === "jela-songbad";
  const needsDistrict = canFetch && Boolean(district);
  const categoryResult = useNewsRequest(needsCategory ? loadCategory : null);
  const districtResult = useNewsRequest(needsDistrict ? loadDistrict : null);

  if (!destination.startsWith("/category/")) return <Navigate replace to={destination} />;
  if (!loading && !category && categories.some((c) => c.slug === aliases[slug])) {
    const path = `/category/${encodeURIComponent(aliases[slug])}`;
    return <Navigate replace to={query.size ? `${path}?${query}` : path} />;
  }
  if (!loading && !category && !error) return <NotFound />;

  const filters = {
    ...(division ? { division: division.name } : {}),
    ...(district ? { district } : {}),
  };
  const categoryPath = `/category/${encodeURIComponent(slug)}`;
  const all = slug === "jela-songbad"
    ? categoryResult?.articles || []
    : articles.filter((a) => a.category === slug);
  const districts = [
    ...new Map(all.flatMap((a) => a.districts).map((d) => [d.slug, d])).values(),
  ];
  const items = district
    ? districtResult?.articles || []
    : divisionDistricts
      ? all.filter((article) => article.districts.some((d) => divisionDistricts.has(d.slug)))
      : all;
  const pending = loading || (needsCategory && !categoryResult) || (needsDistrict && !districtResult);
  const loadError = error || categoryResult?.error || districtResult?.error;
  const name = category?.name || "বিভাগ";
  const pageCount = Math.ceil(items.length / 12);
  const page = Math.min(
    Math.max(1, Math.trunc(Number(query.get("page"))) || 1),
    Math.max(1, pageCount),
  );
  const feed = items.slice((page - 1) * 12, page * 12);
  const showRegionFilter = REGIONAL_SLUGS.has(slug);
  const leadStory = page === 1 ? feed[0] : null;
  const sideStackStories = page === 1 ? feed.slice(1, 3) : [];
  const archiveStories = page === 1 ? feed.slice(3) : feed;

  return (
    <>
      <PageMetadata
        title={`${name} | দ্য পলিটিক্যাল ব্রিফ (TPB NEWS)`}
        description={`${name} বিভাগের সর্বশেষ সংবাদ ও বিশ্লেষণ — দ্য পলিটিক্যাল ব্রিফ।`}
        path={categoryPath}
      />
      <Header />
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 pt-3">
        <AdSlot />
      </div>
      <main className={`tpb-listing ${getCategoryTone(slug)} max-w-[1320px] mx-auto px-4 sm:px-6 pt-4 pb-14`}>
        {/* Breadcrumb */}
        <nav
          className="flex items-center gap-2 text-[13.5px] text-[#6B7280] mb-3"
          aria-label="পাতার অবস্থান"
        >
          <Link to="/" className="hover:text-[#C8102E] transition-colors">
            প্রচ্ছদ
          </Link>
          <span aria-hidden="true">›</span>
          <span className="text-[#111315] font-semibold">
            {name}
          </span>
        </nav>

        {/* Page heading */}
        <div className="tpb-page-heading">
          <h1 className="text-[26px] sm:text-[32px] font-bold tracking-tight">
            {name}
          </h1>
        </div>
        {!pending && (
          <p className="text-center text-[13.5px] text-[#6B7280] mb-6">
            মোট {items.length.toLocaleString("bn-BD")}টি সংবাদ
          </p>
        )}

        {/* Regional Filter for Country / Regional Categories */}
        {showRegionFilter && (
          <RegionFilter
            key={JSON.stringify([slug, division?.name, district])}
            category={slug}
            initialDivision={division?.name || divisions.find((region) =>
              region.districts.some((d) => districtSlug(d.name) === district)
            )?.name || ""}
            initialDistrict={district}
          />
        )}

        {/* District Sub-Filters */}
        {districts.length > 0 && (
          <nav
            className="flex flex-wrap items-center gap-2 mb-6 pb-4 border-b border-[#E5E7EB]"
            aria-label="জেলার সংবাদ"
          >
            <Link
              aria-current={!district && !division ? "page" : undefined}
              to={categoryPath}
              className={`px-3.5 py-1.5 rounded-[4px] text-[14px] font-semibold border transition-colors ${
                !district && !division
                  ? "bg-[#C8102E] text-white border-[#C8102E]"
                  : "bg-[#F8F9FA] text-[#111315] border-[#E5E7EB] hover:border-[#C8102E] hover:text-[#C8102E]"
              }`}
            >
              সব জেলা
            </Link>
            {districts.map((d) => (
              <Link
                key={d.slug}
                aria-current={district === d.slug ? "page" : undefined}
                to={`${categoryPath}?${new URLSearchParams({ district: d.slug })}`}
                className={`px-3.5 py-1.5 rounded-[4px] text-[14px] font-semibold border transition-colors ${
                  district === d.slug
                    ? "bg-[#C8102E] text-white border-[#C8102E]"
                    : "bg-[#F8F9FA] text-[#111315] border-[#E5E7EB] hover:border-[#C8102E] hover:text-[#C8102E]"
                }`}
              >
                {d.name}
              </Link>
            ))}
          </nav>
        )}

        {pending ? (
          <NewsLoading />
        ) : loadError ? (
          <NewsState error />
        ) : items.length ? (
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_340px] gap-8 items-start">
            {/* Main Column (~74%) */}
            <div className="min-w-0">
              {/* Featured Lead Row: Left 2 vertical cards (~1/3) + Right large lead card (~2/3) */}
              {leadStory && (
                <section className="pb-7 mb-7 border-b-2 border-[#111315]">
                  {sideStackStories.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                      <div className="md:col-span-4 order-2 md:order-1 flex flex-col gap-5 md:border-r md:border-[#E5E7EB] md:pr-6">
                        {sideStackStories.map((a, idx) => (
                          <div
                            key={a.id}
                            className={
                              idx === 0
                                ? "pb-5 border-b border-[#E5E7EB]"
                                : ""
                            }
                          >
                            <EditorialStory story={a} variant="card" />
                          </div>
                        ))}
                      </div>
                      <div className="md:col-span-8 order-1 md:order-2">
                        <EditorialStory
                          story={leadStory}
                          variant="lead"
                          summary
                          priority
                        />
                      </div>
                    </div>
                  ) : (
                    <EditorialStory
                      story={leadStory}
                      variant="lead"
                      summary
                      priority
                    />
                  )}
                </section>
              )}

              {/* Vertical Archive Feed of Horizontal Cards */}
              {archiveStories.length > 0 && (
                <section aria-label="বিভাগের অন্যান্য সংবাদ">
                  {archiveStories.map((a) => (
                    <EditorialStory key={a.id} story={a} variant="archive" />
                  ))}
                </section>
              )}

              {/* Pagination */}
              {pageCount > 1 && (
                <nav
                  className="mt-8 pt-6 border-t border-[#E5E7EB] flex flex-wrap items-center justify-center gap-2"
                  aria-label="সংবাদ পৃষ্ঠা"
                >
                  {Array.from({ length: pageCount }, (_, i) => {
                    const active = page === i + 1;
                    return (
                      <Link
                        key={i}
                        aria-current={active ? "page" : undefined}
                        to={`${categoryPath}?${new URLSearchParams({
                          ...filters,
                          page: String(i + 1),
                        })}`}
                        className={`min-w-[40px] h-10 px-3 rounded-[4px] text-[15px] font-bold flex items-center justify-center border transition-colors ${
                          active
                            ? "bg-[#C8102E] text-white border-[#C8102E]"
                            : "bg-white text-[#111315] border-[#E5E7EB] hover:border-[#111315] hover:bg-[#111315] hover:text-white"
                        }`}
                      >
                        {(i + 1).toLocaleString("bn-BD")}
                      </Link>
                    );
                  })}
                </nav>
              )}
            </div>

            {/* Right Sidebar (~26%) */}
            <NewsSidebar articles={articles} />
          </div>
        ) : (
          <NewsState title="এই বিভাগে এখনো কোনো সংবাদ নেই" />
        )}
      </main>
      <Footer />
    </>
  );
}
