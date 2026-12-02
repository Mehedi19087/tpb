"use client";

import { useState } from "react";

export function Button({
  children,
  variant = "default",
  size = "default",
  className = "",
  disabled = false,
  type = "button",
  onClick,
  ...props
}) {
  const base =
    "inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E]/40 disabled:pointer-events-none disabled:opacity-50 cursor-pointer";

  const variants = {
    default: "bg-[#C8102E] text-white hover:bg-[#A00D24] shadow-sm",
    secondary: "bg-slate-100 text-[#111827] hover:bg-slate-200",
    outline: "border border-[#E2E8F0] bg-white text-[#1F2937] hover:bg-[#F8FAFC] shadow-sm",
    destructive: "bg-[#C8102E] text-white hover:bg-[#A00D24] shadow-sm",
    ghost: "text-[#1F2937] hover:bg-slate-100",
    link: "text-[#C8102E] underline-offset-4 hover:underline",
  };

  const sizes = {
    default: "h-9 px-4 py-2 text-sm rounded-md gap-2",
    sm: "h-8 px-3 text-xs rounded-md gap-1.5",
    lg: "h-10 px-6 text-base rounded-md gap-2.5",
    icon: "h-9 w-9 rounded-md",
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${base} ${variants[variant] || variants.default} ${sizes[size] || sizes.default} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function Input({ className = "", type = "text", ...props }) {
  return (
    <input
      type={type}
      className={`flex h-9 w-full rounded-md border border-[#E2E8F0] bg-white px-3 py-1 text-sm text-[#111827] shadow-sm transition-colors placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E]/30 focus-visible:border-[#C8102E] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    />
  );
}

export function Label({ children, className = "", htmlFor, ...props }) {
  return (
    <label
      htmlFor={htmlFor}
      className={`text-xs font-semibold uppercase tracking-wider text-slate-600 block mb-1 ${className}`}
      {...props}
    >
      {children}
    </label>
  );
}

export function Textarea({ className = "", rows = 3, ...props }) {
  return (
    <textarea
      rows={rows}
      className={`flex w-full rounded-md border border-[#E2E8F0] bg-white px-3 py-2 text-sm text-[#111827] shadow-sm transition-colors placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E]/30 focus-visible:border-[#C8102E] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    />
  );
}

export function Select({ value, onChange, options = [], className = "", id, ...props }) {
  return (
    <select
      id={id}
      value={value}
      onChange={(e) => onChange && onChange(e.target.value)}
      className={`flex h-9 w-full rounded-md border border-[#E2E8F0] bg-white px-3 py-1 text-sm text-[#111827] shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E]/30 focus-visible:border-[#C8102E] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}

export function Switch({ checked, onCheckedChange, id, disabled = false }) {
  return (
    <button
      type="button"
      role="switch"
      id={id}
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onCheckedChange && onCheckedChange(!checked)}
      className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E]/40 disabled:cursor-not-allowed disabled:opacity-50 ${
        checked ? "bg-[#C8102E]" : "bg-slate-200"
      }`}
    >
      <span
        className={`pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow-lg ring-0 transition-transform ${
          checked ? "translate-x-4.5" : "translate-x-0.5"
        }`}
      />
    </button>
  );
}

export function Badge({ children, variant = "default", className = "" }) {
  const variants = {
    default: "bg-[#111827] text-white border-[#111827]",
    secondary: "bg-slate-100 text-[#1F2937] border-[#E2E8F0]",
    success: "bg-emerald-100 text-emerald-800 border-emerald-200",
    warning: "bg-amber-100 text-amber-800 border-amber-200",
    destructive: "bg-[#C8102E]/10 text-[#C8102E] border-[#C8102E]/20",
    outline: "border border-[#E2E8F0] text-[#1F2937] bg-white",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors ${
        variants[variant] || variants.default
      } ${className}`}
    >
      {children}
    </span>
  );
}

export function Card({ children, className = "" }) {
  return (
    <div className={`rounded-lg border border-[#E2E8F0] bg-white shadow-sm ${className}`}>
      {children}
    </div>
  );
}

export function CardHeader({ children, className = "" }) {
  return <div className={`flex flex-col space-y-1.5 p-6 border-b border-[#E2E8F0] ${className}`}>{children}</div>;
}

export function CardTitle({ children, className = "" }) {
  return <h3 className={`font-semibold leading-none tracking-tight text-[#111827] text-base ${className}`}>{children}</h3>;
}

export function CardDescription({ children, className = "" }) {
  return <p className={`text-sm text-slate-500 ${className}`}>{children}</p>;
}

export function CardContent({ children, className = "" }) {
  return <div className={`p-6 ${className}`}>{children}</div>;
}

export function Dialog({ open, onOpenChange, title, description, children, footer }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/50 transition-opacity"
        onClick={() => onOpenChange && onOpenChange(false)}
      />
      <div className="relative z-50 w-full max-w-lg rounded-lg border border-[#E2E8F0] bg-white p-6 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="mb-4">
          {title && <h2 className="text-lg font-bold text-[#111827]">{title}</h2>}
          {description && <p className="text-sm text-slate-500 mt-1">{description}</p>}
        </div>
        <div className="my-3">{children}</div>
        {footer && <div className="mt-5 flex items-center justify-end gap-2 border-t border-[#E2E8F0] pt-4">{footer}</div>}
      </div>
    </div>
  );
}
