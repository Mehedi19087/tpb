"use client";

import { useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { useNews } from "@/components/news/NewsProvider";

export default function BreakingTicker() {
  const { articles = [] } = useNews();
  const [dismissed, setDismissed] = useState(false);

  const breakingStories = articles.filter((a) => a.isLive).slice(0, 8);

  if (dismissed || breakingStories.length === 0) {
    return null;
  }

  return (
    <div
      className="tpb-breaking-bar"
      role="region"
      aria-label="ব্রেকিং নিউজ"
    >
      <div className="site-width tpb-breaking-inner">
        <div className="tpb-breaking-badge">
          <span className="tpb-breaking-dot" aria-hidden="true" />
          <span>ব্রেকিং</span>
        </div>

        <div className="tpb-breaking-viewport">
          <div className="tpb-breaking-track">
            {[...breakingStories, ...breakingStories].map((item, idx) => (
              <Link
                key={`${item.id}-${idx}`}
                href={`/news/${encodeURIComponent(item.id)}`}
                className="tpb-breaking-item"
                aria-hidden={idx >= breakingStories.length ? "true" : undefined}
                tabIndex={idx >= breakingStories.length ? -1 : undefined}
              >
                <span className="tpb-breaking-sep" aria-hidden="true" />
                <span>{item.title}</span>
              </Link>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="tpb-breaking-close"
          aria-label="ব্রেকিং বার বন্ধ করুন"
          title="বন্ধ করুন"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
