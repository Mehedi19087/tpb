"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Search } from "lucide-react";
import { divisions } from "@/data/locations";
import { districtSlug } from "@/lib/districts";

export default function RegionFilter({ category, initialDivision, initialDistrict }) {
  const [division, setDivision] = useState(initialDivision);
  const [district, setDistrict] = useState(initialDistrict);
  const router = useRouter();
  const selected = divisions.find((d) => d.name === division);

  return (
    <form
      className="my-6 rounded-[4px] border border-[#E5E7EB] border-l-4 border-l-[#C8102E] bg-[#F8F9FA] p-4 sm:p-5 flex flex-col md:flex-row md:items-center gap-3.5"
      onSubmit={(e) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (division) params.set("division", division);
        if (district) params.set("district", district);
        const path = `/category/${encodeURIComponent(category)}`;
        router.push(params.size ? `${path}?${params}` : path);
      }}
    >
      <div className="flex items-center gap-2 md:mr-auto shrink-0">
        <span className="w-8 h-8 rounded-[4px] bg-[#C8102E] text-white flex items-center justify-center">
          <MapPin size={17} aria-hidden="true" />
        </span>
        <h3 className="text-[19px] font-bold text-[#111315]">
          আমার এলাকার খবর
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 flex-1 md:max-w-xl">
        <select
          aria-label="বিভাগ"
          value={division}
          onChange={(e) => {
            setDivision(e.target.value);
            setDistrict("");
          }}
          className="h-10 rounded-[4px] border border-[#D1D5DB] bg-white px-3 text-[15px] text-[#111315] focus:border-[#C8102E] focus:outline-none"
        >
          <option value="">বিভাগ নির্বাচন</option>
          {divisions.map((d) => (
            <option key={d.name}>{d.name}</option>
          ))}
        </select>

        <select
          aria-label="জেলা"
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
          disabled={!division}
          className="h-10 rounded-[4px] border border-[#D1D5DB] bg-white px-3 text-[15px] text-[#111315] disabled:bg-gray-100 disabled:text-gray-400 focus:border-[#C8102E] focus:outline-none"
        >
          <option value="">জেলা নির্বাচন</option>
          {selected?.districts.map((d) => (
            <option key={d.name} value={districtSlug(d.name)}>{d.name}</option>
          ))}
        </select>

        <button
          type="submit"
          className="h-10 rounded-[4px] bg-[#C8102E] hover:bg-[#A00D24] text-white text-[15px] font-semibold px-4 inline-flex items-center justify-center gap-1.5 transition-colors"
        >
          <Search size={15} aria-hidden="true" />
          খুঁজুন
        </button>
      </div>
    </form>
  );
}
