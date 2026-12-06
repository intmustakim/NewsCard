"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { useLanguage } from "@/components/LanguageProvider";

function BrandIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className="w-4 h-4"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="2.1"
      />
      <rect x="6.5" y="6.5" width="11" height="5.5" rx="1.5" fill="currentColor" />
      <path d="M6.5 16H13" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      <circle cx="16.5" cy="16" r="1.4" fill="#3B82F6" />
    </svg>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const { dark, toggleDark } = useTheme();
  const { lang, setLang } = useLanguage();
  const bn = lang === "bn";

  const navItems = [
    { href: "/", label: bn ? "হোম" : "Home" },
    { href: "/templates", label: bn ? "টেমপ্লেট" : "Templates" },
    { href: "/my-work", label: bn ? "আমার কাজ" : "My Work" },
    { href: "/learn", label: bn ? "শিখুন" : "Guide" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-black/[0.06] dark:border-white/[0.08] bg-white/80 dark:bg-[#050507]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Clean Brand Lockup */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <span className="w-8 h-8 rounded-lg bg-[#09090B] dark:bg-white text-white dark:text-[#09090B] flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
            <BrandIcon />
          </span>
          <span className="font-black text-base sm:text-[17px] tracking-tight text-[#09090B] dark:text-white">
            {bn ? "ফটোকার্ড" : "PhotoCard"}
            <span className="text-zinc-400 dark:text-zinc-500 font-bold ml-1">
              {bn ? "স্টুডিও" : "Studio"}
            </span>
          </span>
        </Link>

        {/* Minimal Floating Nav Links */}
        <nav
          aria-label={bn ? "প্রধান নেভিগেশন" : "Primary navigation"}
          className="hidden md:flex items-center gap-1"
        >
          {navItems.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-1.5 rounded-full text-[13px] font-bold transition-colors ${
                  active
                    ? "bg-zinc-100 dark:bg-white/10 text-[#09090B] dark:text-white"
                    : "text-zinc-500 hover:text-[#09090B] dark:text-zinc-400 dark:hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Compact Controls */}
        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label={bn ? "ভাষা পরিবর্তন" : "Switch language"}
            className="inline-flex items-center p-0.5 rounded-full border border-black/[0.08] dark:border-white/[0.1] bg-zinc-100/80 dark:bg-white/[0.05] text-xs font-bold"
          >
            <button
              type="button"
              onClick={() => setLang("bn")}
              className={`px-2.5 py-1 rounded-full cursor-pointer ${
                bn
                  ? "bg-white dark:bg-white/15 text-[#09090B] dark:text-white shadow-2xs"
                  : "text-zinc-500 hover:text-[#09090B] dark:hover:text-zinc-200"
              }`}
            >
              বাং
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-2.5 py-1 rounded-full cursor-pointer ${
                !bn
                  ? "bg-white dark:bg-white/15 text-[#09090B] dark:text-white shadow-2xs"
                  : "text-zinc-500 hover:text-[#09090B] dark:hover:text-zinc-200"
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={toggleDark}
            aria-label={
              dark
                ? bn
                  ? "লাইট মোড চালু করুন"
                  : "Enable light mode"
                : bn
                  ? "ডার্ক মোড চালু করুন"
                  : "Enable dark mode"
            }
            title={
              dark
                ? bn
                  ? "লাইট মোড"
                  : "Light Mode"
                : bn
                  ? "ডার্ক মোড"
                  : "Dark Mode"
            }
            className="w-8 h-8 rounded-full border border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-white/[0.05] flex items-center justify-center text-zinc-700 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-white/30 cursor-pointer"
          >
            {dark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>

          <Link
            href="/templates"
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#09090B] hover:bg-zinc-800 dark:bg-white dark:text-[#09090B] dark:hover:bg-zinc-200 text-white text-xs sm:text-[13px] font-bold shadow-xs"
          >
            <span>{bn ? "কার্ড তৈরি" : "Get Started"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Mobile Compact Nav */}
      <div className="md:hidden border-t border-black/[0.06] dark:border-white/[0.08] px-3 py-1.5 flex items-center justify-around text-xs font-bold">
        {navItems.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`px-3 py-1 rounded-full ${
                active
                  ? "bg-[#09090B] text-white dark:bg-white dark:text-[#09090B]"
                  : "text-zinc-500 dark:text-zinc-400"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </header>
  );
}
