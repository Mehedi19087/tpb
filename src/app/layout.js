import "./globals.css";
import "./news.css";
import NewsProvider from "@/components/news/NewsProvider";
import { getEditorialBoard, getNewsDataset } from "@/lib/news";

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://thepoliticalbrief.com"
  ),
  title: "দ্য পলিটিক্যাল ব্রিফ | The Political Brief (TPB NEWS)",
  description:
    "শিরোনামের বাইরে বিশ্লেষণের গভীরে — দ্য পলিটিক্যাল ব্রিফ (TPB NEWS) রাজনীতি, জাতীয়, সারাদেশ, আন্তর্জাতিক, অর্থনীতি ও মতামতের নির্ভরযোগ্য সংবাদ পোর্টাল।",
  openGraph: {
    title: "দ্য পলিটিক্যাল ব্রিফ | The Political Brief (TPB NEWS)",
    description: "শিরোনামের বাইরে বিশ্লেষণের গভীরে",
    siteName: "The Political Brief (TPB NEWS)",
    locale: "bn_BD",
    type: "website",
    images: [
      {
        url: "/images/tpb-logo.jpg",
        alt: "দ্য পলিটিক্যাল ব্রিফ (TPB NEWS)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "দ্য পলিটিক্যাল ব্রিফ | The Political Brief (TPB NEWS)",
    description: "শিরোনামের বাইরে বিশ্লেষণের গভীরে",
    images: ["/images/tpb-logo.jpg"],
  },
  icons: {
    icon: "/favicon.ico?v=tpb",
  },
};

export default async function RootLayout({ children }) {
  const [data, editorialBoard] = await Promise.all([
    getNewsDataset(),
    getEditorialBoard(),
  ]);
  return (
    <html lang="bn" className="h-full scroll-smooth" suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-[#F8F9FA] text-[#141514]">
        <NewsProvider data={{ ...data, editorialBoard }}>{children}</NewsProvider>
      </body>
    </html>
  );
}
