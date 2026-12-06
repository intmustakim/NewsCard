"use client";

import React, { Suspense, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { toJpeg, toPng } from "html-to-image";
import {
  ArrowLeft,
  BadgeCheck,
  Check,
  ClipboardPaste,
  Download,
  FolderOpen,
  Grid3X3,
  Hand,
  HelpCircle,
  Image as ImageIcon,
  Layers,
  LayoutGrid,
  Link2,
  Loader2,
  Moon,
  Newspaper,
  Palette,
  Pencil,
  Redo2,
  RefreshCw,
  Save,
  Sun,
  Type,
  Undo2,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { CardCanvas, isKnownChannelPortal } from "@/components/CardCanvas";
import { useTheme } from "@/components/ThemeProvider";
import { useLanguage } from "@/components/LanguageProvider";
import {
  ExportTabPanel,
  ImageTabPanel,
  LayersTabPanel,
  LogoTabPanel,
  StyleTabPanel,
  TemplatesTabPanel,
  TextTabPanel,
} from "@/components/editor/EditorControlPanels";
import { getTemplateById } from "@/data/templates";
import { fetchNewsFromUrl } from "@/lib/newsClient";
import { createProject, getProjectById, saveProject } from "@/lib/storage";
import { formatClockBn, toBanglaDigits } from "@/lib/utils";
import type { CardProject } from "@/types/photocard";

type EditorTab =
  | "text"
  | "layers"
  | "style"
  | "image"
  | "logo"
  | "templates"
  | "export";

function EditorStudio() {
  const params = useParams<{ templateId: string; projectId: string }>();
  const templateId = params?.templateId ?? "psd-green";
  const projectId = params?.projectId ?? "default";
  const { dark, toggleDark } = useTheme();
  const { lang, setLang } = useLanguage();
  const bn = lang === "bn";

  const [project, setProject] = useState<CardProject | null>(null);
  const [activeTab, setActiveTab] = useState<EditorTab>("text");
  const [history, setHistory] = useState<CardProject[]>([]);
  const [future, setFuture] = useState<CardProject[]>([]);
  const [editingTitle, setEditingTitle] = useState(false);
  const [saveLabel, setSaveLabel] = useState("সেভ হয়েছে");

  const [urlInput, setUrlInput] = useState("");
  const [fetchingUrl, setFetchingUrl] = useState(false);
  const [fetchError, setFetchError] = useState("");

  const [zoomPct, setZoomPct] = useState(100);
  const [editingZoom, setEditingZoom] = useState(false);
  const [zoomDraft, setZoomDraft] = useState("100");
  const [panMode, setPanMode] = useState(false);
  const [spaceDown, setSpaceDown] = useState(false);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [pencilMode, setPencilMode] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [toast, setToast] = useState("");

  const cardExportRef = useRef<HTMLDivElement | null>(null);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const projectRef = useRef<CardProject | null>(null);
  const preEditSnapshotRef = useRef<CardProject | null>(null);

  // Load or initialize project
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const existing = getProjectById(projectId);
      if (existing) {
        projectRef.current = existing;
        setProject(existing);
        setUrlInput(existing.sourceUrl || "");
        if (existing.customFontDataUrl && existing.customFontName) {
          const face = new FontFace(
            existing.customFontName,
            `url(${existing.customFontDataUrl})`,
          );
          face
            .load()
            .then((loaded) => document.fonts.add(loaded))
            .catch(() => {});
        }
      } else {
        const fresh = createProject(templateId, { id: projectId });
        fresh.id = projectId;
        saveProject(fresh);
        projectRef.current = fresh;
        setProject(fresh);
      }
    });
    return () => cancelAnimationFrame(id);
  }, [projectId, templateId]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(""), 2800);
  }, []);

  const updateProject = useCallback(
    (
      updater: (prev: CardProject) => CardProject,
      opts?: { recordHistory?: boolean },
    ) => {
      const recordHistory = opts?.recordHistory !== false;
      setProject((prev) => {
        if (!prev) return prev;
        const next = { ...updater(prev), updatedAt: Date.now() };
        projectRef.current = next;

        if (recordHistory) {
          const baseSnap = preEditSnapshotRef.current ?? prev;
          preEditSnapshotRef.current = null;
          setHistory((h) => [...h.slice(-29), baseSnap]);
          setFuture([]);
        } else if (!preEditSnapshotRef.current) {
          preEditSnapshotRef.current = prev;
        }

        setSaveLabel("সেভ হচ্ছে...");
        if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
        saveTimerRef.current = setTimeout(() => {
          saveProject(next);
          setSaveLabel(`সেভ হয়েছে ${formatClockBn(Date.now())}`);
        }, 350);
        return next;
      });
    },
    [],
  );

  const commitHistory = useCallback(() => {
    const snap = preEditSnapshotRef.current;
    if (!snap) return;
    preEditSnapshotRef.current = null;
    setHistory((h) => [...h.slice(-29), snap]);
    setFuture([]);
    if (projectRef.current) {
      saveProject(projectRef.current);
      setSaveLabel(`সেভ হয়েছে ${formatClockBn(Date.now())}`);
    }
  }, []);

  const handleManualSave = useCallback(() => {
    if (!project) return;
    saveProject(project);
    setSaveLabel(`সেভ হয়েছে ${formatClockBn(Date.now())}`);
    showToast("প্রজেক্ট ব্রাউজারে সেভ হয়েছে");
  }, [project, showToast]);

  const handleUndo = useCallback(() => {
    setHistory((h) => {
      if (h.length === 0 || !project) return h;
      const previous = h[h.length - 1];
      preEditSnapshotRef.current = null;
      projectRef.current = previous;
      setFuture((f) => [project, ...f]);
      setProject(previous);
      saveProject(previous);
      return h.slice(0, -1);
    });
  }, [project]);

  const handleRedo = useCallback(() => {
    setFuture((f) => {
      if (f.length === 0 || !project) return f;
      const next = f[0];
      preEditSnapshotRef.current = null;
      projectRef.current = next;
      setHistory((h) => [...h, project]);
      setProject(next);
      saveProject(next);
      return f.slice(1);
    });
  }, [project]);

  // Keyboard shortcuts & clipboard paste image
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inInput =
        target?.tagName === "INPUT" || target?.tagName === "TEXTAREA";

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        handleManualSave();
        return;
      }
      if (!inInput && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        if (e.shiftKey) {
          handleRedo();
        } else {
          handleUndo();
        }
        return;
      }
      if (!inInput && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y") {
        e.preventDefault();
        handleRedo();
        return;
      }
      if (
        !inInput &&
        (e.key === "ArrowUp" ||
          e.key === "ArrowDown" ||
          e.key === "ArrowLeft" ||
          e.key === "ArrowRight")
      ) {
        e.preventDefault();
        const step = e.shiftKey ? 10 : 2;
        const dx =
          e.key === "ArrowLeft" ? -step : e.key === "ArrowRight" ? step : 0;
        const dy =
          e.key === "ArrowUp" ? -step : e.key === "ArrowDown" ? step : 0;
        updateProject((p) => ({
          ...p,
          textOffsetX: Math.max(-200, Math.min(200, p.textOffsetX + dx)),
          textOffsetY: Math.max(-200, Math.min(200, p.textOffsetY + dy)),
        }));
        return;
      }
      if (!inInput && e.code === "Space") {
        e.preventDefault();
        setSpaceDown(true);
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === "Space") setSpaceDown(false);
    };

    const onPaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of Array.from(items)) {
        if (item.type.startsWith("image/")) {
          const blob = item.getAsFile();
          if (!blob) continue;
          const reader = new FileReader();
          reader.onload = () => {
            const dataUrl = String(reader.result ?? "");
            if (dataUrl) {
              updateProject((p) => ({ ...p, imageSrc: dataUrl }));
              showToast("ক্লিপবোর্ড থেকে ছবি কার্ডে বসানো হয়েছে");
            }
          };
          reader.readAsDataURL(blob);
          break;
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("paste", onPaste);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("paste", onPaste);
    };
  }, [handleManualSave, handleUndo, handleRedo, updateProject, showToast]);

  const handleFetchNews = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    setFetchingUrl(true);
    setFetchError("");
    try {
      const fetched = await fetchNewsFromUrl(trimmed);
      const fetchedPortal = fetched.siteName || "";
      const fetchedDomain = fetched.domain || "";
      updateProject((p) => {
        const nextPortal = fetchedPortal || p.portalName;
        const nextDomain = fetchedDomain || p.websiteUrl;
        const useFetchedLogo =
          fetched.logoDataUrl &&
          !isKnownChannelPortal(nextPortal, nextDomain);
        return {
          ...p,
          sourceUrl: fetched.url,
          headline: fetched.title || p.headline,
          highlightedWords: [],
          imageSrc: fetched.imageDataUrl || p.imageSrc,
          imageZoom: 100,
          imageX: 0,
          imageY: 0,
          websiteUrl: nextDomain,
          portalName: nextPortal,
          logoSrc: useFetchedLogo ? fetched.logoDataUrl : p.logoSrc,
          dateText: fetched.publishedDateBn,
          categoryBadge: fetched.section || p.categoryBadge,
        };
      });
      showToast("নিউজ লিংক থেকে শিরোনাম ও ছবি আনা হয়েছে!");
    } catch (err) {
      setFetchError(
        err instanceof Error ? err.message : "নিউজ লিংক লোড করা যায়নি।",
      );
    } finally {
      setFetchingUrl(false);
    }
  };

  const handleDownload = async () => {
    if (!project || !cardExportRef.current) return;
    const tpl = getTemplateById(project.templateId);
    const baseW = tpl.isQuote ? 1200 : 1000;
    const baseH = tpl.isQuote ? 1500 : 1000;
    const pixelRatio = tpl.width / baseW;

    setExporting(true);
    await new Promise((r) => requestAnimationFrame(r));
    try {
      const options = {
        width: baseW,
        height: baseH,
        pixelRatio,
        quality: project.exportQuality / 100,
        style: {
          transform: "scale(1)",
          transformOrigin: "top left",
        },
        cacheBust: false,
      };

      let dataUrl = "";
      try {
        dataUrl =
          project.exportFormat === "jpg"
            ? await toJpeg(cardExportRef.current, {
                ...options,
                backgroundColor: "#ffffff",
              })
            : await toPng(cardExportRef.current, options);
      } catch {
        // Fallback if remote font stylesheet blocks CSS rule reading
        dataUrl =
          project.exportFormat === "jpg"
            ? await toJpeg(cardExportRef.current, {
                ...options,
                skipFonts: true,
                backgroundColor: "#ffffff",
              })
            : await toPng(cardExportRef.current, {
                ...options,
                skipFonts: true,
              });
      }

      const link = document.createElement("a");
      const safeName = (project.projectName || "photocard")
        .replace(/[^\p{L}\p{N}_-]+/gu, "-")
        .slice(0, 40);
      link.download = `${safeName}-${Date.now()}.${project.exportFormat}`;
      link.href = dataUrl;
      link.click();
      showToast(`HD ${project.exportFormat.toUpperCase()} কার্ড ডাউনলোড হয়েছে!`);
    } catch {
      showToast("এক্সপোর্টে সমস্যা হয়েছে — ছবি পরিবর্তন করে আবার চেষ্টা করুন।");
    } finally {
      setExporting(false);
    }
  };

  const handleDropImage = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      updateProject((p) => ({ ...p, imageSrc: String(reader.result ?? "") }));
      showToast("ড্রপ করা ছবি বসানো হয়েছে");
    };
    reader.readAsDataURL(file);
  };

  const handlePasteButton = async () => {
    try {
      const items = await navigator.clipboard.read();
      for (const item of items) {
        const imageType = item.types.find((t) => t.startsWith("image/"));
        if (imageType) {
          const blob = await item.getType(imageType);
          const reader = new FileReader();
          reader.onload = () => {
            updateProject((p) => ({
              ...p,
              imageSrc: String(reader.result ?? ""),
            }));
            showToast("ক্লিপবোর্ড ছবি পেস্ট হয়েছে!");
          };
          reader.readAsDataURL(blob);
          return;
        }
      }
      showToast("ক্লিপবোর্ডে কোনো ছবি পাওয়া যায়নি (ছবি কপি করে Ctrl+V চাপুন)");
    } catch {
      showToast("ক্যানভাসে ক্লিক করে Ctrl+V চাপুন");
    }
  };

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <Loader2 className="w-7 h-7 animate-spin text-indigo-600" />
      </div>
    );
  }

  const tpl = getTemplateById(project.templateId);
  const displayWidth = Math.round(
    (tpl.isQuote ? 410 : 480) * (zoomPct / 100),
  );
  const panningActive = panMode || spaceDown;

  const railItems: Array<{
    id: EditorTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: "text", label: bn ? "টেক্সট" : "Text", icon: Type },
    { id: "layers", label: bn ? "লেয়ার" : "Layers", icon: Layers },
    { id: "style", label: bn ? "স্টাইল" : "Style", icon: Palette },
    { id: "image", label: bn ? "ছবি" : "Image", icon: ImageIcon },
    { id: "logo", label: bn ? "লোগো" : "Logo", icon: BadgeCheck },
    { id: "templates", label: bn ? "টেমপ্লেট" : "Templates", icon: LayoutGrid },
    { id: "export", label: bn ? "এক্সপোর্ট" : "Export", icon: Download },
  ];

  return (
    <div className="h-screen flex flex-col bg-white dark:bg-[#050507] overflow-hidden">
      {/* Top Studio Header */}
      <header className="h-14 border-b border-black/[0.06] dark:border-white/[0.08] bg-white/95 dark:bg-[#050507]/95 backdrop-blur px-3 sm:px-4 flex items-center justify-between gap-2 shrink-0 z-30">
        {/* Left: Back + Logo + Project Title */}
        <div className="flex items-center gap-2 min-w-0">
          <Link
            href="/templates"
            title={bn ? "টেমপ্লেট গ্যালারিতে ফিরুন" : "Back to templates"}
            aria-label={bn ? "টেমপ্লেটে ফিরুন" : "Back to templates"}
            className="w-8 h-8 rounded-full hover:bg-zinc-100 dark:hover:bg-white/10 flex items-center justify-center text-[#09090B] dark:text-zinc-200 shrink-0 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>

          <div className="w-8 h-8 rounded-lg bg-[#09090B] dark:bg-white text-white dark:text-[#09090B] flex items-center justify-center shrink-0">
            <Newspaper className="w-4 h-4" />
          </div>

          <div className="min-w-0 hidden sm:block">
            <div className="flex items-center gap-1.5">
              {editingTitle ? (
                <input
                  type="text"
                  autoFocus
                  value={project.projectName}
                  onChange={(e) =>
                    updateProject((p) => ({
                      ...p,
                      projectName: e.target.value,
                    }))
                  }
                  onBlur={() => setEditingTitle(false)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") setEditingTitle(false);
                  }}
                  className="px-2 py-0.5 rounded-lg border border-indigo-500 bg-white dark:bg-zinc-900 text-xs font-bold w-36 focus:outline-none"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setEditingTitle(true)}
                  title={bn ? "প্রজেক্টের নাম বদলাতে ক্লিক করুন" : "Click to rename project"}
                  className="text-xs font-extrabold text-zinc-950 dark:text-white inline-flex items-center gap-1 hover:text-indigo-600 dark:hover:text-indigo-400 truncate max-w-[140px] cursor-pointer"
                >
                  {project.projectName}
                  <Pencil className="w-3 h-3 text-zinc-400 shrink-0" />
                </button>
              )}
            </div>
            <div className="text-[11px] text-zinc-500 flex items-center gap-1.5 truncate max-w-[230px]">
              <span className="truncate">{project.headline}</span>
              <span className="text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-0.5 shrink-0 font-semibold">
                <Check className="w-3 h-3" /> {saveLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Center: Inline News URL Input */}
        <form
          onSubmit={handleFetchNews}
          className="flex-1 max-w-md mx-2 hidden md:flex items-center gap-1.5 bg-zinc-100/90 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-full px-3.5 py-1 focus-within:border-zinc-950 dark:focus-within:border-white"
        >
          <Link2 className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
          <input
            id="editor-news-url-desktop"
            name="editorNewsUrl"
            type="url"
            value={urlInput}
            onChange={(e) => {
              setUrlInput(e.target.value);
              if (fetchError) setFetchError("");
            }}
            placeholder={
              bn ? "এখানে নিউজের লিংক পেস্ট করুন..." : "Paste a news URL here..."
            }
            aria-label={bn ? "নিউজের লিংক" : "News article URL"}
            className="flex-1 bg-transparent text-xs text-zinc-950 dark:text-white placeholder:text-zinc-400 focus:outline-none py-1"
          />
          {urlInput && (
            <button
              type="button"
              aria-label={bn ? "লিংক মুছুন" : "Clear link"}
              onClick={() => setUrlInput("")}
              className="p-0.5 text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          {urlInput.trim() && (
            <button
              type="submit"
              disabled={fetchingUrl}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 text-[11px] font-extrabold hover:bg-indigo-600 dark:hover:bg-indigo-500 dark:hover:text-white cursor-pointer"
            >
              {fetchingUrl ? (
                <Loader2 className="w-3 h-3 animate-spin" />
              ) : (
                <RefreshCw className="w-3 h-3" />
              )}
              {fetchingUrl ? (bn ? "আনা হচ্ছে..." : "Fetching...") : bn ? "আনুন" : "Fetch"}
            </button>
          )}
        </form>

        {/* Right Actions */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleManualSave}
            title={bn ? "সেভ করুন (Ctrl+S)" : "Save (Ctrl+S)"}
            className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-800 text-xs font-bold hover:border-zinc-950 dark:hover:border-white cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" /> {bn ? "সেভ" : "Save"}
          </button>

          <div className="hidden sm:inline-flex rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-zinc-900 p-0.5 text-[11px] font-extrabold">
            <button
              type="button"
              onClick={() =>
                updateProject((p) => ({ ...p, exportFormat: "png" }))
              }
              className={`px-2.5 py-0.5 rounded-full cursor-pointer ${
                project.exportFormat === "png"
                  ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 shadow-xs"
                  : "text-zinc-500"
              }`}
            >
              PNG
            </button>
            <button
              type="button"
              onClick={() =>
                updateProject((p) => ({ ...p, exportFormat: "jpg" }))
              }
              className={`px-2.5 py-0.5 rounded-full cursor-pointer ${
                project.exportFormat === "jpg"
                  ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 shadow-xs"
                  : "text-zinc-500"
              }`}
            >
              JPG
            </button>
          </div>

          <Link
            href="/my-work"
            className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-800 text-xs font-bold hover:border-zinc-950 dark:hover:border-white"
          >
            <FolderOpen className="w-3.5 h-3.5" /> {bn ? "আমার কাজ" : "My Work"}
          </Link>

          <div
            role="group"
            aria-label={bn ? "ভাষা পরিবর্তন" : "Switch language"}
            className="hidden sm:inline-flex items-center p-0.5 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-[11px] font-bold"
          >
            <button
              type="button"
              onClick={() => setLang("bn")}
              className={`px-2 py-0.5 rounded-full cursor-pointer ${
                bn
                  ? "bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs"
                  : "text-zinc-500"
              }`}
            >
              বাং
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-2 py-0.5 rounded-full cursor-pointer ${
                !bn
                  ? "bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs"
                  : "text-zinc-500"
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={toggleDark}
            aria-label={dark ? (bn ? "লাইট মোড" : "Light Mode") : bn ? "ডার্ক মোড" : "Dark Mode"}
            className="w-8 h-8 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-center justify-center text-zinc-700 dark:text-zinc-200 hover:border-zinc-950 dark:hover:border-white cursor-pointer"
          >
            {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            disabled={exporting}
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#09090B] hover:bg-zinc-800 dark:bg-white dark:text-[#09090B] dark:hover:bg-zinc-200 disabled:opacity-60 text-white text-xs font-bold cursor-pointer transition-colors"
          >
            {exporting ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Download className="w-3.5 h-3.5" />
            )}
            {bn ? "ডাউনলোড" : "Download"}
          </button>
        </div>
      </header>

      {/* Mobile URL Bar */}
      <form
        onSubmit={handleFetchNews}
        className="md:hidden border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-3 py-1.5 flex items-center gap-1.5"
      >
        <Link2 className="w-4 h-4 text-slate-400 shrink-0" />
        <input
          id="editor-news-url-mobile"
          name="editorNewsUrlMobile"
          aria-label="নিউজের লিংক"
          type="url"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          placeholder="নিউজের লিংক পেস্ট করুন..."
          className="flex-1 bg-transparent text-xs focus:outline-none py-1"
        />
        <button
          type="submit"
          disabled={fetchingUrl || !urlInput.trim()}
          className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-xs font-bold disabled:opacity-50"
        >
          {fetchingUrl ? "..." : "আনুন"}
        </button>
      </form>

      {fetchError && (
        <div className="bg-rose-50 dark:bg-rose-950/60 border-b border-rose-200 dark:border-rose-900 px-4 py-1.5 text-xs text-rose-700 dark:text-rose-300 flex items-center justify-between">
          <span>{fetchError}</span>
          <button type="button" onClick={() => setFetchError("")}>
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main 3-Column Studio Body */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
        {/* Left Vertical Rail (Desktop) */}
        <aside
          aria-label="এডিটর টুলস"
          className="hidden lg:flex w-[76px] border-r border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#050507] flex-col items-center justify-between py-3 shrink-0"
        >
          <div className="flex flex-col items-center gap-1.5 w-full px-1.5">
            {railItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full py-2.5 rounded-xl flex flex-col items-center gap-1 text-[11px] font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-[#09090B] text-white dark:bg-white dark:text-[#09090B] shadow-xs"
                      : "text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/10 hover:text-[#09090B] dark:hover:text-white"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setShowShortcuts(true)}
            title="কীবোর্ড শর্টকাট"
            aria-label="কীবোর্ড শর্টকাট"
            className="w-9 h-9 rounded-full border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-500 hover:text-zinc-950 dark:hover:text-white cursor-pointer transition-colors"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        </aside>

        {/* Center Studio Canvas */}
        <main
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDropImage}
          onWheel={(e) => {
            if (e.ctrlKey || e.metaKey) {
              e.preventDefault();
              setZoomPct((z) =>
                Math.max(40, Math.min(180, z - Math.sign(e.deltaY) * 10)),
              );
            }
          }}
          onMouseDown={(e) => {
            if (!panningActive) return;
            const startX = e.clientX - panOffset.x;
            const startY = e.clientY - panOffset.y;
            const move = (ev: MouseEvent) => {
              setPanOffset({ x: ev.clientX - startX, y: ev.clientY - startY });
            };
            const up = () => {
              window.removeEventListener("mousemove", move);
              window.removeEventListener("mouseup", up);
            };
            window.addEventListener("mousemove", move);
            window.addEventListener("mouseup", up);
          }}
          className={`flex-1 studio-grid-bg relative flex flex-col items-center justify-start overflow-auto p-4 sm:p-6 ${
            panningActive ? "cursor-grab active:cursor-grabbing" : ""
          }`}
        >
          {/* Floating Canvas Toolbar */}
          <div className="sticky top-0 z-20 mb-5 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-xl border border-zinc-200/90 dark:border-zinc-800 rounded-full px-3 py-1.5 shadow-lg shadow-zinc-950/5 flex flex-wrap items-center gap-1 text-xs">
            <button
              type="button"
              aria-label={bn ? "আনডু" : "Undo"}
              disabled={history.length === 0}
              onClick={handleUndo}
              title={bn ? "পিছনে যান (Ctrl+Z)" : "Undo (Ctrl+Z)"}
              className="p-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-30 cursor-pointer"
            >
              <Undo2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label={bn ? "রিডু" : "Redo"}
              disabled={future.length === 0}
              onClick={handleRedo}
              title={bn ? "সামনে যান (Ctrl+Y)" : "Redo (Ctrl+Y)"}
              className="p-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-30 cursor-pointer"
            >
              <Redo2 className="w-4 h-4" />
            </button>

            <span className="w-px h-4 bg-zinc-200 dark:bg-zinc-800 mx-0.5" />

            <button
              type="button"
              onClick={() => setPanMode((v) => !v)}
              title={
                bn
                  ? "ডিজাইন ডানে-বামে সরাতে ক্লিক করুন অথবা Space চেপে টানুন"
                  : "Toggle Pan or hold Space + Drag"
              }
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-bold cursor-pointer ${
                panningActive
                  ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
                  : "hover:bg-zinc-100 dark:hover:bg-zinc-800"
              }`}
            >
              <Hand className="w-3.5 h-3.5" /> {bn ? "সরান" : "Pan"}
            </button>

            <button
              type="button"
              aria-label={bn ? "ছোট করুন" : "Zoom out"}
              onClick={() => setZoomPct((z) => Math.max(40, z - 10))}
              className="p-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            {editingZoom ? (
              <input
                type="number"
                autoFocus
                min={40}
                max={180}
                value={zoomDraft}
                onChange={(e) => setZoomDraft(e.target.value)}
                onBlur={() => {
                  const n = Number(zoomDraft);
                  if (!Number.isNaN(n)) {
                    setZoomPct(Math.max(40, Math.min(180, Math.round(n))));
                  }
                  setEditingZoom(false);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    const n = Number(zoomDraft);
                    if (!Number.isNaN(n)) {
                      setZoomPct(Math.max(40, Math.min(180, Math.round(n))));
                    }
                    setEditingZoom(false);
                  } else if (e.key === "Escape") {
                    setEditingZoom(false);
                  }
                }}
                className="w-14 px-1.5 py-0.5 rounded-full border border-indigo-500 bg-white dark:bg-zinc-900 font-bold text-center focus:outline-none"
              />
            ) : (
              <button
                type="button"
                title={bn ? "ক্লিক করে জুম লিখুন" : "Click to enter zoom"}
                onClick={() => {
                  setZoomDraft(String(zoomPct));
                  setEditingZoom(true);
                }}
                className="px-2.5 py-0.5 rounded-full border border-zinc-200 dark:border-zinc-800 font-bold min-w-[48px] text-center hover:border-zinc-950 dark:hover:border-white cursor-pointer"
              >
                {bn ? `${toBanglaDigits(zoomPct)}%` : `${zoomPct}%`}
              </button>
            )}
            <button
              type="button"
              aria-label={bn ? "বড় করুন" : "Zoom in"}
              onClick={() => setZoomPct((z) => Math.min(180, z + 10))}
              className="p-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            {(zoomPct !== 100 || panOffset.x !== 0 || panOffset.y !== 0) && (
              <button
                type="button"
                onClick={() => {
                  setZoomPct(100);
                  setPanOffset({ x: 0, y: 0 });
                }}
                title={bn ? "১০০% জুম ও কেন্দ্রস্থলে ফিরুন" : "Reset zoom & pan"}
                className="px-2.5 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 hover:bg-indigo-600 hover:text-white font-bold cursor-pointer"
              >
                {bn ? "রিসেট" : "Reset"}
              </button>
            )}

            <span className="hidden sm:inline text-zinc-400 px-1.5 font-semibold">
              {bn
                ? `${toBanglaDigits(tpl.width)} × ${toBanglaDigits(tpl.height)}`
                : `${tpl.width} × ${tpl.height}`}{" "}
              px
            </span>

            <span className="w-px h-4 bg-zinc-200 dark:bg-zinc-800 mx-0.5" />

            <button
              type="button"
              onClick={() => setPencilMode((v) => !v)}
              title={
                bn
                  ? "কার্ডের যেকোনো জায়গায় ক্লিক করে টেক্সট যোগ করুন"
                  : "Click canvas to add free text"
              }
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-bold cursor-pointer ${
                pencilMode
                  ? "bg-indigo-600 text-white"
                  : "hover:bg-zinc-100 dark:hover:bg-zinc-800"
              }`}
            >
              <Pencil className="w-3.5 h-3.5" /> {bn ? "পেন্সিল" : "Text"}
            </button>

            <button
              type="button"
              onClick={handlePasteButton}
              title={bn ? "কপি করা ছবি পেস্ট করুন (Ctrl+V)" : "Paste image (Ctrl+V)"}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 font-bold cursor-pointer"
            >
              <ClipboardPaste className="w-3.5 h-3.5" /> {bn ? "পেস্ট" : "Paste"}
            </button>

            <button
              type="button"
              onClick={() => setShowGrid((v) => !v)}
              title={
                bn
                  ? "সঠিক অবস্থানের জন্য রুল-অব-থার্ডস গ্রিড দেখান (এক্সপোর্টে থাকবে না)"
                  : "Rule-of-thirds overlay (not exported)"
              }
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-bold cursor-pointer ${
                showGrid
                  ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
                  : "hover:bg-zinc-100 dark:hover:bg-zinc-800"
              }`}
            >
              <Grid3X3 className="w-3.5 h-3.5" /> {bn ? "গ্রিড" : "Grid"}
            </button>
          </div>

          {pencilMode && (
            <div className="mb-3 px-4 py-1.5 rounded-full bg-indigo-600 text-white text-xs font-bold shadow-md">
              কার্ডের যেকোনো স্থানে ক্লিক করুন — সেখানে নতুন লেখা বসে যাবে
            </div>
          )}

          {/* Rendered Card Stage */}
          <div
            style={{
              transform: `translate(${panOffset.x}px, ${panOffset.y}px)`,
            }}
            className="my-auto pb-4 relative"
          >
            <div className="relative rounded-lg shadow-2xl">
              <CardCanvas
                project={project}
                displayWidth={displayWidth}
                interactive={!exporting}
                pencilMode={pencilMode}
                exportRef={cardExportRef}
              onCanvasClick={(xPct, yPct) => {
                if (!pencilMode) return;
                updateProject((p) => ({
                  ...p,
                  freeTexts: [
                    ...p.freeTexts,
                    {
                      id: `ft-${Date.now()}`,
                      text: "নতুন লেখা",
                      x: xPct,
                      y: yPct,
                      fontSize: 34,
                      color: "#ffffff",
                      bgMode: "black",
                    },
                  ],
                }));
                setPencilMode(false);
                setActiveTab("text");
              }}
              onImageDrag={(dx, dy) =>
                updateProject(
                  (p) => ({
                    ...p,
                    imageX: Math.max(-100, Math.min(100, p.imageX + dx * 2)),
                    imageY: Math.max(-100, Math.min(100, p.imageY + dy * 2)),
                  }),
                  { recordHistory: false },
                )
              }
              onImageZoomDrag={(dz, dx, dy) =>
                updateProject(
                  (p) => ({
                    ...p,
                    imageZoom: Math.max(100, Math.min(350, p.imageZoom + dz)),
                    imageX: Math.max(-100, Math.min(100, p.imageX + dx)),
                    imageY: Math.max(-100, Math.min(100, p.imageY + dy)),
                  }),
                  { recordHistory: false },
                )
              }
              onTextDrag={(dx, dy) =>
                updateProject(
                  (p) => ({
                    ...p,
                    textOffsetX: Math.max(
                      -200,
                      Math.min(200, p.textOffsetX + dx),
                    ),
                    textOffsetY: Math.max(
                      -200,
                      Math.min(200, p.textOffsetY + dy),
                    ),
                  }),
                  { recordHistory: false },
                )
              }
              onLogoDrag={(dx, dy) =>
                updateProject(
                  (p) => ({
                    ...p,
                    logoX: Math.max(-200, Math.min(200, p.logoX + dx)),
                    logoY: Math.max(-200, Math.min(200, p.logoY + dy)),
                  }),
                  { recordHistory: false },
                )
              }
              onFreeTextDrag={(id, xPct, yPct) =>
                updateProject(
                  (p) => ({
                    ...p,
                    freeTexts: p.freeTexts.map((ft) =>
                      ft.id === id ? { ...ft, x: xPct, y: yPct } : ft,
                    ),
                  }),
                  { recordHistory: false },
                )
              }
              onDragEnd={commitHistory}
            />
              {showGrid && !exporting && (
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 z-40"
                >
                  <div className="absolute left-1/3 inset-y-0 w-px bg-indigo-400/55" />
                  <div className="absolute left-2/3 inset-y-0 w-px bg-indigo-400/55" />
                  <div className="absolute top-1/3 inset-x-0 h-px bg-indigo-400/55" />
                  <div className="absolute top-2/3 inset-x-0 h-px bg-indigo-400/55" />
                </div>
              )}
            </div>
          </div>

          {/* User-friendly subtle interaction tip */}
          <div className="mt-1 mb-2 text-[11px] font-medium text-zinc-500 dark:text-zinc-400 hidden sm:flex items-center gap-3 select-none">
            <span>
              {bn
                ? "টেনে শিরোনাম, ছবি ও লোগো সরান"
                : "Drag headlines, photos & logos directly"}
            </span>
            <span>·</span>
            <span>
              {bn
                ? "ছবি ড্রপ / Ctrl+V দিয়ে পেস্ট করুন"
                : "Drop image or Ctrl+V to paste"}
            </span>
            <span>·</span>
            <span>
              {bn ? "অ্যারো কী দিয়ে সূক্ষ্ম নাজিং" : "Arrow keys to nudge"}
            </span>
          </div>
        </main>

        {/* Right Control Panel */}
        <aside
          aria-label="এডিটর কন্ট্রোল প্যানেল"
          className="w-full lg:w-[356px] h-[340px] lg:h-auto border-t lg:border-t-0 lg:border-l border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#050507] overflow-y-auto p-4 shrink-0"
        >
          {activeTab === "text" && (
            <TextTabPanel
              project={project}
              updateProject={updateProject}
              commitHistory={commitHistory}
              onStartPencilMode={() => setPencilMode(true)}
            />
          )}
          {activeTab === "layers" && (
            <LayersTabPanel
              project={project}
              updateProject={updateProject}
              commitHistory={commitHistory}
            />
          )}
          {activeTab === "style" && (
            <StyleTabPanel
              project={project}
              updateProject={updateProject}
              commitHistory={commitHistory}
            />
          )}
          {activeTab === "image" && (
            <ImageTabPanel
              project={project}
              updateProject={updateProject}
              commitHistory={commitHistory}
            />
          )}
          {activeTab === "logo" && (
            <LogoTabPanel
              project={project}
              updateProject={updateProject}
              commitHistory={commitHistory}
            />
          )}
          {activeTab === "templates" && (
            <TemplatesTabPanel
              project={project}
              updateProject={updateProject}
              commitHistory={commitHistory}
            />
          )}
          {activeTab === "export" && (
            <ExportTabPanel
              project={project}
              updateProject={updateProject}
              commitHistory={commitHistory}
              onDownload={handleDownload}
              exporting={exporting}
            />
          )}
        </aside>

        {/* Mobile Bottom Tool Bar */}
        <nav className="lg:hidden border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-1 py-1 flex items-center justify-around shrink-0">
          {railItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`px-2 py-1.5 rounded-xl flex flex-col items-center gap-0.5 text-[10px] font-bold ${
                  active
                    ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
                    : "text-zinc-500"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Keyboard Shortcuts Modal */}
      {showShortcuts && (
        <div
          onClick={() => setShowShortcuts(false)}
          className="fixed inset-0 z-50 bg-zinc-950/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl max-w-md w-full p-5 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-black text-base text-zinc-950 dark:text-white">
                {bn ? "কীবোর্ড শর্টকাট" : "Keyboard Shortcuts"}
              </h3>
              <button
                type="button"
                onClick={() => setShowShortcuts(false)}
                className="w-8 h-8 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2.5 text-xs">
              {[
                [bn ? "প্রিভিউ যেকোনো জায়গায় সরান" : "Pan canvas stage", "Space + Drag"],
                [bn ? "প্রিভিউ ছোট-বড় করুন (Zoom)" : "Zoom in/out", "Ctrl + Scroll"],
                [bn ? "প্রজেক্ট সেভ করুন" : "Save draft", "Ctrl + S"],
                [bn ? "পিছনের ধাপে ফিরুন (Undo)" : "Undo", "Ctrl + Z"],
                [bn ? "পরের ধাপে যান (Redo)" : "Redo", "Ctrl + Y / Ctrl+Shift+Z"],
                [bn ? "শিরোনাম সূক্ষ্ম সরান" : "Nudge headline", "Arrow (Shift + 10px)"],
                [bn ? "কার্ডে কপি করা ছবি পেস্ট" : "Paste copied image", "Ctrl + V"],
                [bn ? "কার্ডে শিরোনাম, ছবি বা লোগো সরান" : "Move headline/photo/logo", bn ? "টেনে ধরুন" : "Drag directly"],
              ].map(([desc, key]) => (
                <div
                  key={desc}
                  className="flex items-center justify-between py-1.5 border-b border-zinc-100 dark:border-zinc-800 last:border-0"
                >
                  <span className="text-zinc-600 dark:text-zinc-300">
                    {desc}
                  </span>
                  <kbd className="px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 font-bold text-zinc-900 dark:text-zinc-100">
                    {key}
                  </kbd>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 text-xs font-extrabold shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}

export default function EditorPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
          <Loader2 className="w-7 h-7 animate-spin text-indigo-600" />
        </div>
      }
    >
      <EditorStudio />
    </Suspense>
  );
}
