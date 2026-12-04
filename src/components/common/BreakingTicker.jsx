import { getCategoryTone } from "@/lib/category-tone";
import { Link } from "react-router-dom";
import { useNews } from "@/components/news/NewsProvider";

const MAX_SIRONAM_ITEMS = 10;

export default function BreakingTicker({ english = false }) {
  const { articles = [], loading } = useNews();

  const breaking = [];
  const regular = [];
  const seen = new Set();

  for (const article of articles) {
    if (!article?.id || !article?.title || seen.has(article.id)) continue;
    seen.add(article.id);
    if (article.isLive) {
      breaking.push(article);
    } else {
      regular.push(article);
    }
  }

  const tickerItems = [...breaking, ...regular].slice(0, MAX_SIRONAM_ITEMS);

  const scrolls = tickerItems.length > 1;
  const displayedItems = scrolls ? [...tickerItems, ...tickerItems] : tickerItems;
  const badgeText = english ? "Headlines" : "শিরোনাম";
  const regionLabel = english ? "Top Headlines" : "শিরোনাম সংবাদ";
  const emptyText = english
    ? "No headlines available right now."
    : "এই মুহূর্তে কোনো শিরোনাম পাওয়া যাচ্ছে না।";

  return (
    <div className="tpb-sironam-wrap" role="region" aria-label={regionLabel}>
      <div className="site-width">
        <div className="tpb-sironam-bar">
          <span className="tpb-sironam-label">{badgeText}</span>

          {displayedItems.length === 0 ? (
            <p className="tpb-sironam-message">{loading ? (english ? "Loading…" : "লোড হচ্ছে…") : emptyText}</p>
          ) : (
            <div className={`tpb-sironam-viewport${scrolls ? "" : " is-static"}`}>
              <div className="tpb-sironam-track">
                {displayedItems.map((item, idx) => {
                  const isClone = idx >= tickerItems.length;
                  const tone = getCategoryTone(item.category, item.categoryLabel);
                  return (
                    <Link
                      key={`${item.id}-${idx}`}
                      to={`/news/${encodeURIComponent(item.id)}`}
                      className="tpb-sironam-item"
                      aria-hidden={isClone ? "true" : undefined}
                      tabIndex={isClone ? -1 : undefined}
                    >
                      {item.categoryLabel && (
                        <span className={`tpb-sironam-cat ${tone}`}>
                          {item.categoryLabel}
                        </span>
                      )}
                      <span className="tpb-sironam-title">{item.title}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
