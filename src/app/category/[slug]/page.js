import { getCategoryTone } from "@/lib/category-tone";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { AdSlot } from "@/components/common/NewsElements";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { decodeSegment } from "@/lib/news-format";
import { getNewsDataset, getCategoryArticles } from "@/lib/news";
import { categoryHref } from "@/lib/navigation";
import EditorialStory from "@/components/news/EditorialStory";
import NewsSidebar from "@/components/news/NewsSidebar";
import NewsState from "@/components/news/NewsState";
import RegionFilter from "@/components/RegionFilter";
import { divisions } from "@/data/locations";
import { districtSlug } from "@/lib/districts";

export async function generateMetadata({ params }) {
  const slug = decodeSegment((await params).slug);
  const { categories } = await getNewsDataset();
  const name = categories.find((c) => c.slug === slug)?.name || "বিভাগ";
  return {
    title: `${name} | দ্য পলিটিক্যাল ব্রিফ (TPB NEWS)`,
    description: `${name} বিভাগের সর্বশেষ সংবাদ ও বিশ্লেষণ — দ্য পলিটিক্যাল ব্রিফ (শিরোনামের বাইরে বিশ্লেষণের গভীরে)।`,
  };
}

const REGIONAL_SLUGS = new Set([
  "jela-songbad",
  "country",
  "samagrabangladesh",
  "bangladesh",
  "national",
  "saradesh",
]);

export default async function CategoryPage({ params, searchParams }) {
  const slug = decodeSegment((await params).slug);
  const query = await searchParams;
  const destination = categoryHref(slug);
  if (!destination.startsWith("/category/")) redirect(destination);
  const { articles, categories, error } = await getNewsDataset();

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
  if (
    !categories.some((c) => c.slug === slug) &&
    categories.some((c) => c.slug === aliases[slug])
  ) {
    const filters = new URLSearchParams();
    for (const [key, value] of Object.entries(query)) {
      for (const entry of [value].flat()) {
        if (entry !== undefined) filters.append(key, entry);
      }
    }
    const path = `/category/${encodeURIComponent(aliases[slug])}`;
    redirect(filters.size ? `${path}?${filters}` : path);
  }

  const category = categories.find((c) => c.slug === slug);
  if (!category && !error) notFound();

  const district = typeof query.district === "string" ? districtSlug(query.district) : "";
  const division = divisions.find((region) => region.name === query.division);
  const divisionDistricts = division && new Set(division.districts.map((d) => districtSlug(d.name)));
  const filters = {
    ...(division ? { division: division.name } : {}),
    ...(district ? { district } : {}),
  };
  const categoryPath = `/category/${encodeURIComponent(slug)}`;
  const categoryData =
    slug === "jela-songbad"
      ? await getCategoryArticles(slug)
      : { articles: articles.filter((a) => a.category === slug), error: false };
  const all = categoryData.articles;
  const districts = [
    ...new Map(all.flatMap((a) => a.districts).map((d) => [d.slug, d])).values(),
  ];
  const districtData = district
    ? await getCategoryArticles(slug, district)
    : categoryData;
  const items = divisionDistricts && !district
    ? all.filter((article) => article.districts.some((d) => divisionDistricts.has(d.slug)))
    : districtData.articles;
  const loadError = error || categoryData.error || districtData.error;
  const pageCount = Math.ceil(items.length / 12);
  const page = Math.min(
    Math.max(1, Math.trunc(Number(query.page)) || 1),
    Math.max(1, pageCount),
  );
  const feed = items.slice((page - 1) * 12, page * 12);
  const showRegionFilter = REGIONAL_SLUGS.has(slug);
  const leadStory = page === 1 ? feed[0] : null;
  const sideStackStories = page === 1 ? feed.slice(1, 3) : [];
  const archiveStories = page === 1 ? feed.slice(3) : feed;

  return (
    <>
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
          <Link href="/" className="hover:text-[#C8102E] transition-colors">
            প্রচ্ছদ
          </Link>
          <span aria-hidden="true">›</span>
          <span className="text-[#111315] font-semibold">
            {category?.name || "বিভাগ"}
          </span>
        </nav>

        {/* Page heading */}
        <div className="tpb-page-heading">
          <h1 className="text-[26px] sm:text-[32px] font-bold tracking-tight">
            {category?.name || "বিভাগ"}
          </h1>
        </div>
        <p className="text-center text-[13.5px] text-[#6B7280] mb-6">
          মোট {items.length.toLocaleString("bn-BD")}টি সংবাদ
        </p>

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
              href={categoryPath}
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
                href={`${categoryPath}?${new URLSearchParams({ district: d.slug })}`}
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

        {loadError ? (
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
                        href={`${categoryPath}?${new URLSearchParams({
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
            <NewsSidebar articles={articles} categories={categories} />
          </div>
        ) : (
          <NewsState title="এই বিভাগে এখনো কোনো সংবাদ নেই" />
        )}
      </main>
      <Footer />
    </>
  );
}
