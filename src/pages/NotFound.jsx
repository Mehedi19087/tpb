import { Link } from "react-router-dom";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import PageMetadata from "@/components/common/PageMetadata";

export default function NotFound() {
  return (
    <>
      <PageMetadata title="পাতাটি পাওয়া যায়নি | দ্য পলিটিক্যাল ব্রিফ (TPB NEWS)" robots="noindex" />
      <Header />
      <main className="max-w-[1320px] mx-auto px-4 sm:px-6 py-16">
        <div className="max-w-xl mx-auto rounded-[4px] border border-[#E5E7EB] border-t-4 border-t-[#C8102E] bg-[#F8F9FA] px-6 py-14 text-center">
          <p className="text-[56px] font-black leading-none text-[#C8102E]">
            ৪০৪
          </p>
          <h1 className="mt-4 text-[26px] font-bold text-[#111315]">
            পাতাটি পাওয়া যায়নি
          </h1>
          <p className="mt-2.5 text-[16px] text-[#4A5568]">
            লিংকটি সঠিক কি না দেখুন অথবা দ্য পলিটিক্যাল ব্রিফের সর্বশেষ সংবাদে
            ফিরে যান।
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              className="px-6 py-2.5 rounded-[4px] bg-[#C8102E] hover:bg-[#A00D24] text-white text-[15px] font-bold transition-colors"
              to="/"
            >
              প্রচ্ছদে ফিরুন
            </Link>
            <Link
              className="px-6 py-2.5 rounded-[4px] bg-[#111315] hover:bg-[#2A2F36] text-white text-[15px] font-bold transition-colors"
              to="/archive"
            >
              সংবাদ খুঁজুন
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
