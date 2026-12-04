import PageMetadata from "@/components/common/PageMetadata";
import { Link } from "react-router-dom";
import { Newspaper } from "lucide-react";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { AdSlot } from "@/components/common/NewsElements";

const metadata = {
  title: "প্রিন্ট সংস্করণ | দ্য পলিটিক্যাল ব্রিফ (TPB NEWS)",
  description:
    "দ্য পলিটিক্যাল ব্রিফ (TPB NEWS)-এর প্রিন্ট সংস্করণ ও আর্কাইভ — শিরোনামের বাইরে বিশ্লেষণের গভীরে।",
};

export default function PrintEdition() {
  return (
    <>
      <PageMetadata {...metadata} path="/print" />
      <Header />
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 pt-3">
        <AdSlot />
      </div>
      <main className="max-w-[1320px] mx-auto px-4 sm:px-6 pt-4 pb-16">
        <div className="tpb-page-heading tone-amber">
          <h1 className="text-[26px] sm:text-[32px] font-bold tracking-tight">
            প্রিন্ট সংস্করণ
          </h1>
        </div>

        <section className="max-w-2xl mx-auto mt-8 rounded-[4px] border border-[#E5E7EB] border-t-4 border-t-[#111315] bg-[#F8F9FA] px-6 py-12 text-center flex flex-col items-center">
          <div className="w-16 h-16 rounded-[4px] bg-[#C8102E]/10 text-[#C8102E] flex items-center justify-center mb-5">
            <Newspaper size={34} aria-hidden="true" />
          </div>
          <span className="text-[12px] font-bold uppercase tracking-wider text-[#C8102E] mb-1">
            দ্য পলিটিক্যাল ব্রিফ • TPB NEWS
          </span>
          <h2 className="text-[24px] font-bold text-[#111315]">
            প্রিন্ট সংস্করণ এখনো প্রকাশিত হয়নি
          </h2>
          <p className="mt-3 text-[16px] text-[#4A5568] max-w-lg leading-relaxed">
            দ্য পলিটিক্যাল ব্রিফের সর্বশেষ সংবাদ ও বিশ্লেষণ অনলাইন সংস্করণে পড়ুন।
            পুরোনো সংবাদ খুঁজতে আর্কাইভের তারিখ নির্বাচন করুন।
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/archive-calendar"
              className="px-6 py-2.5 rounded-[4px] bg-[#C8102E] hover:bg-[#A00D24] text-white text-[15px] font-bold transition-colors"
            >
              আর্কাইভ দেখুন →
            </Link>
            <Link
              to="/"
              className="px-6 py-2.5 rounded-[4px] bg-[#111315] hover:bg-[#2A2F36] text-white text-[15px] font-bold transition-colors"
            >
              প্রচ্ছদে ফিরুন
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
