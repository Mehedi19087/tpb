import { getCategoryTone } from "@/lib/category-tone";
import Link from "next/link";
import PublicAd from "./PublicAd";
import { SectionRibbon } from "@/components/common/NewsElements";

function SidebarListItem({ article }) {
  if (!article) return null;
  return (
    <li className="tpb-sidebar-item">
      <Link
        href={`/news/${encodeURIComponent(article.id)}`}
        className="tpb-sidebar-link"
      >
        {article.image && (
          <div className="tpb-sidebar-thumb">
            <img src={article.image} alt={article.title} loading="lazy" />
          </div>
        )}
        <div className="tpb-sidebar-copy">
          {article.categoryLabel && (
            <span className={`tpb-topic-chip ${getCategoryTone(article.category, article.categoryLabel)}`}>{article.categoryLabel}</span>
          )}
          <h3>{article.title}</h3>
        </div>
      </Link>
    </li>
  );
}

export default function NewsSidebar({
  articles = [],
  categories = [],
  relatedArticles = [],
}) {
  const latest = articles.slice(0, 6);
  const mostRead = [...articles]
    .sort((a, b) => (b.views || 0) - (a.views || 0))
    .slice(0, 6);
  const related = relatedArticles.slice(0, 5);

  return (
    <aside className="journal-sidebar tpb-sidebar" aria-label="সাইডবার সংবাদ">
      <PublicAd slot="SIDEBAR" />

      {related.length > 0 && (
        <section className="tpb-sidebar-widget tone-teal">
          <SectionRibbon title="সম্পর্কিত খবর" />
          <ul className="tpb-sidebar-list">
            {related.map((article) => (
              <SidebarListItem key={`rel-${article.id}`} article={article} />
            ))}
          </ul>
        </section>
      )}

      {latest.length > 0 && (
        <section className="tpb-sidebar-widget tone-blue">
          <SectionRibbon title="সর্বশেষ" href="/archive" moreLabel="সব খবর" />
          <ul className="tpb-sidebar-list">
            {latest.map((article) => (
              <SidebarListItem key={`latest-${article.id}`} article={article} />
            ))}
          </ul>
        </section>
      )}

      {mostRead.length > 0 && (
        <section className="tpb-sidebar-widget tone-amber">
          <SectionRibbon title="সর্বাধিক পঠিত" />
          <ul className="tpb-sidebar-list">
            {mostRead.map((article) => (
              <SidebarListItem key={`read-${article.id}`} article={article} />
            ))}
          </ul>
        </section>
      )}
    </aside>
  );
}
