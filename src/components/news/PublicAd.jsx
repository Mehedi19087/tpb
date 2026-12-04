import { useCallback, useEffect, useRef } from "react";
import { safeUrl } from "@/lib/news-format";
import { newsRequest } from "@/lib/news";
import { useNewsRequest } from "@/lib/use-news-request";

export default function PublicAd({ slot }) {
  const load = useCallback(async (signal) => {
    try {
      const data = await newsRequest(`ads/?${new URLSearchParams({ slot })}`, { signal });
      return (Array.isArray(data) ? data : data?.results || [])[0] || null;
    } catch {
      return null;
    }
  }, [slot]);
  const ad = useNewsRequest(load);
  const anchor = useRef(null);
  const impressed = useRef(null);

  const imageUrl = safeUrl(ad?.image_url);
  const targetUrl = safeUrl(ad?.target_url);
  const linkLabel = ad?.title?.trim() || "বিজ্ঞাপনদাতার ওয়েবসাইট";
  useEffect(() => {
    if (!ad || !anchor.current || !imageUrl || !targetUrl || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= 0.5 && impressed.current !== ad.id) {
        impressed.current = ad.id;
        trackAd(ad.id, "impression");
        observer.disconnect();
      }
    }, { threshold: 0.5 });
    observer.observe(anchor.current);
    return () => observer.disconnect();
  }, [ad, imageUrl, targetUrl]);
  if (!ad || !imageUrl || !targetUrl) return null;

  return (
    <div className={`public-ad public-ad-${slot.toLowerCase()}`}>
      <span>বিজ্ঞাপন</span>
      <a ref={anchor} href={targetUrl} target="_blank" rel="noopener sponsored" aria-label={linkLabel}
        onClick={() => trackAd(ad.id, "click")}>
        <img src={imageUrl} alt="" loading={slot === "BANNER_TOP" ? "eager" : "lazy"} decoding="async" />
      </a>
    </div>
  );
}

function trackAd(id, event) {
  newsRequest(`ads/${encodeURIComponent(id)}/${event}/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{}",
    keepalive: event === "click",
  }).catch(() => {});
}
