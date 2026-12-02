"use client";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

export default function PhotoGallery({ photos, title }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const total = photos.length;

  useEffect(() => {
    if (!playing || total < 2) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % total), 4000);
    return () => clearInterval(timer);
  }, [playing, total]);

  const photo = photos[index];
  if (!photo) return null;

  const currentSrc =
    typeof photo === "string"
      ? photo
      : photo.url || photo.src || photo.image;

  return (
    <div className="rounded-[4px] overflow-hidden border border-[#E5E7EB] bg-white">
      <div className="relative aspect-[16/10] bg-[#111315] overflow-hidden">
        <img
          src={currentSrc}
          alt={photo.caption || title}
          className="w-full h-full object-contain bg-[#111315]"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 py-3 flex items-center justify-between text-white">
          <span
            aria-live="polite"
            className="text-[13px] font-bold bg-[#C8102E] px-2.5 py-1 rounded-[4px]"
          >
            {(index + 1).toLocaleString("bn-BD")} /{" "}
            {total.toLocaleString("bn-BD")}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="আগের ছবি"
              onClick={() => setIndex((index - 1 + total) % total)}
              className="w-9 h-9 rounded-[4px] bg-black/60 hover:bg-[#C8102E] text-white flex items-center justify-center transition-colors"
            >
              <ChevronLeft size={19} />
            </button>
            <button
              type="button"
              aria-label={playing ? "স্লাইডশো থামান" : "স্লাইডশো চালান"}
              onClick={() => setPlaying(!playing)}
              className="w-9 h-9 rounded-[4px] bg-black/60 hover:bg-[#C8102E] text-white flex items-center justify-center transition-colors"
            >
              {playing ? <Pause size={17} /> : <Play size={17} />}
            </button>
            <button
              type="button"
              aria-label="পরের ছবি"
              onClick={() => setIndex((index + 1) % total)}
              className="w-9 h-9 rounded-[4px] bg-black/60 hover:bg-[#C8102E] text-white flex items-center justify-center transition-colors"
            >
              <ChevronRight size={19} />
            </button>
          </div>
        </div>
      </div>

      <p className="px-4 py-3 text-[15px] text-[#4A5568] bg-[#F8F9FA] border-b border-[#E5E7EB]">
        {photo.caption || title}
      </p>

      {total > 1 && (
        <div className="p-3 flex gap-2 overflow-x-auto bg-white">
          {photos.map((p, i) => (
            <button
              key={i}
              type="button"
              aria-label={`${i + 1} নম্বর ছবি`}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
              className={`w-20 h-14 shrink-0 rounded-[4px] overflow-hidden border-2 transition-all ${
                index === i
                  ? "border-[#C8102E] opacity-100"
                  : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              <img
                src={typeof p === "string" ? p : p.url || p.src || p.image}
                alt=""
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
