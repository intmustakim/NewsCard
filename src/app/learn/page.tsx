"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Keyboard,
  Layers,
  Link2,
  MousePointerClick,
  Palette,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useLanguage } from "@/components/LanguageProvider";

export default function LearnPage() {
  const { lang } = useLanguage();
  const bn = lang === "bn";

  const chapters = [
    {
      num: bn ? "০১" : "01",
      title: bn ? "নিউজ লিংক দিয়ে ৫ সেকেন্ডে কার্ড" : "Generate From Any URL in 5s",
      desc: bn
        ? "হোম পেজের লিংক বক্সে বা এডিটরের উপরের বারে যেকোনো বাংলা বা ইংরেজি নিউজের URL পেস্ট করে 'আনুন' বা 'কার্ড বানান' চাপুন।"
        : "Paste any Bengali or English news article URL in the home search bar or Studio top bar and click Generate.",
    },
    {
      num: bn ? "০২" : "02",
      title: bn ? "শব্দে বা সিলেকশনে হাইলাইট" : "Highlight Words or Phrases",
      desc: bn
        ? "শিরোনামের যেকোনো শব্দে ক্লিক করে অথবা 'সিলেকশন' মোডে নির্দিষ্ট অংশ বেছে নিয়ে হাইলাইট রঙে রঙিন করুন।"
        : "Click individual headline words or switch to Selection mode to highlight any custom phrase.",
    },
    {
      num: bn ? "০৩" : "03",
      title: bn ? "স্টাইল, ফন্ট, সাইজ ও কালার" : "Style, Fonts, Size & Colors",
      desc: bn
        ? "লাইন মোড, ২৮+ বাংলা ও কাস্টম ফন্ট, সাইজ, লাইন স্পেসিং, ৯-দিক পজিশন, শ্যাডো ও রং ঠিক করুন।"
        : "Customize line count, 28+ built-in fonts or custom TTF/OTF upload, spacing, alignment, shadow, and colors.",
    },
    {
      num: bn ? "০৪" : "04",
      title: bn ? "ফুল-এক্সপ্যান্ড ছবি, কর্নার পুল ও আনডু" : "Edge-Pull Photos, Pan & Undo",
      desc: bn
        ? "ছবি আপলোড বা Ctrl+V দিয়ে পেস্ট করে যেকোনো পাশের পুল-হ্যান্ডেল টেনে বড় করুন বা অটো-কভারসহ প্যান করুন।"
        : "Upload or paste (Ctrl+V) any image, drag from any edge handle to zoom smoothly, or Ctrl+Z / Ctrl+Y anytime.",
    },
    {
      num: bn ? "০৫" : "05",
      title: bn ? "চ্যানেল লোগো ও ওয়াটারমার্ক" : "Channel Wordmarks & Custom Logo",
      desc: bn
        ? "জনপ্রিয় নিউজ চ্যানেলের মাস্টহেড ছাড়াও নিজের লোগো আপলোড করে গোল/রাউন্ডেড/পিল শেপ ও ব্যাজ বসান।"
        : "Use authentic publisher wordmarks automatically or upload your own logo with circle, rounded, or pill badge shapes.",
    },
    {
      num: bn ? "০৬" : "06",
      title: bn ? "PNG ও JPG হাই-কোয়ালিটি ডাউনলোড" : "High-Resolution PNG & JPG Export",
      desc: bn
        ? "ফরম্যাট (PNG/JPG) ও কোয়ালিটি নির্ধারণ করে ২০০০×২০০০ px (এবং উক্তি কার্ড ১২০০×১৫০০ px) HD কার্ড ডাউনলোড করুন।"
        : "Export clean, sharp 2000×2000px square cards or 1200×1500px quote posters ready for social feeds.",
    },
  ];

  const tips = [
    {
      icon: MousePointerClick,
      tag: bn ? "Space + টানুন" : "Space + Drag",
      title: bn ? "স্পেস চেপে প্রিভিউ সরান" : "Pan Stage Anywhere",
      desc: bn
        ? "কীবোর্ডে Space চেপে ধরে বা 'সরান' বাটনে ক্লিক করে প্রিভিউ কার্ডটি ডানে-বামে সরাতে ও Ctrl+Scroll দিয়ে জুম করতে পারবেন।"
        : "Hold Space or toggle Pan mode to move around the studio stage and use Ctrl + Scroll to zoom smoothly.",
    },
    {
      icon: Keyboard,
      tag: "Ctrl + Z / Y / S",
      title: bn ? "কীবোর্ড শর্টকাট ও অ্যারো নাজ" : "Keyboard Shortcuts & Arrow Nudge",
      desc: bn
        ? "Undo-তে Ctrl+Z, Redo-তে Ctrl+Y / Ctrl+Shift+Z, সেভ করতে Ctrl+S এবং অ্যারো কী দিয়ে হেডলাইন সূক্ষ্মভাবে সরান।"
        : "Use Ctrl+Z (Undo), Ctrl+Y / Ctrl+Shift+Z (Redo), Ctrl+S (Save), and Arrow keys (Shift+Arrow 10px) to nudge headlines.",
    },
    {
      icon: Layers,
      tag: bn ? "লেয়ার + গ্রিড" : "Layers + Grid",
      title: bn ? "লেয়ার, ছবি ড্রপ ও গ্রিড গাইড" : "Layer Order & Rule-of-Thirds",
      desc: bn
        ? "লেয়ার মেনু থেকে সব এলিমেন্ট উপর-নিচ ও লক করুন এবং টুলবারের 'গ্রিড' চালু করে নিখুঁত অ্যালাইনমেন্ট চেক করুন।"
        : "Reorder, hide, or lock layers and toggle the non-exported Rule-of-Thirds Grid overlay for balanced layouts.",
    },
    {
      icon: ShieldCheck,
      tag: bn ? "৫০ প্রজেক্ট" : "50 Projects",
      title: bn ? "অফলাইনেও অটো-সেভ নিরাপদ" : "Automatic Browser Storage",
      desc: bn
        ? "আপনার তৈরি সর্বোচ্চ ৫০টি প্রজেক্ট ছবি ও লোগোসহ সরাসরি ব্রাউজারে সেভ থাকে — পেজ রিফ্রেশ হলেও কাজ হারাবে না।"
        : "Up to 50 projects with images and logos auto-save locally in your browser so you never lose your edits.",
    },
    {
      icon: Palette,
      tag: bn ? "পেন্সিল টুল" : "Pencil Tool",
      title: bn ? "কার্ডের যেকোনো জায়গায় লেখা যোগ" : "Place Text Anywhere",
      desc: bn
        ? "উপরের বার থেকে 'পেন্সিল' চালু করে কার্ডের যেকোনো স্থানে ক্লিক করলেই ফ্রি টেক্সট বসে যাবে।"
        : "Activate the Pencil tool in the canvas bar and click anywhere on the card to drop a draggable text callout.",
    },
    {
      icon: Smartphone,
      tag: bn ? "মোবাইল ও ডেস্কটপ" : "Mobile Ready",
      title: bn ? "যেকোনো ডিভাইসে স্মুথ এডিটিং" : "Responsive Across Devices",
      desc: bn
        ? "ফোন বা কম্পিউটার যেকোনো ডিভাইসে ট্যাপ বা ড্র্যাগ করে মুহূর্তেই কার্ড বানিয়ে গ্যালারিতে সেভ করুন।"
        : "Edit headlines, pan photos, switch languages or themes, and export full-HD graphics on mobile or desktop.",
    },
  ];

  const shortcuts = [
    { key: "Ctrl + Z", action: bn ? "আনডু (পিছনে)" : "Undo" },
    { key: "Ctrl + Y", action: bn ? "রিডু (সামনে)" : "Redo" },
    { key: "Ctrl + S", action: bn ? "সেভ প্রজেক্ট" : "Save Draft" },
    { key: "Ctrl + V", action: bn ? "ছবি পেস্ট" : "Paste Image" },
    { key: "Space + Drag", action: bn ? "ক্যানভাস প্যান" : "Pan Stage" },
    { key: "Arrow Keys", action: bn ? "সূক্ষ্ম নাজিং" : "Nudge Text" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#050507] text-[#09090B] dark:text-zinc-50">
      <SiteHeader />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-10 space-y-16">
        <div className="pb-8 border-b border-black/[0.06] dark:border-white/[0.08] space-y-4">
          <nav
            aria-label={bn ? "ব্রেডক্রাম্ব" : "Breadcrumb"}
            className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-2 font-medium"
          >
            <Link href="/" className="hover:text-[#09090B] dark:hover:text-white">
              {bn ? "হোম" : "Home"}
            </Link>
            <span>›</span>
            <span className="text-[#09090B] dark:text-white font-bold">
              {bn ? "শিখুন" : "Guide"}
            </span>
          </nav>

          <span className="inline-block px-3 py-1 rounded-full bg-zinc-100 dark:bg-white/[0.06] border border-black/[0.06] dark:border-white/[0.1] text-blue-600 dark:text-blue-400 text-[11px] font-bold uppercase tracking-widest">
            {bn ? "ব্যবহারবিধি ও টিউটোরিয়াল" : "USER GUIDE & WORKFLOW"}
          </span>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#09090B] dark:text-white leading-tight max-w-3xl">
            {bn
              ? "কয়েক মিনিটে শিখে নিন ফটো কার্ড বানানোর সম্পূর্ণ নিয়ম"
              : "Master the News Photocard Studio in Minutes"}
          </h1>

          <p className="text-zinc-500 dark:text-zinc-400 max-w-2xl text-base">
            {bn
              ? "নিউজ লিংক পেস্ট করা থেকে শুরু করে হাইলাইট, বাংলা ফন্ট, কাস্টম লোগো ও HD ডাউনলোড — ধাপে ধাপে সহজ গাইড।"
              : "From URL extraction and selective phrase highlights to edge-pull photo framing and HD export."}
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href="/templates"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#09090B] hover:bg-zinc-800 dark:bg-white dark:text-[#09090B] dark:hover:bg-zinc-200 text-white font-bold text-sm"
            >
              {bn ? "এখনই শুরু করুন" : "Browse Templates"}
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-black/[0.1] dark:border-white/[0.12] bg-white dark:bg-[#0D0D11] font-bold text-sm hover:border-black/40 dark:hover:border-white/40"
            >
              {bn ? "লিংক দিয়ে শুরু" : "Start From URL"}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {chapters.map((c) => (
            <div
              key={c.num}
              className="bg-[#FAFAFA] dark:bg-[#0D0D11] border border-black/[0.06] dark:border-white/[0.08] rounded-3xl p-6 space-y-3 hover:border-black/20 dark:hover:border-white/25 transition-colors"
            >
              <span className="inline-flex px-2.5 py-0.5 rounded-full bg-[#09090B] dark:bg-white text-white dark:text-[#09090B] font-bold text-xs">
                {c.num}
              </span>
              <h2 className="font-bold text-base text-[#09090B] dark:text-white">
                {c.title}
              </h2>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                {c.desc}
              </p>
            </div>
          ))}
        </section>

        <section className="rounded-3xl border border-black/[0.06] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0D0D11] p-6 sm:p-8">
          <div className="mb-5">
            <span className="text-[11px] font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              {bn ? "কুইক শর্টকাট" : "KEYBOARD CHEAT SHEET"}
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-[#09090B] dark:text-white mt-0.5">
              {bn ? "এডিটরের প্রয়োজনীয় শর্টকাটসমূহ" : "Essential Studio Shortcuts"}
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {shortcuts.map((s) => (
              <div
                key={s.key}
                className="bg-white dark:bg-[#050507] border border-black/[0.06] dark:border-white/[0.08] rounded-2xl p-3.5 text-center space-y-1.5"
              >
                <kbd className="inline-block px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-white/10 text-[11px] font-bold text-[#09090B] dark:text-white">
                  {s.key}
                </kbd>
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  {s.action}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-5">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#09090B] dark:text-white">
            {bn ? "দ্রুত কাজের দারুণ কিছু টিপস" : "Pro Studio Tips"}
          </h2>

          <div className="grid sm:grid-cols-2 gap-4">
            {tips.map((tip) => {
              const Icon = tip.icon;
              return (
                <div
                  key={tip.title}
                  className="bg-white dark:bg-[#0D0D11] border border-black/[0.06] dark:border-white/[0.08] rounded-2xl p-5 flex gap-4 hover:border-black/20 dark:hover:border-white/25 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-white/[0.06] text-[#09090B] dark:text-white flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                      {tip.tag}
                    </span>
                    <h3 className="font-bold text-base text-[#09090B] dark:text-white mt-0.5">
                      {tip.title}
                    </h3>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                      {tip.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-3xl bg-[#09090B] dark:bg-[#0D0D11] border border-white/[0.1] text-white p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-black">
              {bn
                ? "দেখা তো হলো — এবার প্রথম কার্ড বানিয়ে ফেলুন"
                : "Ready to Design Your First Card?"}
            </h2>
            <p className="text-sm text-zinc-400">
              {bn
                ? "যেকোনো টেমপ্লেট বেছে নিন অথবা হোম পেজে নিউজের লিংক পেস্ট করুন।"
                : "Pick a template or paste a news URL from the home page."}
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <Link
              href="/templates"
              className="px-5 py-2.5 rounded-full bg-white text-[#09090B] font-bold text-sm hover:bg-zinc-200 inline-flex items-center gap-1.5"
            >
              <Download className="w-4 h-4" />
              {bn ? "টেমপ্লেট দেখুন" : "Templates"}
            </Link>
            <Link
              href="/"
              className="px-5 py-2.5 rounded-full bg-white/10 border border-white/15 text-white font-bold text-sm hover:bg-white/20 inline-flex items-center gap-1.5"
            >
              <Link2 className="w-4 h-4" />
              {bn ? "লিংক দিন" : "Paste URL"}
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
