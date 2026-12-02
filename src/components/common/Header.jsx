"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Home,
  Menu,
  PlayCircle,
  Search,
  Shield,
  X,
} from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  TwitterIcon,
  YoutubeIcon,
} from "./SocialIcons";
import { useNews } from "@/components/news/NewsProvider";
import { Brand } from "./NewsElements";
import BreakingTicker from "./BreakingTicker";
import { navigationItems } from "@/lib/navigation";

const SPECIAL_DRAWER_LINKS = [
  { label: "আজকের সংবাদ", href: "/newstoday" },
  { label: "ফটো গ্যালারি", href: "/photostory" },
  { label: "ভিডিও", href: "/tube" },
  { label: "আর্কাইভ", href: "/archive-calendar" },
  { label: "প্রিন্ট সংস্করণ", href: "/print" },
  { label: "English", href: "/en" },
];

export default function Header({ english = false }) {
  const { categories = [], dateLabel, bengaliDateLabel } = useNews();
  const navItems = navigationItems(categories);
  const [drawerPath, setDrawerPath] = useState(null);
  const [searchPath, setSearchPath] = useState(null);
  const [query, setQuery] = useState("");
  const router = useRouter();
  const pathname = usePathname();
  const closeDrawerRef = useRef(null);
  const searchInputRef = useRef(null);

  const drawerOpen = drawerPath === pathname;
  const searchOpen = searchPath === pathname;
  const setDrawerOpen = (val) =>
    setDrawerPath((prev) => {
      const next = typeof val === "function" ? val(prev === pathname) : val;
      return next ? pathname : null;
    });
  const setSearchOpen = (val) =>
    setSearchPath((prev) => {
      const next = typeof val === "function" ? val(prev === pathname) : val;
      return next ? pathname : null;
    });

  const isNavItemActive = (item) =>
    pathname === item.href ||
    (item.href !== "/" && pathname?.startsWith(`${item.href}/`));

  useEffect(() => {
    if (!searchOpen) return;
    searchInputRef.current?.focus();
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSearchOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [searchOpen]);

  useEffect(() => {
    if (!drawerOpen) return;
    const previous = document.activeElement;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeDrawerRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previous?.focus?.();
    };
  }, [drawerOpen]);

  function handleSearchSubmit(e) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    setSearchOpen(false);
    setDrawerOpen(false);
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  }

  return (
    <>
      <header className="tpb-site-header">
        {/* Mobile Compact Masthead Bar */}
        <div className="tpb-mobile-bar">
          <div className="site-width tpb-mobile-bar-inner">
            <Brand
              english={english}
              imgClassName="h-[44px] w-auto object-contain"
            />
            <div className="tpb-mobile-actions">
              <Link href="/tube" className="tpb-mobile-video-pill">
                <span>Live TV</span>
                <PlayCircle size={14} className="shrink-0" />
              </Link>
              <button
                type="button"
                onClick={() => setSearchOpen((prev) => !prev)}
                className="tpb-icon-btn"
                aria-label="সংবাদ খুঁজুন"
                aria-expanded={searchOpen}
              >
                <Search size={18} />
              </button>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="tpb-icon-btn"
                aria-label="মেনু খুলুন"
              >
                <Menu size={21} />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop 3-Column Masthead (ajkerkhobor24bd exact pattern) */}
        <div className="tpb-masthead">
          <div className="site-width tpb-masthead-inner">
            {/* Left: Compact circular black social icons + Bangla date */}
            <div className="tpb-masthead-left">
              <div className="tpb-masthead-socials">
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="tpb-social-circle"
                  aria-label="Facebook"
                  title="Facebook"
                >
                  <FacebookIcon size={12} />
                </a>
                <a
                  href="https://www.youtube.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="tpb-social-circle"
                  aria-label="YouTube"
                  title="YouTube"
                >
                  <YoutubeIcon size={12} />
                </a>
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="tpb-social-circle"
                  aria-label="Instagram"
                  title="Instagram"
                >
                  <InstagramIcon size={12} />
                </a>
                <a
                  href="https://x.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="tpb-social-circle"
                  aria-label="X"
                  title="X"
                >
                  <TwitterIcon size={11} />
                </a>
              </div>
              <div className="tpb-masthead-dates">
                {dateLabel && (
                  <span className="tpb-date-gregorian">
                    {dateLabel}
                    {bengaliDateLabel ? ` | ${bengaliDateLabel}` : ""}
                  </span>
                )}
              </div>
            </div>

            {/* Center: Clean borderless TPB Masthead Wordmark */}
            <div className="tpb-masthead-center">
              <Brand
                english={english}
                imgClassName="h-[72px] md:h-[82px] w-auto object-contain"
              />
            </div>

            {/* Right: Clean outlined crimson Live TV button */}
            <div className="tpb-masthead-right">
              <Link href="/tube" className="tpb-video-cta">
                <span>Live TV</span>
                <PlayCircle size={15} className="shrink-0" />
              </Link>
            </div>
          </div>
        </div>

        {/* Sticky White Navigation Bar */}
        <nav className="tpb-nav-bar" aria-label="প্রধান নেভিগেশন">
          <div className="site-width tpb-nav-inner">
            {/* Left: Hamburger drawer trigger */}
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="tpb-nav-trigger"
              aria-label="সব বিভাগ ও মেনু খুলুন"
              title="সব বিভাগ"
            >
              <Menu size={21} />
            </button>

            {/* Center: Home icon + single horizontal scrollable category row */}
            <div className="tpb-nav-scroll">
              <Link
                href="/"
                className={`tpb-nav-home ${pathname === "/" ? "is-active" : ""}`}
                aria-label="প্রথম পাতা"
                title="প্রথম পাতা"
              >
                <Home size={18} className="shrink-0" />
              </Link>

              {navItems.map((item) => {
                const active = isNavItemActive(item);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`tpb-nav-link ${active ? "is-active" : ""}`}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            {/* Right: Inline Search toggle or inline Search form */}
            <div className="tpb-nav-search-wrap">
              {searchOpen ? (
                <form
                  onSubmit={handleSearchSubmit}
                  className="tpb-inline-search"
                  role="search"
                >
                  <input
                    ref={searchInputRef}
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="সংবাদ খুঁজুন..."
                    aria-label="সংবাদ খুঁজুন"
                  />
                  <button
                    type="submit"
                    className="tpb-inline-search-submit"
                    aria-label="খুঁজুন"
                  >
                    <Search size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    className="tpb-inline-search-close"
                    aria-label="সার্চ বন্ধ করুন"
                  >
                    <X size={16} />
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  className="tpb-nav-search-btn"
                  aria-label="সংবাদ খুঁজুন"
                  title="সংবাদ খুঁজুন"
                >
                  <Search size={18} />
                </button>
              )}
            </div>
          </div>

          {/* Mobile inline search dropdown when toggled */}
          {searchOpen && (
            <div className="tpb-mobile-search-bar">
              <div className="site-width">
                <form
                  onSubmit={handleSearchSubmit}
                  className="tpb-mobile-search-form"
                  role="search"
                >
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="শিরোনাম বা বিষয় লিখুন..."
                    aria-label="সংবাদ খুঁজুন"
                    autoFocus
                  />
                  <button type="submit">খুঁজুন</button>
                </form>
              </div>
            </div>
          )}
        </nav>

        {/* Slim Dismissible Breaking Ticker (only renders if breaking stories exist) */}
        <BreakingTicker />
      </header>

      {/* Slide-over Navigation Drawer */}
      {drawerOpen && (
        <div
          className="tpb-drawer-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <div
            className="tpb-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="দ্য পলিটিক্যাল ব্রিফ মেনু"
          >
            <div className="tpb-drawer-head">
              <div className="tpb-drawer-brand">
                <img
                  src="/images/tpb-logo.jpg"
                  alt="TPB NEWS"
                  className="h-9 w-auto object-contain rounded-[3px]"
                />
              </div>
              <button
                ref={closeDrawerRef}
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="tpb-drawer-close"
                aria-label="মেনু বন্ধ করুন"
              >
                <X size={20} />
              </button>
            </div>

            <div className="tpb-drawer-body">
              <form
                onSubmit={handleSearchSubmit}
                className="tpb-drawer-search"
                role="search"
              >
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="সংবাদ খুঁজুন..."
                  aria-label="সংবাদ খুঁজুন"
                />
                <button type="submit">খুঁজুন</button>
              </form>

              <p className="tpb-drawer-label">সংবাদ বিভাগ</p>
              <div className="tpb-drawer-grid">
                <Link
                  href="/"
                  onClick={() => setDrawerOpen(false)}
                  className={`tpb-drawer-link ${pathname === "/" ? "is-active" : ""}`}
                >
                  প্রথম পাতা
                </Link>
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className={`tpb-drawer-link ${isNavItemActive(item) ? "is-active" : ""}`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <p className="tpb-drawer-label mt-6">বিশেষ বিভাগ</p>
              <div className="tpb-drawer-grid">
                {SPECIAL_DRAWER_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className={`tpb-drawer-link ${pathname === item.href ? "is-active" : ""}`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="tpb-drawer-admin-wrap">
                <Link
                  href="/admin/login"
                  onClick={() => setDrawerOpen(false)}
                  className="tpb-drawer-admin-link"
                >
                  <Shield size={15} className="shrink-0" />
                  <span>অ্যাডমিন প্যানেল</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
