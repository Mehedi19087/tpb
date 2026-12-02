"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ApiError } from "@/lib/api-client.js";
import { useAdminAuth } from "@/lib/admin-auth.js";
import { Button, Input, Label } from "@/components/admin/ui.jsx";

export default function AdminLoginPage() {
  const router = useRouter();
  const { login } = useAdminAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login(email.trim(), password);
      router.push("/admin/dashboard");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "লগইন ব্যর্থ হয়েছে");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen grid place-items-center bg-[#F8FAFC] px-4 font-sans text-[#111827]">
      <div className="w-full max-w-sm bg-white border border-[#E2E8F0] rounded-xl p-8 shadow-sm">
        <div className="text-center mb-6">
          <Link href="/" className="inline-flex flex-col items-center group">
            <img
              src="/images/tpb-logo.jpg"
              alt="দ্য পলিটিক্যাল ব্রিফ"
              className="w-14 h-14 rounded-lg object-cover border border-[#E2E8F0] shadow-xs mb-3"
            />
            <span className="font-serif text-2xl font-black tracking-tight text-[#111827] group-hover:text-[#C8102E] transition-colors">
              দ্য পলিটিক্যাল ব্রিফ
            </span>
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#C8102E] mt-1">
              TPB NEWS
            </span>
          </Link>
          <p className="mt-2 text-xs text-slate-500">শিরোনামের বাইরে বিশ্লেষণের গভীরে</p>
          <p className="mt-1 text-xs font-medium text-slate-600">সম্পাদনা ও অ্যাডমিন প্যানেল</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="email">ইমেইল</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="editor@example.com"
              required
              autoComplete="email"
            />
          </div>
          <div>
            <Label htmlFor="password">পাসওয়ার্ড</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              autoComplete="current-password"
            />
          </div>
          {error && <p className="text-sm text-[#C8102E] bg-red-50 p-2 rounded border border-red-200">{error}</p>}
          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? "প্রবেশ করা হচ্ছে…" : "প্রবেশ করুন"}
          </Button>
          <p className="text-sm text-center text-slate-500 pt-2">
            নতুন এখানে?{" "}
            <Link href="/admin/signup" className="text-[#C8102E] hover:text-[#A00D24] font-semibold underline">
              রেজিস্টার করুন
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
