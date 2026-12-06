"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Download,
  LayoutGrid,
  Link2,
  Loader2,
  Sparkles,
  Wand2,
  X,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CardCanvas, isKnownChannelPortal } from "@/components/CardCanvas";
import { useLanguage } from "@/components/LanguageProvider";
import { VERIFIED_NEWS_PHOTOS } from "@/data/previewSamples";
import {
  HERO_FEATURED_TEMPLATES,
  TEMPLATES,
  getTemplateById,
} from "@/data/templates";
import { fetchNewsFromUrl } from "@/lib/newsClient";
import {
  createPreviewProject,
  createProject,
  listProjects,
  saveProject,
} from "@/lib/storage";
import {
  DEFAULT_NEWS_PHOTO,
  timeAgoBn,
  toBanglaDigits,
} from "@/lib/utils";
import type { CardProject } from "@/types/photocard";

const HERO_CARD_COPIES: Array<Partial<CardProject>> = [
  {
    headline: "ডেঙ্গু কেড়ে নিলো আরও ৬ জনের প্রাণ",
    highlightedWords: [3, 4],
    portalName: "শ্যামল সিলেট",
    websiteUrl: "shyamalsylhet.net",
    imageSrc: VERIFIED_NEWS_PHOTOS.dhaka_city,
  },
  {
    headline: "উত্তরা-মতিঝিল মেট্রোরেলে নতুন রুট চালু, কমবে নগরীর যানজট",
    highlightedWords: [1, 2],
    portalName: "প্রথম আলো",
    websiteUrl: "prothomalo.com",
    imageSrc: VERIFIED_NEWS_PHOTOS.metro_rail,
  },
  {
    headline: "জরুরি সতর্কতা: বঙ্গোপসাগরে গভীর লঘুচাপ, বন্দরে সতর্ক সংকেত",
    highlightedWords: [0, 1],
    portalName: "সময় টিভি",
    websiteUrl: "somoynews.tv",
    imageSrc: VERIFIED_NEWS_PHOTOS.cyclone_sea,
  },
  {
    headline: "শ্রীমঙ্গল ও সিলেটের সবুজ চা-বাগানে পর্যটকদের উপচে পড়া ভিড়",
    highlightedWords: [2, 3],
    portalName: "ঢাকা পোস্ট",
    websiteUrl: "dhakapost.com",
    imageSrc: VERIFIED_NEWS_PHOTOS.tea_garden,
  },
  {
    headline: "জাতীয় সংসদের নতুন অধিবেশনে জনগুরুত্বপূর্ণ ডিজিটাল সেবা বিল উত্থাপন",
    highlightedWords: [0, 1],
    portalName: "দৈনিক ইত্তেফাক",
    websiteUrl: "ittefaq.com.bd",
    imageSrc: VERIFIED_NEWS_PHOTOS.parliament,
  },
  {
    headline: "এইমাত্র পাওয়া: পদ্মা সেতু দিয়ে একদিনে রেকর্ডসংখ্যক যানবাহন পারাপার",
    highlightedWords: [0, 2],
    portalName: "যমুনা টিভি",
    websiteUrl: "jamuna.tv",
    imageSrc: VERIFIED_NEWS_PHOTOS.padma_bridge,
  },
  {
    headline: "সফল প্রতিষ্ঠান গড়তে হলে ছোট শুরু করে বড় স্বপ্ন ও ধৈর্য ধরে এগোতে হয়",
    highlightedWords: [4, 5],
    portalName: "দ্য ডেইলি স্টার",
    websiteUrl: "thedailystar.net",
    imageSrc: VERIFIED_NEWS_PHOTOS.speaker,
    quoteSpeaker: "অধ্যাপক ড. মুহাম্মদ ইউনূস",
    quoteRole: "প্রধান উপদেষ্টা ও নোবেল বিজয়ী",
  },
  {
    headline: "ভাইরাল হওয়া পুরোনো সংবাদপত্রের ছবিটি ভুয়া, যাচাইয়ে সত্য প্রমাণিত",
    highlightedWords: [4, 5],
    portalName: "BBC News বাংলা",
    websiteUrl: "bbc.com",
    imageSrc: VERIFIED_NEWS_PHOTOS.press_news,
  },
  {
    headline: "মিরপুরে রুদ্ধশ্বাস শেষ ওভারে জয় বাংলাদেশের, উল্লাসে মাতোয়ারা গ্যালারি",
    highlightedWords: [2, 3],
    portalName: "চ্যানেল আই",
    websiteUrl: "channelionline.com",
    imageSrc: VERIFIED_NEWS_PHOTOS.cricket,
  },
  {
    headline: "প্রবাসী আয়ে নতুন রেকর্ড: এক মাসেই দেশে এসেছে ৩ বিলিয়ন ডলার",
    highlightedWords: [2, 6],
    portalName: "কালের কণ্ঠ",
    websiteUrl: "kalerkantho.com",
    imageSrc: VERIFIED_NEWS_PHOTOS.economy,
  },
];

