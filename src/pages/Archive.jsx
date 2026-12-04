import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { RotateCcw, Search } from "lucide-react";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { AdSlot } from "@/components/common/NewsElements";
import { useNews } from "@/components/news/NewsProvider";
import NewsState from "@/components/news/NewsState";
import NewsLoading from "@/components/news/NewsLoading";
import PageMetadata from "@/components/common/PageMetadata";
import EditorialStory from "@/components/news/EditorialStory";
import { publicationDate } from "@/lib/news-format";

function SearchContent({ todayOnly = false }) {
  const { articles: mockNews, categories, error, loading } = useNews();
  const [params, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(params.get("q") || "");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("newest");
  const [selectedDate, setDate] = useState(params.get("date") || "");
  const date = todayOnly ? publicationDate(new Date()) : selectedDate;
  const [author, setAuthor] = useState("");
  const [limit, setLimit] = useState(10);

  const results = useMemo(() => {
    const filtered = mockNews.filter(
      (n) =>
        (!query.trim() ||
          `${n.title} ${n.subtitle || ""} ${(n.content || []).join(" ")}`
            .toLowerCase()
            .includes(query.toLowerCase())) &&
        (category === "all" || n.category === category) &&
        (!author || n.author === author) &&
        (!date || n.publicationDate === date),
    );
    return sort === "popular"
      ? [...filtered].sort((a, b) => (b.views || 0) - (a.views || 0))
      : [...filtered].sort(
          (a, b) => new Date(b.publishedISO) - new Date(a.publishedISO),
        );
  }, [mockNews, query, category, sort, author, date]);

  function reset() {
    setQuery("");
    setCategory("all");
    setDate("");
    setAuthor("");
    setSort("newest");
    setLimit(10);
    const next = new URLSearchParams(params);
    next.delete("q");
    next.delete("date");
    setSearchParams(next, { replace: true, preventScrollReset: true });
  }

  return (
    <main className="max-w-[1320px] mx-auto px-4 sm:px-6 pt-4 pb-14">
      <div className="max-w-4xl mx-auto">
        {/* Page heading */}
        <div className="tpb-page-heading tone-blue">
          <h1 className="text-[26px] sm:text-[32px] font-bold tracking-tight">
            {todayOnly ? "আজকের সংবাদ" : "সংবাদ খুঁজুন"}
          </h1>
        </div>

        {error && <NewsState error />}

        {/* Search & Filter Panel */}
        <div className="rounded-[4px] border border-[#E5E7EB] bg-[#F8F9FA] p-4 sm:p-5 mb-6">
          <form
            className="flex items-stretch gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              const next = new URLSearchParams(params);
              query
                ? next.set("q", query)
                : next.delete("q");
              !todayOnly && date
                ? next.set("date", date)
                : next.delete("date");
              setSearchParams(next, { replace: true, preventScrollReset: true });
              setLimit(10);
            }}
          >
            <input
              aria-label="যা খুঁজতে চান"
              placeholder="শিরোনাম বা বিষয় লিখে খুঁজুন..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setLimit(10);
              }}
              className="flex-1 h-12 rounded-[4px] border border-[#D1D5DB] bg-white px-4 text-[17px] text-[#111315] placeholder:text-[#9CA3AF] focus:border-[#C8102E] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="অনুসন্ধান করুন"
              className="h-12 px-5 rounded-[4px] bg-[#C8102E] hover:bg-[#A00D24] text-white font-semibold inline-flex items-center justify-center gap-2 transition-colors shrink-0"
            >
              <Search size={20} />
              <span className="hidden sm:inline">খুঁজুন</span>
            </button>
          </form>

          <div className={`mt-4 grid grid-cols-1 gap-3 ${todayOnly ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
            {!todayOnly && (
              <label className="flex flex-col gap-1 text-[13px] font-bold text-[#4A5568]">
                তারিখ
                <input
                  type="date"
                  aria-label="প্রকাশের তারিখ"
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    setLimit(10);
                  }}
                  className="h-10 rounded-[4px] border border-[#D1D5DB] bg-white px-3 text-[15px] font-normal text-[#111315] focus:border-[#C8102E] focus:outline-none"
                />
              </label>
            )}

            <label className="flex flex-col gap-1 text-[13px] font-bold text-[#4A5568]">
              লেখক
              <select
                aria-label="লেখক"
                value={author}
                onChange={(e) => {
                  setAuthor(e.target.value);
                  setLimit(10);
                }}
                className="h-10 rounded-[4px] border border-[#D1D5DB] bg-white px-3 text-[15px] font-normal text-[#111315] focus:border-[#C8102E] focus:outline-none"
              >
                <option value="">সব লেখক</option>
                {[...new Set(mockNews.map((n) => n.author).filter(Boolean))].map(
                  (a) => (
                    <option key={a}>{a}</option>
                  ),
                )}
              </select>
            </label>

            <label className="flex flex-col gap-1 text-[13px] font-bold text-[#4A5568]">
              সেকশন
              <select
                aria-label="সেকশন"
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setLimit(10);
                }}
                className="h-10 rounded-[4px] border border-[#D1D5DB] bg-white px-3 text-[15px] font-normal text-[#111315] focus:border-[#C8102E] focus:outline-none"
              >
                <option value="all">সকল বিভাগ</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* Summary & Sort Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-[#E5E7EB]">
          <span className="text-[15px] text-[#4A5568]">
            প্রাপ্ত ফলাফল:{" "}
            <strong className="text-[#111315] font-bold">
              {results.length.toLocaleString("bn-BD")}
            </strong>
            টি সংবাদ
          </span>

          <label className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#4A5568]">
            সাজানো:
            <select
              aria-label="সাজানো"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="h-9 rounded-[4px] border border-[#D1D5DB] bg-white px-3 text-[14px] text-[#111315] focus:border-[#C8102E] focus:outline-none"
            >
              <option value="newest">সর্বশেষ</option>
              {mockNews.some((n) => n.views !== null) && (
                <option value="popular">সর্বাধিক পঠিত</option>
              )}
            </select>
          </label>
        </div>

        {/* Results Feed */}
        {loading ? <NewsLoading /> : results.length ? (
          <>
            <div>
              {results.slice(0, limit).map((n) => (
                <EditorialStory key={n.id} story={n} variant="archive" />
              ))}
            </div>
            {limit < results.length && (
              <div className="mt-8 text-center">
                <button
                  type="button"
                  className="px-7 py-2.5 rounded-[4px] bg-[#111315] hover:bg-[#C8102E] text-white text-[15px] font-bold transition-colors"
                  onClick={() => setLimit(limit + 10)}
                >
                  আরও সংবাদ দেখুন
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="my-8 rounded-[4px] border border-[#E5E7EB] bg-[#F8F9FA] px-6 py-12 text-center">
            <h2 className="text-[22px] font-bold text-[#111315]">
              কোনো সংবাদ পাওয়া যায়নি
            </h2>
            <p className="mt-2 text-[15px] text-[#4A5568]">
              অন্য শব্দ দিয়ে খুঁজুন অথবা ফিল্টার পরিবর্তন করুন।
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-[#C8102E] hover:bg-[#A00D24] text-white text-[15px] font-semibold transition-colors"
            >
              <RotateCcw size={15} />
              সব সংবাদ দেখুন
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

function SearchRouteContent({ todayOnly }) {
  const [params] = useSearchParams();
  return (
    <SearchContent
      key={`${params.get("q") || ""}|${params.get("date") || ""}|${todayOnly}`}
      todayOnly={todayOnly}
    />
  );
}

export default function Archive({ todayOnly = false }) {
  return (
    <>
      <PageMetadata title={`${todayOnly ? "আজকের সংবাদ" : "সংবাদ খুঁজুন"} | দ্য পলিটিক্যাল ব্রিফ (TPB NEWS)`} />
      <Header />
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 pt-3">
        <AdSlot />
      </div>
      <SearchRouteContent todayOnly={todayOnly} />
      <Footer />
    </>
  );
}
