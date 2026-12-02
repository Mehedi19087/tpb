import Link from "next/link";
import { ChevronRight, Camera, Play, ArrowRight } from "lucide-react";
import PublicAd from "@/components/news/PublicAd";

export function Brand({ english = false, className = "", imgClassName = "" }) {
  return (
    <Link
      href={english ? "/en" : "/"}
      className={`inline-flex items-center gap-3 ${className}`}
      aria-label={
        english
          ? "The Political Brief (TPB NEWS) home"
          : "দ্য পলিটিক্যাল ব্রিফ (TPB NEWS) — প্রথম পাতা"
      }
    >
      <img
        src="/images/tpb-masthead-logo.png"
        alt="দ্য পলিটিক্যাল ব্রিফ — The Political Brief"
        className={
          imgClassName || "h-[74px] md:h-[82px] w-auto object-contain"
        }
      />
    </Link>
  );
}

export function SectionRibbon({
  title,
  href,
  moreLabel = "আরও খবর",
  className = "",
  dark = false,
}) {
  return (
    <div
      className={`tpb-section-ribbon ${dark ? "is-dark" : ""} ${className}`}
    >
      <span className="tpb-section-ribbon-rule" aria-hidden="true" />
      <h2 className="tpb-section-ribbon-badge">
        {href ? (
          <Link href={href} className="tpb-section-ribbon-title-link">
            {title}
          </Link>
        ) : (
          <span>{title}</span>
        )}
      </h2>
      {href && (
        <Link href={href} className="tpb-section-ribbon-more">
          <span>{moreLabel}</span>
          <ArrowRight size={14} className="shrink-0" />
        </Link>
      )}
    </div>
  );
}

export function AdSlot({ rail = false }) {
  return <PublicAd slot={rail ? "SIDEBAR" : "BANNER_TOP"} />;
}

export function PageHeading({ title, links = [], children }) {
  return (
    <div className="page-heading">
      <h1>{title}</h1>
      {links.length > 0 && (
        <nav aria-label={`${title} বিভাগ`} className="subnav">
          {links.map((l) => (
            <Link key={l.label} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
      )}
      {children}
    </div>
  );
}

export function SectionHeading({ title, href, children }) {
  return (
    <div className="section-heading">
      <h2>
        <Link href={href}>
          {title}
          <ChevronRight size={22} />
        </Link>
      </h2>
      {children}
    </div>
  );
}

export function NewsCard({
  news,
  variant = "standard",
  description = true,
  priority = false,
}) {
  if (!news) return null;
  return (
    <article
      className={`news-card card-${variant} ${!news.image ? "card-text" : ""}`}
    >
      <Link href={`/news/${encodeURIComponent(news.id)}`} className="card-link">
        {news.image && (
          <div className="news-image">
            <img
              src={news.image}
              alt={news.title}
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : "auto"}
            />
            {(news.videoUrl || news.mediaType === "video") && (
              <span className="media-badge">
                <Play size={18} fill="currentColor" />
              </span>
            )}
            {news.photos && news.photos.length > 0 && (
              <span className="media-badge">
                <Camera size={18} />
              </span>
            )}
          </div>
        )}
        <div className="card-copy">
          {news.categoryLabel && (
            <span className="tpb-card-kicker">{news.categoryLabel}</span>
          )}
          <h3>
            {news.isLive && <span className="live-label">ব্রেকিং • </span>}
            {news.title}
          </h3>
          {description && news.subtitle && (
            <p className="card-description">{news.subtitle}</p>
          )}
          {news.publishedAt && <time>{news.publishedAt}</time>}
        </div>
      </Link>
    </article>
  );
}

export function MostRead({ title = "সর্বাধিক পঠিত", articles = [] }) {
  const list = [...articles]
    .sort((a, b) => (b.views || 0) - (a.views || 0))
    .slice(0, 5);
  return (
    <section className="most-read">
      <SectionRibbon title={title} />
      {list.map((n, i) => (
        <Link href={`/news/${encodeURIComponent(n.id)}`} key={n.id}>
          <span>{(i + 1).toLocaleString("bn-BD")}</span>
          <h3>{n.title}</h3>
        </Link>
      ))}
    </section>
  );
}
