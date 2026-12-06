"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Eye, Search, Sparkles, X } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CardCanvas } from "@/components/CardCanvas";
import { useLanguage } from "@/components/LanguageProvider";
import {
  DARK_COLLECTION_CATEGORIES,
  TEMPLATE_CATEGORIES,
  TEMPLATES,
} from "@/data/templates";
import { createPreviewProject, createProject, saveProject } from "@/lib/storage";
import { toBanglaDigits } from "@/lib/utils";
import type { TemplateSpec } from "@/types/photocard";

export default function TemplatesPage() {
  const router = useRouter();
  const { lang } = useLanguage();
  const bn = lang === "bn";
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"popular" | "name">("popular");
  const [collectionFilter, setCollectionFilter] = useState<
    "all" | "dark" | "news"
  >("all");
  const [selectedCat, setSelectedCat] = useState<string>("সব");
  const [visibleCount, setVisibleCount] = useState(24);
  const [previewTpl, setPreviewTpl] = useState<TemplateSpec | null>(null);

  const darkCatSet = useMemo(
    () => new Set<string>(DARK_COLLECTION_CATEGORIES),
    [],
  );

  useEffect(() => {
    const paramCat = new URLSearchParams(window.location.search).get("cat");
    if (
      paramCat &&
      TEMPLATE_CATEGORIES.includes(
        paramCat as (typeof TEMPLATE_CATEGORIES)[number],
      )
    ) {
      const id = requestAnimationFrame(() => setSelectedCat(paramCat));
      return () => cancelAnimationFrame(id);
    }
  }, []);

  const visibleCategoryList = useMemo(() => {
    if (collectionFilter === "dark") return DARK_COLLECTION_CATEGORIES;
    if (collectionFilter === "news") {
      return TEMPLATE_CATEGORIES.filter((c) => !darkCatSet.has(c));
    }
    return TEMPLATE_CATEGORIES;
  }, [collectionFilter, darkCatSet]);

  const categoryCounts = useMemo(() => {
    let totalInGroup = 0;
    const counts: Record<string, number> = {};
    for (const t of TEMPLATES) {
      if (collectionFilter === "dark" && !t.id.startsWith("dc-")) continue;
      if (collectionFilter === "news" && t.id.startsWith("dc-")) continue;
      totalInGroup += 1;
      counts[t.category] = (counts[t.category] ?? 0) + 1;
    }
    counts["সব"] = totalInGroup;
    return counts;
  }, [collectionFilter]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = TEMPLATES.filter((t) => {
      if (collectionFilter === "dark" && !t.id.startsWith("dc-")) return false;
      if (collectionFilter === "news" && t.id.startsWith("dc-")) return false;
      if (selectedCat !== "সব" && t.category !== selectedCat) return false;
      if (q) {
        return (
          t.name.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q) ||
          t.subtitle.toLowerCase().includes(q)
        );
      }
      return true;
    });

    if (sortBy === "name") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name, "bn"));
    }
    return [...list].sort((a, b) => a.popularRank - b.popularRank);
  }, [search, sortBy, selectedCat, collectionFilter]);

  const visibleTemplates = filtered.slice(0, visibleCount);
  const remaining = Math.max(0, filtered.length - visibleTemplates.length);
  const totalCountLabel = bn
    ? toBanglaDigits(TEMPLATES.length)
    : String(TEMPLATES.length);

  const handleEdit = (tplId: string) => {
    const proj = createProject(tplId);
    saveProject(proj);
    router.push(`/editor/${tplId}/${proj.id}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#050507] text-[#09090B] dark:text-zinc-50">
      <SiteHeader />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-10">
        <div className="pb-6 mb-6 border-b border-black/[0.06] dark:border-white/[0.08]">
          <nav
            aria-label={bn ? "ব্রেডক্রাম্ব" : "Breadcrumb"}
            className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-2 mb-3 font-medium"
          >
            <Link href="/" className="hover:text-[#09090B] dark:hover:text-white">
              {bn ? "হোম" : "Home"}
            </Link>
            <span>›</span>
            <span className="text-[#09090B] dark:text-white font-bold">
              {bn ? "টেমপ্লেট" : "Templates"}
            </span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                {bn ? `${totalCountLabel}+ ইউনিক লেআউট` : `${totalCountLabel}+ DESIGNS`}
              </span>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#09090B] dark:text-white mt-1">
                {bn ? "সব টেমপ্লেট" : "All Templates"}
              </h1>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1.5">
                {bn
                  ? `${totalCountLabel}টি ইউনিক নিউজ ও উক্তি ডিজাইন — যেকোনো কার্ডে ক্লিক করে এডিট শুরু করুন`
                  : `${totalCountLabel} editorial, broadcast & quote templates — click any card to start`}
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="templates-search"
                  name="templatesSearch"
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setVisibleCount(24);
                  }}
                  placeholder={bn ? "টেমপ্লেট খুঁজুন..." : "Search templates..."}
                  aria-label={bn ? "টেমপ্লেট খুঁজুন" : "Search templates"}
                  className="w-full pl-9 pr-3 py-2 rounded-full border border-black/[0.08] dark:border-white/[0.1] bg-zinc-50 dark:bg-[#0D0D11] text-sm focus:outline-none focus:border-black/40 dark:focus:border-white/40"
                />
              </div>

              <select
                id="templates-sort"
                name="templatesSort"
                aria-label={bn ? "সাজানোর ধরন" : "Sort order"}
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as "popular" | "name")
                }
                className="px-4 py-2 rounded-full border border-black/[0.08] dark:border-white/[0.1] bg-zinc-50 dark:bg-[#0D0D11] text-sm font-bold focus:outline-none cursor-pointer"
              >
                <option value="popular">{bn ? "জনপ্রিয়" : "Popular"}</option>
                <option value="name">{bn ? "নাম অনুযায়ী" : "By Name"}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Collection Group Switcher */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {[
            {
              key: "all" as const,
              label: bn
                ? `সব টেমপ্লেট (${toBanglaDigits(TEMPLATES.length)})`
                : `All (${TEMPLATES.length})`,
            },
            {
              key: "dark" as const,
              label: bn
                ? `ডার্ক স্পেশাল কালেকশন (${toBanglaDigits(2000)})`
                : "Dark Luxury Collection (2000)",
            },
            {
              key: "news" as const,
              label: bn
                ? `নিউজ ও উক্তি (${toBanglaDigits(TEMPLATES.length - 2000)})`
                : `News & Quotes (${TEMPLATES.length - 2000})`,
            },
          ].map((g) => (
            <button
              key={g.key}
              type="button"
              onClick={() => {
                setCollectionFilter(g.key);
                setSelectedCat("সব");
                setVisibleCount(24);
              }}
              className={`px-4 py-1.5 rounded-full text-xs font-extrabold border cursor-pointer ${
                collectionFilter === g.key
                  ? "bg-blue-600 text-white border-blue-600 shadow-xs"
                  : "bg-zinc-50 dark:bg-[#0D0D11] text-zinc-600 dark:text-zinc-300 border-black/[0.08] dark:border-white/[0.1] hover:border-black/30 dark:hover:border-white/30"
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          className="flex items-center gap-2 overflow-x-auto pb-3 mb-7"
        >
          {["সব", ...visibleCategoryList].map((cat) => {
            const count = categoryCounts[cat] ?? 0;
            if (cat !== "সব" && count === 0) return null;
            const active = selectedCat === cat;
            const catLabel = cat === "সব" ? (bn ? "সব" : "All") : cat;
            const countText = bn ? toBanglaDigits(count) : String(count);
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCat(cat);
                  setVisibleCount(24);
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap border cursor-pointer ${
                  active
                    ? "bg-[#09090B] text-white border-[#09090B] dark:bg-white dark:text-[#09090B] dark:border-white"
                    : "bg-white dark:bg-[#0D0D11] text-zinc-600 dark:text-zinc-300 border-black/[0.08] dark:border-white/[0.1] hover:border-black/30 dark:hover:border-white/30"
                }`}
              >
                <span>{catLabel}</span>
                <span className={`text-[11px] ${active ? "opacity-75" : "text-zinc-400"}`}>
                  {countText}
                </span>
              </button>
            );
          })}
        </div>

        {/* Templates Grid */}
        {visibleTemplates.length === 0 ? (
          <div className="bg-zinc-50 dark:bg-[#0D0D11] border border-black/[0.06] dark:border-white/[0.08] rounded-3xl p-12 text-center space-y-3">
            <p className="text-zinc-500 dark:text-zinc-400 font-semibold">
              {bn
                ? "আপনার খোঁজা নামের কোনো টেমপ্লেট পাওয়া যায়নি।"
                : "No templates match your search filter."}
            </p>
            <button
              type="button"
              onClick={() => {
                setCollectionFilter("all");
                setSearch("");
                setSelectedCat("সব");
                setVisibleCount(24);
              }}
              className="px-5 py-2 rounded-full bg-[#09090B] dark:bg-white text-white dark:text-[#09090B] text-xs font-bold cursor-pointer"
            >
              {bn ? "ফিল্টার রিসেট করুন" : "Reset Filters"}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visibleTemplates.map((tpl) => {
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
                    <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-white/95 dark:bg-[#0D0D11]/95 border border-black/[0.07] dark:border-white/[0.1] text-[10px] font-bold text-zinc-700 dark:text-zinc-300">
                      {tpl.isQuote ? "4:5" : "1:1"}
                    </span>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute inset-0 bg-black/55 backdrop-blur-[2px] flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleEdit(tpl.id)}
                        className="px-4 py-2 rounded-full bg-white text-[#09090B] font-bold text-xs shadow-lg cursor-pointer hover:bg-zinc-100"
                      >
                        {bn ? "এডিট করুন" : "Edit"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setPreviewTpl(tpl)}
                        className="px-3.5 py-2 rounded-full bg-[#09090B]/85 text-white border border-white/20 font-bold text-xs shadow-lg inline-flex items-center gap-1 cursor-pointer hover:bg-black"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        {bn ? "প্রিভিউ" : "Preview"}
                      </button>
                    </div>
                  </div>
                  <div className="p-4 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="font-bold text-sm text-[#09090B] dark:text-white truncate">
                        {tpl.name}
                      </h3>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                        {tpl.category} · {tpl.subtitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleEdit(tpl.id)}
                      aria-label={bn ? `${tpl.name} এডিট করুন` : `Edit ${tpl.name}`}
                      className="w-8 h-8 rounded-full border border-black/[0.08] dark:border-white/[0.1] flex items-center justify-center text-zinc-600 dark:text-zinc-300 group-hover:bg-[#09090B] group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-[#09090B] shrink-0 cursor-pointer transition-colors"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {remaining > 0 && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + 24)}
              className="px-6 py-2.5 rounded-full bg-white dark:bg-[#0D0D11] border border-black/[0.1] dark:border-white/[0.12] font-bold text-sm hover:border-black/40 dark:hover:border-white/40 cursor-pointer"
            >
              {bn
                ? `আরও দেখুন (${toBanglaDigits(remaining)})`
                : `Load More (${remaining})`}
            </button>
            <button
              type="button"
              onClick={() => setVisibleCount(filtered.length)}
              className="px-6 py-2.5 rounded-full bg-[#09090B] hover:bg-zinc-800 dark:bg-white dark:text-[#09090B] dark:hover:bg-zinc-200 text-white font-bold text-sm cursor-pointer"
            >
              {bn
                ? `সব দেখান (${toBanglaDigits(filtered.length)})`
                : `Show All (${filtered.length})`}
            </button>
          </div>
        )}
      </main>

      {previewTpl && (
        <div
          onClick={() => setPreviewTpl(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-[#0D0D11] border border-black/[0.08] dark:border-white/[0.12] rounded-3xl max-w-lg w-full p-5 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base text-[#09090B] dark:text-white">
                  {previewTpl.name}
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {previewTpl.category} ·{" "}
                  {bn
                    ? `${toBanglaDigits(previewTpl.width)} × ${toBanglaDigits(previewTpl.height)}`
                    : `${previewTpl.width} × ${previewTpl.height}`}{" "}
                  px
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewTpl(null)}
                aria-label={bn ? "বন্ধ করুন" : "Close"}
                className="w-8 h-8 rounded-full hover:bg-zinc-100 dark:hover:bg-white/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex justify-center bg-zinc-100 dark:bg-[#050507] rounded-2xl p-4 overflow-hidden">
              <CardCanvas
                project={createPreviewProject(previewTpl.id)}
                displayWidth={previewTpl.isQuote ? 310 : 380}
              />
            </div>

            <button
              type="button"
              onClick={() => handleEdit(previewTpl.id)}
              className="w-full py-3 rounded-full bg-[#09090B] hover:bg-zinc-800 dark:bg-white dark:text-[#09090B] dark:hover:bg-zinc-200 text-white font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-blue-500" />
              {bn
                ? "এই টেমপ্লেট দিয়ে এডিট শুরু করুন"
                : "Start Editing With This Template"}
            </button>
          </div>
        </div>
      )}

      <SiteFooter />
    </div>
  );
}
