import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { AdSlot } from "@/components/common/NewsElements";
import { useNews } from "@/components/news/NewsProvider";
import { OFFICE_ADDRESS } from "@/lib/publication";
import { Link, useParams } from "react-router-dom";
import PageMetadata from "@/components/common/PageMetadata";
import NotFound from "./NotFound";

const pages = {
  about: {
    title: "আমাদের সম্পর্কে",
    subtitle: "দ্য পলিটিক্যাল ব্রিফ — শিরোনামের বাইরে বিশ্লেষণের গভীরে",
    paragraphs: [
      "দ্য পলিটিক্যাল ব্রিফ (The Political Brief — TPB NEWS) বাংলাদেশের রাজনীতি, নীতিনির্ধারণ, অর্থনীতি, কূটনীতি, জাতীয় ও আন্তর্জাতিক অঙ্গনের বস্তুনিষ্ঠ সংবাদ ও গভীর বিশ্লেষণ প্রকাশের একটি স্বাধীন ডিজিটাল সংবাদমাধ্যম।",
      "আমাদের মূলমন্ত্র — “শিরোনামের বাইরে বিশ্লেষণের গভীরে”। দ্রুতগতির সংবাদের ভিড়ে পাঠকদের কাছে তথ্যভিত্তিক, নিরপেক্ষ ও প্রেক্ষাপটসমৃদ্ধ সাংবাদিকতা পৌঁছে দেওয়াই আমাদের লক্ষ্য।",
    ],
  },
  contact: {
    title: "যোগাযোগ",
    subtitle: "বার্তা কক্ষ ও পাঠক যোগাযোগ — The Political Brief (TPB NEWS)",
    paragraphs: [
      "সংবাদ, মতামত, প্রেস বিজ্ঞপ্তি বা সংশোধনীর জন্য ইমেইল করুন: newsroom@thepoliticalbrief.com",
      "ওয়েবসাইট: https://thepoliticalbrief.com",
    ],
  },
  advertise: {
    title: "বিজ্ঞাপন ও সহযোগিতা",
    subtitle: "The Political Brief (TPB NEWS) — বিজ্ঞাপন বিভাগ",
    paragraphs: [
      "দ্য পলিটিক্যাল ব্রিফ (TPB NEWS)-এর ডিজিটাল প্ল্যাটফর্মে ব্র্যান্ড প্রচারণা, ডিসপ্লে বিজ্ঞাপন ও স্পন্সরড কন্টেন্ট প্রকাশের জন্য আমাদের বিজ্ঞাপন বিভাগের সঙ্গে যোগাযোগ করুন।",
      "বিজ্ঞাপন সংক্রান্ত তথ্যের জন্য ইমেইল করুন: ads@thepoliticalbrief.com",
    ],
  },
  privacy: {
    title: "গোপনীয়তা নীতি",
    subtitle: "দ্য পলিটিক্যাল ব্রিফ (TPB NEWS) — পাঠকের তথ্য সুরক্ষা",
    paragraphs: [
      "দ্য পলিটিক্যাল ব্রিফ (TPB NEWS) পাঠকের ব্যক্তিগত তথ্যের গোপনীয়তা রক্ষায় প্রতিশ্রুতিবদ্ধ। সংবাদ সংরক্ষণ (বুকমার্ক) করলে আপনার নির্বাচিত সংবাদের তথ্য শুধুমাত্র আপনার ব্রাউজারেই রাখা হয়। ব্রাউজারের তথ্য মুছে দিলে সংরক্ষিত তালিকাও মুছে যাবে।",
      "বহিরাগত ছবি, ফন্ট, সামাজিক যোগাযোগমাধ্যমের লিংক ও এম্বেডেড ভিডিও সেবার ক্ষেত্রে সংশ্লিষ্ট প্ল্যাটফর্মের নিজস্ব গোপনীয়তা নীতি প্রযোজ্য।",
    ],
  },
  terms: {
    title: "ব্যবহারের শর্তাবলি",
    subtitle: "দ্য পলিটিক্যাল ব্রিফ (TPB NEWS) — কপিরাইট ও ব্যবহার বিধি",
    paragraphs: [
      "এই পোর্টালে প্রকাশিত সংবাদ, বিশ্লেষণ, মতামত ও মাল্টিমিডিয়া কনটেন্ট পড়ার সময় সংশ্লিষ্ট প্রকাশনার তারিখ ও সূত্র বিবেচনায় নিন।",
      "দ্য পলিটিক্যাল ব্রিফ (The Political Brief — TPB NEWS)-এর কোনো প্রতিবেদন, বিশ্লেষণ বা ছবি পুনঃপ্রকাশের ক্ষেত্রে যথাযথ কৃতজ্ঞতা ও মূল সূত্র উল্লেখ করা বাধ্যতামূলক।",
    ],
  },
};

