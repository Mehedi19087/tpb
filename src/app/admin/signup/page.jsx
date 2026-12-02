"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authApi, ApiError } from "@/lib/api-client.js";
import { Button, Input, Label } from "@/components/admin/ui.jsx";

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setError(null);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 30_000);
    try {
      await authApi.signup(email.trim(), password, controller.signal);
      router.push(`/admin/verify-otp?email=${encodeURIComponent(email.trim())}`);
    } catch (err) {
      if (controller.signal.aborted) {
        setError("সার্ভার ৩০ সেকেন্ডের মধ্যে উত্তর দেয়নি। কিছুক্ষণ পর আবার চেষ্টা করুন।");
      } else {
        setError(
          err instanceof ApiError
            ? err.message
            : "সার্ভারের সঙ্গে সংযোগ করা যায়নি। ইন্টারনেট সংযোগ পরীক্ষা করুন।"
        );
      }
    } finally {
      window.clearTimeout(timeout);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid place-items-center bg-[#F8FAFC] p-4 font-sans text-[#111827]">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white rounded-xl border border-[#E2E8F0] p-8 shadow-sm space-y-5"
      >
        <div className="text-center mb-2">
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
          <p className="text-xs text-slate-500 mt-1.5">শিরোনামের বাইরে বিশ্লেষণের গভীরে</p>
          <h1 className="text-xl font-bold mt-4 text-[#111827]">অ্যাকাউন্ট তৈরি করুন</h1>
          <p className="text-sm text-slate-500 mt-1">
            সাইন আপের পর ইমেইলে একটি ওটিপি কোড পাঠানো হবে।
          </p>
        </div>
        {error && (
          <div className="text-sm text-[#C8102E] bg-red-50 border border-red-200 p-2.5 rounded">
            {error}
          </div>
        )}
        <div>
          <Label htmlFor="email">ইমেইল</Label>
          <Input
            id="email"
            type="email"
            required
            placeholder="reporter@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="password">পাসওয়ার্ড (ন্যূনতম ৮ অক্ষর)</Label>
          <Input
            id="password"
            type="password"
            required
            minLength={8}
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "প্রক্রিয়াকরণ হচ্ছে…" : "সাইন আপ করুন"}
        </Button>
        <p className="text-sm text-center text-slate-500 pt-2">
          ইতিমধ্যে অ্যাকাউন্ট আছে?{" "}
          <Link href="/admin/login" className="text-[#C8102E] hover:text-[#A00D24] font-semibold underline">
            লগইন করুন
          </Link>
        </p>
      </form>
    </div>
  );
}
