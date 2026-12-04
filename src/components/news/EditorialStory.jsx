import { Link } from "react-router-dom";
import { Clock } from "lucide-react";

export default function EditorialStory({
  story,
  variant = "card",
  summary = false,
  priority = false,
}) {
  if (!story) return null;

  const href = `/news/${encodeURIComponent(story.id)}`;

  if (variant === "lead") {
    return (
      <article className="group bg-white flex flex-col">
        <Link to={href} className="block">
          {story.image && (
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#F8F9FA] mb-3.5">
              <img
                src={story.image}
                alt={story.title}
                loading={priority ? "eager" : "lazy"}
                fetchPriority={priority ? "high" : "auto"}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
          )}
          <div className="flex flex-col">
            {story.categoryLabel && (
              <span className="inline-block text-[12px] font-bold text-[#C8102E] mb-1.5 tracking-wide">
                {story.categoryLabel}
              </span>
            )}
            <h2 className="text-[26px] sm:text-[30px] md:text-[32px] font-bold leading-[1.28] text-[#111315] group-hover:text-[#C8102E] transition-colors">
              {story.title}
            </h2>
            {summary && story.subtitle && (
              <p className="mt-2.5 text-[16px] leading-[1.6] text-[#4A5568] line-clamp-3">
                {story.subtitle}
              </p>
            )}
            {story.publishedAt && (
              <time
                dateTime={story.publishedISO}
                className="mt-3 inline-flex items-center gap-1.5 text-[13px] text-[#6B7280] !mt-3"
              >
                <Clock size={13} className="text-[#C8102E]" aria-hidden="true" />
                {story.publishedAt}
              </time>
            )}
          </div>
        </Link>
      </article>
    );
  }

  if (variant === "archive") {
    return (
      <article className="group border-b border-[#E5E7EB] pb-5 mb-5 last:border-b-0 last:pb-0 last:mb-0">
        <Link
          to={href}
          className="flex flex-col sm:flex-row gap-4 sm:gap-5 items-start"
        >
          {story.image && (
            <div className="relative w-full sm:w-[215px] md:w-[245px] shrink-0 aspect-[4/3] overflow-hidden rounded-[4px] bg-[#F8F9FA]">
              <img
                src={story.image}
                alt={story.title}
                loading={priority ? "eager" : "lazy"}
                fetchPriority={priority ? "high" : "auto"}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
          )}
          <div className="flex-1 min-w-0 flex flex-col">
            {story.categoryLabel && (
              <span className="text-[12px] font-bold text-[#C8102E] mb-1">
                {story.categoryLabel}
              </span>
            )}
            <h3 className="text-[20px] sm:text-[22px] md:text-[23px] font-bold leading-[1.35] text-[#111315] group-hover:text-[#C8102E] transition-colors">
              {story.title}
            </h3>
            {story.subtitle && (
              <p className="mt-2 text-[15px] leading-[1.6] text-[#4A5568] line-clamp-2">
                {story.subtitle}
              </p>
            )}
            {story.publishedAt && (
              <time
                dateTime={story.publishedISO}
                className="mt-2.5 inline-flex items-center gap-1.5 text-[13px] text-[#6B7280] !mt-2.5"
              >
                <Clock size={13} className="text-[#9CA3AF]" aria-hidden="true" />
                {story.publishedAt}
              </time>
            )}
          </div>
        </Link>
      </article>
    );
  }

  if (variant === "horizontal") {
    return (
      <article className="group border-b border-[#E5E7EB] pb-4 mb-4 last:border-b-0 last:pb-0 last:mb-0">
        <Link to={href} className="flex gap-3.5 items-start">
          {story.image && (
            <div className="relative w-[112px] sm:w-[132px] shrink-0 aspect-[4/3] overflow-hidden rounded-[4px] bg-[#F8F9FA]">
              <img
                src={story.image}
                alt={story.title}
                loading={priority ? "eager" : "lazy"}
                fetchPriority={priority ? "high" : "auto"}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
          )}
          <div className="flex-1 min-w-0">
            {story.categoryLabel && (
              <span className="block text-[11px] font-bold text-[#C8102E] mb-1">
                {story.categoryLabel}
              </span>
            )}
            <h3 className="text-[16px] sm:text-[17px] font-bold leading-[1.38] text-[#111315] group-hover:text-[#C8102E] transition-colors line-clamp-3">
              {story.title}
            </h3>
            {summary && story.subtitle && (
              <p className="mt-1.5 text-[14px] leading-[1.5] text-[#4A5568] line-clamp-2">
                {story.subtitle}
              </p>
            )}
            {story.publishedAt && (
              <time
                dateTime={story.publishedISO}
                className="mt-1.5 block text-[12px] text-[#6B7280] !mt-1.5"
              >
                {story.publishedAt}
              </time>
            )}
          </div>
        </Link>
      </article>
    );
  }

  return (
    <article className="group flex flex-col bg-white">
      <Link to={href} className="flex flex-col h-full">
        {story.image && (
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#F8F9FA] mb-2.5">
            <img
              src={story.image}
              alt={story.title}
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : "auto"}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>
        )}
        <div className="flex flex-col flex-1">
          {story.categoryLabel && (
            <span className="text-[11px] font-bold text-[#C8102E] mb-1">
              {story.categoryLabel}
            </span>
          )}
          <h3 className="text-[17px] sm:text-[18px] font-bold leading-[1.4] text-[#111315] group-hover:text-[#C8102E] transition-colors line-clamp-3">
            {story.title}
          </h3>
          {summary && story.subtitle && (
            <p className="mt-1.5 text-[14px] leading-[1.55] text-[#4A5568] line-clamp-2">
              {story.subtitle}
            </p>
          )}
          {story.publishedAt && (
            <time
              dateTime={story.publishedISO}
              className="mt-2 block text-[12.5px] text-[#6B7280] !mt-2"
            >
              {story.publishedAt}
            </time>
          )}
        </div>
      </Link>
    </article>
  );
}
