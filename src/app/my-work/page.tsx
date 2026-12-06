"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Copy,
  Edit3,
  FolderOpen,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useLanguage } from "@/components/LanguageProvider";
import { getTemplateById } from "@/data/templates";
import {
  MAX_PROJECTS,
  deleteProject,
  duplicateProject,
  listProjects,
} from "@/lib/storage";
import {
  DEFAULT_NEWS_PHOTO,
  timeAgoBn,
  toBanglaDigits,
} from "@/lib/utils";
import type { CardProject } from "@/types/photocard";

export default function MyWorkPage() {
  const router = useRouter();
  const { lang } = useLanguage();
  const bn = lang === "bn";
  const [projects, setProjects] = useState<CardProject[]>([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<"newest" | "oldest" | "name">("newest");

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setProjects(listProjects());
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = projects.filter((p) => {
      if (!q) return true;
      return (
        p.headline.toLowerCase().includes(q) ||
        p.projectName.toLowerCase().includes(q)
      );
    });
    if (sort === "oldest") {
      return [...list].sort((a, b) => a.updatedAt - b.updatedAt);
    }
    if (sort === "name") {
      return [...list].sort((a, b) =>
        a.projectName.localeCompare(b.projectName, "bn"),
      );
    }
    return [...list].sort((a, b) => b.updatedAt - a.updatedAt);
  }, [projects, search, sort]);

  const handleDelete = (id: string) => {
    setProjects(deleteProject(id));
  };

  const handleDuplicate = (id: string) => {
    duplicateProject(id);
    setProjects(listProjects());
  };

  const usagePct = Math.min(100, Math.round((projects.length / MAX_PROJECTS) * 100));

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
              {bn ? "আমার কাজ" : "My Work"}
            </span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                {bn ? "লোকাল স্টুডিও লাইব্রেরি" : "WORKSPACE"}
              </span>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#09090B] dark:text-white mt-1">
                {bn ? "আমার কাজ" : "My Work"}
              </h1>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1.5">
                {bn
                  ? "আপনার ব্রাউজারে সেভ করা সব কার্ড — যেকোনোটা খুলে আবার এডিট করুন"
                  : "All drafts auto-saved locally — click any card to keep editing"}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative flex-1 sm:w-56">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="projects-search"
                  name="projectsSearch"
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={bn ? "প্রজেক্ট খুঁজুন..." : "Search projects..."}
                  aria-label={bn ? "প্রজেক্ট খুঁজুন" : "Search projects"}
                  className="w-full pl-9 pr-3 py-2 rounded-full border border-black/[0.08] dark:border-white/[0.1] bg-zinc-50 dark:bg-[#0D0D11] text-sm focus:outline-none focus:border-black/40 dark:focus:border-white/40"
                />
              </div>

              <select
                id="projects-sort"
                name="projectsSort"
                aria-label={bn ? "সাজানোর ধরন" : "Sort order"}
                value={sort}
                onChange={(e) =>
                  setSort(e.target.value as "newest" | "oldest" | "name")
                }
                className="px-4 py-2 rounded-full border border-black/[0.08] dark:border-white/[0.1] bg-zinc-50 dark:bg-[#0D0D11] text-sm font-bold focus:outline-none cursor-pointer"
              >
                <option value="newest">{bn ? "নতুন আগে" : "Newest"}</option>
                <option value="oldest">{bn ? "পুরনো আগে" : "Oldest"}</option>
                <option value="name">{bn ? "নাম অনুযায়ী" : "By Name"}</option>
              </select>

              <Link
                href="/templates"
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#09090B] hover:bg-zinc-800 dark:bg-white dark:text-[#09090B] dark:hover:bg-zinc-200 text-white text-sm font-bold"
              >
                <Plus className="w-4 h-4" />
                {bn ? "নতুন কার্ড" : "New Card"}
              </Link>
            </div>
          </div>
        </div>

        {/* Clean Storage Quota Bar */}
        <div className="bg-zinc-50 dark:bg-[#0D0D11] border border-black/[0.06] dark:border-white/[0.08] rounded-2xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7">
          <div className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
            {bn
              ? `${toBanglaDigits(projects.length)}টি প্রজেক্ট সেভ আছে · সর্বোচ্চ ${toBanglaDigits(MAX_PROJECTS)}টি এই ব্রাউজারে অটো সেভ হয়`
              : `${projects.length} saved drafts · auto-saved locally up to ${MAX_PROJECTS} projects`}
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-28 h-1.5 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
              <div
                style={{ width: `${usagePct}%` }}
                className="h-full bg-blue-600 dark:bg-blue-400 rounded-full"
              />
            </div>
            <span className="text-xs font-bold text-[#09090B] dark:text-white">
              {bn
                ? `${toBanglaDigits(projects.length)}/${toBanglaDigits(MAX_PROJECTS)}`
                : `${projects.length}/${MAX_PROJECTS}`}
            </span>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-zinc-50 dark:bg-[#0D0D11] border border-black/[0.06] dark:border-white/[0.08] rounded-3xl p-14 text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#09090B] dark:bg-white text-white dark:text-[#09090B] flex items-center justify-center mx-auto">
              <FolderOpen className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#09090B] dark:text-white">
                {bn ? "এখনও কোনো সেভ করা কার্ড নেই" : "No saved projects yet"}
              </h2>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                {bn
                  ? "হোম পেজে নিউজ লিংক পেস্ট করুন অথবা টেমপ্লেট থেকে একটি নতুন কার্ড শুরু করুন।"
                  : "Paste a news link on the home page or choose a template to get started."}
              </p>
            </div>
            <Link
              href="/templates"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#09090B] dark:bg-white text-white dark:text-[#09090B] font-bold text-sm hover:opacity-90"
            >
              {bn ? "টেমপ্লেট দেখুন" : "Browse Templates"}
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((proj) => {
              const tpl = getTemplateById(proj.templateId);
              return (
                <div
                  key={proj.id}
                  className="group bg-white dark:bg-[#0D0D11] border border-black/[0.07] dark:border-white/[0.08] rounded-2xl overflow-hidden hover:border-black/30 dark:hover:border-white/30 transition-colors flex flex-col"
                >
                  <div
                    onClick={() =>
                      router.push(`/editor/${proj.templateId}/${proj.id}`)
                    }
                    className="h-48 bg-zinc-100 dark:bg-zinc-900 relative overflow-hidden cursor-pointer"
                  >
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
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/80 text-white text-[11px] font-bold">
                      {tpl.name}
                    </span>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <h3 className="font-bold text-sm text-[#09090B] dark:text-white line-clamp-2">
                        {proj.headline}
                      </h3>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                        {proj.projectName} ·{" "}
                        {bn ? "শেষ এডিট: " : "Edited: "}
                        {timeAgoBn(proj.updatedAt)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-black/[0.06] dark:border-white/[0.07]">
                      <button
                        type="button"
                        onClick={() =>
                          router.push(`/editor/${proj.templateId}/${proj.id}`)
                        }
                        className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#09090B] hover:bg-zinc-800 dark:bg-white dark:text-[#09090B] dark:hover:bg-zinc-200 text-white text-xs font-bold cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        {bn ? "এডিট করুন" : "Edit"}
                      </button>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleDuplicate(proj.id)}
                          title={bn ? "ডুপ্লিকেট করুন" : "Duplicate"}
                          aria-label={bn ? "ডুপ্লিকেট করুন" : "Duplicate"}
                          className="p-2 rounded-full text-zinc-500 hover:text-[#09090B] dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/10 cursor-pointer"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(proj.id)}
                          title={bn ? "মুছে ফেলুন" : "Delete"}
                          aria-label={bn ? "মুছে ফেলুন" : "Delete"}
                          className="p-2 rounded-full text-zinc-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
