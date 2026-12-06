"use client";

import React, { useMemo, useState } from "react";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowDown,
  ArrowUp,
  Check,
  ChevronDown,
  ChevronUp,
  Download,
  Eye,
  EyeOff,
  ImagePlus,
  Lock,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  Unlock,
  Upload,
} from "lucide-react";
import { FONTS } from "@/data/fonts";
import { TEMPLATE_CATEGORIES, TEMPLATES, getTemplateById } from "@/data/templates";
import { getDefaultLayers } from "@/lib/storage";
import { toBanglaDigits } from "@/lib/utils";
import type {
  CardProject,
  FreeTextLayer,
  LayerItem,
  LogoShape,
  TextAlignPos,
} from "@/types/photocard";

interface PanelProps {
  project: CardProject;
  updateProject: (
    updater: (prev: CardProject) => CardProject,
    opts?: { recordHistory?: boolean },
  ) => void;
  commitHistory?: () => void;
  onStartPencilMode?: () => void;
  onDownload?: () => void;
  exporting?: boolean;
}

function NumericPill({
  value,
  min,
  max,
  suffix = "%",
  onChange,
}: {
  value: number;
  min: number;
  max: number;
  suffix?: string;
  onChange: (next: number) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(String(Math.round(value)));

  if (editing) {
    return (
      <input
        type="number"
        autoFocus
        min={min}
        max={max}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={() => {
          const parsed = Number(draft);
          if (!Number.isNaN(parsed)) {
            onChange(Math.max(min, Math.min(max, Math.round(parsed))));
          }
          setEditing(false);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            const parsed = Number(draft);
            if (!Number.isNaN(parsed)) {
              onChange(Math.max(min, Math.min(max, Math.round(parsed))));
            }
            setEditing(false);
          } else if (e.key === "Escape") {
            setEditing(false);
          }
        }}
        className="w-16 px-1.5 py-0.5 rounded border border-indigo-400 bg-white dark:bg-slate-900 text-xs font-bold text-right"
      />
    );
  }

  return (
    <button
      type="button"
      title="ক্লিক করে সরাসরি সংখ্যা লিখুন"
      onClick={() => {
        setDraft(String(Math.round(value)));
        setEditing(true);
      }}
      className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
    >
      {toBanglaDigits(Math.round(value))}
      {suffix}
    </button>
  );
}

const TEXT_COLOR_SWATCHES = [
  "#FFFFFF",
  "#0F172A",
  "#F59E0B",
  "#FACC15",
  "#EF4444",
  "#10B981",
  "#3B82F6",
  "#A855F7",
];

const HIGHLIGHT_SWATCHES = [
  "#ECE304",
  "#F59E0B",
  "#FFFFFF",
  "#EF4444",
  "#10B981",
  "#38BDF8",
  "#EC4899",
  "#0F172A",
];

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ""));
    reader.onerror = () => reject(new Error("ফাইল পড়া যায়নি"));
    reader.readAsDataURL(file);
  });
}