export default function Info() {
  const { section } = useParams();
  const { editorialBoard: board } = useNews();
  if (!Object.hasOwn(pages, section)) return <NotFound />;
  const p = pages[section];

  return (
    <>
      <PageMetadata title={`${p.title} | দ্য পলিটিক্যাল ব্রিফ (TPB NEWS)`} description={p.subtitle} path={`/${section}`} />
      <Header />
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 pt-3">
        <AdSlot />
      </div>
      <main className="max-w-[1320px] mx-auto px-4 sm:px-6 pt-4 pb-16">
        {/* Page heading */}
        <div className="tpb-page-heading tone-indigo">
          <h1 className="text-[26px] sm:text-[32px] font-bold tracking-tight">
            {p.title}
          </h1>
        </div>

        <article className="max-w-3xl mx-auto mt-6 rounded-[4px] border border-[#E5E7EB] border-t-4 border-t-[#111315] bg-white p-6 sm:p-8 shadow-xs">
          {p.subtitle && (
            <p className="text-[15px] font-bold text-[#C8102E] pb-4 mb-5 border-b border-[#E5E7EB]">
              {p.subtitle}
            </p>
          )}
          <div className="space-y-4 text-[18px] leading-[1.8] text-[#1F2937]">
            {section === "contact" && (
              <address className="not-italic">
                <strong className="block">বার্তা ও সম্পাদকীয় দপ্তর</strong>
                {OFFICE_ADDRESS}
              </address>
            )}
            {p.paragraphs.map((t, idx) => (
              <p key={idx}>{t}</p>
            ))}
            {section === "advertise" && (
              <p>
                বিজ্ঞাপনের জন্য ফোন করুন{" "}
                <a className="font-semibold text-[#C8102E] underline" href="tel:+8801602202109">01602202109</a>
              </p>
            )}
            {board.length > 0 && (
              <section className="space-y-3 border-t border-slate-200 pt-4">
                <h2 className="text-xl">সম্পাদনা পরিষদ</h2>
                {board.map((member) => {
                  const details = [
                    member.title !== member.role && member.title,
                    member.extra,
                    member.org,
                  ].filter(Boolean).join(", ");
                  return (
                    <div key={member.id || `${member.role}-${member.name}`}>
                      <p>
                        <strong>{member.role}: {member.name}</strong>
                        {details && ` — ${details}`}
                      </p>
                      {member.englishName && (
                        <p className="text-base text-slate-600" lang="en">
                          {member.englishRole}: {member.englishName}
                          {member.englishTitle && ` — ${member.englishTitle}`}
                        </p>
                      )}
                    </div>
                  );
                })}
              </section>
            )}
          </div>

          <div className="mt-8 pt-5 border-t border-[#E5E7EB] flex flex-wrap gap-2">
            {Object.entries(pages).map(([key, item]) => (
              <Link
                key={key}
                to={`/${key}`}
                className={`px-3.5 py-1.5 rounded-[4px] text-[13.5px] font-semibold border transition-colors ${
                  key === section
                    ? "bg-[#C8102E] text-white border-[#C8102E]"
                    : "bg-[#F8F9FA] text-[#111315] border-[#E5E7EB] hover:border-[#C8102E] hover:text-[#C8102E]"
                }`}
              >
                {item.title}
              </Link>
            ))}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
