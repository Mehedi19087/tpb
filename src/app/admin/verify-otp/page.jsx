"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { authApi, ApiError } from "@/lib/api-client.js";
import { useAdminAuth } from "@/lib/admin-auth.js";
import { Button, Input, Label } from "@/components/admin/ui.jsx";

function VerifyOtpContent() {
  const router = useRouter();
  const { setSession } = useAdminAuth();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState(searchParams.get("email") || "");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await authApi.verifyOtp(email.trim(), otp.trim());
      setSession(res.access, res.refresh, {
        id: res.user.id,
        email: res.user.email,
        role: res.user.role,
        first_name: res.user.first_name,
        last_name: res.user.last_name,
      });
      router.push("/admin/dashboard");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "OTP যাচাই ব্যর্থ হয়েছে");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid place-items-center bg-[#F8FAFC] p-4 font-sans text-[#111827]">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white rounded-xl border border-[#E2E8F0] p-8 shadow-sm space-y-5"
      >
        <div className="text-center">
          <Link href="/" className="inline-flex flex-col items-center group mb-3">
            <img
              src="/images/tpb-logo.jpg"
              alt="দ্য পলিটিক্যাল ব্রিফ"
              className="w-12 h-12 rounded-lg object-cover border border-[#E2E8F0] shadow-xs mb-2"
            />
            <span className="font-serif text-xl font-black tracking-tight text-[#111827] group-hover:text-[#C8102E] transition-colors">
              দ্য পলিটিক্যাল ব্রিফ
            </span>
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#C8102E] mt-0.5">
              TPB NEWS
            </span>
          </Link>
          <h1 className="text-2xl font-bold text-[#111827]">OTP যাচাই করুন</h1>
          <p className="text-sm text-slate-500 mt-1">
            আপনার ইমেইলে পাঠানো ৬ ডিজিটের কোডটি লিখুন।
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
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="otp">OTP কোড</Label>
          <Input
            id="otp"
            inputMode="numeric"
            pattern="[0-9]{6}"
            maxLength={6}
            required
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
            className="text-center text-2xl tracking-[0.5em] font-mono"
            placeholder="000000"
          />
        </div>
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "যাচাই করা হচ্ছে…" : "যাচাই করুন"}
        </Button>
        <p className="text-sm text-center text-slate-500 pt-2">
          কোড পাননি?{" "}
          <Link href="/admin/signup" className="text-[#C8102E] hover:text-[#A00D24] font-semibold underline">
            পুনরায় সাইন আপ করুন
          </Link>
        </p>
      </form>
    </div>
  );
}

export default function VerifyOtpPage() {
  return (
    <Suspense fallback={<div className="min-h-screen grid place-items-center bg-[#F8FAFC] text-sm text-slate-500">লোড হচ্ছে…</div>}>
      <VerifyOtpContent />
    </Suspense>
  );
}