// ---------------------------------------------------------------------------
// 1. TEXT TAB
// ---------------------------------------------------------------------------
export function TextTabPanel({
  project,
  updateProject,
  commitHistory,
  onStartPencilMode,
}: PanelProps) {
  const tpl = getTemplateById(project.templateId);
  const [subOpen, setSubOpen] = useState(true);
  const [badgeOpen, setBadgeOpen] = useState(false);
  const [selectedSpan, setSelectedSpan] = useState("");
  const [phraseInput, setPhraseInput] = useState("");

  const words = useMemo(
    () => project.headline.trim().split(/\s+/).filter(Boolean),
    [project.headline],
  );

  const toggleWord = (idx: number) => {
    updateProject((p) => {
      const exists = p.highlightedWords.includes(idx);
      return {
        ...p,
        highlightedWords: exists
          ? p.highlightedWords.filter((i) => i !== idx)
          : [...p.highlightedWords, idx],
      };
    });
  };

  const addFreeText = () => {
    const item: FreeTextLayer = {
      id: `ft-${Date.now()}`,
      text: "নতুন টেক্সট",
      x: 50,
      y: 22,
      fontSize: 32,
      color: "#ffffff",
      bgMode: "black",
    };
    updateProject((p) => ({
      ...p,
      freeTexts: [...p.freeTexts, item],
    }));
  };

  return (
    <div className="space-y-4">
      {/* Headline Header */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-slate-900 dark:text-white">
          শিরোনাম
        </span>
        <div className="inline-flex rounded-lg bg-slate-100 dark:bg-slate-800 p-0.5 text-xs">
          <button
            type="button"
            onClick={() =>
              updateProject((p) => ({ ...p, highlightMode: "words" }))
            }
            className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
              project.highlightMode === "words"
                ? "bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-xs"
                : "text-slate-500"
            }`}
          >
            শব্দে
          </button>
          <button
            type="button"
            onClick={() =>
              updateProject((p) => ({ ...p, highlightMode: "selection" }))
            }
            className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
              project.highlightMode === "selection"
                ? "bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-xs"
                : "text-slate-500"
            }`}
          >
            সিলেকশন
          </button>
        </div>
      </div>

      <textarea
        rows={3}
        value={project.headline}
        onChange={(e) =>
          updateProject((p) => ({ ...p, headline: e.target.value }))
        }
        onSelect={(e) => {
          const el = e.currentTarget;
          const text = el.value.slice(el.selectionStart, el.selectionEnd).trim();
          setSelectedSpan(text);
        }}
        placeholder="এখানে নিউজের শিরোনাম লিখুন..."
        className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2.5 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />

      {project.highlightMode === "selection" ? (
        <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl p-3 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-600 dark:text-slate-300 font-medium">
              শিরোনাম থেকে অংশ সিলেক্ট করুন বা লিখুন
            </span>
            <span className="font-bold text-indigo-600 dark:text-indigo-400">
              {toBanglaDigits(project.highlightPhrases?.length ?? 0)}টি অংশ
            </span>
          </div>

          {selectedSpan && (
            <button
              type="button"
              onClick={() => {
                updateProject((p) => {
                  const current = p.highlightPhrases ?? [];
                  if (current.includes(selectedSpan)) return p;
                  return { ...p, highlightPhrases: [...current, selectedSpan] };
                });
                setSelectedSpan("");
              }}
              className="w-full py-1.5 px-3 rounded-lg bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-xs cursor-pointer"
            >
              “{selectedSpan.slice(0, 26)}” হাইলাইট করুন
            </button>
          )}

          <div className="flex gap-1.5">
            <input
              type="text"
              value={phraseInput}
              onChange={(e) => setPhraseInput(e.target.value)}
              placeholder="হাইলাইট করার অংশ লিখুন..."
              className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
            />
            <button
              type="button"
              onClick={() => {
                const clean = phraseInput.trim();
                if (!clean) return;
                updateProject((p) => ({
                  ...p,
                  highlightPhrases: Array.from(
                    new Set([...(p.highlightPhrases ?? []), clean]),
                  ),
                }));
                setPhraseInput("");
              }}
              className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold cursor-pointer"
            >
              যোগ
            </button>
          </div>

          {(project.highlightPhrases?.length ?? 0) > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {(project.highlightPhrases ?? []).map((phrase) => (
                <button
                  key={phrase}
                  type="button"
                  onClick={() =>
                    updateProject((p) => ({
                      ...p,
                      highlightPhrases: (p.highlightPhrases ?? []).filter(
                        (item) => item !== phrase,
                      ),
                    }))
                  }
                  className="px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                >
                  {phrase} <span>×</span>
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl p-3 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-600 dark:text-slate-300 font-medium">
              হাইলাইট করতে শব্দে ক্লিক করুন
            </span>
            <span className="font-bold text-indigo-600 dark:text-indigo-400">
              {toBanglaDigits(project.highlightedWords.length)}টি শব্দ
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {words.map((word, idx) => {
              const active = project.highlightedWords.includes(idx);
              return (
                <button
                  key={`${word}-${idx}`}
                  type="button"
                  onClick={() => toggleWord(idx)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                    active
                      ? "bg-amber-400 border-amber-500 text-slate-950 shadow-xs"
                      : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-amber-400"
                  }`}
                >
                  {word}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-2 pt-1 text-[11px]">
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() =>
                  updateProject((p) => ({
                    ...p,
                    highlightedWords: words.map((_, i) => i),
                  }))
                }
                className="px-2 py-1 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-semibold hover:bg-slate-100 cursor-pointer"
              >
                সব শব্দ
              </button>
              <button
                type="button"
                disabled={project.highlightedWords.length === 0}
                onClick={() =>
                  updateProject((p) => ({ ...p, highlightedWords: [] }))
                }
                className="px-2 py-1 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-semibold disabled:opacity-40 cursor-pointer"
              >
                সব মুছুন
              </button>
            </div>
            <button
              type="button"
              onClick={() =>
                updateProject((p) => ({
                  ...p,
                  highlightedWords: [],
                  textColor: tpl.palette.text,
                }))
              }
              className="text-slate-500 hover:text-indigo-600 font-semibold cursor-pointer"
            >
              সব সাধারণ
            </button>
          </div>
        </div>
      )}

      {/* Speaker / Person / Poll Fields (for Quote & Dark Spotlight Cards) */}
      {(tpl.isQuote ||
        [
          "dark-luxe-birthday",
          "dark-contributor-id",
          "dark-tribute-noir",
          "dark-congrats-trophy",
          "dark-blood-urgent",
          "dark-speaker-stage",
          "dark-review-stars",
          "dark-quiz-poll",
          "dark-social-tweet",
          "dark-official-notice",
          "dark-national-emblem",
          "dark-versus-vs",
        ].includes(tpl.layoutKind)) && (
        <div className="bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200/70 dark:border-indigo-900/60 rounded-2xl p-3 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-indigo-900 dark:text-indigo-200">
              নাম, পদবি ও অতিরিক্ত তথ্য
            </span>
            <button
              type="button"
              onClick={() =>
                updateProject((p) => ({
                  ...p,
                  quoteSpeaker: "ড. রফিকুল ইসলাম",
                  quoteRole: "অর্থনীতিবিদ ও বিশ্লেষক",
                  quoteTag: "উক্তি কার্ড",
                  quoteSource: "দৈনিক বিশেষ সাক্ষাৎকার",
                }))
              }
              className="text-[11px] font-semibold text-indigo-600 hover:underline cursor-pointer"
            >
              রিসেট
            </button>
          </div>

          <div className="space-y-2">
            <div>
              <label className="text-[11px] text-slate-600 dark:text-slate-300 font-medium">
                বক্তার / লেখকের নাম
              </label>
              <input
                type="text"
                value={project.quoteSpeaker}
                onChange={(e) =>
                  updateProject((p) => ({ ...p, quoteSpeaker: e.target.value }))
                }
                placeholder="যেমন: ড. রফিকুল ইসলাম"
                className="w-full mt-0.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
              />
            </div>

            <div>
              <label className="text-[11px] text-slate-600 dark:text-slate-300 font-medium">
                পদবি / পরিচিতি
              </label>
              <input
                type="text"
                value={project.quoteRole}
                onChange={(e) =>
                  updateProject((p) => ({ ...p, quoteRole: e.target.value }))
                }
                placeholder="যেমন: প্রধান নির্বাহী / কথাসাহিত্যিক"
                className="w-full mt-0.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[11px] text-slate-600 dark:text-slate-300 font-medium">
                  ব্যাজ / ট্যাগ
                </label>
                <input
                  type="text"
                  value={project.quoteTag}
                  onChange={(e) =>
                    updateProject((p) => ({ ...p, quoteTag: e.target.value }))
                  }
                  placeholder="যেমন: উক্তি"
                  className="w-full mt-0.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-600 dark:text-slate-300 font-medium">
                  সূত্র / বই / #ট্যাগ
                </label>
                <input
                  type="text"
                  value={project.quoteSource}
                  onChange={(e) =>
                    updateProject((p) => ({
                      ...p,
                      quoteSource: e.target.value,
                    }))
                  }
                  placeholder="যেমন: সাক্ষাৎকার"
                  className="w-full mt-0.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Accordion 1: Subheading & Free Text */}
      <div className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
        <button
          type="button"
          onClick={() => setSubOpen((v) => !v)}
          className="w-full px-3.5 py-2.5 flex items-center justify-between text-left bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer"
        >
          <div>
            <div className="text-xs font-bold text-slate-900 dark:text-white">
              সাব-হেডিং ও নতুন টেক্সট
            </div>
            <div className="text-[11px] text-slate-500">
              শিরোনামের নিচে বা কার্ডের যেকোনো স্থানে লেখা যোগ
            </div>
          </div>
          {subOpen ? (
            <ChevronUp className="w-4 h-4 text-slate-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400" />
          )}
        </button>

        {subOpen && (
          <div className="p-3.5 border-t border-slate-100 dark:border-slate-800 space-y-3 bg-slate-50/60 dark:bg-slate-900/40">
            <div>
              <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                সাব-হেডিং
              </label>
              <input
                type="text"
                value={project.subheading}
                onChange={(e) =>
                  updateProject((p) => ({ ...p, subheading: e.target.value }))
                }
                placeholder="যেমন: ঢাকা প্রতিনিধি / বিস্তারিত প্রতিবেদন..."
                className="w-full mt-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onStartPencilMode}
                className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
                পেন্সিল দিয়ে বসান
              </button>
              <button
                type="button"
                onClick={addFreeText}
                className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:border-indigo-400 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                সরাসরি যোগ
              </button>
            </div>

            {project.freeTexts.map((ft, idx) => (
              <div
                key={ft.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-2.5 space-y-2"
              >
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-bold text-slate-400">
                    #{toBanglaDigits(idx + 1)}
                  </span>
                  <input
                    type="text"
                    value={ft.text}
                    onChange={(e) =>
                      updateProject((p) => ({
                        ...p,
                        freeTexts: p.freeTexts.map((item) =>
                          item.id === ft.id
                            ? { ...item, text: e.target.value }
                            : item,
                        ),
                      }))
                    }
                    className="flex-1 px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 text-xs bg-transparent"
                  />
                  <button
                    type="button"
                    aria-label="টেক্সট মুছুন"
                    onClick={() =>
                      updateProject((p) => ({
                        ...p,
                        freeTexts: p.freeTexts.filter(
                          (item) => item.id !== ft.id,
                        ),
                      }))
                    }
                    className="p-1 text-rose-500 hover:bg-rose-50 rounded cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="inline-flex items-center gap-1">
                    সাইজ:
                    <NumericPill
                      value={ft.fontSize}
                      min={16}
                      max={110}
                      suffix="px"
                      onChange={(next) =>
                        updateProject((p) => ({
                          ...p,
                          freeTexts: p.freeTexts.map((item) =>
                            item.id === ft.id
                              ? { ...item, fontSize: next }
                              : item,
                          ),
                        }))
                      }
                    />
                  </span>
                  <input
                    type="range"
                    min={16}
                    max={110}
                    value={ft.fontSize}
                    onChange={(e) =>
                      updateProject(
                        (p) => ({
                          ...p,
                          freeTexts: p.freeTexts.map((item) =>
                            item.id === ft.id
                              ? { ...item, fontSize: Number(e.target.value) }
                              : item,
                          ),
                        }),
                        { recordHistory: false },
                      )
                    }
                    onPointerUp={() => commitHistory?.()}
                    onKeyUp={() => commitHistory?.()}
                    className="flex-1 accent-indigo-600 cursor-pointer"
                  />
                </div>

                <div className="flex items-center justify-between gap-1.5">
                  <input
                    type="color"
                    value={ft.color}
                    onChange={(e) =>
                      updateProject((p) => ({
                        ...p,
                        freeTexts: p.freeTexts.map((item) =>
                          item.id === ft.id
                            ? { ...item, color: e.target.value }
                            : item,
                        ),
                      }))
                    }
                    className="w-7 h-7 rounded cursor-pointer border-0"
                  />
                  <div className="flex gap-1 text-[11px]">
                    {(
                      [
                        ["none", "খালি"],
                        ["black", "কালো"],
                        ["yellow", "হলুদ"],
                      ] as const
                    ).map(([mode, label]) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() =>
                          updateProject((p) => ({
                            ...p,
                            freeTexts: p.freeTexts.map((item) =>
                              item.id === ft.id
                                ? { ...item, bgMode: mode }
                                : item,
                            ),
                          }))
                        }
                        className={`px-2 py-1 rounded-md border font-semibold cursor-pointer ${
                          ft.bgMode === mode
                            ? "bg-indigo-600 text-white border-indigo-600"
                            : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Accordion 2: Category Badge & Footer Text */}
      <div className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
        <button
          type="button"
          onClick={() => setBadgeOpen((v) => !v)}
          className="w-full px-3.5 py-2.5 flex items-center justify-between text-left bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer"
        >
          <div>
            <div className="text-xs font-bold text-slate-900 dark:text-white">
              ক্যাটাগরি ব্যাজ ও ফুটার টেক্সট
            </div>
            <div className="text-[11px] text-slate-500">
              ব্যাজ, বাটন ও ওয়েবসাইট ইউআরএল পরিবর্তন
            </div>
          </div>
          {badgeOpen ? (
            <ChevronUp className="w-4 h-4 text-slate-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400" />
          )}
        </button>

        {badgeOpen && (
          <div className="p-3.5 border-t border-slate-100 dark:border-slate-800 space-y-2.5 bg-slate-50/60 dark:bg-slate-900/40">
            <div>
              <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                ক্যাটাগরি ব্যাজ
              </label>
              <input
                type="text"
                value={project.categoryBadge}
                onChange={(e) =>
                  updateProject((p) => ({ ...p, categoryBadge: e.target.value }))
                }
                placeholder="খালি রাখলে ব্যাজ দেখাবে না"
                className="w-full mt-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                তারিখ টেক্সট
              </label>
              <input
                type="text"
                value={project.dateText}
                onChange={(e) =>
                  updateProject((p) => ({ ...p, dateText: e.target.value }))
                }
                className="w-full mt-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                ফুটার বাটন টেক্সট
              </label>
              <input
                type="text"
                value={project.footerButtonText}
                onChange={(e) =>
                  updateProject((p) => ({
                    ...p,
                    footerButtonText: e.target.value,
                  }))
                }
                placeholder="যেমন: বিস্তারিত কমেন্টে"
                className="w-full mt-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                ওয়েবসাইট ইউআরএল
              </label>
              <input
                type="text"
                value={project.websiteUrl}
                onChange={(e) =>
                  updateProject((p) => ({ ...p, websiteUrl: e.target.value }))
                }
                className="w-full mt-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                updateProject((p) => ({
                  ...p,
                  categoryBadge: tpl.defaultBadge,
                  footerButtonText: tpl.defaultFooterButton,
                }))
              }
              className="w-full py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold hover:bg-slate-100 cursor-pointer"
            >
              ডিফল্ট লেখায় ফিরুন
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2. LAYERS TAB
// ---------------------------------------------------------------------------
export function LayersTabPanel({
  project,
  updateProject,
  commitHistory,
}: PanelProps) {
  const tpl = getTemplateById(project.templateId);
  const [selectedId, setSelectedId] = useState<string>(
    project.layers[2]?.id ?? project.layers[0]?.id ?? "",
  );

  const selectedLayer: LayerItem | undefined = project.layers.find(
    (l) => l.id === selectedId,
  );

  const moveLayer = (index: number, delta: -1 | 1) => {
    updateProject((p) => {
      const target = index + delta;
      if (target < 0 || target >= p.layers.length) return p;
      const copy = [...p.layers];
      const [removed] = copy.splice(index, 1);
      copy.splice(target, 0, removed);
      return { ...p, layers: copy };
    });
  };

  const handleExtraImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const src = await fileToDataUrl(file);
    updateProject((p) => ({
      ...p,
      extraImages: [
        ...p.extraImages,
        {
          id: `ex-${Date.now()}`,
          src,
          x: 50,
          y: 50,
          width: 28,
          opacity: 100,
        },
      ],
    }));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            লেয়ার
          </h3>
          <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-semibold">
            {toBanglaDigits(project.layers.length)}টি
          </span>
        </div>
        <button
          type="button"
          onClick={() =>
            updateProject((p) => ({
              ...p,
              layers: getDefaultLayers(tpl.name, p.headline, p.dateText),
            }))
          }
          className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
        >
          ডিফল্ট ক্রম
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <label className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold hover:border-indigo-400 cursor-pointer">
          <ImagePlus className="w-3.5 h-3.5 text-indigo-600" />+ ছবি লেয়ার
          <input
            type="file"
            accept="image/*"
            onChange={handleExtraImageUpload}
            className="hidden"
          />
        </label>
        <button
          type="button"
          onClick={() =>
            updateProject((p) => ({
              ...p,
              freeTexts: [
                ...p.freeTexts,
                {
                  id: `ft-${Date.now()}`,
                  text: "ফ্রি টেক্সট",
                  x: 50,
                  y: 20,
                  fontSize: 32,
                  color: "#ffffff",
                  bgMode: "black",
                },
              ],
            }))
          }
          className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold hover:border-indigo-400 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5 text-indigo-600" />+ ফ্রি টেক্সট
        </button>
      </div>

      <p className="text-[11px] text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/50 rounded-xl px-3 py-2">
        কার্ডের উপর যেকোনো ছবি ড্র্যাগ অ্যান্ড ড্রপ করুন বা প্রিভিউয়ে ক্লিক করে{" "}
        <kbd className="px-1 py-0.5 rounded bg-white dark:bg-slate-700 border text-[10px]">
          Ctrl+V
        </kbd>{" "}
        দিয়ে পেস্ট করুন।
      </p>

      <div className="space-y-1.5">
        {project.layers.map((layer, index) => {
          const active = layer.id === selectedId;
          return (
            <div
              key={layer.id}
              onClick={() => setSelectedId(layer.id)}
              className={`rounded-xl border px-3 py-2 flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                active
                  ? "border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/40"
                  : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300"
              }`}
            >
              <div className="min-w-0">
                <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                  {layer.label}
                </div>
                <div className="text-[11px] text-slate-500 truncate">
                  {layer.sublabel}
                </div>
              </div>

              <div
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-0.5 shrink-0"
              >
                <button
                  type="button"
                  disabled={index === 0}
                  onClick={() => moveLayer(index, -1)}
                  title="উপরে তুলুন"
                  className="p-1 rounded hover:bg-slate-200/70 dark:hover:bg-slate-700 disabled:opacity-30 cursor-pointer"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={index === project.layers.length - 1}
                  onClick={() => moveLayer(index, 1)}
                  title="নিচে নামান"
                  className="p-1 rounded hover:bg-slate-200/70 dark:hover:bg-slate-700 disabled:opacity-30 cursor-pointer"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updateProject((p) => ({
                      ...p,
                      layers: p.layers.map((l) =>
                        l.id === layer.id ? { ...l, visible: !l.visible } : l,
                      ),
                    }))
                  }
                  title="লুকান / দেখান"
                  className="p-1 rounded hover:bg-slate-200/70 dark:hover:bg-slate-700 cursor-pointer"
                >
                  {layer.visible ? (
                    <Eye className="w-3.5 h-3.5 text-slate-600 dark:text-slate-300" />
                  ) : (
                    <EyeOff className="w-3.5 h-3.5 text-rose-500" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updateProject((p) => ({
                      ...p,
                      layers: p.layers.map((l) =>
                        l.id === layer.id ? { ...l, locked: !l.locked } : l,
                      ),
                    }))
                  }
                  title="লক করুন"
                  className="p-1 rounded hover:bg-slate-200/70 dark:hover:bg-slate-700 cursor-pointer"
                >
                  {layer.locked ? (
                    <Lock className="w-3.5 h-3.5 text-amber-600" />
                  ) : (
                    <Unlock className="w-3.5 h-3.5 text-slate-400" />
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {selectedLayer && (
        <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl p-3 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-800 dark:text-slate-200">
              {selectedLayer.label} — স্বচ্ছতা (Opacity)
            </span>
            <NumericPill
              value={selectedLayer.opacity}
              min={0}
              max={100}
              onChange={(next) =>
                updateProject((p) => ({
                  ...p,
                  layers: p.layers.map((l) =>
                    l.id === selectedLayer.id ? { ...l, opacity: next } : l,
                  ),
                }))
              }
            />
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={selectedLayer.opacity}
            onChange={(e) =>
              updateProject(
                (p) => ({
                  ...p,
                  layers: p.layers.map((l) =>
                    l.id === selectedLayer.id
                      ? { ...l, opacity: Number(e.target.value) }
                      : l,
                  ),
                }),
                { recordHistory: false },
              )
            }
            onPointerUp={() => commitHistory?.()}
            onKeyUp={() => commitHistory?.()}
            className="w-full accent-indigo-600 cursor-pointer"
          />
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 3. STYLE TAB
// ---------------------------------------------------------------------------
export function StyleTabPanel({
  project,
  updateProject,
  commitHistory,
}: PanelProps) {
  const tpl = getTemplateById(project.templateId);

  const handleCustomFontUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await fileToDataUrl(file);
    const fontName = `CustomFont_${Date.now()}`;
    try {
      const face = new FontFace(fontName, `url(${dataUrl})`);
      await face.load();
      document.fonts.add(face);
      updateProject((p) => ({
        ...p,
        customFontName: fontName,
        customFontDataUrl: dataUrl,
      }));
    } catch {
      // ignore invalid font file
    }
  };

  const alignGrid: Array<{ pos: TextAlignPos; label: string }> = [
    { pos: "top-left", label: "উপরে বামে" },
    { pos: "top-center", label: "উপরে মাঝে" },
    { pos: "top-right", label: "উপরে ডানে" },
    { pos: "middle-left", label: "মাঝে বামে" },
    { pos: "middle-center", label: "কেন্দ্রে" },
    { pos: "middle-right", label: "মাঝে ডানে" },
    { pos: "bottom-left", label: "নিচে বামে" },
    { pos: "bottom-center", label: "নিচে মাঝে" },
    { pos: "bottom-right", label: "নিচে ডানে" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
          স্টাইল
        </h3>
        <button
          type="button"
          onClick={() =>
            updateProject((p) => ({
              ...p,
              lineMode: "auto",
              fontId: tpl.defaultFontId,
              customFontName: "",
              textSizePercent: 100,
              lineHeightPercent: 100,
              textAlign: "middle-center",
              textOffsetX: 0,
              textOffsetY: 0,
              textShadow: false,
              textColor: tpl.palette.text,
              highlightColor: tpl.palette.highlight,
            }))
          }
          className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
        >
          সব রিসেট
        </button>
      </div>

      {/* Line Mode */}
      <div className="space-y-1.5">
        <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
          লাইন মোড
        </span>
        <div className="grid grid-cols-3 gap-1.5">
          {(
            [
              ["auto", "অটো"],
              ["1", "এক লাইন"],
              ["2", "দুই লাইন"],
            ] as const
          ).map(([mode, label]) => (
            <button
              key={mode}
              type="button"
              onClick={() => updateProject((p) => ({ ...p, lineMode: mode }))}
              className={`py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                project.lineMode === mode
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Font Selector + Custom Font Upload */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            ফন্ট
          </span>
          <label className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer inline-flex items-center gap-1">
            <Upload className="w-3 h-3" /> নতুন ফন্ট
            <input
              type="file"
              accept=".ttf,.otf,.woff,.woff2"
              onChange={handleCustomFontUpload}
              className="hidden"
            />
          </label>
        </div>
        <select
          value={project.fontId}
          onChange={(e) =>
            updateProject((p) => ({
              ...p,
              fontId: e.target.value,
              customFontName: "",
            }))
          }
          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold"
        >
          {FONTS.map((f) => (
            <option key={f.id} value={f.id}>
              {f.label}
            </option>
          ))}
        </select>
      </div>

      {/* Font Size */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-300">
            লেখার সাইজ
          </span>
          <div className="flex items-center gap-1.5">
            <NumericPill
              value={project.textSizePercent}
              min={50}
              max={180}
              onChange={(next) =>
                updateProject((p) => ({ ...p, textSizePercent: next }))
              }
            />
            <button
              type="button"
              onClick={() =>
                updateProject((p) => ({ ...p, textSizePercent: 100 }))
              }
              title="ডিফল্টে ফেরত"
              className="p-0.5 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          </div>
        </div>
        <input
          type="range"
          min={50}
          max={180}
          value={project.textSizePercent}
          onChange={(e) =>
            updateProject(
              (p) => ({
                ...p,
                textSizePercent: Number(e.target.value),
              }),
              { recordHistory: false },
            )
          }
          onPointerUp={() => commitHistory?.()}
          onKeyUp={() => commitHistory?.()}
          className="w-full accent-indigo-600 cursor-pointer"
        />
      </div>

      {/* Line Spacing */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-300">
            লাইন স্পেসিং
          </span>
          <div className="flex items-center gap-1.5">
            <NumericPill
              value={project.lineHeightPercent}
              min={60}
              max={160}
              onChange={(next) =>
                updateProject((p) => ({ ...p, lineHeightPercent: next }))
              }
            />
            <button
              type="button"
              onClick={() =>
                updateProject((p) => ({ ...p, lineHeightPercent: 100 }))
              }
              title="ডিফল্টে ফেরত"
              className="p-0.5 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          </div>
        </div>
        <input
          type="range"
          min={60}
          max={160}
          value={project.lineHeightPercent}
          onChange={(e) =>
            updateProject(
              (p) => ({
                ...p,
                lineHeightPercent: Number(e.target.value),
              }),
              { recordHistory: false },
            )
          }
          onPointerUp={() => commitHistory?.()}
          onKeyUp={() => commitHistory?.()}
          className="w-full accent-indigo-600 cursor-pointer"
        />
      </div>

      {/* Alignment 3x3 + X/Y */}
      <div className="space-y-2">
        <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
          লেখার অবস্থান
        </span>
        <div className="grid grid-cols-3 gap-1.5">
          {alignGrid.map((cell) => {
            const active = project.textAlign === cell.pos;
            const Icon = cell.pos.endsWith("left")
              ? AlignLeft
              : cell.pos.endsWith("right")
                ? AlignRight
                : AlignCenter;
            return (
              <button
                key={cell.pos}
                type="button"
                title={cell.label}
                onClick={() =>
                  updateProject((p) => ({ ...p, textAlign: cell.pos }))
                }
                className={`py-1.5 rounded-lg border flex items-center justify-center cursor-pointer ${
                  active
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1">
          <div className="flex items-center gap-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 text-xs">
            <span className="text-slate-400 font-bold">X</span>
            <input
              type="number"
              value={Math.round(project.textOffsetX)}
              onChange={(e) =>
                updateProject((p) => ({
                  ...p,
                  textOffsetX: Number(e.target.value) || 0,
                }))
              }
              className="w-full bg-transparent focus:outline-none text-right font-semibold"
            />
          </div>
          <div className="flex items-center gap-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 text-xs">
            <span className="text-slate-400 font-bold">Y</span>
            <input
              type="number"
              value={Math.round(project.textOffsetY)}
              onChange={(e) =>
                updateProject((p) => ({
                  ...p,
                  textOffsetY: Number(e.target.value) || 0,
                }))
              }
              className="w-full bg-transparent focus:outline-none text-right font-semibold"
            />
          </div>
        </div>
      </div>

      {/* Text Shadow Toggle */}
      <div className="flex items-center justify-between py-1">
        <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
          লেখার ছায়া
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={project.textShadow}
          onClick={() =>
            updateProject((p) => ({ ...p, textShadow: !p.textShadow }))
          }
          className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer transition-colors ${
            project.textShadow
              ? "bg-indigo-600 text-white"
              : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
          }`}
        >
          {project.textShadow ? "চালু" : "বন্ধ"}
        </button>
      </div>

      {/* Text Color */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-300">
            লেখার রং
          </span>
          <span className="font-mono text-[11px] text-slate-400">
            {project.textColor.toUpperCase()}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {TEXT_COLOR_SWATCHES.map((hex) => (
            <button
              key={hex}
              type="button"
              aria-label={`লেখার রং ${hex}`}
              onClick={() => updateProject((p) => ({ ...p, textColor: hex }))}
              style={{ backgroundColor: hex }}
              className={`w-6 h-6 rounded-full border cursor-pointer ${
                project.textColor.toUpperCase() === hex
                  ? "ring-2 ring-indigo-600 ring-offset-1"
                  : "border-slate-300"
              }`}
            />
          ))}
          <input
            type="color"
            aria-label="কাস্টম রং"
            value={project.textColor}
            onChange={(e) =>
              updateProject((p) => ({ ...p, textColor: e.target.value }))
            }
            className="w-6 h-6 rounded-full cursor-pointer border-0"
          />
        </div>
      </div>

      {/* Highlight Color */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-300">
            হাইলাইট রং
          </span>
          <button
            type="button"
            onClick={() =>
              updateProject((p) => ({
                ...p,
                highlightColor: tpl.palette.highlight,
              }))
            }
            className="text-[11px] text-indigo-600 hover:underline cursor-pointer"
          >
            টেমপ্লেটের ডিফল্ট রং
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {HIGHLIGHT_SWATCHES.map((hex) => (
            <button
              key={hex}
              type="button"
              aria-label={`হাইলাইট রং ${hex}`}
              onClick={() =>
                updateProject((p) => ({ ...p, highlightColor: hex }))
              }
              style={{ backgroundColor: hex }}
              className={`w-6 h-6 rounded-full border cursor-pointer ${
                project.highlightColor.toUpperCase() === hex
                  ? "ring-2 ring-indigo-600 ring-offset-1"
                  : "border-slate-300"
              }`}
            />
          ))}
          <input
            type="color"
            aria-label="কাস্টম হাইলাইট রং"
            value={project.highlightColor}
            onChange={(e) =>
              updateProject((p) => ({ ...p, highlightColor: e.target.value }))
            }
            className="w-6 h-6 rounded-full cursor-pointer border-0"
          />
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 4. IMAGE TAB
// ---------------------------------------------------------------------------
export function ImageTabPanel({
  project,
  updateProject,
  commitHistory,
}: PanelProps) {
  const [frameOpen, setFrameOpen] = useState(false);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const src = await fileToDataUrl(file);
    updateProject((p) => ({ ...p, imageSrc: src }));
  };

  const handleFrameUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const src = await fileToDataUrl(file);
    updateProject((p) => ({ ...p, customFrameSrc: src }));
  };

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-bold text-slate-900 dark:text-white">ছবি</h3>

      <div className="grid grid-cols-2 gap-2">
        <label className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer">
          <Upload className="w-3.5 h-3.5" />
          নিজের ছবি দিন
          <input
            type="file"
            accept="image/*"
            onChange={handlePhotoUpload}
            className="hidden"
          />
        </label>
        <button
          type="button"
          onClick={() => updateProject((p) => ({ ...p, imageSrc: "" }))}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
          ছবি মুছুন
        </button>
      </div>

      {/* Zoom */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-300">
            জুম
          </span>
          <NumericPill
            value={project.imageZoom}
            min={100}
            max={350}
            onChange={(next) =>
              updateProject((p) => ({ ...p, imageZoom: next }))
            }
          />
        </div>
        <input
          type="range"
          min={100}
          max={350}
          value={project.imageZoom}
          onChange={(e) =>
            updateProject(
              (p) => ({ ...p, imageZoom: Number(e.target.value) }),
              { recordHistory: false },
            )
          }
          onPointerUp={() => commitHistory?.()}
          onKeyUp={() => commitHistory?.()}
          className="w-full accent-indigo-600 cursor-pointer"
        />
      </div>

      {/* Pan X */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-300">
            ডানে-বামে (X)
          </span>
          <NumericPill
            value={project.imageX}
            min={-100}
            max={100}
            suffix=""
            onChange={(next) => updateProject((p) => ({ ...p, imageX: next }))}
          />
        </div>
        <input
          type="range"
          min={-100}
          max={100}
          value={project.imageX}
          onChange={(e) =>
            updateProject(
              (p) => ({ ...p, imageX: Number(e.target.value) }),
              { recordHistory: false },
            )
          }
          onPointerUp={() => commitHistory?.()}
          onKeyUp={() => commitHistory?.()}
          className="w-full accent-indigo-600 cursor-pointer"
        />
      </div>

      {/* Pan Y */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-300">
            উপরে-নিচে (Y)
          </span>
          <NumericPill
            value={project.imageY}
            min={-100}
            max={100}
            suffix=""
            onChange={(next) => updateProject((p) => ({ ...p, imageY: next }))}
          />
        </div>
        <input
          type="range"
          min={-100}
          max={100}
          value={project.imageY}
          onChange={(e) =>
            updateProject(
              (p) => ({ ...p, imageY: Number(e.target.value) }),
              { recordHistory: false },
            )
          }
          onPointerUp={() => commitHistory?.()}
          onKeyUp={() => commitHistory?.()}
          className="w-full accent-indigo-600 cursor-pointer"
        />
      </div>

      <button
        type="button"
        onClick={() =>
          updateProject((p) => ({
            ...p,
            imageZoom: 100,
            imageX: 0,
            imageY: 0,
          }))
        }
        className="w-full py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
      >
        ছবি আগের মতো করুন
      </button>

      {/* Custom PNG Frame Overlay */}
      <div className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
        <button
          type="button"
          onClick={() => setFrameOpen((v) => !v)}
          className="w-full px-3.5 py-2.5 flex items-center justify-between text-xs font-bold bg-white dark:bg-slate-900 cursor-pointer"
        >
          <span>আসল ফ্রেম PNG (কাস্টম টেমপ্লেট)</span>
          {frameOpen ? (
            <ChevronUp className="w-4 h-4 text-slate-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400" />
          )}
        </button>
        {frameOpen && (
          <div className="p-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
            <label className="w-full py-2 px-3 rounded-xl border border-dashed border-indigo-400 bg-indigo-50/40 dark:bg-indigo-950/30 text-xs font-semibold text-indigo-700 dark:text-indigo-300 flex items-center justify-center gap-1.5 cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              স্বচ্ছ PNG ফ্রেম আপলোড করুন
              <input
                type="file"
                accept="image/png"
                onChange={handleFrameUpload}
                className="hidden"
              />
            </label>
            {project.customFrameSrc && (
              <button
                type="button"
                onClick={() =>
                  updateProject((p) => ({ ...p, customFrameSrc: "" }))
                }
                className="w-full py-1.5 rounded-lg text-xs text-rose-600 font-semibold hover:bg-rose-50 cursor-pointer"
              >
                কাস্টম ফ্রেম সরান
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 5. LOGO TAB
// ---------------------------------------------------------------------------
export function LogoTabPanel({
  project,
  updateProject,
  commitHistory,
}: PanelProps) {
  const [badgeOpen, setBadgeOpen] = useState(false);

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const src = await fileToDataUrl(file);
    updateProject((p) => ({ ...p, logoSrc: src, showDefaultLogo: true }));
  };

  const shapes: Array<{ id: LogoShape; label: string }> = [
    { id: "original", label: "আসল" },
    { id: "square", label: "চার কোণা" },
    { id: "rounded", label: "রাউন্ডেড" },
    { id: "circle", label: "গোল" },
    { id: "pill", label: "পিল" },
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
        লোগো ও ওয়াটারমার্ক
      </h3>

      <div className="flex gap-2">
        <label className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer">
          <Upload className="w-3.5 h-3.5" />
          কাস্টম লোগো
          <input
            type="file"
            accept="image/*"
            onChange={handleLogoUpload}
            className="hidden"
          />
        </label>
        {project.logoSrc && (
          <button
            type="button"
            onClick={() => updateProject((p) => ({ ...p, logoSrc: "" }))}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs text-rose-600 font-semibold cursor-pointer"
          >
            মুছুন
          </button>
        )}
      </div>

      <div>
        <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
          পোর্টাল / পেজের নাম (ডিফল্ট লোগো টেক্সট)
        </label>
        <input
          type="text"
          value={project.portalName}
          onChange={(e) =>
            updateProject((p) => ({ ...p, portalName: e.target.value }))
          }
          className="w-full mt-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
        />
      </div>

      <div className="flex items-center justify-between gap-2 bg-slate-50 dark:bg-slate-800/50 rounded-xl p-3">
        <div>
          <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
            ডিফল্ট ওয়াটারমার্ক / লোগো
          </div>
          <div className="text-[11px] text-slate-500">
            বন্ধ করলে টেমপ্লেটের ডিফল্ট লোগো দেখাবে না
          </div>
        </div>
        <input
          type="checkbox"
          checked={project.showDefaultLogo}
          onChange={(e) =>
            updateProject((p) => ({ ...p, showDefaultLogo: e.target.checked }))
          }
          className="w-4 h-4 accent-indigo-600 cursor-pointer"
        />
      </div>

      {/* Logo Shape */}
      <div className="space-y-1.5">
        <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
          লোগোর শেপ
        </span>
        <div className="flex flex-wrap gap-1.5">
          {shapes.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => updateProject((p) => ({ ...p, logoShape: s.id }))}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                project.logoShape === s.id
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Logo Size */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-300">
            লোগোর সাইজ
          </span>
          <NumericPill
            value={project.logoSize}
            min={25}
            max={200}
            onChange={(next) =>
              updateProject((p) => ({ ...p, logoSize: next }))
            }
          />
        </div>
        <input
          type="range"
          min={25}
          max={200}
          value={project.logoSize}
          onChange={(e) =>
            updateProject(
              (p) => ({ ...p, logoSize: Number(e.target.value) }),
              { recordHistory: false },
            )
          }
          onPointerUp={() => commitHistory?.()}
          onKeyUp={() => commitHistory?.()}
          className="w-full accent-indigo-600 cursor-pointer"
        />
      </div>

      {/* Logo X / Y */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-300">
            লোগো ডানে-বামে (X)
          </span>
          <NumericPill
            value={project.logoX}
            min={-200}
            max={200}
            suffix=""
            onChange={(next) => updateProject((p) => ({ ...p, logoX: next }))}
          />
        </div>
        <input
          type="range"
          min={-200}
          max={200}
          value={project.logoX}
          onChange={(e) =>
            updateProject(
              (p) => ({ ...p, logoX: Number(e.target.value) }),
              { recordHistory: false },
            )
          }
          onPointerUp={() => commitHistory?.()}
          onKeyUp={() => commitHistory?.()}
          className="w-full accent-indigo-600 cursor-pointer"
        />
      </div>

      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-300">
            লোগো উপরে-নিচে (Y)
          </span>
          <NumericPill
            value={project.logoY}
            min={-200}
            max={200}
            suffix=""
            onChange={(next) => updateProject((p) => ({ ...p, logoY: next }))}
          />
        </div>
        <input
          type="range"
          min={-200}
          max={200}
          value={project.logoY}
          onChange={(e) =>
            updateProject(
              (p) => ({ ...p, logoY: Number(e.target.value) }),
              { recordHistory: false },
            )
          }
          onPointerUp={() => commitHistory?.()}
          onKeyUp={() => commitHistory?.()}
          className="w-full accent-indigo-600 cursor-pointer"
        />
      </div>

      {/* Logo Background Badge */}
      <div className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
        <button
          type="button"
          onClick={() => setBadgeOpen((v) => !v)}
          className="w-full px-3.5 py-2.5 flex items-center justify-between text-left bg-white dark:bg-slate-900 cursor-pointer"
        >
          <div>
            <div className="text-xs font-bold">লোগো ব্যাকগ্রাউন্ড ব্যাজ</div>
            <div className="text-[11px] text-slate-500">
              গাঢ় কার্ডে দৃশ্যমানতার জন্য
            </div>
          </div>
          {badgeOpen ? (
            <ChevronUp className="w-4 h-4 text-slate-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400" />
          )}
        </button>

        {badgeOpen && (
          <div className="p-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={project.logoBadgeEnabled}
                onChange={(e) =>
                  updateProject((p) => ({
                    ...p,
                    logoBadgeEnabled: e.target.checked,
                  }))
                }
                className="accent-indigo-600"
              />
              ব্যাজ চালু করুন
            </label>
            <input
              type="color"
              value={project.logoBadgeColor}
              onChange={(e) =>
                updateProject((p) => ({
                  ...p,
                  logoBadgeColor: e.target.value,
                }))
              }
              className="w-7 h-7 rounded border-0 cursor-pointer"
            />
          </div>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 6. TEMPLATES SWITCHER TAB
// ---------------------------------------------------------------------------
export function TemplatesTabPanel({ project, updateProject }: PanelProps) {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState<string>("সব");
  const [limit, setLimit] = useState(60);

  const counts = useMemo(() => {
    const map: Record<string, number> = { সব: TEMPLATES.length };
    for (const t of TEMPLATES) {
      map[t.category] = (map[t.category] ?? 0) + 1;
    }
    return map;
  }, []);

  const list = useMemo(() => {
    const q = search.trim().toLowerCase();
    return TEMPLATES.filter((t) => {
      if (cat !== "সব" && t.category !== cat) return false;
      if (q) {
        return (
          t.name.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [search, cat]);

  const visibleList = list.slice(0, limit);
  const moreCount = Math.max(0, list.length - visibleList.length);

  const switchTemplate = (templateId: string) => {
    const nextTpl = getTemplateById(templateId);
    updateProject((p) => ({
      ...p,
      templateId: nextTpl.id,
      projectName: nextTpl.name,
      textColor: nextTpl.palette.text,
      highlightColor: nextTpl.palette.highlight,
      fontId: nextTpl.defaultFontId,
    }));
  };

  return (
    <div className="space-y-3">
      <div>
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
          টেমপ্লেট বদলান
        </h3>
        <p className="text-[11px] text-slate-500">
          {toBanglaDigits(TEMPLATES.length)}+ টেমপ্লেট · লেখা ও ছবি অটুট থাকবে
        </p>
      </div>

      <div className="relative">
        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setLimit(60);
          }}
          placeholder="টেমপ্লেট বা ক্যাটাগরি খুঁজুন..."
          className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <div className="flex flex-wrap gap-1 max-h-32 overflow-y-auto pr-1">
        {["সব", ...TEMPLATE_CATEGORIES].map((c) => {
          const count = counts[c] ?? 0;
          if (c !== "সব" && count === 0) return null;
          const active = cat === c;
          return (
            <button
              key={c}
              type="button"
              onClick={() => {
                setCat(c);
                setLimit(60);
              }}
              className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border cursor-pointer ${
                active
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
              }`}
            >
              {c} {count}
            </button>
          );
        })}
      </div>

      <div className="space-y-1.5 max-h-[420px] overflow-y-auto pr-1">
        {list.length === 0 && (
          <div className="text-center py-6 space-y-2 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
            <p className="text-xs text-slate-500">কোনো টেমপ্লেট পাওয়া যায়নি</p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setCat("সব");
                setLimit(60);
              }}
              className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-[11px] font-semibold cursor-pointer"
            >
              ফিল্টার রিসেট
            </button>
          </div>
        )}
        {visibleList.map((t) => {
          const active = t.id === project.templateId;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => switchTemplate(t.id)}
              className={`w-full text-left px-3 py-2 rounded-xl border flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                active
                  ? "border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/40"
                  : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-300"
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  style={{ backgroundColor: t.palette.primary }}
                  className="w-5 h-5 rounded-md border border-slate-300/60 dark:border-white/30 shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                    {t.name}
                  </div>
                  <div className="text-[10px] text-slate-500 truncate">
                    {t.category}
                  </div>
                </div>
              </div>
              {active && <Check className="w-4 h-4 text-indigo-600 shrink-0" />}
            </button>
          );
        })}
        {moreCount > 0 && (
          <button
            type="button"
            onClick={() => setLimit((prev) => prev + 60)}
            className="w-full py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 cursor-pointer"
          >
            আরও দেখুন ({toBanglaDigits(moreCount)}+)
          </button>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 7. EXPORT TAB
// ---------------------------------------------------------------------------
export function ExportTabPanel({
  project,
  updateProject,
  commitHistory,
  onDownload,
  exporting,
}: PanelProps) {
  const tpl = getTemplateById(project.templateId);
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
        এক্সপোর্ট সেটিংস
      </h3>

      <div className="space-y-1.5">
        <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
          ফাইল ফরম্যাট
        </span>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() =>
              updateProject((p) => ({ ...p, exportFormat: "png" }))
            }
            className={`py-2.5 px-3 rounded-xl border text-xs font-bold cursor-pointer ${
              project.exportFormat === "png"
                ? "bg-indigo-600 text-white border-indigo-600"
                : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700"
            }`}
          >
            PNG (স্বচ্ছ ও HD)
          </button>
          <button
            type="button"
            onClick={() =>
              updateProject((p) => ({ ...p, exportFormat: "jpg" }))
            }
            className={`py-2.5 px-3 rounded-xl border text-xs font-bold cursor-pointer ${
              project.exportFormat === "jpg"
                ? "bg-indigo-600 text-white border-indigo-600"
                : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700"
            }`}
          >
            JPG (ছোট ফাইল)
          </button>
        </div>
      </div>

      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-300">
            কোয়ালিটি
          </span>
          <NumericPill
            value={project.exportQuality}
            min={60}
            max={100}
            onChange={(next) =>
              updateProject((p) => ({ ...p, exportQuality: next }))
            }
          />
        </div>
        <input
          type="range"
          min={60}
          max={100}
          value={project.exportQuality}
          onChange={(e) =>
            updateProject(
              (p) => ({
                ...p,
                exportQuality: Number(e.target.value),
              }),
              { recordHistory: false },
            )
          }
          onPointerUp={() => commitHistory?.()}
          onKeyUp={() => commitHistory?.()}
          className="w-full accent-indigo-600 cursor-pointer"
        />
      </div>

      <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-xs space-y-1">
        <div className="font-bold text-slate-800 dark:text-slate-200">
          রেজোলিউশন: {toBanglaDigits(tpl.width)} × {toBanglaDigits(tpl.height)}{" "}
          px
        </div>
        <div className="text-slate-500">
          সোশ্যাল মিডিয়া পোস্ট ও প্রিন্টের জন্য প্রস্তুত
        </div>
      </div>

      <button
        type="button"
        disabled={exporting}
        onClick={onDownload}
        className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-md shadow-indigo-600/25 cursor-pointer"
      >
        <Download className="w-4 h-4" />
        {exporting ? "ডাউনলোড তৈরি হচ্ছে..." : "কার্ড ডাউনলোড করুন"}
      </button>
    </div>
  );
}
