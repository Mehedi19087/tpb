"use client";

import Link from "next/link";
import { Mail } from "lucide-react";
import { useNews } from "@/components/news/NewsProvider";
import { OFFICE_ADDRESS, PUBLICATION_CREDITS, withPublicationCredits } from "@/lib/publication";
import { Brand } from "./NewsElements";
import {
  FacebookIcon,
  InstagramIcon,
  TwitterIcon,
  YoutubeIcon,
} from "./SocialIcons";

const socialLinks = [
  { name: "Facebook", href: "https://www.facebook.com/", Icon: FacebookIcon },
  { name: "YouTube", href: "https://www.youtube.com/", Icon: YoutubeIcon },
  { name: "Instagram", href: "https://www.instagram.com/", Icon: InstagramIcon },
  { name: "X", href: "https://x.com/", Icon: TwitterIcon },
];

export default function Footer({ editorialBoard: propEditorialBoard } = {}) {
  const { editorialBoard: contextEditorialBoard } = useNews();
  const members = propEditorialBoard?.length
    ? withPublicationCredits(propEditorialBoard)
    : contextEditorialBoard?.length ? contextEditorialBoard : PUBLICATION_CREDITS;

  return (
    <footer className="tpb-footer">
      <div className="site-width tpb-footer-inner">
        <div className="tpb-footer-brand">
          <Brand imgClassName="h-auto w-64 max-w-full object-contain" />
          <p className="tpb-footer-tagline">শিরোনামের বাইরে বিশ্লেষণের গভীরে</p>

          <div className="tpb-footer-socials" role="group" aria-label="সামাজিক যোগাযোগমাধ্যম">
            {socialLinks.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="tpb-footer-social-btn"
                aria-label={name}
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <section aria-labelledby="footer-editorial-heading">
          <h2 id="footer-editorial-heading" className="tpb-footer-heading">সম্পাদনা পরিষদ</h2>
          <ul className="tpb-footer-board">
            {members.map((member) => (
              <li key={member.id || `${member.role}-${member.name}`}>
                <p>
                  <span className="tpb-footer-board-role">{member.role}:</span>{" "}
                  <strong>{member.name}</strong>
                  {member.title && member.title !== member.role && (
                    <span className="tpb-footer-board-meta"> — {member.title}</span>
                  )}
                  {member.extra && (
                    <span className="tpb-footer-board-meta"> ({member.extra})</span>
                  )}
                </p>
                {member.englishName && (
                  <p className="tpb-footer-board-meta" lang="en">
                    {member.englishRole}: {member.englishName}
                    {member.englishTitle && ` — ${member.englishTitle}`}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="tpb-footer-office tone-teal" aria-labelledby="footer-office-heading">
          <h2 id="footer-office-heading" className="tpb-footer-heading">কার্যালয়ের ঠিকানা</h2>
          <address className="tpb-footer-contact">
            <p>{OFFICE_ADDRESS}</p>
            <a href="mailto:news@thepoliticalbrief.com" className="tpb-footer-email">
              <Mail size={16} aria-hidden="true" />
              <span>news@thepoliticalbrief.com</span>
            </a>
          </address>
        </section>
      </div>

      <div className="tpb-footer-bottom">
        <div className="site-width tpb-footer-bottom-inner">
          <nav className="tpb-footer-links" aria-label="গুরুত্বপূর্ণ লিংক">
            <Link href="/about">আমাদের সম্পর্কে</Link>
            <Link href="/privacy">গোপনীয়তা নীতি</Link>
            <Link href="/terms">শর্তাবলি</Link>
            <Link href="/contact">যোগাযোগ</Link>
            <Link href="/advertise">বিজ্ঞাপন</Link>
          </nav>
          <p>© ২০২৬ দ্য পলিটিক্যাল ব্রিফ (TPB NEWS)। সর্বস্বত্ব সংরক্ষিত।</p>
        </div>
      </div>
    </footer>
  );
}
