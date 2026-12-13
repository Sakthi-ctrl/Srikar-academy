import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({
  children,
  variant = "default",
  className,
}: {
  children: React.ReactNode;
  variant?: "default" | "crimson" | "gold" | "dark" | "outline";
  className?: string;
}) {
  const styles = {
    default: "bg-[#F5F5F5] text-[#292929] border border-[#E5E5E5]",
    crimson: "bg-[#B90012]/10 text-[#B90012] border border-[#B90012]/20",
    gold: "bg-[#F2B400]/15 text-[#111111] border border-[#F2B400]/40",
    dark: "bg-[#111111] text-white border border-[#111111]",
    outline: "bg-white text-[#292929] border border-[#E5E5E5]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-tight",
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

export function Input({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "flex h-11 w-full rounded-lg border border-[#E5E5E5] bg-white px-3.5 py-2 text-sm text-[#111111] placeholder:text-[#666666] transition-colors focus:border-[#B90012] focus:outline-none focus:ring-2 focus:ring-[#B90012]/15 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}

export function Select({
  className,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "flex h-11 w-full rounded-lg border border-[#E5E5E5] bg-white px-3.5 py-2 text-sm text-[#111111] transition-colors focus:border-[#B90012] focus:outline-none focus:ring-2 focus:ring-[#B90012]/15 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}

export function Textarea({
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "flex min-h-[104px] w-full rounded-lg border border-[#E5E5E5] bg-white px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#666666] transition-colors focus:border-[#B90012] focus:outline-none focus:ring-2 focus:ring-[#B90012]/15 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}