const CURATED_HOME_IDS = [
  "dc-birthday-1",
  "dc-contributor-1",
  "dc-speaker-1",
  "dc-offer-1",
  "dc-tribute-1",
  "dc-quiz-poll-1",
  "psd-green",
  "brk-crimson-live",
];

const QUICK_CATEGORIES = [
  { key: "জন্মদিন", en: "Birthday" },
  { key: "কন্ট্রিবিউটর ও টিম", en: "Contributor & Team" },
  { key: "অতিথি ও স্পিকার", en: "Speakers" },
  { key: "শোক ও শ্রদ্ধাঞ্জলি", en: "Tribute" },
  { key: "অভিনন্দন ও সাফল্য", en: "Congrats" },
  { key: "জরুরি রক্তদান", en: "Blood Donate" },
  { key: "অফার ও ডিসকাউন্ট", en: "Offers" },
  { key: "ব্রেকিং নিউজ", en: "Breaking News" },
  { key: "কুইজ ও পোল", en: "Quiz & Poll" },
  { key: "ঈদ, জুমা ও দোয়া", en: "Islamic" },
];

export default function HomePage() {
  const router = useRouter();
  const { lang } = useLanguage();
  const bn = lang === "bn";

  const [newsUrl, setNewsUrl] = useState("");
  const [loadingUrl, setLoadingUrl] = useState(false);
  const [urlError, setUrlError] = useState("");
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [recentProjects, setRecentProjects] = useState<CardProject[]>([]);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setRecentProjects(listProjects().slice(0, 4));
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const totalHero = HERO_FEATURED_TEMPLATES.length;
  const prevIdx = (carouselIdx - 1 + totalHero) % totalHero;
  const nextIdx = (carouselIdx + 1) % totalHero;

  const activeTemplate = HERO_FEATURED_TEMPLATES[carouselIdx];
  const nextTemplate = HERO_FEATURED_TEMPLATES[nextIdx];

  const activeProject = useMemo(
    () =>
      createPreviewProject(
        activeTemplate.id,
        HERO_CARD_COPIES[carouselIdx] ?? undefined,
      ),
    [activeTemplate.id, carouselIdx],
  );

  const nextProject = useMemo(
    () =>
      createPreviewProject(
        nextTemplate.id,
        HERO_CARD_COPIES[nextIdx] ?? undefined,
      ),
    [nextTemplate.id, nextIdx],
  );

  const curatedTemplates = useMemo(
    () => CURATED_HOME_IDS.map((id) => getTemplateById(id)),
    [],
  );

  const handleGenerateFromUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newsUrl.trim();
    if (!trimmed) {
      setUrlError(
        bn
          ? "অনুগ্রহ করে একটি নিউজ ওয়েবসাইটের লিংক পেস্ট করুন।"
          : "Please paste a valid news article link.",
      );
      return;
    }

    setLoadingUrl(true);
    setUrlError("");
    try {
      const fetched = await fetchNewsFromUrl(trimmed);
      const fetchedPortal = fetched.siteName || fetched.domain || "নিউজ স্টুডিও";
      const fetchedDomain = fetched.domain || "newsportal.com";
      const useFetchedLogo =
        fetched.logoDataUrl &&
        !isKnownChannelPortal(fetchedPortal, fetchedDomain);
      const project = createProject(activeTemplate.id, {
        sourceUrl: fetched.url,
        headline: fetched.title || "শিরোনাম পাওয়া যায়নি — এখানে লিখুন",
        highlightedWords: [2, 3],
        imageSrc: fetched.imageDataUrl || undefined,
        websiteUrl: fetchedDomain,
        portalName: fetchedPortal,
        logoSrc: useFetchedLogo ? fetched.logoDataUrl : "",
        dateText: fetched.publishedDateBn,
        categoryBadge: fetched.section || activeTemplate.defaultBadge,
      });
      saveProject(project);
      router.push(`/editor/${activeTemplate.id}/${project.id}`);
    } catch (err) {
      setUrlError(
        err instanceof Error
          ? err.message
          : bn
            ? "নিউজ লিংক থেকে তথ্য আনা যায়নি।"
            : "Could not fetch article details from this URL.",
      );
    } finally {
      setLoadingUrl(false);
    }
  };

  const handleEditTemplate = (templateId: string) => {
    const project = createProject(templateId);
    saveProject(project);
    router.push(`/editor/${templateId}/${project.id}`);
  };

  const countLabel = bn ? toBanglaDigits(TEMPLATES.length) : String(TEMPLATES.length);

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#050507] text-[#09090B] dark:text-zinc-50">
      <SiteHeader />

      <main className="flex-1">
        {/* Compact Split Architectural Bento Hero (Fits cleanly above fold) */}
        <section className="hero-aurora border-b border-black/[0.06] dark:border-white/[0.08] py-10 sm:py-14 lg:py-16 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Architectural Column (Col 1–7) */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-8">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 dark:bg-white/[0.06] border border-black/[0.06] dark:border-white/[0.1] text-xs font-bold text-zinc-700 dark:text-zinc-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  <span>
                    {bn
                      ? `${countLabel}+ টেমপ্লেট · অটো নিউজ কার্ড`
                      : `${countLabel}+ Templates · Instant News Card Studio`}
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-black tracking-[-0.035em] leading-[1.06] text-[#09090B] dark:text-white">
                  {bn ? (
                    <>
                      যেকোনো নিউজ লিংক, <br className="hidden sm:block" />
                      <span className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
                        ৫ সেকেন্ডে
                      </span>{" "}
                      ফটো কার্ড
                    </>
                  ) : (
                    <>
                      Any News Link to <br className="hidden sm:block" />
                      <span className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
                        Bold Card
                      </span>{" "}
                      in 5s
                    </>
                  )}
                </h1>

                <p className="text-base sm:text-lg text-zinc-500 dark:text-zinc-400 max-w-xl leading-relaxed font-medium">
                  {bn
                    ? "নিউজ পোর্টালের লিংক দিন — শিরোনাম, ছবি ও চ্যানেল লোগো বসে তৈরি কার্ড এডিট করে ঝকঝকে HD ডাউনলোড নিন।"
                    : "Paste an article link — headline, photo, and channel brand auto-fill into a crisp editable graphic ready for HD export."}
                </p>

                {/* Sleek Pill URL Generator Bar */}
                <div className="space-y-3 max-w-2xl">
                  <form
                    onSubmit={handleGenerateFromUrl}
                    className="bg-zinc-50 dark:bg-[#0D0D11] p-1.5 pl-4 rounded-2xl border border-black/[0.1] dark:border-white/[0.12] shadow-lg shadow-black/[0.03] dark:shadow-none flex flex-col sm:flex-row items-stretch sm:items-center gap-2 focus-within:border-[#09090B] dark:focus-within:border-white/40 focus-within:bg-white dark:focus-within:bg-[#111116]"
                  >
                    <div className="flex-1 flex items-center gap-2.5 min-w-0">
                      <Link2 className="w-4 h-4 text-zinc-400 shrink-0" />
                      <input
                        id="hero-news-url"
                        name="newsUrl"
                        type="url"
                        value={newsUrl}
                        onChange={(e) => {
                          setNewsUrl(e.target.value);
                          if (urlError) setUrlError("");
                        }}
                        placeholder={
                          bn
                            ? "এখানে নিউজের লিংক পেস্ট করুন... (https://www.bbc.com/bengali/...)"
                            : "Paste any news URL here... (https://www.bbc.com/bengali/...)"
                        }
                        aria-label={bn ? "নিউজের লিংক" : "News article URL"}
                        className="w-full py-2.5 bg-transparent text-sm text-[#09090B] dark:text-white placeholder:text-zinc-400 focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={loadingUrl}
                      className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#09090B] hover:bg-zinc-800 dark:bg-white dark:text-[#09090B] dark:hover:bg-zinc-200 disabled:opacity-70 text-white font-bold text-sm shrink-0 cursor-pointer transition-colors"
                    >
                      {loadingUrl ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          {bn ? "আনা হচ্ছে..." : "Fetching..."}
                        </>
                      ) : (
                        <>
                          <Wand2 className="w-4 h-4" />
                          {bn ? "কার্ড বানান" : "Generate"}
                        </>
                      )}
                    </button>
                  </form>

                  {urlError && (
                    <div className="text-sm text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 rounded-xl px-4 py-2 flex items-center justify-between gap-3">
                      <span>{urlError}</span>
                      <button
                        type="button"
                        onClick={() => setUrlError("")}
                        aria-label="Close error"
                        className="p-0.5 hover:opacity-75 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  {/* Quick Sample Portals */}
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="text-zinc-400 font-semibold">
                      {bn ? "দ্রুত পরীক্ষা:" : "Try sample:"}
                    </span>
                    {[
                      {
                        label: bn ? "বিবিসি বাংলা" : "BBC Bangla",
                        url: "https://www.bbc.com/bengali",
                      },
                      {
                        label: bn ? "প্রথম আলো" : "Prothom Alo",
                        url: "https://www.prothomalo.com",
                      },
                      {
                        label: bn ? "দ্য ডেইলি স্টার" : "The Daily Star",
                        url: "https://www.thedailystar.net",
                      },
                    ].map((sample) => (
                      <button
                        key={sample.url}
                        type="button"
                        onClick={() => {
                          setNewsUrl(sample.url);
                          if (urlError) setUrlError("");
                        }}
                        className="px-3 py-1 rounded-full bg-zinc-100/90 dark:bg-white/[0.06] border border-black/[0.06] dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-white/30 font-semibold cursor-pointer"
                      >
                        {sample.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Clean Bottom 3-Metric Bento Strip */}
              <div className="grid grid-cols-3 gap-3 pt-2">
                {[
                  {
                    value: `${countLabel}+`,
                    label: bn ? "ইউনিক ডিজাইন" : "Unique Designs",
                  },
                  {
                    value: "2000px",
                    label: bn ? "সুপার HD এক্সপোর্ট" : "Crisp HD Export",
                  },
                  {
                    value: bn ? "২৮+" : "28+",
                    label: bn ? "বাংলা ও কাস্টম ফন্ট" : "Fonts Included",
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl bg-zinc-50/90 dark:bg-[#0D0D11] border border-black/[0.06] dark:border-white/[0.08] p-4"
                  >
                    <div className="text-xl sm:text-2xl font-black tracking-tight text-[#09090B] dark:text-white">
                      {stat.value}
                    </div>
                    <div className="text-[11px] sm:text-xs font-medium text-zinc-500 dark:text-zinc-400 mt-0.5">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Interactive Studio App Window (Col 8–12) */}
            <div className="lg:col-span-5 flex flex-col rounded-3xl bg-zinc-50/90 dark:bg-[#0D0D11] border border-black/[0.08] dark:border-white/[0.1] shadow-2xl shadow-black/[0.06] dark:shadow-black/60 overflow-hidden">
              {/* Minimal Window Top Bar */}
              <div className="px-4 py-3 border-b border-black/[0.06] dark:border-white/[0.08] bg-white/80 dark:bg-white/[0.02] flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="px-2 py-0.5 rounded-full bg-[#09090B] dark:bg-white text-white dark:text-[#09090B] text-[10px] font-bold shrink-0">
                    {bn
                      ? `${toBanglaDigits(carouselIdx + 1)}/${toBanglaDigits(totalHero)}`
                      : `${carouselIdx + 1}/${totalHero}`}
                  </span>
                  <span className="text-xs font-bold text-[#09090B] dark:text-white truncate">
                    {activeTemplate.name}
                  </span>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    aria-label={bn ? "আগের কার্ড" : "Previous card"}
                    onClick={() => setCarouselIdx(prevIdx)}
                    className="w-7 h-7 rounded-full hover:bg-zinc-100 dark:hover:bg-white/10 flex items-center justify-center cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label={bn ? "পরের কার্ড" : "Next card"}
                    onClick={() => setCarouselIdx(nextIdx)}
                    className="w-7 h-7 rounded-full hover:bg-zinc-100 dark:hover:bg-white/10 flex items-center justify-center cursor-pointer"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Studio Stage */}
              <div className="flex-1 p-5 flex items-center justify-center">
                <div className="relative group rounded-2xl overflow-hidden shadow-xl">
                  <CardCanvas
                    project={activeProject}
                    displayWidth={activeTemplate.isQuote ? 276 : 344}
                  />
                  <button
                    type="button"
                    onClick={() => handleEditTemplate(activeTemplate.id)}
                    className="opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity absolute inset-0 bg-black/55 backdrop-blur-[2px] flex items-center justify-center cursor-pointer"
                  >
                    <span className="px-5 py-2.5 rounded-full bg-white text-[#09090B] font-bold text-xs sm:text-sm shadow-xl inline-flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-blue-600" />
                      {bn ? "এই কার্ড এডিট করুন" : "Edit This Card"}
                    </span>
                  </button>
                </div>
              </div>

              {/* Integrated Next-Card Preview Dock */}
              <div className="px-4 py-3 border-t border-black/[0.06] dark:border-white/[0.08] bg-white/80 dark:bg-white/[0.02] flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setCarouselIdx(nextIdx)}
                  className="flex items-center gap-2.5 min-w-0 text-left group cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-lg overflow-hidden border border-black/[0.08] dark:border-white/[0.1] shrink-0 bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center">
                    <CardCanvas
                      project={nextProject}
                      displayWidth={nextTemplate.isQuote ? 28 : 36}
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                      {bn ? "পরবর্তী প্রিভিউ →" : "Next Up →"}
                    </div>
                    <div className="text-xs font-bold text-[#09090B] dark:text-white truncate group-hover:text-blue-600 dark:group-hover:text-blue-400">
                      {nextTemplate.name}
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleEditTemplate(activeTemplate.id)}
                  className="px-3.5 py-1.5 rounded-full bg-[#09090B] hover:bg-zinc-800 dark:bg-white dark:text-[#09090B] dark:hover:bg-zinc-200 text-white text-xs font-bold shrink-0 cursor-pointer"
                >
                  {bn ? "এডিট করুন" : "Edit"}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Clean Category Quick-Access Bar */}
        <section className="border-b border-black/[0.06] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#08080B]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-2 overflow-x-auto">
            <span className="text-xs font-bold text-zinc-400 shrink-0 mr-1">
              {bn ? "জনপ্রিয় ক্যাটাগরি:" : "Categories:"}
            </span>
            {QUICK_CATEGORIES.map((cat) => (
              <Link
                key={cat.key}
                href={`/templates?cat=${encodeURIComponent(cat.key)}`}
                className="px-3.5 py-1.5 rounded-full bg-white dark:bg-[#0D0D11] border border-black/[0.07] dark:border-white/[0.08] text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:border-black/30 dark:hover:border-white/30 whitespace-nowrap"
              >
                {bn ? cat.key : cat.en}
              </Link>
            ))}
          </div>
        </section>

        {/* Recent Work (if saved) */}
        {recentProjects.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-14">
            <div className="flex items-end justify-between gap-4 mb-5">
              <div>
                <h2 className="text-xl sm:text-2xl font-black tracking-tight text-[#09090B] dark:text-white">
                  {bn ? "সাম্প্রতিক কাজ" : "Recent Drafts"}
                </h2>
              </div>
              <Link
                href="/my-work"
                className="text-xs sm:text-sm font-bold text-zinc-500 hover:text-[#09090B] dark:hover:text-white inline-flex items-center gap-1"
              >
                {bn ? "সব দেখুন" : "View all"}
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {recentProjects.map((proj) => (
                <Link
                  key={proj.id}
                  href={`/editor/${proj.templateId}/${proj.id}`}
                  className="group bg-white dark:bg-[#0D0D11] border border-black/[0.07] dark:border-white/[0.08] rounded-2xl p-3 flex items-center gap-3 hover:border-black/30 dark:hover:border-white/30 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-800 shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={proj.imageSrc || DEFAULT_NEWS_PHOTO}
                      alt={proj.headline}
                      onError={(e) => {
                        const img = e.currentTarget;
                        if (img.dataset.fallback) return;
                        img.dataset.fallback = "1";
                        img.src = DEFAULT_NEWS_PHOTO;
                      }}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-bold text-sm text-[#09090B] dark:text-white truncate">
                      {proj.headline}
                    </div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                      {timeAgoBn(proj.updatedAt)}
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-[#09090B] dark:group-hover:text-white shrink-0" />
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Curated Templates Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                {bn ? "বাছাইকৃত কালেকশন" : "CURATED TEMPLATES"}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#09090B] dark:text-white mt-0.5">
                {bn ? "জনপ্রিয় টেমপ্লেট" : "Popular Templates"}
              </h2>
            </div>
            <Link
              href="/templates"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-black/[0.1] dark:border-white/[0.12] bg-white dark:bg-[#0D0D11] text-xs sm:text-sm font-bold hover:border-black/35 dark:hover:border-white/35"
            >
              {bn ? `সব ${countLabel}+ টেমপ্লেট` : `All ${countLabel}+ Templates`}
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {curatedTemplates.map((tpl) => {
              const sampleProj = createPreviewProject(tpl.id);
              return (
                <div
                  key={tpl.id}
                  className="group bg-white dark:bg-[#0D0D11] border border-black/[0.07] dark:border-white/[0.08] rounded-2xl overflow-hidden hover:border-black/30 dark:hover:border-white/30 transition-colors flex flex-col"
                >
                  <div className="relative bg-zinc-100/80 dark:bg-[#08080B] flex items-center justify-center p-3 overflow-hidden aspect-square">
                    <CardCanvas
                      project={sampleProj}
                      displayWidth={tpl.isQuote ? 204 : 252}
                    />
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute inset-0 bg-black/55 backdrop-blur-[2px] flex items-center justify-center">
                      <button
                        type="button"
                        onClick={() => handleEditTemplate(tpl.id)}
                        className="px-4 py-2 rounded-full bg-white text-[#09090B] font-bold text-xs shadow-lg cursor-pointer hover:bg-zinc-100 inline-flex items-center gap-1.5"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                        {bn ? "এডিট করুন" : "Edit Card"}
                      </button>
                    </div>
                  </div>
                  <div className="p-4 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="font-bold text-sm text-[#09090B] dark:text-white truncate">
                        {tpl.name}
                      </h3>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                        {tpl.category}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleEditTemplate(tpl.id)}
                      className="w-8 h-8 rounded-full border border-black/[0.08] dark:border-white/[0.1] flex items-center justify-center text-zinc-600 dark:text-zinc-300 group-hover:bg-[#09090B] group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-[#09090B] shrink-0 cursor-pointer transition-colors"
                      aria-label={bn ? `${tpl.name} এডিট করুন` : `Edit ${tpl.name}`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Minimal 3-Pillar Studio Highlights (No bloat) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                icon: Link2,
                title: bn ? "অটো নিউজ এক্সট্র্যাক্টর" : "Auto Article Extraction",
                desc: bn
                  ? "লিংক দিলেই শিরোনাম, ছবি, তারিখ ও চ্যানেলের লোগো অটো বসে যায়।"
                  : "Extract headline, photography, publish date & publisher brand in one click.",
              },
              {
                icon: LayoutGrid,
                title: bn ? "ফ্রিফর্ম ক্যানভাস ও কর্নার পুল" : "Edge-Pull Canvas Studio",
                desc: bn
                  ? "২৮+ বাংলা ফন্ট, শব্দ হাইলাইট, লেয়ার কন্ট্রোল ও Ctrl+V দিয়ে ছবি পেস্ট।"
                  : "Custom Bengali fonts, word highlights, layer order & smooth photo pan/resize.",
              },
              {
                icon: Download,
                title: bn ? "২০০০×২০০০ HD এক্সপোর্ট" : "Print-Sharp HD Export",
                desc: bn
                  ? "কোনো ওয়াটারমার্ক ছাড়াই ফ্রি PNG/JPG ডাউনলোড — সরাসরি শেয়ারের জন্য প্রস্তুত।"
                  : "Download 2000×2000px PNG or JPG with zero watermarks and zero sign-up.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[#FAFAFA] dark:bg-[#0D0D11] border border-black/[0.06] dark:border-white/[0.08] rounded-2xl p-6 space-y-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#09090B] dark:bg-white text-white dark:text-[#09090B] flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-bold text-base text-[#09090B] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Clean High-Contrast Bottom CTA */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
          <div className="relative overflow-hidden rounded-3xl bg-[#09090B] dark:bg-[#0D0D11] border border-white/[0.1] text-white px-6 sm:px-12 py-12 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div
              aria-hidden
              className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-blue-500/20 blur-3xl pointer-events-none"
            />
            <div className="relative z-10">
              <span className="text-[11px] font-bold uppercase tracking-widest text-blue-400">
                {bn ? "১০০% ফ্রি স্টুডিও" : "FREE FOREVER"}
              </span>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight mt-1">
                {bn
                  ? "আজকের প্রথম কার্ডটা বানিয়ে ফেলুন"
                  : "Create Your Next News Card Now"}
              </h2>
              <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-xl">
                {bn
                  ? "কোনো লগইন ছাড়াই ব্রাউজার থেকে আনলিমিটেড প্রফেশনাল বাংলা ও ইংরেজি নিউজ ফটোকার্ড তৈরি করুন।"
                  : "Design and download broadcast-grade HD graphics directly in your browser."}
              </p>
            </div>
            <Link
              href="/templates"
              className="relative z-10 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#09090B] font-bold text-sm sm:text-base hover:bg-zinc-200 shrink-0"
            >
              <span>{bn ? "সব টেমপ্লেট দেখুন" : "Browse Templates"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
