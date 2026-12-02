"use client";
import Link from "next/link";
import { useState } from "react";
import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";
import { publicationDate } from "@/lib/news-format";

export default function ArchiveCalendar({ today }) {
  const [year, setYear] = useState(Number(today.slice(0, 4)));
  const [month, setMonth] = useState(Number(today.slice(5, 7)) - 1);
  const start = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();

  function move(delta) {
    const d = new Date(year, month + delta, 1);
    setYear(d.getFullYear());
    setMonth(d.getMonth());
  }

  const nextMonth = `${year}-${String(month + 1).padStart(2, "0")}` >= today.slice(0, 7);

  return (
    <div className="max-w-2xl mx-auto rounded-[4px] border border-[#E5E7EB] bg-white overflow-hidden shadow-xs">
      {/* Header */}
      <div className="flex items-center justify-between bg-[#111315] text-white px-5 py-4">
        <button
          type="button"
          onClick={() => move(-1)}
          aria-label="আগের মাস"
          className="w-9 h-9 rounded-[4px] bg-white/10 hover:bg-[#C8102E] text-white flex items-center justify-center transition-colors"
        >
          <ChevronLeft size={20} />
        </button>
        <h2 className="text-[20px] sm:text-[22px] font-bold tracking-tight flex items-center gap-2">
          <CalendarDays size={20} className="text-[#C8102E]" aria-hidden="true" />
          {new Date(year, month, 1).toLocaleDateString("bn-BD", {
            month: "long",
            year: "numeric",
          })}
        </h2>
        <button
          type="button"
          onClick={() => move(1)}
          disabled={nextMonth}
          aria-label="পরের মাস"
          className="w-9 h-9 rounded-[4px] bg-white/10 hover:bg-[#C8102E] disabled:opacity-30 disabled:hover:bg-white/10 text-white flex items-center justify-center transition-colors"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Weekday Labels & Days Grid */}
      <div className="p-4 sm:p-6">
        <div className="grid grid-cols-7 gap-1.5 sm:gap-2 text-center mb-2">
          {["রবি", "সোম", "মঙ্গল", "বুধ", "বৃহস্পতি", "শুক্র", "শনি"].map((d) => (
            <span
              key={d}
              className="py-2 text-[13px] sm:text-[14px] font-bold text-[#4A5568] bg-[#F8F9FA] rounded-[4px]"
            >
              {d}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1.5 sm:gap-2 text-center">
          {Array.from({ length: start }, (_, i) => (
            <span key={`blank-${i}`} aria-hidden="true" />
          ))}
          {Array.from({ length: days }, (_, i) => {
            const date = publicationDate(
              new Date(
                `${year}-${String(month + 1).padStart(2, "0")}-${String(
                  i + 1,
                ).padStart(2, "0")}T12:00:00+06:00`,
              ),
            );
            const label = (i + 1).toLocaleString("bn-BD");
            if (date > today) {
              return (
                <button
                  key={date}
                  type="button"
                  disabled
                  className="h-11 sm:h-12 rounded-[4px] text-[15px] text-gray-300 bg-[#F8F9FA]/60 cursor-not-allowed flex items-center justify-center"
                >
                  {label}
                </button>
              );
            }
            const isToday = date === today;
            return (
              <Link
                key={date}
                data-today={isToday}
                href={`/archive?date=${date}`}
                aria-label={`${label} তারিখের সংবাদ`}
                className={`h-11 sm:h-12 rounded-[4px] text-[15px] font-semibold flex items-center justify-center border transition-colors ${
                  isToday
                    ? "bg-[#C8102E] text-white border-[#C8102E] hover:bg-[#A00D24]"
                    : "bg-white text-[#111315] border-[#E5E7EB] hover:border-[#C8102E] hover:bg-[#C8102E] hover:text-white"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </div>

        <p className="mt-5 pt-4 border-t border-[#E5E7EB] text-center text-[14px] text-[#4A5568]">
          তারিখ নির্বাচন করে সেই দিনের প্রকাশিত সংবাদ পড়ুন।
        </p>
      </div>
    </div>
  );
}
