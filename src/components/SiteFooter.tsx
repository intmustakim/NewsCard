"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { TEMPLATES } from "@/data/templates";
import { toBanglaDigits } from "@/lib/utils";

export function SiteFooter() {
  const { lang } = useLanguage();
  const bn = lang === "bn";
  const count = bn ? toBanglaDigits(TEMPLATES.length) : String(TEMPLATES.length);

  return (
    <footer className="border-t border-black/[0.06] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#050507]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-black/[0.06] dark:border-white/[0.08]">
          <div className="md:col-span-5 space-y-3">
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="font-black text-lg tracking-tight text-[#09090B] dark:text-white">
                {bn ? "ফটোকার্ড স্টুডিও" : "PhotoCard Studio"}
              </span>
            </Link>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-sm leading-relaxed">
              {bn
                ? "ডিজিটাল নিউজরুম ও সোশ্যাল মিডিয়ার জন্য মিনিমাল, দ্রুত ও প্রো-গ্রেড নিউজ ফটোকার্ড তৈরির আধুনিক মাধ্যম।"
                : "Minimal, lightning-fast workspace for digital newsrooms to craft studio-grade social photocards."}
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <div className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
              {bn ? "মেনু" : "Product"}
            </div>
            <ul className="space-y-2 text-sm font-semibold text-zinc-600 dark:text-zinc-300">
              <li>
                <Link href="/" className="hover:text-[#09090B] dark:hover:text-white">
                  {bn ? "হোম" : "Home"}
                </Link>
              </li>
              <li>
                <Link
                  href="/templates"
                  className="hover:text-[#09090B] dark:hover:text-white"
                >
                  {bn ? `সব টেমপ্লেট (${count}+)` : `Templates (${count}+)`}
                </Link>
              </li>
              <li>
                <Link
                  href="/my-work"
                  className="hover:text-[#09090B] dark:hover:text-white"
                >
                  {bn ? "আমার কাজ" : "My Work"}
                </Link>
              </li>
              <li>
                <Link
                  href="/learn"
                  className="hover:text-[#09090B] dark:hover:text-white"
                >
                  {bn ? "ব্যবহারবিধি" : "Guide"}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <div className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
              {bn ? "আউটপুট স্ট্যান্ডার্ড" : "Specifications"}
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                "2000×2000 PNG",
                "1200×1500 Quote",
                bn ? `${count}+ ডিজাইন` : `${count}+ Layouts`,
                bn ? "২৮+ ফন্ট" : "28+ Fonts",
              ].map((spec) => (
                <span
                  key={spec}
                  className="px-2.5 py-1 rounded-full bg-white dark:bg-white/[0.05] border border-black/[0.07] dark:border-white/[0.09] text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                >
                  {spec}
                </span>
              ))}
            </div>
            <Link
              href="/templates"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#09090B] dark:text-white hover:opacity-75 pt-1"
            >
              {bn ? "টেমপ্লেট লাইব্রেরি দেখুন" : "Explore template library"}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500 dark:text-zinc-500">
          <span>
            {bn
              ? "© ২০২৬ ফটোকার্ড স্টুডিও · বাংলা ডিজিটাল মিডিয়ার জন্য নির্মিত"
              : "© 2026 PhotoCard Studio · Craft-grade tools for digital publishing"}
          </span>
          <span className="font-medium">
            {bn ? "লগইন ছাড়াই সম্পূর্ণ ফ্রি HD এক্সপোর্ট" : "Free · Browser-Native · HD Export"}
          </span>
        </div>
      </div>
    </footer>
  );
}
