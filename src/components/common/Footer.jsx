"use client";

import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { useNews } from "@/components/news/NewsProvider";
import { Brand } from "./NewsElements";
import {
  FacebookIcon,
  InstagramIcon,
  TwitterIcon,
  YoutubeIcon,
} from "./SocialIcons";

const FALLBACK_EDITORIAL_BOARD = [
  {
    id: "tpb-ed-1",
    role: "সম্পাদক ও প্রকাশক",
    name: "সম্পাদকমণ্ডলী",
    title: "দ্য পলিটিক্যাল ব্রিফ",
  },
  {
    id: "tpb-ed-2",
    role: "নির্বাহী সম্পাদক",
    name: "সম্পাদনা বিভাগ",
    title: "রাজনীতি ও জাতীয় ডেস্ক",
  },
  {
    id: "tpb-ed-3",
    role: "বার্তা সম্পাদক",
    name: "বার্তা কক্ষ",
    title: "অনলাইন ও মাল্টিমিডিয়া ডেস্ক",
  },
];

export default function Footer({ editorialBoard: propEditorialBoard } = {}) {
  const { editorialBoard: contextEditorialBoard } = useNews();
  const members =
    propEditorialBoard && propEditorialBoard.length > 0
      ? propEditorialBoard
      : contextEditorialBoard && contextEditorialBoard.length > 0
      ? contextEditorialBoard
      : FALLBACK_EDITORIAL_BOARD;

  return (
    <footer className="tpb-footer">
      <div className="tpb-footer-accent" aria-hidden="true" />

      <div className="site-width tpb-footer-inner">
        {/* Centered Brand Logo & Tagline */}
        <div className="tpb-footer-brand">
          <div className="tpb-footer-logo-pill">
            <Brand imgClassName="h-12 md:h-14 w-auto object-contain" />
          </div>
          <p className="tpb-footer-tagline">
            শিরোনামের বাইরে বিশ্লেষণের গভীরে
          </p>
        </div>

        {/* Editorial Board Rows */}
        {members.length > 0 && (
          <div className="tpb-footer-board" aria-label="সম্পাদনা পরিষদ">
            {members.map((member) => (
              <div
                key={member.id || `${member.role}-${member.name}`}
                className="tpb-footer-board-row"
              >
                <span className="tpb-footer-board-role">{member.role}:</span>{" "}
                <strong className="tpb-footer-board-name">{member.name}</strong>
                {member.title && member.title !== member.role && (
                  <span className="tpb-footer-board-meta">
                    {" "}
                    — {member.title}
                  </span>
                )}
                {member.extra && (
                  <span className="tpb-footer-board-meta">
                    {" "}
                    ({member.extra})
                  </span>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Office Address, Phone & Email */}
        <div className="tpb-footer-contact">
          <span className="tpb-footer-contact-item">
            <MapPin size={14} className="shrink-0 text-[#C8102E]" />
            <span>সম্পাদকীয় ও বাণিজ্যিক কার্যালয়: ঢাকা, বাংলাদেশ</span>
          </span>
          <span className="tpb-footer-contact-sep" aria-hidden="true">
            •
          </span>
          <span className="tpb-footer-contact-item">
            <Phone size={14} className="shrink-0 text-[#C8102E]" />
            <span>+৮৮০ ২-XXXXXXXX</span>
          </span>
          <span className="tpb-footer-contact-sep" aria-hidden="true">
            •
          </span>
          <a
            href="mailto:news@thepoliticalbrief.com"
            className="tpb-footer-contact-item tpb-footer-email"
          >
            <Mail size={14} className="shrink-0 text-[#C8102E]" />
            <span>news@thepoliticalbrief.com</span>
          </a>
        </div>

        {/* Centered White Social Icons Row */}
        <div className="tpb-footer-socials" aria-label="সামাজিক যোগাযোগমাধ্যম">
          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noreferrer"
            className="tpb-footer-social-btn"
            aria-label="Facebook"
          >
            <FacebookIcon size={16} />
          </a>
          <a
            href="https://www.youtube.com/"
            target="_blank"
            rel="noreferrer"
            className="tpb-footer-social-btn"
            aria-label="YouTube"
          >
            <YoutubeIcon size={16} />
          </a>
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="tpb-footer-social-btn"
            aria-label="Instagram"
          >
            <InstagramIcon size={16} />
          </a>
          <a
            href="https://x.com/"
            target="_blank"
            rel="noreferrer"
            className="tpb-footer-social-btn"
            aria-label="X"
          >
            <TwitterIcon size={15} />
          </a>
        </div>

        {/* Inline Policy & Info Links */}
        <nav className="tpb-footer-links" aria-label="গুরুত্বপূর্ণ লিংক">
          <Link href="/about">আমাদের সম্পর্কে</Link>
          <span aria-hidden="true">|</span>
          <Link href="/privacy">গোপনীয়তা নীতি</Link>
          <span aria-hidden="true">|</span>
          <Link href="/terms">শর্তাবলি</Link>
          <span aria-hidden="true">|</span>
          <Link href="/contact">যোগাযোগ</Link>
        </nav>

        {/* Bottom Copyright Line */}
        <div className="tpb-footer-copyright">
          <p>© ২০২৬ দ্য পলিটিক্যাল ব্রিফ (TPB NEWS)। সর্বস্বত্ব সংরক্ষিত।</p>
        </div>
      </div>
    </footer>
  );
}
