"use client";
import { useState } from "react";
import { isEmbeddedVideo } from "@/lib/news-format";

export default function VideoPlayer({ url, title, poster, autoPlay = false }) {
  const [failed, setFailed] = useState(false);
  if (!url) return null;

  if (isEmbeddedVideo(url)) {
    const separator = url.includes("?") ? "&" : "?";
    return (
      <div className="relative w-full aspect-video rounded-[4px] overflow-hidden bg-[#111315] border border-[#22252A]">
        <iframe
          className="w-full h-full border-0"
          src={`${url}${autoPlay ? `${separator}autoplay=1` : ""}`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-video rounded-[4px] overflow-hidden bg-[#111315] border border-[#22252A]">
      <video
        className="w-full h-full object-contain bg-black"
        src={url}
        poster={poster || undefined}
        aria-label={title}
        controls
        playsInline
        preload="metadata"
        autoPlay={autoPlay}
        onError={() => setFailed(true)}
      />
      {failed && (
        <p
          role="alert"
          className="absolute inset-0 flex items-center justify-center bg-[#111315]/90 text-white text-[15px] p-4 text-center"
        >
          ভিডিও চালু করা যায়নি। পরে আবার চেষ্টা করুন।
        </p>
      )}
    </div>
  );
}
