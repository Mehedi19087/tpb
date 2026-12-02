import Link from "next/link";
import { Globe } from "lucide-react";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import NewsState from "@/components/news/NewsState";

export const metadata = {
  title: "English Edition | The Political Brief (TPB NEWS)",
  description:
    "The Political Brief (TPB NEWS) English edition — In-depth political journalism and analysis beyond the headlines.",
};

export default function English() {
  return (
    <>
      <Header english />
      <main
        className="max-w-[1320px] mx-auto px-4 sm:px-6 pt-6 pb-16"
        lang="en"
      >
        <div className="relative flex items-center justify-center my-5">
          <div
            className="absolute inset-x-0 top-1/2 h-[1px] bg-[#E2E8F0]"
            aria-hidden="true"
          />
          <h1 className="relative z-10 bg-[#C8102E] text-white px-7 py-2 text-[22px] sm:text-[26px] font-bold tracking-tight rounded-[4px] inline-flex items-center gap-2 shadow-xs">
            <Globe size={21} aria-hidden="true" />
            English Edition
          </h1>
        </div>

        <div className="max-w-2xl mx-auto mt-6 text-center">
          <p className="text-[16px] text-[#4A5568] leading-relaxed">
            English reports for{" "}
            <strong className="text-[#111315]">
              The Political Brief (TPB NEWS)
            </strong>{" "}
            are coming soon. In the meantime, read our latest political
            reporting and analysis in Bengali.
          </p>
          <div className="mt-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-[#C8102E] hover:bg-[#A00D24] text-white text-[15px] font-semibold transition-colors"
            >
              বাংলা সংস্করণে ফিরুন →
            </Link>
          </div>
          <NewsState
            title="বাংলা সংস্করণে সর্বশেষ সংবাদ পড়ুন"
            description="দ্য পলিটিক্যাল ব্রিফ — শিরোনামের বাইরে বিশ্লেষণের গভীরে।"
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
