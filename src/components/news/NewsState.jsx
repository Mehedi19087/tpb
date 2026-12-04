import { Link } from "react-router-dom";
import { Newspaper, RefreshCw } from "lucide-react";

export default function NewsState({ error = false, title, description }) {
  return (
    <div
      className="tpb-news-state my-8 rounded-[4px] border border-[#E5E7EB] bg-[#F8F9FA] px-6 py-12 text-center flex flex-col items-center justify-center"
      role={error ? "alert" : "status"}
    >
      <div className="tpb-news-state-icon w-14 h-14 rounded-[4px] bg-[#C8102E]/10 text-[#C8102E] flex items-center justify-center mb-4">
        <Newspaper size={28} aria-hidden="true" />
      </div>
      <h2 className="text-[22px] font-bold text-[#111315] leading-snug">
        {title ||
          (error ? "সংবাদ লোড করা যায়নি" : "এখনো কোনো সংবাদ প্রকাশিত হয়নি")}
      </h2>
      <p className="mt-2 text-[15px] text-[#4A5568] max-w-md">
        {description ||
          (error
            ? "কিছুক্ষণ পর আবার চেষ্টা করুন।"
            : "নতুন সংবাদ প্রকাশ হলে এখানে দেখতে পাবেন।")}
      </p>
      {error ? (
        <button
          type="button"
          className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-[#C8102E] hover:bg-[#A00D24] text-white text-[15px] font-semibold transition-colors"
          onClick={() => location.reload()}
        >
          <RefreshCw size={16} /> আবার চেষ্টা করুন
        </button>
      ) : (
        <Link
          className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-[#111315] hover:bg-[#C8102E] text-white text-[15px] font-semibold transition-colors"
          to="/archive"
        >
          সব সংবাদ দেখুন
        </Link>
      )}
    </div>
  );
}
