import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import PublicAd from "@/components/news/PublicAd";
import NewsState from "@/components/news/NewsState";
import FeatureCarousel from "@/components/home/FeatureCarousel";
import LeadSection from "@/components/home/LeadSection";
import CategoryBlock from "@/components/home/CategoryBlock";
import TubeVideoSection from "@/components/home/TubeVideoSection";
import PhotoStorySection from "@/components/home/PhotoStorySection";
import MoreNewsFeed from "@/components/home/MoreNewsFeed";
import { useNews } from "@/components/news/NewsProvider";
import NewsLoading from "@/components/news/NewsLoading";
import { isHomeCategory } from "@/lib/navigation";

function getCategoryVariant(index) {
  if (index === 0) return "standard";
  if (index === 1) return "mirrored";
  if (index === 2) return "dark";
  if (index === 3) return "mirrored";
  if (index === 4) return "standard";
  return "grid24";
}

export default function Home() {
  const { articles, categories, error, loading } = useNews();

  const homeCategories = categories
    .filter((c) => isHomeCategory(c.slug))
    .map((category) => ({
      category,
      stories: articles.filter((a) => a.category === category.slug).slice(0, 8),
    }))
    .filter(({ stories }) => stories.length > 0);

  const lead = articles.find((a) => a.image) || articles[0] || null;
  const rest = articles.filter((a) => a.id !== lead?.id);

  const carouselArticles = (
    articles.filter((a) => a.image).length >= 5
      ? articles.filter((a) => a.image)
      : articles
  ).slice(0, 10);

  const subLeads = rest.slice(0, 4);
  const highlights =
    rest.length >= 9 ? rest.slice(4, 9) : rest.slice(0, 5);
  const latest = articles.slice(0, 6);

  const popular = [...articles]
    .sort((a, b) => (b.views || 0) - (a.views || 0))
    .slice(0, 6);

  const moreFeed =
    rest.length >= 13 ? rest.slice(9, 19) : articles.slice(0, 10);

  return (
    <div className="tpb-home flex flex-1 flex-col">
      <Header />

      <PublicAd slot="BANNER_TOP" />

      <main className="flex-1">
        <h1 className="sr-only">
          TPB News — দ্য পলিটিক্যাল ব্রিফ | The Political Brief
        </h1>

        {loading && <NewsLoading />}

        {error && (
          <div className="max-w-[1320px] mx-auto px-4 py-8">
            <NewsState error />
          </div>
        )}

        {!loading && !error && !articles.length && (
          <div className="max-w-[1320px] mx-auto px-4 py-8">
            <NewsState
              title="দ্য পলিটিক্যাল ব্রিফ (TPB News)"
              description="ব্যাকএন্ডে সংবাদ যুক্ত ও প্রকাশিত হলে এখানে সর্বশেষ খবর দেখতে পাবেন।"
            />
          </div>
        )}

        {articles.length > 0 && (
          <>
            {/* 2. Top Story Carousel (5-card horizontal strip) */}
            <div className="max-w-[1320px] mx-auto px-4">
              <FeatureCarousel articles={carouselArticles} />
            </div>

            {/* 3. Lead Hero Grid (3 columns: ~30% | ~47% | ~23%) */}
            <div className="max-w-[1320px] mx-auto px-4">
              <LeadSection
                lead={lead}
                highlights={highlights}
                subLeads={subLeads}
                latest={latest}
              />
            </div>

            {/* 4. Alternating Category Sections */}
            {homeCategories.map(({ category, stories }, index) => (
              <CategoryBlock
                key={category.slug}
                category={category}
                stories={stories}
                variant={getCategoryVariant(index)}
              />
            ))}

            {/* 5. Video / Program Grid */}
            <TubeVideoSection articles={articles} />

            {/* 6. Photo Story Strip */}
            <PhotoStorySection articles={articles} />

            {/* 7. More News Feed and popular stories */}
            <MoreNewsFeed articles={moreFeed} popular={popular} />
          </>
        )}

        <PublicAd slot="HOME_BOTTOM" />
      </main>

      <Footer />
    </div>
  );
}
