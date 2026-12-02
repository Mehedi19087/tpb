"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  FilePlus2,
  FileText,
  Clock,
  FolderTree,
  ShieldCheck,
  Megaphone,
  BarChart3,
  Users,
  LogOut,
  Menu,
  X,
  ExternalLink,
} from "lucide-react";
import { FacebookIcon } from "@/components/common/SocialIcons.jsx";
import { AdminAuthProvider, useAdminAuth } from "@/lib/admin-auth.js";
import { clearTokens, isOwnerRole } from "@/lib/api-client.js";

const BASE_NAV = [
  { href: "/admin/dashboard", label: "ওভারভিউ", icon: LayoutDashboard },
  { href: "/admin/articles", label: "সব পোস্ট", icon: FileText },
  { href: "/admin/articles/pending", label: "অনুমোদনের জন্য", icon: Clock },
  { href: "/admin/articles/new", label: "নতুন পোস্ট", icon: FilePlus2 },
  { href: "/admin/categories", label: "ক্যাটাগরি", icon: FolderTree },
  { href: "/admin/editorial-board", label: "সম্পাদনা পরিষদ", icon: ShieldCheck },
  { href: "/admin/facebook", label: "ফেসবুক ইন্টিগ্রেশন", icon: FacebookIcon },
  { href: "/admin/ads", label: "বিজ্ঞাপন", icon: Megaphone },
  { href: "/admin/analytics", label: "অ্যানালিটিক্স", icon: BarChart3 },
];

function getRoleLabel(role) {
  switch (String(role).toUpperCase()) {
    case "OWNER":
    case "ADMIN":
    case "SUPERADMIN":
      return "মালিক (Owner)";
    case "EIC":
      return "প্রধান সম্পাদক (EIC)";
    case "EDITOR":
      return "সম্পাদক (Editor)";
    case "REPORTER":
    case "JOURNALIST":
      return "রিপোর্টার (Reporter)";
    case "READER":
      return "পাঠক (Reader)";
    default:
      return role || "ব্যবহারকারী";
  }
}

function AdminShell({ children }) {
  const { user, loading, logout } = useAdminAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/admin/login");
    }
  }, [loading, user, router]);

  if (loading || !user) {
    return (
      <div className="min-h-screen grid place-items-center bg-[#F8FAFC] text-sm text-slate-500 font-sans">
        লোড হচ্ছে…
      </div>
    );
  }

  const handleLogout = async () => {
    await logout();
    clearTokens();
    router.push("/admin/login");
  };

  const navItems = [
    ...BASE_NAV,
    ...(isOwnerRole(user.role)
      ? [{ href: "/admin/users", label: "ব্যবহারকারী ও রোল", icon: Users }]
      : []),
  ];

  return (
    <div className="min-h-screen flex bg-[#F8FAFC] font-sans text-[#111827]">
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-[#E2E8F0] flex flex-col transition-transform duration-200 lg:static lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="px-4 py-4 border-b border-[#E2E8F0] flex items-center justify-between gap-2">
          <Link href="/admin/dashboard" className="flex items-center gap-2.5 group min-w-0">
            <img
              src="/images/tpb-logo.jpg"
              alt="দ্য পলিটিক্যাল ব্রিফ"
              className="w-9 h-9 rounded-md object-cover border border-[#E2E8F0] shadow-xs shrink-0"
            />
            <div className="min-w-0">
              <span className="font-serif font-bold text-sm block leading-tight text-[#111827] group-hover:text-[#C8102E] transition-colors truncate">
                দ্য পলিটিক্যাল ব্রিফ
              </span>
              <p className="text-[10px] font-semibold tracking-wider uppercase text-[#C8102E] mt-0.5 truncate">
                TPB NEWS • অ্যাডমিন
              </p>
            </div>
          </Link>
          <button
            type="button"
            className="lg:hidden p-1 text-slate-400 hover:text-[#111827]"
            onClick={() => setMobileOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map(({ href, label, icon: Icon }) => {
            const active =
              pathname === href || (href !== "/admin/dashboard" && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                  active
                    ? "bg-[#C8102E]/10 text-[#C8102E] font-semibold border border-[#C8102E]/20 shadow-xs"
                    : "text-[#1F2937] hover:bg-[#F8FAFC] hover:text-[#111827]"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-[#E2E8F0] bg-[#F8FAFC]">
          <div className="px-3 py-2 text-xs">
            <p className="font-medium truncate text-[#111827]">{user.email}</p>
            <p className="text-slate-500 mt-0.5">{getRoleLabel(user.role)}</p>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 text-xs text-[#1F2937] border border-[#E2E8F0] bg-white rounded hover:bg-slate-50 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              মূল সাইট
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 text-xs text-[#C8102E] border border-[#C8102E]/30 bg-white rounded hover:bg-[#C8102E]/5 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              লগআউট
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="lg:hidden bg-white border-b border-[#E2E8F0] px-4 py-3 flex items-center justify-between sticky top-0 z-30">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="p-1.5 rounded-md border border-[#E2E8F0] text-[#1F2937] hover:bg-[#F8FAFC]"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <img
              src="/images/tpb-logo.jpg"
              alt="TPB NEWS"
              className="w-6 h-6 rounded object-cover border border-[#E2E8F0]"
            />
            <span className="font-serif font-bold text-sm text-[#111827]">
              দ্য পলিটিক্যাল ব্রিফ <span className="text-[#C8102E]">অ্যাডমিন</span>
            </span>
          </div>
          <div className="w-8" />
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

export function AdminLayout({ children }) {
  return <AdminShell>{children}</AdminShell>;
}

export function PageHeader({ title, description, children }) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-[#E2E8F0] pb-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#111827]">{title}</h1>
        {description && <p className="text-sm text-slate-500 mt-1">{description}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-2.5">{children}</div>}
    </div>
  );
}
