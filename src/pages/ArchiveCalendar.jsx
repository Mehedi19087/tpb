import PageMetadata from "@/components/common/PageMetadata";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { AdSlot } from "@/components/common/NewsElements";
import ArchiveCalendar from "@/components/news/ArchiveCalendar";
import { publicationDate } from "@/lib/news-format";

const metadata = {
  title: "খবরের আর্কাইভ | দ্য পলিটিক্যাল ব্রিফ (TPB NEWS)",
  description:
    "তারিখ অনুযায়ী পুরোনো সংবাদ খুঁজুন — দ্য পলিটিক্যাল ব্রিফ (শিরোনামের বাইরে বিশ্লেষণের গভীরে)।",
};

export default function ArchiveCalendarPage() {
  const today = publicationDate(new Date());
  return (
    <>
      <PageMetadata {...metadata} path="/archive-calendar" />
      <Header />
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 pt-3">
        <AdSlot />
      </div>
      <main className="max-w-[1320px] mx-auto px-4 sm:px-6 pt-4 pb-16">
        <div className="tpb-page-heading tone-teal">
          <h1 className="text-[26px] sm:text-[32px] font-bold tracking-tight">
            খবরের আর্কাইভ
          </h1>
        </div>
        <p className="text-center text-[15px] text-[#4A5568] mb-8">
          পুরোনো সংবাদ খুঁজতে ক্যালেন্ডার থেকে কাঙ্ক্ষিত তারিখ নির্বাচন করুন
        </p>
        <ArchiveCalendar today={today} />
      </main>
      <Footer />
    </>
  );
}
