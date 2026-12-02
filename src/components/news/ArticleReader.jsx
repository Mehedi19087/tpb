"use client";
import { useEffect, useRef, useState } from "react";
import {
  Headphones,
  Play,
  Pause,
  Sparkles,
  ChevronDown,
  Check,
  Volume2,
  RotateCcw,
} from "lucide-react";
import { plainParagraphs, safeUrl } from "@/lib/news-format";

export function formatTime(value) {
  if (!Number.isFinite(value) || value < 0) return "00:00";
  return `${String(Math.floor(value / 60)).padStart(2, "0")}:${String(
    Math.floor(value % 60),
  ).padStart(2, "0")}`;
}

export default function ArticleReader({
  id,
  audioUrl,
  audioStatus,
  audioDelayed,
  summary,
}) {
  const [media, setMedia] = useState({
    url: audioUrl,
    status: audioStatus,
    delayed: audioDelayed,
  });
  const [aiSummary, setAiSummary] = useState(summary);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [error, setError] = useState("");
  const [expanded, setExpanded] = useState(true);
  const audio = useRef(null);
  const url = safeUrl(media.url);
  const pending = ["PENDING", "RUNNING"].includes(media.status);
  const points = plainParagraphs(aiSummary)
    .join(" ")
    .split(/(?<=[।!?])\s*|\n+/)
    .map((p) => p.replace(/^[•\-\s]+/, "").trim())
    .filter(Boolean);

  useEffect(() => {
    const controller = new AbortController();
    // Count a detail view only after the article reaches a browser.
    fetch(`/api/news/articles/${encodeURIComponent(id)}/view/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ referrer_url: document.referrer }),
      signal: controller.signal,
    }).catch(() => {});
    return () => {
      controller.abort();
    };
  }, [id]);

  useEffect(() => {
    if (!pending || url) return;
    let attempts = 0;
    const controller = new AbortController();
    const timer = setInterval(async () => {
      if (++attempts >= 12) clearInterval(timer);
      try {
        const response = await fetch(
          `/api/news/articles/${encodeURIComponent(id)}/`,
          { signal: controller.signal },
        );
        if (!response.ok) return;
        const data = await response.json();
        setMedia({
          url: safeUrl(data.audio_file_url),
          status: data.audio_status,
          delayed: data.audio_is_delayed,
        });
        if (data.ai_summary) setAiSummary(data.ai_summary);
      } catch {
        /* Keep the readable article available while audio is pending. */
      }
    }, 15000);
    return () => {
      clearInterval(timer);
      controller.abort();
    };
  }, [id, pending, url]);

  async function toggle() {
    if (!audio.current || !url) return;
    if (playing) audio.current.pause();
    else {
      setError("");
      try {
        await audio.current.play();
      } catch {
        setError("অডিও চালু করা যায়নি। আবার চেষ্টা করুন।");
      }
    }
  }

  function seek(value) {
    if (!audio.current || !duration) return;
    const next = Math.min(duration, Math.max(0, Number(value)));
    audio.current.currentTime = next;
    setCurrent(next);
  }

  function cycleSpeed() {
    const speeds = [1, 1.25, 1.5, 2];
    const next = speeds[(speeds.indexOf(speed) + 1) % speeds.length];
    setSpeed(next);
    if (audio.current) audio.current.playbackRate = next;
  }

  return (
    <div className="my-6 space-y-4 print:hidden">
      {/* Audio Player Card */}
      <section
        className="rounded-[4px] border border-[#E5E7EB] bg-[#111315] text-white p-4 sm:p-5 shadow-xs"
        aria-label="সংবাদের অডিও"
      >
        {url && (
          <audio
            ref={audio}
            src={url}
            preload="metadata"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onTimeUpdate={() => setCurrent(audio.current?.currentTime || 0)}
            onLoadedMetadata={() =>
              setDuration(
                Number.isFinite(audio.current?.duration)
                  ? audio.current.duration
                  : 0,
              )
            }
            onEnded={() => setPlaying(false)}
            onError={() => {
              setPlaying(false);
              setError("অডিও লোড করা যায়নি। পরে আবার চেষ্টা করুন।");
            }}
          />
        )}
        <div className="flex items-center justify-between text-[12px] text-gray-300 border-b border-white/10 pb-2.5 mb-3.5">
          <span className="inline-flex items-center gap-1.5 font-semibold text-white">
            <Headphones size={15} className="text-[#C8102E]" />
            অডিও সংবাদ
          </span>
          <span className="text-gray-400">পড়ার পাশাপাশি শুনুন</span>
        </div>

        <div className="flex items-center gap-3.5">
          <button
            type="button"
            className="w-11 h-11 shrink-0 rounded-[4px] bg-[#C8102E] hover:bg-[#A00D24] disabled:bg-white/15 disabled:text-gray-400 text-white flex items-center justify-center transition-colors"
            onClick={toggle}
            disabled={!url}
            aria-label={playing ? "অডিও থামান" : "অডিও শুনুন"}
          >
            {playing ? (
              <Pause size={20} fill="currentColor" />
            ) : (
              <Play size={20} fill="currentColor" className="ml-0.5" />
            )}
          </button>

          <div className="flex-1 min-w-0">
            <h2 className="text-[16px] font-bold text-white leading-snug">
              সংবাদটি শুনুন
            </h2>
            <p
              className="text-[13.5px] text-gray-300 mt-0.5 truncate"
              role="status"
            >
              {error ||
                (playing
                  ? "অডিও চলছে…"
                  : url
                    ? "প্লে করুন, পুরো সংবাদ শুনুন"
                    : pending
                      ? media.delayed
                        ? "অডিও তৈরি হতে কিছুটা সময় লাগছে।"
                        : "অডিও তৈরি হচ্ছে…"
                      : media.status === "FAILED"
                        ? "অডিও এখন পাওয়া যাচ্ছে না।"
                        : "এই সংবাদের অডিও এখনো প্রকাশিত হয়নি।")}
            </p>
          </div>

          <button
            type="button"
            className="px-2.5 py-1.5 rounded-[4px] border border-white/20 bg-white/5 hover:bg-white/10 disabled:opacity-40 text-[13px] font-bold text-white transition-colors shrink-0"
            onClick={cycleSpeed}
            disabled={!url}
            aria-label={`অডিওর গতি পরিবর্তন, এখন ${speed} গুণ`}
          >
            {speed}×
          </button>
        </div>

        {url && (
          <div className="mt-3.5 pt-3 border-t border-white/10 flex items-center gap-2.5 text-[12px] text-gray-300">
            <button
              type="button"
              className="p-1 text-gray-300 hover:text-white disabled:opacity-40 transition-colors"
              aria-label="দশ সেকেন্ড পেছনে যান"
              onClick={() => seek(current - 10)}
              disabled={!duration}
            >
              <RotateCcw size={15} />
            </button>
            <span className="tabular-nums font-mono text-[12px]">
              {formatTime(current)}
            </span>
            <input
              type="range"
              aria-label="অডিও অগ্রগতি"
              min="0"
              max={duration || 1}
              step="0.1"
              value={Math.min(current, duration || 1)}
              disabled={!duration}
              onChange={(e) => seek(e.target.value)}
              className="flex-1 h-1.5 accent-[#C8102E] cursor-pointer"
            />
            <span className="tabular-nums font-mono text-[12px]">
              {formatTime(duration)}
            </span>
            <Volume2 size={15} className="text-gray-400" aria-hidden="true" />
          </div>
        )}
      </section>

      {/* AI Summary Card */}
      <section
        className="rounded-[4px] border border-[#E5E7EB] border-l-4 border-l-[#C8102E] bg-[#F8F9FA] overflow-hidden"
        aria-label="এআই সারসংক্ষেপ"
      >
        <button
          type="button"
          className="w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-[#F1F3F5] transition-colors"
          aria-expanded={expanded}
          aria-controls="article-ai-points"
          onClick={() => setExpanded(!expanded)}
        >
          <span className="w-9 h-9 shrink-0 rounded-[4px] bg-[#C8102E]/10 text-[#C8102E] flex items-center justify-center">
            <Sparkles size={19} />
          </span>
          <span className="flex-1 min-w-0">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-[#C8102E]">
              দ্রুত জানুন
            </span>
            <strong className="block text-[17px] font-bold text-[#111315] leading-snug">
              সংবাদটি এক নজরে
            </strong>
          </span>
          <span className="hidden sm:inline-block text-[11px] font-bold bg-[#111315] text-white px-2.5 py-1 rounded-[4px]">
            AI সারসংক্ষেপ
          </span>
          <ChevronDown
            size={19}
            className={`text-[#4A5568] transition-transform duration-200 ${
              expanded ? "rotate-180" : ""
            }`}
          />
        </button>

        <div
          id="article-ai-points"
          hidden={!expanded}
          className="px-4 pb-4 pt-1 border-t border-[#E5E7EB]/80 bg-white"
        >
          {points.length ? (
            <ul className="space-y-2.5 mt-3">
              {points.map((point, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-[15.5px] leading-[1.6] text-[#111315]"
                >
                  <span className="mt-1 w-5 h-5 shrink-0 rounded-[4px] bg-[#C8102E]/10 text-[#C8102E] flex items-center justify-center">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <p className="m-0">{point}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-[14.5px] text-[#6B7280]">
              এই সংবাদের এআই সারসংক্ষেপ এখনো পাওয়া যায়নি।
            </p>
          )}
          {points.length > 0 && (
            <p className="mt-3.5 pt-2.5 border-t border-[#F1F3F5] text-[12.5px] text-[#6B7280]">
              এআই সহায়তায় তৈরি সংক্ষিপ্তসার। বিস্তারিত জানতে পুরো প্রতিবেদন পড়ুন।
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
