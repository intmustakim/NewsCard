"use client";

import React from "react";
import {
  Award,
  BellRing,
  Briefcase,
  Cake,
  CheckCircle2,
  Droplet,
  Flame,
  Heart,
  HelpCircle,
  ListChecks,
  MessageCircle,
  Mic,
  MoonStar,
  Play,
  Quote,
  Radio,
  Repeat2,
  Sparkles,
  Star,
  Tag,
  TrendingUp,
  Trophy,
} from "lucide-react";
import { getFontById } from "@/data/fonts";
import { getTemplateById } from "@/data/templates";
import { DEFAULT_NEWS_PHOTO } from "@/lib/utils";
import type { CardProject, LayerKind } from "@/types/photocard";

interface CardCanvasProps {
  project: CardProject;
  /** Target visual width in px; height scales proportionally */
  displayWidth?: number;
  interactive?: boolean;
  pencilMode?: boolean;
  onCanvasClick?: (xPct: number, yPct: number) => void;
  onImageDrag?: (dxPct: number, dyPct: number) => void;
  onImageZoomDrag?: (deltaZoom: number, dxPct: number, dyPct: number) => void;
  onTextDrag?: (dxPx: number, dyPx: number) => void;
  onLogoDrag?: (dxPx: number, dyPx: number) => void;
  onFreeTextDrag?: (id: string, xPct: number, yPct: number) => void;
  onDragEnd?: () => void;
  exportRef?: React.Ref<HTMLDivElement>;
}

function getContrastText(hex: string): "#0f172a" | "#ffffff" {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
        .split("")
        .map((c) => c + c)
        .join("")
      : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return "#ffffff";
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62 ? "#0f172a" : "#ffffff";
}

function renderHeadlineWithPhrases(
  text: string,
  phrases: string[],
  highlightColor: string,
) {
  const cleanPhrases = phrases.map((p) => p.trim()).filter(Boolean);
  if (cleanPhrases.length === 0) return text;
  const escaped = cleanPhrases
    .sort((a, b) => b.length - a.length)
    .map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const regex = new RegExp(`(${escaped.join("|")})`, "g");
  return text.split(regex).map((part, idx) =>
    cleanPhrases.includes(part) ? (
      <span key={`${part}-${idx}`} style={{ color: highlightColor }}>
        {part}
      </span>
    ) : (
      <React.Fragment key={`${part}-${idx}`}>{part}</React.Fragment>
    ),
  );
}

export function isKnownChannelPortal(portalName: string, websiteUrl: string): boolean {
  const key = `${portalName} ${websiteUrl}`.toLowerCase();
  return /prothom|প্রথম|bbc|বিবিসি|shyamal|শ্যামল|jamuna|যমুনা|somoy|সময়|dailystar|ডেইলি স্টার|kaler|কালের|ittefaq|ইত্তেফাক|channeli|চ্যানেল আই|dhakapost|ঢাকা পোস্ট|jagonews|জাগো|bdnews24|বিডিনিউজ/.test(
    key,
  );
}

function renderChannelBrandLogo(
  portalName: string,
  websiteUrl: string,
  darkSurface: boolean,
  primary: string,
  secondary: string,
) {
  const key = `${portalName} ${websiteUrl}`.toLowerCase();
  const textInk = darkSurface ? "#ffffff" : "#0f172a";

  // 1. প্রথম আলো (Prothom Alo)
  if (key.includes("prothom") || key.includes("প্রথম")) {
    return (
      <div className="inline-flex items-center gap-2.5 whitespace-nowrap">
        <span className="relative w-10 h-10 flex items-center justify-center shrink-0">
          <svg viewBox="0 0 40 40" className="w-10 h-10">
            <circle cx="20" cy="20" r="14" fill="#ef4444" />
            <circle cx="20" cy="20" r="18" fill="none" stroke="#ef4444" strokeWidth="2.5" strokeDasharray="3 3" />
          </svg>
        </span>
        <span
          style={{
            color: darkSurface ? "#ffffff" : "#111827",
            fontFamily: "'Noto Serif Bengali', serif",
          }}
          className="font-black text-[30px] tracking-tight"
        >
          প্রথম <span className="text-red-500">আলো</span>
        </span>
      </div>
    );
  }

  // 2. BBC News বাংলা
  if (key.includes("bbc") || key.includes("বিবিসি")) {
    const boxBg = darkSurface ? "#ffffff" : "#b91c1c";
    const boxFg = darkSurface ? "#0f172a" : "#ffffff";
    return (
      <div className="inline-flex items-center gap-2 whitespace-nowrap">
        <div className="flex items-center gap-1">
          {["B", "B", "C"].map((ch, idx) => (
            <span
              key={idx}
              style={{ backgroundColor: boxBg, color: boxFg }}
              className="w-8 h-8 rounded-[3px] font-black text-[20px] flex items-center justify-center leading-none"
            >
              {ch}
            </span>
          ))}
        </div>
        <span
          style={{ color: textInk }}
          className="font-extrabold text-[23px] tracking-tight"
        >
          NEWS <span className="text-red-500">বাংলা</span>
        </span>
      </div>
    );
  }

  // 3. শ্যামল সিলেট (Shyamal Sylhet — iconic dual-tone wordmark)
  if (key.includes("shyamal") || key.includes("শ্যামল")) {
    return (
      <div className="inline-flex flex-col items-end leading-none whitespace-nowrap">
        <span
          style={{ color: darkSurface ? "#cbd5e1" : "#475569" }}
          className="text-[11px] font-bold tracking-wider mb-0.5"
        >
          নতুন শতাব্দীর দৈনিক
        </span>
        <span className="font-black text-[30px] tracking-tight">
          <span style={{ color: darkSurface ? "#f87171" : "#dc2626" }}>
            শ্যামল
          </span>{" "}
          <span style={{ color: darkSurface ? "#34d399" : "#059669" }}>
            সিলেট
          </span>
        </span>
      </div>
    );
  }

  // 4. যমুনা টিভি (Jamuna TV)
  if (key.includes("jamuna") || key.includes("যমুনা")) {
    return (
      <div className="inline-flex items-center gap-2 whitespace-nowrap">
        <span className="px-2.5 py-1 rounded-md bg-red-600 text-white font-black text-[19px] tracking-wider shadow-xs">
          JTV
        </span>
        <span
          style={{ color: textInk }}
          className="font-black text-[27px] tracking-tight"
        >
          যমুনা <span className="text-sky-500">টিভি</span>
        </span>
      </div>
    );
  }

  // 5. সময় টিভি (Somoy TV)
  if (key.includes("somoy") || key.includes("সময়")) {
    return (
      <div className="inline-flex items-center gap-2 whitespace-nowrap">
        <span className="w-10 h-10 rounded-full bg-amber-400 text-zinc-950 border-2 border-zinc-950 font-black text-[20px] flex items-center justify-center shadow-xs">
          স
        </span>
        <span
          style={{ color: textInk }}
          className="font-black text-[27px] tracking-tight"
        >
          সময় <span className="text-amber-500">সংবাদ</span>
        </span>
      </div>
    );
  }

  // 6. The Daily Star
  if (key.includes("dailystar") || key.includes("ডেইলি স্টার")) {
    return (
      <div className="inline-flex items-center gap-2 whitespace-nowrap">
        <span className="w-9 h-9 rounded-full bg-zinc-950 text-amber-400 border border-amber-400/50 flex items-center justify-center">
          <Star className="w-5 h-5 fill-current" />
        </span>
        <span
          style={{
            color: textInk,
            fontFamily: "'Playfair Display', Georgia, serif",
          }}
          className="font-extrabold text-[26px] tracking-tight"
        >
          The Daily Star
        </span>
      </div>
    );
  }

  // 7. কালের কণ্ঠ / ইত্তেফাক
  if (key.includes("kaler") || key.includes("কালের")) {
    return (
      <div className="inline-flex items-center gap-2 whitespace-nowrap">
        <span className="w-2.5 h-8 rounded-full bg-red-600" />
        <span
          style={{
            color: textInk,
            fontFamily: "'Noto Serif Bengali', serif",
          }}
          className="font-black text-[28px]"
        >
          কালের <span className="text-red-500">কণ্ঠ</span>
        </span>
      </div>
    );
  }

  if (key.includes("ittefaq") || key.includes("ইত্তেফাক")) {
    return (
      <div className="inline-flex items-center gap-2 whitespace-nowrap">
        <span className="px-2 py-0.5 rounded bg-emerald-700 text-white text-[13px] font-bold">
          ১৯৫৩
        </span>
        <span
          style={{
            color: textInk,
            fontFamily: "'Noto Serif Bengali', serif",
          }}
          className="font-black text-[28px]"
        >
          ইত্তেফাক
        </span>
      </div>
    );
  }

  // 8. চ্যানেল আই / ঢাকা পোস্ট / জাগো নিউজ / bdnews24
  if (key.includes("channeli") || key.includes("চ্যানেল আই")) {
    return (
      <div className="inline-flex items-center gap-2 whitespace-nowrap">
        <span className="w-9 h-9 rounded-full bg-gradient-to-tr from-emerald-600 to-rose-600 text-white font-black italic text-[22px] flex items-center justify-center">
          i
        </span>
        <span style={{ color: textInk }} className="font-black text-[26px]">
          চ্যানেল <span className="text-rose-500">আই</span>
        </span>
      </div>
    );
  }

  if (key.includes("dhakapost") || key.includes("ঢাকা পোস্ট")) {
    return (
      <div className="inline-flex items-center gap-2 whitespace-nowrap">
        <span className="w-9 h-9 rounded-lg bg-red-600 text-white font-black text-[20px] flex items-center justify-center">
          DP
        </span>
        <span style={{ color: textInk }} className="font-extrabold text-[26px]">
          ঢাকা পোস্ট
        </span>
      </div>
    );
  }

  if (key.includes("jagonews") || key.includes("জাগো")) {
    return (
      <div className="inline-flex items-center gap-2 whitespace-nowrap">
        <span className="px-2.5 py-1 rounded-md bg-orange-600 text-white font-black text-[18px]">
          ২৪
        </span>
        <span style={{ color: textInk }} className="font-black text-[26px]">
          জাগো <span className="text-orange-500">নিউজ</span>
        </span>
      </div>
    );
  }

  if (key.includes("bdnews24") || key.includes("বিডিনিউজ")) {
    return (
      <div className="inline-flex items-center gap-1 whitespace-nowrap">
        <span className="px-2.5 py-1 rounded bg-red-700 text-white font-black text-[21px] tracking-tight">
          bdnews24
        </span>
        <span style={{ color: textInk }} className="font-bold text-[19px]">
          .com
        </span>
      </div>
    );
  }

  // Generic crisp default masthead badge
  return (
    <div className="inline-flex items-center gap-2.5">
      <span
        style={{
          backgroundColor: secondary,
          color: getContrastText(secondary),
        }}
        className="w-11 h-11 rounded-xl font-black text-2xl flex items-center justify-center shadow-sm"
      >
        {portalName.slice(0, 1) || "ন"}
      </span>
      <span
        style={{
          color: darkSurface ? "#ffffff" : primary,
        }}
        className="font-extrabold text-[28px] tracking-tight whitespace-nowrap"
      >
        {portalName || "নিউজ স্টুডিও"}
      </span>
    </div>
  );
}

export const CardCanvas = React.memo(function CardCanvas({
  project,
  displayWidth = 540,
  interactive = false,
  pencilMode = false,
  onCanvasClick,
  onImageDrag,
  onImageZoomDrag,
  onTextDrag,
  onLogoDrag,
  onFreeTextDrag,
  onDragEnd,
  exportRef,
}: CardCanvasProps) {
  const tpl = getTemplateById(project.templateId);
  // Base coordinate space: 1000x1000 for news cards (exported at 2x = 2000x2000),
  // 1200x1500 for quote cards (exported at 1x = 1200x1500)
  const baseW = tpl.isQuote ? 1200 : 1000;
  const baseH = tpl.isQuote ? 1500 : 1000;
  const scale = displayWidth / baseW;

  const fontSpec = getFontById(project.fontId);
  const resolvedFontFamily = project.customFontName
    ? `"${project.customFontName}", ${fontSpec.family}`
    : fontSpec.family;

  const layerMap = new Map<LayerKind, { visible: boolean; opacity: number; z: number }>();
  const totalLayers = project.layers.length;
  project.layers.forEach((l, index) => {
    layerMap.set(l.kind, {
      visible: l.visible,
      opacity: l.opacity / 100,
      z: (totalLayers - index) * 10,
    });
  });

  const getLayerStyle = (kind: LayerKind): React.CSSProperties => {
    const info = layerMap.get(kind);
    if (!info) return {};
    return {
      opacity: info.visible ? info.opacity : 0,
      pointerEvents: info.visible ? undefined : "none",
      zIndex: info.z,
    };
  };

  const words = project.headline.trim().split(/\s+/).filter(Boolean);
  const hlSet = new Set(project.highlightedWords);

  const startIncrementalDrag = (
    e: React.PointerEvent,
    onMove: (dx: number, dy: number) => void,
  ) => {
    e.stopPropagation();
    let lastX = e.clientX;
    let lastY = e.clientY;
    const move = (ev: PointerEvent) => {
      const dx = ev.clientX - lastX;
      const dy = ev.clientY - lastY;
      lastX = ev.clientX;
      lastY = ev.clientY;
      onMove(dx, dy);
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      onDragEnd?.();
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  };

  const renderHeadline = (
    overrideColor?: string,
    overrideSizePx = 56,
    align: "center" | "left" | "right" = "center",
  ) => {
    const sizeMultiplier = project.textSizePercent / 100;
    const fontSize = Math.round(overrideSizePx * sizeMultiplier);
    const lineHeight = (1.28 * project.lineHeightPercent) / 100;

    const justify =
      project.textAlign.endsWith("left")
        ? "left"
        : project.textAlign.endsWith("right")
          ? "right"
          : align;

    const usePhraseHighlight =
      project.highlightMode === "selection" &&
      (project.highlightPhrases?.length ?? 0) > 0;

    return (
      <div
        onPointerDown={(e) => {
          if (!interactive || !onTextDrag || pencilMode) return;
          startIncrementalDrag(e, (dx, dy) =>
            onTextDrag(dx / scale, dy / scale),
          );
        }}
        style={{
          fontFamily: resolvedFontFamily,
          fontWeight: fontSpec.weight,
          fontStyle: fontSpec.italic ? "italic" : "normal",
          fontSize: `${fontSize}px`,
          lineHeight,
          color: project.textColor || overrideColor || tpl.palette.text,
          textAlign: justify,
          textShadow: project.textShadow
            ? "0 4px 18px rgba(0,0,0,0.65)"
            : undefined,
          transform: `translate(${project.textOffsetX}px, ${project.textOffsetY}px)`,
          whiteSpace: project.lineMode === "1" ? "nowrap" : "normal",
          touchAction: interactive && !pencilMode ? "none" : undefined,
          ...getLayerStyle("headline"),
        }}
        className={`relative select-none ${interactive && !pencilMode ? "cursor-move studio-draggable" : ""
          }`}
      >
        {usePhraseHighlight
          ? renderHeadlineWithPhrases(
            project.headline,
            project.highlightPhrases ?? [],
            project.highlightColor,
          )
          : words.map((word, idx) => (
            <React.Fragment key={`${word}-${idx}`}>
              <span
                style={{
                  color: hlSet.has(idx) ? project.highlightColor : undefined,
                }}
              >
                {word}
              </span>
              {idx < words.length - 1 ? " " : ""}
            </React.Fragment>
          ))}

        {project.subheading.trim() && layerMap.get("subheading")?.visible !== false && (
          <div
            style={{
              fontSize: `${Math.round(fontSize * 0.48)}px`,
              lineHeight: 1.35,
              opacity: (layerMap.get("subheading")?.opacity ?? 1) * 0.9,
              marginTop: "16px",
            }}
            className="font-medium"
          >
            {project.subheading}
          </div>
        )}
      </div>
    );
  };

  const renderPhoto = (rounded = "0px") => {
    // Prevent dark void exposure on any edge while panning freely
    const reqScaleX = 1 + Math.abs(project.imageX) / 100;
    const reqScaleY = 1 + Math.abs(project.imageY) / 100;
    const effectiveScale = Math.max(
      project.imageZoom / 100,
      reqScaleX,
      reqScaleY,
    );

    const startHandleDrag = (
      e: React.PointerEvent,
      sx: -1 | 0 | 1,
      sy: -1 | 0 | 1,
    ) => {
      if (!interactive || !onImageZoomDrag || pencilMode) return;
      e.stopPropagation();
      startIncrementalDrag(e, (dx, dy) => {
        const pull = (sx * dx + sy * dy) * 0.45;
        onImageZoomDrag(
          pull,
          (dx / displayWidth) * 60,
          (dy / (displayWidth * (baseH / baseW))) * 60,
        );
      });
    };

    return (
      <div
        onPointerDown={(e) => {
          if (!interactive || !onImageDrag || pencilMode) return;
          startIncrementalDrag(e, (dx, dy) => {
            onImageDrag(
              (dx / displayWidth) * 100,
              (dy / (displayWidth * (baseH / baseW))) * 100,
            );
          });
        }}
        style={{
          borderRadius: rounded,
          touchAction: interactive && !pencilMode ? "none" : undefined,
          ...getLayerStyle("photo"),
        }}
        className={`relative w-full h-full overflow-hidden bg-slate-900 ${interactive && !pencilMode
            ? "cursor-grab active:cursor-grabbing studio-draggable photo-frame-host"
            : ""
          }`}
      >
        {project.imageSrc && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.imageSrc}
            alt={project.headline}
            crossOrigin="anonymous"
            draggable={false}
            onError={(e) => {
              const imgEl = e.currentTarget;
              if (imgEl.dataset.fallbackApplied) return;
              imgEl.dataset.fallbackApplied = "1";
              imgEl.src = DEFAULT_NEWS_PHOTO;
            }}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `translate(${project.imageX * 0.5}%, ${project.imageY * 0.5}%) scale(${effectiveScale})`,
              transformOrigin: "center center",
            }}
          />
        )}

        {/* Interactive side & corner pull handles in Studio (never rendered on export) */}
        {interactive && !pencilMode && onImageZoomDrag && (
          <>
            {(
              [
                { pos: "top-3 left-3", cursor: "nwse-resize", sx: -1, sy: -1 },
                { pos: "top-3 right-3", cursor: "nesw-resize", sx: 1, sy: -1 },
                { pos: "bottom-3 left-3", cursor: "nesw-resize", sx: -1, sy: 1 },
                { pos: "bottom-3 right-3", cursor: "nwse-resize", sx: 1, sy: 1 },
                {
                  pos: "top-2.5 left-1/2 -translate-x-1/2",
                  cursor: "ns-resize",
                  sx: 0,
                  sy: -1,
                },
                {
                  pos: "bottom-2.5 left-1/2 -translate-x-1/2",
                  cursor: "ns-resize",
                  sx: 0,
                  sy: 1,
                },
                {
                  pos: "left-2.5 top-1/2 -translate-y-1/2",
                  cursor: "ew-resize",
                  sx: -1,
                  sy: 0,
                },
                {
                  pos: "right-2.5 top-1/2 -translate-y-1/2",
                  cursor: "ew-resize",
                  sx: 1,
                  sy: 0,
                },
              ] as const
            ).map((h, i) => (
              <span
                key={i}
                onPointerDown={(e) => startHandleDrag(e, h.sx, h.sy)}
                title="যেকোনো পাশ থেকে টেনে ছবি বড় বা অ্যাডজাস্ট করুন"
                style={{ cursor: h.cursor }}
                className={`photo-resize-handle absolute ${h.pos} z-[80] w-6 h-6 rounded-full bg-white/95 border-2 border-indigo-600 shadow-md`}
              />
            ))}
          </>
        )}
      </div>
    );
  };

  const renderLogo = (darkSurface = false) => {
    const info = layerMap.get("logo");
    if (info && !info.visible) return null;
    if (!project.logoSrc && !project.showDefaultLogo) return null;

    const radiusClass =
      project.logoShape === "circle"
        ? "rounded-full"
        : project.logoShape === "rounded"
          ? "rounded-2xl"
          : project.logoShape === "pill"
            ? "rounded-full px-4"
            : project.logoShape === "square"
              ? "rounded-none"
              : "rounded-lg";

    return (
      <div
        onPointerDown={(e) => {
          if (!interactive || !onLogoDrag || pencilMode) return;
          startIncrementalDrag(e, (dx, dy) =>
            onLogoDrag(dx / scale, dy / scale),
          );
        }}
        style={{
          opacity: info ? info.opacity : 1,
          zIndex: info ? info.z : 50,
          transform: `translate(${project.logoX}px, ${project.logoY}px) scale(${project.logoSize / 100})`,
          backgroundColor: project.logoBadgeEnabled
            ? project.logoBadgeColor
            : "transparent",
          padding: project.logoBadgeEnabled ? "8px 18px" : undefined,
          touchAction: interactive && !pencilMode ? "none" : undefined,
        }}
        className={`inline-flex items-center gap-2.5 select-none ${radiusClass} ${interactive && !pencilMode ? "cursor-move studio-draggable" : ""
          }`}
      >
        {project.logoSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.logoSrc}
            alt={project.portalName}
            crossOrigin="anonymous"
            draggable={false}
            className={`h-14 w-auto object-contain ${radiusClass}`}
          />
        ) : (
          renderChannelBrandLogo(
            project.portalName,
            project.websiteUrl,
            project.logoBadgeEnabled ? false : darkSurface,
            tpl.palette.primary,
            tpl.palette.secondary,
          )
        )}
      </div>
    );
  };

  const renderBadgePill = (bg?: string, textColor?: string) => {
    const info = layerMap.get("badge");
    if (info && !info.visible) return null;
    if (!project.categoryBadge.trim()) return null;
    const resolvedBg = bg ?? tpl.palette.secondary;
    return (
      <span
        style={{
          backgroundColor: resolvedBg,
          color: textColor ?? getContrastText(resolvedBg),
          opacity: info ? info.opacity : 1,
        }}
        className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-[22px] font-bold tracking-wide shadow-sm"
      >
        {tpl.isVideo && <Play className="w-5 h-5 fill-current" />}
        {project.categoryBadge}
      </span>
    );
  };

  const renderFooterBar = (darkMode = false) => {
    const info = layerMap.get("footer");
    if (info && !info.visible) return null;
    return (
      <div
        style={{
          opacity: info ? info.opacity : 1,
          zIndex: info ? info.z : 30,
        }}
        className="w-full flex items-center justify-between gap-4"
      >
        <div className="flex flex-col">
          <span
            style={{ color: darkMode ? "#e2e8f0" : tpl.palette.footerText }}
            className="text-[24px] font-bold tracking-tight"
          >
            {project.websiteUrl || "newsportal.com"}
          </span>
          {project.dateText && (
            <span
              style={{
                color: darkMode ? "rgba(255,255,255,0.72)" : "#64748b",
              }}
              className="text-[19px] font-medium"
            >
              {project.dateText}
            </span>
          )}
        </div>

        {project.footerButtonText.trim() && (
          <div className="flex items-center gap-2.5">
            <span
              className="flex gap-1.5"
              style={{ color: darkMode ? "#facc15" : tpl.palette.primary }}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-current opacity-85" />
              <span className="w-2.5 h-2.5 rounded-full bg-current opacity-85" />
              <span className="w-2.5 h-2.5 rounded-full bg-current opacity-85" />
            </span>
            <span
              style={
                darkMode
                  ? {
                      backgroundColor: "rgba(255,255,255,0.12)",
                      color: "#ffffff",
                      border: "1px solid rgba(255,255,255,0.24)",
                    }
                  : {
                      backgroundColor: tpl.palette.primary,
                      color: getContrastText(tpl.palette.primary),
                    }
              }
              className="px-6 py-2 rounded-full text-[22px] font-bold shadow-sm whitespace-nowrap"
            >
              {project.footerButtonText}
            </span>
            <span
              className="flex gap-1.5"
              style={{ color: darkMode ? "#facc15" : tpl.palette.primary }}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-current opacity-85" />
              <span className="w-2.5 h-2.5 rounded-full bg-current opacity-85" />
              <span className="w-2.5 h-2.5 rounded-full bg-current opacity-85" />
            </span>
          </div>
        )}

        {renderLogo(darkMode)}
      </div>
    );
  };

  const renderTemplateLayout = () => {
    const { primary, secondary, bg, cardBg } = tpl.palette;

    const surfaceStyle = (
      baseBg: string,
      isLightSurface = false,
    ): React.CSSProperties => {
      const ink = isLightSurface
        ? "rgba(15,23,42,0.045)"
        : "rgba(255,255,255,0.075)";
      const accentInk = isLightSurface ? `${primary}14` : `${secondary}24`;
      switch (tpl.bgTexture) {
        case "dots":
          return {
            backgroundColor: baseBg,
            backgroundImage: `radial-gradient(${ink} 2px, transparent 2px)`,
            backgroundSize: "26px 26px",
          };
        case "grid":
          return {
            backgroundColor: baseBg,
            backgroundImage: `linear-gradient(to right, ${ink} 1px, transparent 1px), linear-gradient(to bottom, ${ink} 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          };
        case "diagonal":
          return {
            backgroundColor: baseBg,
            backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 22px, ${ink} 22px, ${ink} 24px)`,
          };
        case "radial":
          return {
            backgroundColor: baseBg,
            backgroundImage: `radial-gradient(circle at 50% 18%, ${accentInk} 0%, transparent 62%)`,
          };
        case "rings":
          return {
            backgroundColor: baseBg,
            backgroundImage: `repeating-radial-gradient(circle at 85% 15%, transparent 0, transparent 36px, ${ink} 37px, ${ink} 38px)`,
          };
        case "stripes":
          return {
            backgroundColor: baseBg,
            backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 18px, ${ink} 18px, ${ink} 19px)`,
          };
        case "mesh":
          return {
            backgroundColor: baseBg,
            backgroundImage: `radial-gradient(circle at 12% 18%, ${accentInk} 0%, transparent 45%), radial-gradient(circle at 88% 82%, ${accentInk} 0%, transparent 45%)`,
          };
        case "clean":
        default:
          return { backgroundColor: baseBg };
      }
    };

    const photoRadius =
      tpl.frameShape === "sharp"
        ? "rounded-none"
        : tpl.frameShape === "soft-arch"
          ? "rounded-tl-[44px] rounded-br-[44px] rounded-tr-xl rounded-bl-xl"
          : tpl.frameShape === "cut-corners"
            ? "rounded-3xl ring-2 ring-white/25"
            : "rounded-2xl";

    switch (tpl.layoutKind) {
      // 1. Classic Top Header + Framed Image + White Footer (e.g. সবুজ টেমপ্লেট)
      case "header-framed":
        return (
          <div
            style={surfaceStyle(primary)}
            className="w-full h-full flex flex-col justify-between overflow-hidden"
          >
            <div className="px-10 pt-9 pb-6 flex flex-col items-center gap-4">
              {project.categoryBadge.trim() && (
                <div className="flex items-center gap-3">
                  {renderBadgePill(secondary)}
                  {project.dateText && (
                    <span className="text-white/80 text-[20px] font-medium">
                      {project.dateText}
                    </span>
                  )}
                </div>
              )}
              {renderHeadline("#ffffff", 54, "center")}
            </div>

            <div className="px-8 flex-1 min-h-0">
              <div
                className={`w-full h-full ${photoRadius} overflow-hidden border-[6px] border-white/95 shadow-2xl`}
              >
                {renderPhoto()}
              </div>
            </div>

            <div className="mt-6 bg-white px-10 py-6">
              {renderFooterBar(false)}
            </div>
          </div>
        );

      // 2. Top Photo + Bottom Colored Headline Box + White Footer (e.g. মেরুন টেমপ্লেট / আরটিভি / সিলেট ভয়েস)
      case "bottom-framed":
        return (
          <div
            style={surfaceStyle(primary)}
            className="w-full h-full flex flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between px-9 pt-6 pb-4">
              {renderLogo(true)}
              {renderBadgePill(secondary)}
            </div>
            <div className="px-8 h-[520px] shrink-0">
              <div
                className={`w-full h-full ${photoRadius} overflow-hidden border-[5px] border-white/90 shadow-xl`}
              >
                {renderPhoto()}
              </div>
            </div>
            <div className="flex-1 px-10 py-6 flex flex-col justify-center">
              {renderHeadline("#ffffff", 54, "center")}
            </div>
            <div className="bg-white px-10 py-5">{renderFooterBar(false)}</div>
          </div>
        );

      // 3. Full-bleed Photo + Dark Gradient Overlay
      case "fullbleed-gradient":
        return (
          <div className="relative w-full h-full overflow-hidden bg-slate-950">
            <div className="absolute inset-0">{renderPhoto()}</div>
            <div
              style={{
                background: `linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.08) 38%, ${primary}e6 78%, ${primary} 100%)`,
              }}
              className="absolute inset-0 pointer-events-none"
            />
            <div className="relative z-10 w-full h-full flex flex-col justify-between p-10">
              <div className="flex items-center justify-between">
                {renderBadgePill(secondary)}
                {renderLogo(true)}
              </div>
              <div className="space-y-6">
                {renderHeadline("#ffffff", 58, "left")}
                <div className="pt-5 border-t border-white/25 flex items-center justify-between text-white">
                  <span className="text-[23px] font-bold">
                    {project.websiteUrl}
                  </span>
                  <span className="text-[21px] text-white/80">
                    {project.dateText}
                  </span>
                  {project.footerButtonText && (
                    <span
                      style={{
                        backgroundColor: secondary,
                        color: getContrastText(secondary),
                      }}
                      className="px-5 py-2 rounded-full text-[21px] font-bold"
                    >
                      {project.footerButtonText}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        );

      // 4. TV Broadcast Ticker
      case "tv-ticker":
        return (
          <div className="w-full h-full flex flex-col bg-slate-950 overflow-hidden">
            <div
              style={{ backgroundColor: primary }}
              className="px-9 py-5 flex items-center justify-between border-b-4 border-amber-400"
            >
              <div className="flex items-center gap-3">
                <span className="w-4 h-4 rounded-full bg-red-500 animate-pulse" />
                {renderBadgePill(secondary)}
              </div>
              {renderLogo(true)}
            </div>
            <div className="relative flex-1 min-h-0">
              {renderPhoto()}
              <div
                style={{
                  backgroundColor: secondary,
                  color: getContrastText(secondary),
                }}
                className="absolute bottom-5 left-8 z-[65] px-6 py-2 rounded-lg text-[22px] font-black shadow-lg"
              >
                {project.dateText}
              </div>
            </div>
            <div
              style={{ backgroundColor: primary }}
              className="px-10 py-7 border-t-4 border-amber-400"
            >
              {renderHeadline("#ffffff", 52, "left")}
            </div>
            <div className="bg-slate-900 px-10 py-4 flex items-center justify-between text-white">
              <span className="text-[22px] font-bold text-amber-300">
                {project.websiteUrl}
              </span>
              <span className="text-[21px] font-semibold">
                {project.footerButtonText}
              </span>
            </div>
          </div>
        );

      // 5. Split Vertical (Left/Right)
      case "split-vertical":
        return (
          <div
            style={surfaceStyle(primary)}
            className="w-full h-full grid grid-cols-12 overflow-hidden"
          >
            <div className="col-span-6 h-full relative">
              {renderPhoto()}
              <div className="absolute top-7 left-7 z-[65]">
                {renderBadgePill(secondary)}
              </div>
            </div>
            <div className="col-span-6 h-full p-9 flex flex-col justify-between text-white">
              <div className="flex justify-end">{renderLogo(true)}</div>
              <div className="my-auto py-6">
                <div
                  style={{ backgroundColor: secondary }}
                  className="w-20 h-2 rounded-full mb-6"
                />
                {renderHeadline("#ffffff", 48, "left")}
              </div>
              <div className="pt-5 border-t border-white/20 flex flex-col gap-2">
                <span className="text-[22px] font-bold text-amber-300">
                  {project.websiteUrl}
                </span>
                <span className="text-[19px] text-white/75">
                  {project.dateText} • {project.footerButtonText}
                </span>
              </div>
            </div>
          </div>
        );

      // 6. Clean White Editorial
      case "clean-white":
        return (
          <div
            style={surfaceStyle("#ffffff", true)}
            className="w-full h-full flex flex-col justify-between p-9 overflow-hidden"
          >
            <div className="flex items-center justify-between pb-4 border-b-2 border-slate-100">
              <div className="flex items-center gap-3">
                {renderBadgePill(primary)}
                <span className="text-slate-500 text-[21px] font-semibold">
                  {project.dateText}
                </span>
              </div>
              {renderLogo(false)}
            </div>
            <div
              style={{ borderLeftColor: primary }}
              className="my-6 pl-6 border-l-[10px]"
            >
              {renderHeadline("#0f172a", 54, "left")}
            </div>
            <div
              className={`flex-1 min-h-0 ${photoRadius} overflow-hidden shadow-lg border border-slate-200`}
            >
              {renderPhoto()}
            </div>
            <div className="pt-5 flex items-center justify-between text-slate-700">
              <span className="text-[22px] font-bold">{project.websiteUrl}</span>
              <span
                style={{
                  backgroundColor: primary,
                  color: getContrastText(primary),
                }}
                className="px-5 py-2 rounded-full text-[20px] font-bold"
              >
                {project.footerButtonText}
              </span>
            </div>
          </div>
        );

      // 7. Inset Polaroid Card
      case "inset-polaroid":
        return (
          <div
            style={{
              background: `linear-gradient(135deg, ${primary}, ${secondary})`,
            }}
            className="w-full h-full p-9 flex flex-col overflow-hidden"
          >
            <div className="w-full h-full bg-white rounded-[34px] shadow-2xl p-7 flex flex-col justify-between">
              <div className="relative h-[530px] rounded-[24px] overflow-hidden">
                {renderPhoto()}
                <div className="absolute top-5 left-5 z-[65]">
                  {renderBadgePill(primary)}
                </div>
              </div>
              <div className="py-5 px-2">
                {renderHeadline("#0f172a", 50, "center")}
              </div>
              <div className="pt-4 border-t border-slate-100">
                {renderFooterBar(false)}
              </div>
            </div>
          </div>
        );

      // 8. Ornamental Arch (ইসলাম / সাহিত্য)
      case "arch-islamic":
        return (
          <div
            style={{
              background: `linear-gradient(180deg, ${primary} 0%, #020617 100%)`,
            }}
            className="w-full h-full p-9 flex flex-col justify-between overflow-hidden"
          >
            <div className="flex items-center justify-between">
              {renderBadgePill(secondary)}
              {renderLogo(true)}
            </div>
            <div
              style={{ borderColor: secondary }}
              className="my-5 flex-1 min-h-0 rounded-t-[260px] rounded-b-3xl border-[6px] overflow-hidden shadow-2xl relative"
            >
              {renderPhoto()}
              <div
                style={{
                  background: `linear-gradient(180deg, transparent 40%, ${primary}ee 100%)`,
                }}
                className="absolute inset-0 z-[55] pointer-events-none"
              />
              <div className="absolute bottom-7 inset-x-8 z-[65]">
                {renderHeadline("#ffffff", 50, "center")}
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl px-7 py-4 flex items-center justify-between text-white border border-white/15">
              <span className="text-[22px] font-bold">{project.websiteUrl}</span>
              <span className="text-[20px] text-amber-300">
                {project.dateText}
              </span>
            </div>
          </div>
        );

      // 9. Quote Drama (4:5 1200x1500)
      case "quote-drama":
        return (
          <div
            style={{
              background: `linear-gradient(145deg, ${primary} 0%, ${secondary} 100%)`,
            }}
            className="relative w-full h-full flex flex-col justify-between p-12 overflow-hidden text-white"
          >
            <div className="flex items-center justify-between z-20">
              <div className="flex items-center gap-3">
                <span className="px-5 py-2 rounded-full bg-white/15 backdrop-blur-md text-[24px] font-bold">
                  {project.quoteTag || project.categoryBadge}
                </span>
                <span className="text-white/80 text-[22px]">
                  {project.quoteSource}
                </span>
              </div>
              {renderLogo(true)}
            </div>

            <div className="relative z-20 my-auto grid grid-cols-12 gap-8 items-center">
              <div className="col-span-7 space-y-6">
                <Quote className="w-16 h-16 text-amber-300 opacity-90" />
                {renderHeadline("#ffffff", 54, "left")}
              </div>
              <div className="col-span-5 h-[620px] rounded-3xl overflow-hidden border-4 border-white/25 shadow-2xl">
                {renderPhoto()}
              </div>
            </div>

            <div className="relative z-20 pt-8 border-t border-white/20 flex items-end justify-between">
              <div>
                <div className="text-[42px] font-black leading-tight">
                  {project.quoteSpeaker}
                </div>
                <div className="text-[25px] text-white/80 font-medium mt-1">
                  {project.quoteRole}
                </div>
              </div>
              <div className="text-right">
                <div className="text-[24px] font-bold text-amber-300">
                  {project.websiteUrl}
                </div>
                <div className="text-[20px] text-white/75">
                  {project.dateText}
                </div>
              </div>
            </div>
          </div>
        );

      // 10. Quote Circle Portrait (4:5)
      case "quote-circle":
        return (
          <div className="relative w-full h-full bg-slate-50 flex flex-col justify-between p-12 overflow-hidden">
            <div
              style={{ backgroundColor: primary }}
              className="absolute -top-36 -right-36 w-[520px] h-[520px] rounded-full opacity-90"
            />
            <div
              style={{ backgroundColor: secondary }}
              className="absolute -bottom-32 -left-32 w-[420px] h-[420px] rounded-full opacity-85"
            />

            <div className="relative z-10 flex items-center justify-between">
              {renderBadgePill(primary)}
              {renderLogo(false)}
            </div>

            <div className="relative z-10 bg-white/95 backdrop-blur rounded-[36px] shadow-2xl p-10 my-6 border border-slate-200 flex-1 flex flex-col justify-between">
              <div>
                <Quote
                  style={{ color: primary }}
                  className="w-16 h-16 mb-5 opacity-85"
                />
                {renderHeadline("#0f172a", 50, "left")}
              </div>

              <div className="flex items-center gap-7 pt-8 border-t border-slate-100 mt-6">
                <div
                  style={{ borderColor: secondary }}
                  className="w-44 h-44 rounded-full overflow-hidden border-[7px] shadow-lg shrink-0"
                >
                  {renderPhoto()}
                </div>
                <div>
                  <div
                    style={{ color: primary }}
                    className="text-[38px] font-black leading-tight"
                  >
                    {project.quoteSpeaker}
                  </div>
                  <div className="text-[24px] text-slate-600 font-semibold mt-1">
                    {project.quoteRole}
                  </div>
                  <div className="text-[20px] text-slate-400 mt-2">
                    {project.quoteSource} • {project.dateText}
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between text-slate-800 px-2">
              <span className="text-[24px] font-bold">{project.websiteUrl}</span>
              <span className="text-[22px] font-semibold">
                {project.footerButtonText}
              </span>
            </div>
          </div>
        );

      // 11. Quote Box Editorial (4:5)
      case "quote-box":
        return (
          <div
            style={{ backgroundColor: primary }}
            className="relative w-full h-full p-12 flex flex-col justify-between overflow-hidden"
          >
            <div className="flex items-center justify-between">
              {renderBadgePill(secondary)}
              {renderLogo(true)}
            </div>

            <div className="bg-white rounded-[34px] p-10 my-6 shadow-2xl flex-1 flex flex-col justify-between">
              <div className="flex items-center gap-6">
                <div
                  style={{ borderColor: primary }}
                  className="w-32 h-32 rounded-2xl overflow-hidden border-4 shrink-0"
                >
                  {renderPhoto()}
                </div>
                <div>
                  <div
                    style={{ color: primary }}
                    className="text-[36px] font-black"
                  >
                    {project.quoteSpeaker}
                  </div>
                  <div className="text-[23px] text-slate-600 font-medium">
                    {project.quoteRole}
                  </div>
                  <div className="text-[20px] text-slate-400 mt-1">
                    {project.quoteSource}
                  </div>
                </div>
              </div>

              <div className="my-auto py-6">
                <Quote
                  style={{ color: secondary }}
                  className="w-14 h-14 mb-4"
                />
                {renderHeadline("#0f172a", 50, "left")}
              </div>

              <div className="pt-5 border-t border-slate-200 flex items-center justify-between text-slate-700">
                <span className="text-[23px] font-bold">
                  {project.websiteUrl}
                </span>
                <span className="text-[21px] text-slate-500">
                  {project.dateText}
                </span>
              </div>
            </div>
          </div>
        );

      // 12. Video Reel Studio Card
      case "video-reel":
        return (
          <div
            style={surfaceStyle(primary)}
            className="relative w-full h-full flex flex-col justify-between p-9 overflow-hidden text-white"
          >
            <div className="flex items-center justify-between">
              {renderBadgePill(secondary)}
              {renderLogo(true)}
            </div>
            <div
              className={`relative flex-1 my-5 ${photoRadius} overflow-hidden border-4 border-white/25 shadow-2xl`}
            >
              {renderPhoto()}
              <div className="absolute inset-0 z-[65] flex items-center justify-center pointer-events-none">
                <div className="w-28 h-28 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-2xl">
                  <Play className="w-12 h-12 fill-current ml-1.5" />
                </div>
              </div>
            </div>
            <div className="space-y-4">
              {renderHeadline("#ffffff", 52, "center")}
              <div className="pt-4 border-t border-white/20 flex items-center justify-between text-[22px]">
                <span className="font-bold">{project.websiteUrl}</span>
                <span className="text-white/80">{project.dateText}</span>
              </div>
            </div>
          </div>
        );

      // 13. Diagonal Ribbon
      case "diagonal-ribbon":
        return (
          <div className="relative w-full h-full bg-slate-900 flex flex-col justify-between overflow-hidden">
            <div
              style={{ backgroundColor: primary }}
              className="absolute -top-24 -left-24 w-[650px] h-56 -rotate-12 z-10 pointer-events-none"
            />
            <div className="relative z-20 px-9 pt-8 flex items-center justify-between">
              {renderBadgePill(secondary)}
              {renderLogo(true)}
            </div>
            <div className="relative z-10 px-9 flex-1 my-5">
              <div className="w-full h-full rounded-2xl overflow-hidden border-4 border-white shadow-2xl">
                {renderPhoto()}
              </div>
            </div>
            <div
              style={{ backgroundColor: primary }}
              className="relative z-20 px-10 py-7 text-white"
            >
              {renderHeadline("#ffffff", 52, "left")}
              <div className="mt-5 pt-4 border-t border-white/20 flex items-center justify-between text-[22px]">
                <span className="font-bold">{project.websiteUrl}</span>
                <span>{project.dateText}</span>
              </div>
            </div>
          </div>
        );

      // 14. Broadsheet / Classic Cream Paper
      case "broadsheet-paper":
        return (
          <div
            style={surfaceStyle(cardBg, true)}
            className="w-full h-full p-10 flex flex-col justify-between border-[14px] border-stone-800/15 overflow-hidden"
          >
            <div className="border-b-4 border-stone-800 pb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {renderBadgePill(primary)}
                <span className="text-stone-700 text-[22px] font-bold">
                  {project.dateText}
                </span>
              </div>
              {renderLogo(false)}
            </div>
            <div className="my-6">
              {renderHeadline("#1c1917", tpl.isQuote ? 52 : 54, "center")}
            </div>
            <div className="flex-1 min-h-0 border-4 border-stone-800/80 p-2 bg-white shadow-md">
              {renderPhoto()}
            </div>
            {tpl.isQuote && (
              <div className="pt-4 text-center">
                <div className="text-[32px] font-black text-stone-900">
                  — {project.quoteSpeaker}
                </div>
                <div className="text-[22px] text-stone-600">
                  {project.quoteRole}
                </div>
              </div>
            )}
            <div className="pt-5 mt-4 border-t-2 border-stone-800/40 flex items-center justify-between text-stone-800">
              <span className="text-[23px] font-bold">{project.websiteUrl}</span>
              <span className="text-[21px] font-semibold">
                {project.footerButtonText}
              </span>
            </div>
          </div>
        );

      // 15. Spotlight Dark
      case "spotlight-dark":
        return (
          <div
            style={surfaceStyle(bg)}
            className="relative w-full h-full flex flex-col justify-between p-10 overflow-hidden text-white"
          >
            <div
              style={{
                background: `radial-gradient(circle at 50% 28%, ${secondary}44 0%, transparent 65%)`,
              }}
              className="absolute inset-0 pointer-events-none"
            />
            <div className="relative z-10 flex items-center justify-between">
              {renderBadgePill(secondary)}
              {renderLogo(true)}
            </div>
            <div className="relative z-10 flex-1 my-6 rounded-3xl overflow-hidden border-2 border-white/20 shadow-2xl">
              {renderPhoto()}
            </div>
            <div className="relative z-10 space-y-5">
              {renderHeadline("#ffffff", 54, "center")}
              {tpl.isQuote && (
                <div className="text-center text-amber-300 text-[28px] font-bold">
                  {project.quoteSpeaker} ·{" "}
                  <span className="text-white/75 text-[22px] font-normal">
                    {project.quoteRole}
                  </span>
                </div>
              )}
              <div className="pt-4 border-t border-white/15 flex items-center justify-between text-[22px] text-white/85">
                <span className="font-bold">{project.websiteUrl}</span>
                <span>{project.dateText}</span>
              </div>
            </div>
          </div>
        );

      // 16. Grid Tech / Newsflash
      case "grid-flash":
        return (
          <div
            style={{
              backgroundColor: primary,
              backgroundImage: `linear-gradient(to right, ${secondary}22 1px, transparent 1px), linear-gradient(to bottom, ${secondary}22 1px, transparent 1px)`,
              backgroundSize: "48px 48px",
            }}
            className="relative w-full h-full p-10 flex flex-col justify-between overflow-hidden text-white"
          >
            <div className="flex items-center justify-between">
              {renderBadgePill(secondary)}
              {renderLogo(true)}
            </div>
            <div
              style={{ borderColor: secondary }}
              className="my-6 flex-1 min-h-0 rounded-2xl overflow-hidden border-4 shadow-2xl"
            >
              {renderPhoto()}
            </div>
            <div className="space-y-4">
              {renderHeadline("#ffffff", 52, "left")}
              <div className="pt-4 border-t border-white/20 flex items-center justify-between text-[22px]">
                <span style={{ color: secondary }} className="font-bold">
                  {project.websiteUrl}
                </span>
                <span className="text-white/75">{project.dateText}</span>
              </div>
            </div>
          </div>
        );

      // 17. Halftone Arc Quote (4:5)
      case "quote-halftone-arc":
        return (
          <div
            style={{
              backgroundColor: "#f8fafc",
              backgroundImage: "radial-gradient(#cbd5e1 2px, transparent 2px)",
              backgroundSize: "24px 24px",
            }}
            className="relative w-full h-full p-10 flex flex-col justify-between overflow-hidden"
          >
            <div
              style={{ borderColor: primary }}
              className="absolute -right-28 top-24 w-[680px] h-[680px] rounded-full border-[38px] opacity-90 pointer-events-none"
            />
            <div
              style={{ backgroundColor: secondary }}
              className="absolute -bottom-24 -left-24 w-[320px] h-[320px] rounded-full opacity-90 pointer-events-none"
            />

            <div className="relative z-10 flex items-center justify-between">
              {renderBadgePill(primary)}
              {renderLogo(false)}
            </div>

            <div className="relative z-10 my-auto grid grid-cols-12 gap-6 items-center">
              <div className="col-span-7 bg-white/95 rounded-[32px] p-9 shadow-xl border border-slate-200">
                <Quote
                  style={{ color: primary }}
                  className="w-14 h-14 mb-4 opacity-90"
                />
                {renderHeadline("#0f172a", 46, "left")}
              </div>
              <div className="col-span-5 flex flex-col items-center">
                <div
                  style={{ borderColor: primary }}
                  className="w-[370px] h-[540px] rounded-[40px] overflow-hidden border-[8px] shadow-2xl bg-slate-900"
                >
                  {renderPhoto()}
                </div>
              </div>
            </div>

            <div className="relative z-10 bg-white rounded-2xl px-8 py-5 shadow-lg border border-slate-200 flex items-center justify-between">
              <div>
                <div
                  style={{ color: primary }}
                  className="text-[34px] font-black leading-tight"
                >
                  {project.quoteSpeaker}
                </div>
                <div className="text-[22px] text-slate-600 font-semibold">
                  {project.quoteRole}
                </div>
              </div>
              <div className="text-right">
                <div className="text-[22px] font-bold text-slate-800">
                  {project.websiteUrl}
                </div>
                <div className="text-[19px] text-slate-500">
                  {project.dateText}
                </div>
              </div>
            </div>
          </div>
        );

      // 18. Dark Glass & Rating Quote Card (4:5)
      case "quote-dark-glass":
        return (
          <div
            style={{
              background: `linear-gradient(155deg, ${primary} 0%, #020617 100%)`,
            }}
            className="relative w-full h-full p-12 flex flex-col justify-between overflow-hidden text-white"
          >
            <div
              style={{ backgroundColor: secondary }}
              className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[560px] h-[560px] rounded-full blur-[130px] opacity-25 pointer-events-none"
            />
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-5">
                <div
                  style={{ borderColor: secondary }}
                  className="w-32 h-32 rounded-full overflow-hidden border-4 shadow-xl"
                >
                  {renderPhoto()}
                </div>
                <div>
                  <div className="text-[36px] font-black">
                    {project.quoteSpeaker}
                  </div>
                  <div className="text-[22px] text-slate-300">
                    {project.quoteRole}
                  </div>
                </div>
              </div>
              {renderLogo(true)}
            </div>

            <div className="relative z-10 my-auto bg-white/10 backdrop-blur-md border border-white/20 rounded-[36px] p-11 shadow-2xl space-y-6">
              <Quote
                style={{ color: secondary }}
                className="w-16 h-16 opacity-90"
              />
              {renderHeadline("#ffffff", 50, "left")}
              <div className="flex items-center gap-2 pt-3">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    className="w-7 h-7 fill-amber-400 text-amber-400"
                  />
                ))}
                <span className="ml-3 px-4 py-1 rounded-full bg-white/15 text-[20px] font-bold">
                  {project.quoteSource || project.categoryBadge}
                </span>
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between text-[22px] text-white/80">
              <span className="font-bold">{project.websiteUrl}</span>
              <span>{project.dateText}</span>
            </div>
          </div>
        );

      // 19. Neon Duotone Quote (4:5)
      case "quote-neon-duotone":
        return (
          <div
            style={{ backgroundColor: primary }}
            className="relative w-full h-full p-12 flex flex-col justify-between overflow-hidden text-white"
          >
            <div
              style={{
                background: `radial-gradient(circle at 75% 48%, ${secondary}cc 0%, transparent 58%)`,
              }}
              className="absolute inset-0 pointer-events-none"
            />
            <div className="relative z-10 flex items-center justify-between">
              <span
                style={{ backgroundColor: secondary }}
                className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg"
              >
                <Quote className="w-9 h-9 text-white" />
              </span>
              {renderLogo(true)}
            </div>

            <div className="relative z-10 my-auto grid grid-cols-12 gap-8 items-center">
              <div className="col-span-7 space-y-6">
                {renderHeadline("#ffffff", 52, "left")}
                <div
                  style={{ borderLeftColor: secondary }}
                  className="pl-5 border-l-4"
                >
                  <div className="text-[34px] font-black text-white">
                    {project.quoteSpeaker}
                  </div>
                  <div className="text-[22px] text-white/75">
                    {project.quoteRole}
                  </div>
                </div>
              </div>
              <div className="col-span-5 h-[660px] rounded-[34px] overflow-hidden border-2 border-white/20 shadow-2xl">
                {renderPhoto()}
              </div>
            </div>

            <div className="relative z-10 pt-5 border-t border-white/15 flex items-center justify-between text-[22px]">
              <span style={{ color: secondary }} className="font-bold">
                {project.websiteUrl}
              </span>
              <span className="text-white/75">{project.dateText}</span>
            </div>
          </div>
        );

      // 20. Q&A / Podcast Split Quote (4:5)
      case "quote-qa-split":
        return (
          <div className="w-full h-full flex flex-col overflow-hidden bg-white">
            <div className="px-12 pt-10 pb-8 bg-slate-50 border-b-4 border-slate-200 flex items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                <span
                  style={{ backgroundColor: primary }}
                  className="w-20 h-20 rounded-2xl text-white flex items-center justify-center shrink-0 shadow-lg"
                >
                  <HelpCircle className="w-11 h-11" />
                </span>
                <div>
                  <span
                    style={{ color: secondary }}
                    className="text-[20px] font-extrabold uppercase tracking-wider"
                  >
                    {project.quoteTag || "প্রশ্ন ও উত্তর"}
                  </span>
                  <div className="text-[36px] font-black text-slate-900 leading-snug mt-0.5">
                    {project.quoteSource || "বিশেষ সাক্ষাৎকারে গুরুত্বপূর্ণ বক্তব্য"}
                  </div>
                </div>
              </div>
              {renderLogo(false)}
            </div>

            <div
              style={{ backgroundColor: primary }}
              className="flex-1 p-12 flex flex-col justify-between text-white"
            >
              <div className="my-auto grid grid-cols-12 gap-8 items-center">
                <div className="col-span-7 space-y-5">
                  <span
                    style={{
                      backgroundColor: secondary,
                      color: getContrastText(secondary),
                    }}
                    className="inline-block px-4 py-1.5 rounded-lg text-[21px] font-bold"
                  >
                    উত্তর / বক্তব্য
                  </span>
                  {renderHeadline("#ffffff", 48, "left")}
                </div>
                <div className="col-span-5 h-[560px] rounded-3xl overflow-hidden border-4 border-white/25 shadow-2xl">
                  {renderPhoto()}
                </div>
              </div>

              <div className="pt-6 border-t border-white/20 flex items-center justify-between">
                <div>
                  <div className="text-[36px] font-black">
                    {project.quoteSpeaker}
                  </div>
                  <div className="text-[22px] text-white/80">
                    {project.quoteRole}
                  </div>
                </div>
                <div className="text-right text-[22px]">
                  <div className="font-bold text-amber-300">
                    {project.websiteUrl}
                  </div>
                  <div className="text-white/75">{project.dateText}</div>
                </div>
              </div>
            </div>
          </div>
        );

      // 21. Chamfered Geometric Statement Quote (4:5)
      case "quote-chamfered":
        return (
          <div
            style={{ backgroundColor: primary }}
            className="relative w-full h-full p-11 flex flex-col justify-between overflow-hidden text-white"
          >
            <div className="flex items-center justify-between">
              {renderBadgePill(secondary)}
              {renderLogo(true)}
            </div>

            <div
              style={{
                clipPath:
                  "polygon(48px 0, 100% 0, 100% calc(100% - 48px), calc(100% - 48px) 100%, 0 100%, 0 48px)",
                backgroundColor: "rgba(0,0,0,0.28)",
                borderColor: secondary,
              }}
              className="my-6 flex-1 p-10 border-4 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-6">
                <div
                  style={{ borderColor: secondary }}
                  className="w-40 h-40 rounded-full overflow-hidden border-[6px] shadow-2xl shrink-0"
                >
                  {renderPhoto()}
                </div>
                <div className="flex-1 text-right">
                  <div className="text-[36px] font-black">
                    {project.quoteSpeaker}
                  </div>
                  <div className="text-[22px] text-white/80">
                    {project.quoteRole}
                  </div>
                </div>
              </div>

              <div className="my-auto py-5">
                {renderHeadline("#ffffff", 50, "center")}
              </div>

              <div className="flex items-center justify-between text-[21px] text-white/80">
                <span>{project.quoteSource}</span>
                <span>{project.dateText}</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[23px] font-bold">
              <span className="text-amber-300">{project.websiteUrl}</span>
              <span>{project.footerButtonText}</span>
            </div>
          </div>
        );

      // 22. Prothom Alo / BBC Bangla Clean Minimal Facebook Style
      case "prothom-minimal":
        return (
          <div
            style={surfaceStyle("#ffffff", true)}
            className="w-full h-full flex flex-col justify-between overflow-hidden"
          >
            <div
              style={{ backgroundColor: primary }}
              className="h-4 w-full shrink-0"
            />
            <div className="px-10 pt-7 pb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span
                  style={{ backgroundColor: primary }}
                  className="w-4 h-4 rounded-xs inline-block"
                />
                <span
                  style={{ color: primary }}
                  className="text-[24px] font-extrabold"
                >
                  {project.categoryBadge || "সর্বশেষ"}
                </span>
                <span className="text-slate-400 text-[22px]">•</span>
                <span className="text-slate-500 text-[22px] font-medium">
                  {project.dateText}
                </span>
              </div>
              {renderLogo(false)}
            </div>

            <div className="px-10 flex-1 min-h-0">
              <div className="w-full h-full rounded-2xl overflow-hidden shadow-md border border-slate-200">
                {renderPhoto()}
              </div>
            </div>

            <div className="px-10 py-7">
              <div
                style={{ borderLeftColor: primary }}
                className="pl-6 border-l-[10px]"
              >
                {renderHeadline("#0f172a", 52, "left")}
              </div>
            </div>

            <div className="bg-slate-50 border-t border-slate-200 px-10 py-4 flex items-center justify-between text-slate-600 text-[21px] font-bold">
              <span>{project.websiteUrl}</span>
              <span style={{ color: primary }}>{project.footerButtonText}</span>
            </div>
          </div>
        );

      // 23. TV Lower-Third Live Broadcast (Jamuna / Somoy style)
      case "tv-lower-third":
        return (
          <div className="relative w-full h-full overflow-hidden bg-slate-950">
            <div className="absolute inset-0">{renderPhoto()}</div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/35 pointer-events-none" />

            <div className="relative z-10 w-full h-full flex flex-col justify-between p-8">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-lg bg-red-600 text-white text-[23px] font-black shadow-xl">
                  <Radio className="w-6 h-6 animate-pulse" />
                  {project.categoryBadge || "সরাসরি"}
                </div>
                {renderLogo(true)}
              </div>

              <div className="space-y-4">
                <div
                  style={{
                    backgroundColor: primary,
                    borderLeftColor: secondary,
                  }}
                  className="rounded-2xl p-8 border-l-[14px] shadow-2xl"
                >
                  {renderHeadline("#ffffff", 52, "left")}
                </div>
                <div
                  style={{
                    backgroundColor: secondary,
                    color: getContrastText(secondary),
                  }}
                  className="rounded-xl px-6 py-3 flex items-center justify-between text-[22px] font-bold"
                >
                  <span>{project.websiteUrl}</span>
                  <span>
                    {project.dateText} • {project.footerButtonText}
                  </span>
                </div>
              </div>
            </div>
          </div>
        );

      // 24. Fact-Check / Rumor Debunk Card
      case "fact-check":
        return (
          <div
            style={surfaceStyle("#f8fafc", true)}
            className="w-full h-full p-9 flex flex-col justify-between overflow-hidden"
          >
            <div className="flex items-center justify-between pb-4 border-b-2 border-slate-200">
              <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-xl bg-slate-900 text-white text-[22px] font-black">
                <CheckCircle2 style={{ color: secondary }} className="w-6 h-6" />
                ফ্যাক্ট চেক রিপোর্ট
              </div>
              {renderLogo(false)}
            </div>

            <div className="relative flex-1 my-5 rounded-2xl overflow-hidden border-4 border-slate-900 shadow-lg">
              {renderPhoto()}
              <div
                style={{
                  backgroundColor: primary,
                  transform: "rotate(-8deg)",
                }}
                className="absolute top-7 right-7 z-[65] px-7 py-2.5 rounded-xl border-4 border-white text-white text-[30px] font-black tracking-wider shadow-2xl"
              >
                {project.categoryBadge || "যাচাইকৃত"}
              </div>
            </div>

            <div
              style={{ borderColor: primary }}
              className="bg-white rounded-2xl p-6 border-2 shadow-sm space-y-3"
            >
              {renderHeadline("#0f172a", 48, "left")}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[20px] text-slate-500 font-bold">
                <span>{project.websiteUrl}</span>
                <span>{project.dateText}</span>
              </div>
            </div>
          </div>
        );

      // 25. Sports Scoreboard / Match Day Card
      case "sports-scoreboard":
        return (
          <div
            style={{
              background: `linear-gradient(160deg, ${primary} 0%, #020617 100%)`,
            }}
            className="w-full h-full p-9 flex flex-col justify-between overflow-hidden text-white"
          >
            <div className="flex items-center justify-between">
              <div
                style={{
                  backgroundColor: secondary,
                  color: getContrastText(secondary),
                }}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-[22px] font-black"
              >
                <Trophy className="w-5 h-5" />
                {project.categoryBadge || "ম্যাচ আপডেট"}
              </div>
              {renderLogo(true)}
            </div>

            <div
              style={{ borderColor: secondary }}
              className="my-5 flex-1 min-h-0 rounded-3xl overflow-hidden border-[5px] shadow-2xl relative"
            >
              {renderPhoto()}
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-7 space-y-4">
              {renderHeadline("#ffffff", 50, "center")}
              <div className="pt-3 border-t border-white/15 flex items-center justify-between text-[21px] text-amber-300 font-bold">
                <span>{project.websiteUrl}</span>
                <span className="text-white/80">{project.dateText}</span>
              </div>
            </div>
          </div>
        );

      // 26. Magazine Editorial Overlap Card
      case "magazine-overlap":
        return (
          <div
            style={surfaceStyle("#ffffff", true)}
            className="w-full h-full p-9 flex flex-col justify-between overflow-hidden"
          >
            <div className="flex items-center justify-between">
              {renderBadgePill(primary)}
              {renderLogo(false)}
            </div>

            <div className="my-5">
              {renderHeadline("#0f172a", 56, "center")}
            </div>

            <div className="relative flex-1 min-h-0 rounded-[32px] overflow-hidden shadow-2xl">
              {renderPhoto()}
              <div className="absolute bottom-5 inset-x-6 z-[65] bg-white/92 backdrop-blur-md rounded-2xl px-6 py-3.5 flex items-center justify-between text-slate-900 shadow-lg">
                <span className="text-[21px] font-extrabold">
                  {project.websiteUrl}
                </span>
                <span className="text-[19px] text-slate-500 font-semibold">
                  {project.dateText}
                </span>
                <span
                  style={{
                    backgroundColor: primary,
                    color: getContrastText(primary),
                  }}
                  className="px-4 py-1.5 rounded-full text-[19px] font-bold"
                >
                  {project.footerButtonText}
                </span>
              </div>
            </div>
          </div>
        );

      // 27. Swiss Grid Editorial
      case "swiss-grid":
        return (
          <div
            style={surfaceStyle("#f5f5f4", true)}
            className="w-full h-full p-9 flex flex-col justify-between overflow-hidden text-slate-900"
          >
            <div className="flex items-center justify-between pb-4 border-b-2 border-slate-900">
              <div className="flex items-center gap-3">
                <span
                  style={{
                    backgroundColor: primary,
                    color: getContrastText(primary),
                  }}
                  className="px-4 py-1.5 text-[20px] font-black uppercase tracking-wider"
                >
                  + {project.categoryBadge || "সংবাদ"}
                </span>
                <span className="text-[20px] font-mono text-slate-600">
                  {project.dateText}
                </span>
              </div>
              {renderLogo(false)}
            </div>

            <div className="grid grid-cols-12 gap-6 flex-1 min-h-0 py-6">
              <div className="col-span-7 flex flex-col justify-between pr-4 border-r-2 border-slate-900/20">
                <div className="text-[20px] font-mono uppercase tracking-widest text-slate-400">
                  GRID // 01 — EDITORIAL
                </div>
                <div className="my-auto">
                  {renderHeadline("#0f172a", 50, "left")}
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-slate-300">
                  <span
                    style={{ backgroundColor: secondary }}
                    className="w-3.5 h-3.5 rounded-full inline-block"
                  />
                  <span className="text-[21px] font-bold">
                    {project.footerButtonText}
                  </span>
                </div>
              </div>
              <div className="col-span-5 h-full rounded-xl overflow-hidden border-2 border-slate-900 shadow-lg">
                {renderPhoto()}
              </div>
            </div>

            <div className="pt-4 border-t-2 border-slate-900 flex items-center justify-between text-[21px] font-bold">
              <span>{project.websiteUrl}</span>
              <span style={{ color: primary }}>+ SWISS EDITION</span>
            </div>
          </div>
        );

      // 28. Liquid Glassmorphism Blur Card
      case "glass-blur-card":
        return (
          <div className="relative w-full h-full overflow-hidden bg-slate-950">
            <div className="absolute inset-0 scale-110 blur-2xl opacity-65 pointer-events-none">
              {renderPhoto()}
            </div>
            <div
              style={{
                background: `linear-gradient(150deg, ${primary}aa 0%, rgba(2,6,23,0.8) 100%)`,
              }}
              className="absolute inset-0 pointer-events-none"
            />
            <div className="relative z-10 w-full h-full p-9 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                {project.categoryBadge.trim() ? (
                  <div className="px-5 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-[21px] font-bold">
                    {project.categoryBadge}
                  </div>
                ) : (
                  <span />
                )}
                {renderLogo(true)}
              </div>

              <div className="flex-1 my-5 rounded-3xl overflow-hidden border border-white/30 shadow-2xl">
                {renderPhoto()}
              </div>

              <div className="bg-white/15 backdrop-blur-xl border border-white/25 rounded-3xl p-7 shadow-2xl space-y-4">
                {renderHeadline("#ffffff", 48, "center")}
                <div className="pt-3 border-t border-white/20 flex items-center justify-between text-[20px] text-white/85 font-semibold">
                  <span>{project.websiteUrl}</span>
                  <span>{project.dateText}</span>
                </div>
              </div>
            </div>
          </div>
        );

      // 29. High-Impact Duotone Poster
      case "duotone-poster":
        return (
          <div
            style={surfaceStyle(primary)}
            className="relative w-full h-full p-8 flex flex-col justify-between overflow-hidden"
          >
            <div className="border-[6px] border-white/90 w-full h-full flex flex-col justify-between overflow-hidden">
              <div
                style={{
                  backgroundColor: secondary,
                  color: getContrastText(secondary),
                }}
                className="px-8 py-4 flex items-center justify-between"
              >
                <span className="text-[24px] font-black uppercase tracking-wide">
                  {project.categoryBadge}
                </span>
                {renderLogo(getContrastText(secondary) === "#ffffff")}
              </div>

              <div className="relative flex-1 min-h-0 overflow-hidden">
                {renderPhoto()}
                <div
                  style={{
                    backgroundColor: primary,
                    mixBlendMode: "multiply",
                  }}
                  className="absolute inset-0 z-[55] opacity-55 pointer-events-none"
                />
                <div className="absolute bottom-6 inset-x-8 z-[65]">
                  {renderHeadline("#ffffff", 54, "left")}
                </div>
              </div>

              <div className="bg-slate-950 text-white px-8 py-4 flex items-center justify-between text-[21px] font-bold">
                <span style={{ color: secondary }}>{project.websiteUrl}</span>
                <span>{project.dateText}</span>
              </div>
            </div>
          </div>
        );

      // 30. Versus / Debate Split
      case "versus-split": {
        const rightFg = getContrastText(secondary);
        return (
          <div
            style={surfaceStyle(primary)}
            className="relative w-full h-full p-9 flex flex-col justify-between overflow-hidden text-white"
          >
            <div className="flex items-center justify-between">
              {renderBadgePill(secondary)}
              {renderLogo(true)}
            </div>

            <div className="relative my-5 flex-1 min-h-0 grid grid-cols-12 gap-4 items-stretch">
              <div className="col-span-7 rounded-3xl overflow-hidden border-4 border-white/25 shadow-2xl">
                {renderPhoto()}
              </div>
              <div
                style={{ backgroundColor: secondary, color: rightFg }}
                className="col-span-5 rounded-3xl p-6 flex flex-col justify-center shadow-2xl"
              >
                <span className="text-[20px] font-black uppercase tracking-widest opacity-85 mb-3">
                  বিশ্লেষণ / মুখোমুখি
                </span>
                {renderHeadline(rightFg, 44, "left")}
              </div>
            </div>

            <div className="pt-4 border-t border-white/20 flex items-center justify-between text-[22px]">
              <span className="font-bold text-amber-300">
                {project.websiteUrl}
              </span>
              <span className="text-white/80">
                {project.dateText} • {project.footerButtonText}
              </span>
            </div>
          </div>
        );
      }

      // 31. Tilted Polaroid Studio Frame
      case "polaroid-tilt":
        return (
          <div
            style={{
              background: `linear-gradient(135deg, ${primary} 0%, #0f172a 100%)`,
            }}
            className="relative w-full h-full p-11 flex flex-col justify-between overflow-hidden"
          >
            <div className="flex items-center justify-between">
              {renderBadgePill(secondary)}
              {renderLogo(true)}
            </div>

            <div
              style={{ transform: "rotate(-1.5deg)" }}
              className="my-auto bg-white rounded-2xl p-6 pb-8 shadow-2xl border border-slate-200 space-y-5"
            >
              <div className="h-[510px] rounded-xl overflow-hidden bg-slate-900">
                {renderPhoto()}
              </div>
              <div className="px-2">
                {renderHeadline("#0f172a", 46, "center")}
              </div>
            </div>

            <div className="flex items-center justify-between text-white text-[22px] font-bold">
              <span>{project.websiteUrl}</span>
              <span className="text-white/75">{project.dateText}</span>
            </div>
          </div>
        );

      // 32. Retro Broadsheet Newspaper Press
      case "retro-press":
        return (
          <div
            style={{ ...surfaceStyle("#f4ebd9", true), borderColor: primary }}
            className="w-full h-full p-10 flex flex-col justify-between overflow-hidden text-stone-900 border-[12px]"
          >
            <div className="border-b-4 border-double border-stone-900 pb-4 flex items-center justify-between">
              <div>
                <div className="text-[19px] font-bold uppercase tracking-widest text-stone-600">
                  বিশেষ সংস্করণ • {project.dateText}
                </div>
                <div className="text-[28px] font-black">
                  {project.categoryBadge || "দৈনিক সংবাদপত্র"}
                </div>
              </div>
              {renderLogo(false)}
            </div>

            <div className="my-5">
              {renderHeadline("#1c1917", 54, "center")}
            </div>

            <div className="flex-1 min-h-0 border-4 border-stone-900 p-2 bg-white shadow-md">
              {renderPhoto()}
            </div>

            <div className="pt-4 mt-4 border-t-4 border-double border-stone-900 flex items-center justify-between text-[22px] font-bold">
              <span>{project.websiteUrl}</span>
              <span style={{ color: primary }}>{project.footerButtonText}</span>
            </div>
          </div>
        );

      // 33. Cyber HUD Brackets Tech Card
      case "cyber-hud":
        return (
          <div
            style={{
              backgroundColor: "#030712",
              backgroundImage: `radial-gradient(${secondary}28 1.5px, transparent 1.5px)`,
              backgroundSize: "28px 28px",
            }}
            className="relative w-full h-full p-10 flex flex-col justify-between overflow-hidden text-white"
          >
            <div className="flex items-center justify-between">
              <span
                style={{
                  borderColor: secondary,
                  color: secondary,
                }}
                className="px-5 py-1.5 border-2 rounded-md font-mono text-[21px] font-bold tracking-wider"
              >
                [{project.categoryBadge || "TECH // LIVE"}]
              </span>
              {renderLogo(true)}
            </div>

            <div className="relative flex-1 my-6 p-3">
              {/* HUD corner brackets */}
              <span
                style={{ borderColor: secondary }}
                className="absolute top-0 left-0 w-10 h-10 border-t-4 border-l-4 z-[65]"
              />
              <span
                style={{ borderColor: secondary }}
                className="absolute top-0 right-0 w-10 h-10 border-t-4 border-r-4 z-[65]"
              />
              <span
                style={{ borderColor: secondary }}
                className="absolute bottom-0 left-0 w-10 h-10 border-b-4 border-l-4 z-[65]"
              />
              <span
                style={{ borderColor: secondary }}
                className="absolute bottom-0 right-0 w-10 h-10 border-b-4 border-r-4 z-[65]"
              />
              <div className="w-full h-full rounded-xl overflow-hidden">
                {renderPhoto()}
              </div>
            </div>

            <div className="space-y-4">
              {renderHeadline("#ffffff", 50, "left")}
              <div className="pt-3 border-t border-white/15 flex items-center justify-between font-mono text-[20px]">
                <span style={{ color: secondary }}>{project.websiteUrl}</span>
                <span className="text-slate-400">{project.dateText}</span>
              </div>
            </div>
          </div>
        );

      // 34. Story Mesh Aura & Floating Pill
      case "story-pill-float":
        return (
          <div
            style={{
              background: `radial-gradient(circle at 15% 15%, ${secondary}cc 0%, transparent 45%), radial-gradient(circle at 85% 85%, ${primary} 0%, #0f172a 75%)`,
            }}
            className="relative w-full h-full p-10 flex flex-col justify-between overflow-hidden text-white"
          >
            <div className="flex items-center justify-between">
              {project.categoryBadge.trim() ? (
                <div className="flex items-center gap-2.5 px-5 py-2 rounded-full bg-white text-slate-950 text-[21px] font-black shadow-lg">
                  <span
                    style={{ backgroundColor: primary }}
                    className="w-3 h-3 rounded-full"
                  />
                  {project.categoryBadge}
                  <span
                    style={{ backgroundColor: primary }}
                    className="w-3 h-3 rounded-full"
                  />
                </div>
              ) : (
                <span />
              )}
              {renderLogo(true)}
            </div>

            <div className="flex-1 my-6 rounded-[36px] overflow-hidden border-[6px] border-white/30 shadow-2xl">
              {renderPhoto()}
            </div>

            <div className="space-y-4">
              {renderHeadline("#ffffff", 52, "center")}
              <div className="flex items-center justify-center gap-4 text-[21px] text-white/85 font-semibold">
                <span>{project.websiteUrl}</span>
                <span>•</span>
                <span>{project.dateText}</span>
              </div>
            </div>
          </div>
        );

      // 35. Pinterest Dark Luxury Birthday Halo (3 Composition Modes)
      case "dark-luxe-birthday": {
        const bdayMode = tpl.popularRank % 3;
        if (bdayMode === 1) {
          return (
            <div
              style={{
                ...surfaceStyle(primary),
                backgroundImage: `radial-gradient(circle at 50% 25%, ${secondary}40 0%, transparent 58%), ${surfaceStyle(primary).backgroundImage ?? "none"}`,
              }}
              className="relative w-full h-full p-10 flex flex-col justify-between overflow-hidden text-white"
            >
              <div
                aria-hidden
                style={{ color: secondary }}
                className="pointer-events-none absolute top-14 inset-x-0 text-center text-[140px] font-black tracking-widest opacity-[0.07] select-none"
              >
                BIRTHDAY
              </div>
              <div className="relative z-10 flex items-center justify-between">
                <span
                  style={{ borderColor: `${secondary}88`, color: tpl.palette.highlight }}
                  className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full border-2 text-[21px] font-black"
                >
                  <Cake className="w-5 h-5" />
                  {project.categoryBadge || "শুভ জন্মদিন"}
                </span>
                {renderLogo(true)}
              </div>
              <div className="relative z-10 my-5 flex-1 min-h-0 flex flex-col gap-5">
                <div
                  style={{ borderColor: secondary, boxShadow: `0 25px 65px -15px ${secondary}55` }}
                  className="flex-1 min-h-0 rounded-t-[260px] rounded-b-[28px] overflow-hidden border-[5px] bg-zinc-950"
                >
                  {renderPhoto()}
                </div>
                <div className="text-center space-y-2">
                  <div style={{ color: tpl.palette.highlight }} className="text-[32px] font-black">
                    ✦ {project.quoteSpeaker || "প্রিয় মানুষ"} ✦
                  </div>
                  {renderHeadline("#ffffff", 44, "center")}
                </div>
              </div>
              <div className="relative z-10 pt-3 border-t border-white/15">{renderFooterBar(true)}</div>
            </div>
          );
        }
        if (bdayMode === 2) {
          return (
            <div
              style={{
                ...surfaceStyle(primary),
                backgroundImage: `radial-gradient(circle at 80% 30%, ${secondary}3a 0%, transparent 50%), ${surfaceStyle(primary).backgroundImage ?? "none"}`,
              }}
              className="relative w-full h-full p-10 flex flex-col justify-between overflow-hidden text-white"
            >
              <div className="flex items-center justify-between">
                <div
                  style={{ backgroundColor: secondary, color: getContrastText(secondary) }}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl text-[22px] font-black shadow-lg"
                >
                  <Cake className="w-5 h-5" />
                  {project.categoryBadge || "জন্মদিন স্পেশাল"}
                </div>
                {renderLogo(true)}
              </div>
              <div className="my-5 flex-1 min-h-0 grid grid-cols-12 gap-6 items-stretch">
                <div
                  style={{ borderColor: `${secondary}88` }}
                  className={`col-span-6 ${photoRadius} overflow-hidden border-[4px] bg-zinc-950 shadow-2xl`}
                >
                  {renderPhoto()}
                </div>
                <div className="col-span-6 rounded-3xl bg-white/[0.05] border border-white/15 p-7 flex flex-col justify-between">
                  <div className="space-y-1">
                    <span style={{ color: secondary }} className="text-[19px] font-extrabold uppercase tracking-widest">
                      HAPPY BIRTHDAY
                    </span>
                    <div className="text-[34px] font-black text-white leading-tight">
                      {project.quoteSpeaker || "প্রিয় মানুষ"}
                    </div>
                    {project.quoteRole && (
                      <div style={{ color: tpl.palette.highlight }} className="text-[20px] font-semibold">
                        {project.quoteRole}
                      </div>
                    )}
                  </div>
                  <div className="my-auto py-3">
                    {renderHeadline("#ffffff", 42, "left")}
                  </div>
                  <div className="text-[20px] text-white/75 font-bold">{project.dateText}</div>
                </div>
              </div>
              <div className="pt-3 border-t border-white/15">{renderFooterBar(true)}</div>
            </div>
          );
        }
        return (
          <div
            style={{
              ...surfaceStyle(primary),
              backgroundImage: `radial-gradient(circle at 50% 34%, ${secondary}3a 0%, transparent 56%), ${surfaceStyle(primary).backgroundImage ?? "none"}`,
            }}
            className="relative w-full h-full p-11 flex flex-col justify-between overflow-hidden text-white border-[3px] border-white/15"
          >
            {/* Ornamental corner sparkles */}
            <div
              style={{ borderColor: `${secondary}55` }}
              className="pointer-events-none absolute inset-5 rounded-[34px] border border-dashed"
            />
            <div className="relative z-10 flex items-center justify-between">
              <div
                style={{
                  backgroundColor: `${secondary}24`,
                  borderColor: `${secondary}77`,
                  color: "#fef08a",
                }}
                className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full border text-[22px] font-black tracking-wide"
              >
                <Cake className="w-6 h-6" />
                {project.categoryBadge || "শুভ জন্মদিন"}
              </div>
              {renderLogo(true)}
            </div>

            <div className="relative z-10 my-auto flex flex-col items-center gap-6 py-4">
              {/* Glowing concentric portrait halo */}
              <div className="relative flex items-center justify-center">
                <div
                  style={{ borderColor: `${secondary}45` }}
                  className="absolute -inset-5 rounded-full border-2 animate-none"
                />
                <div
                  style={{
                    borderColor: secondary,
                    boxShadow: `0 0 65px ${secondary}55`,
                  }}
                  className="w-[370px] h-[370px] rounded-full overflow-hidden border-[6px] bg-zinc-950"
                >
                  {renderPhoto()}
                </div>
                <span
                  style={{ backgroundColor: secondary, color: getContrastText(secondary) }}
                  className="absolute -bottom-3 px-6 py-1.5 rounded-full text-[22px] font-black shadow-xl flex items-center gap-2"
                >
                  <Sparkles className="w-5 h-5" />
                  {project.quoteSpeaker || "প্রিয় মানুষ"}
                </span>
              </div>

              <div className="mt-3 w-full">
                {renderHeadline("#ffffff", 48, "center")}
              </div>
              {project.quoteRole && (
                <div className="text-[23px] font-semibold text-white/75 tracking-wide text-center -mt-2">
                  {project.quoteRole}
                </div>
              )}
            </div>

            <div className="relative z-10 pt-4 border-t border-white/15">
              {renderFooterBar(true)}
            </div>
          </div>
        );
      }

      // 36. Dark Glass Contributor / Team Member Spotlight Card
      case "dark-contributor-id":
        return (
          <div
            style={{
              ...surfaceStyle(primary),
              backgroundImage: `radial-gradient(circle at 82% 18%, ${secondary}44 0%, transparent 48%), ${surfaceStyle(primary).backgroundImage ?? "none"}`,
            }}
            className="relative w-full h-full p-10 flex flex-col justify-between overflow-hidden text-white"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span
                  style={{ backgroundColor: secondary }}
                  className="w-3.5 h-3.5 rounded-full shadow-lg"
                />
                <span className="text-[22px] font-black uppercase tracking-widest text-white/90">
                  {project.categoryBadge || "টিম মেম্বার"}
                </span>
              </div>
              {renderLogo(true)}
            </div>

            <div className="my-5 flex-1 min-h-0 rounded-[34px] bg-white/[0.06] backdrop-blur-md border border-white/15 p-7 flex flex-col justify-between shadow-2xl">
              <div className="grid grid-cols-12 gap-6 items-center flex-1 min-h-0">
                <div
                  style={{
                    borderColor: `${secondary}88`,
                    boxShadow: `0 18px 50px -10px ${secondary}44`,
                  }}
                  className={`col-span-6 h-full min-h-[360px] ${photoRadius} overflow-hidden border-[4px] bg-zinc-900`}
                >
                  {renderPhoto()}
                </div>
                <div className="col-span-6 flex flex-col justify-center gap-4">
                  <span
                    style={{
                      backgroundColor: `${secondary}24`,
                      borderColor: `${secondary}66`,
                      color: tpl.palette.highlight,
                    }}
                    className="self-start inline-flex items-center gap-2 px-4 py-1.5 rounded-lg border text-[19px] font-extrabold"
                  >
                    <CheckCircle2 className="w-5 h-5" />
                    ভেরিফায়েড সদস্য
                  </span>
                  <div className="text-[40px] font-black leading-tight text-white">
                    {project.quoteSpeaker || "নাম লিখুন"}
                  </div>
                  <div
                    style={{ color: tpl.palette.highlight }}
                    className="text-[24px] font-bold"
                  >
                    {project.quoteRole || "কন্ট্রিবিউটর ও লেখক"}
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-5 border-t border-white/10">
                {renderHeadline("#f4f4f5", 42, "left")}
              </div>
            </div>

            <div className="pt-2">{renderFooterBar(true)}</div>
          </div>
        );

      // 37. Solemn Dark Noir Condolence / Tribute Frame
      case "dark-tribute-noir":
        return (
          <div
            style={{
              background: `radial-gradient(circle at 50% 28%, #27272a 0%, #09090b 65%, #000000 100%)`,
            }}
            className="relative w-full h-full p-11 flex flex-col justify-between overflow-hidden text-white"
          >
            <div className="pointer-events-none absolute inset-6 border border-white/15 rounded-2xl" />
            <div className="pointer-events-none absolute inset-8 border border-white/10 rounded-xl" />

            <div className="relative z-10 flex items-center justify-between px-4">
              <span className="px-5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[21px] font-bold text-zinc-200 tracking-wide">
                {project.categoryBadge || "গভীর শোক ও শ্রদ্ধাঞ্জলি"}
              </span>
              {renderLogo(true)}
            </div>

            <div className="relative z-10 my-auto flex flex-col items-center gap-6 px-4">
              <div className="w-[360px] h-[360px] rounded-full overflow-hidden border-[5px] border-zinc-400/50 shadow-2xl grayscale contrast-125 bg-zinc-900">
                {renderPhoto()}
              </div>
              <div className="text-center space-y-1">
                <div className="text-[36px] font-black text-white">
                  {project.quoteSpeaker || "শ্রদ্ধেয় ব্যক্তিত্ব"}
                </div>
                {project.quoteRole && (
                  <div className="text-[22px] text-zinc-400 font-semibold">
                    {project.quoteRole}
                  </div>
                )}
              </div>
              <div className="w-full">{renderHeadline("#f4f4f5", 46, "center")}</div>
            </div>

            <div className="relative z-10 px-4 pt-4 border-t border-white/10">
              {renderFooterBar(true)}
            </div>
          </div>
        );

      // 38. Dark Celebration / Achievement Trophy Card
      case "dark-congrats-trophy":
        return (
          <div
            style={{
              ...surfaceStyle(primary),
              backgroundImage: `radial-gradient(circle at 50% 25%, ${secondary}45 0%, transparent 55%), ${surfaceStyle(primary).backgroundImage ?? "none"}`,
            }}
            className="relative w-full h-full p-10 flex flex-col justify-between overflow-hidden text-white"
          >
            <div className="flex items-center justify-between">
              <span
                style={{
                  backgroundColor: secondary,
                  color: getContrastText(secondary),
                }}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-[22px] font-black shadow-lg"
              >
                <Award className="w-6 h-6" />
                {project.categoryBadge || "অভিনন্দন"}
              </span>
              {renderLogo(true)}
            </div>

            <div className="relative flex-1 my-6 min-h-0 flex flex-col gap-5">
              <div
                style={{ borderColor: `${secondary}88` }}
                className={`relative flex-1 min-h-0 ${photoRadius} overflow-hidden border-[5px] shadow-2xl`}
              >
                {renderPhoto()}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-[55]" />
                {project.quoteSpeaker && (
                  <div className="absolute bottom-5 left-6 right-6 z-[65] flex items-center justify-between gap-4">
                    <div>
                      <div className="text-[34px] font-black text-white leading-tight">
                        {project.quoteSpeaker}
                      </div>
                      {project.quoteRole && (
                        <div style={{ color: tpl.palette.highlight }} className="text-[21px] font-bold">
                          {project.quoteRole}
                        </div>
                      )}
                    </div>
                    <div
                      style={{ backgroundColor: secondary, color: getContrastText(secondary) }}
                      className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-xl shrink-0"
                    >
                      <Trophy className="w-8 h-8" />
                    </div>
                  </div>
                )}
              </div>

              <div>{renderHeadline("#ffffff", 48, "center")}</div>
            </div>

            <div className="pt-3 border-t border-white/15">{renderFooterBar(true)}</div>
          </div>
        );

      // 39. High-Contrast Dark Emergency Blood Donation Card
      case "dark-blood-urgent":
        return (
          <div
            style={{
              backgroundColor: "#0a0709",
              backgroundImage: `radial-gradient(circle at 20% 20%, rgba(225,29,72,0.34), transparent 52%), radial-gradient(rgba(255,255,255,0.06) 1.5px, transparent 1.5px)`,
              backgroundSize: "100% 100%, 24px 24px",
            }}
            className="relative w-full h-full p-10 flex flex-col justify-between overflow-hidden text-white"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-rose-600 text-white text-[22px] font-black shadow-lg">
                <Droplet className="w-6 h-6 fill-current" />
                {project.categoryBadge || "জরুরি রক্তের প্রয়োজন"}
              </div>
              {renderLogo(true)}
            </div>

            <div className="my-5 flex-1 min-h-0 grid grid-cols-12 gap-6 items-stretch">
              <div className="col-span-5 relative rounded-3xl overflow-hidden border-[4px] border-rose-500/60 shadow-2xl bg-zinc-900">
                {renderPhoto()}
              </div>
              <div className="col-span-7 flex flex-col justify-between rounded-3xl bg-white/[0.05] border border-white/15 p-7">
                <div className="flex items-center gap-3">
                  <span className="px-4 py-1.5 rounded-xl bg-rose-600/25 border border-rose-500/60 text-rose-300 font-black text-[22px]">
                    জরুরি আবেদন
                  </span>
                  <span className="text-[20px] text-zinc-400 font-semibold">
                    {project.dateText}
                  </span>
                </div>
                <div className="my-auto py-3">
                  {renderHeadline("#ffffff", 44, "left")}
                </div>
                <div className="pt-4 border-t border-white/15 space-y-1">
                  <div className="text-[25px] font-black text-rose-300">
                    {project.quoteSpeaker || "যোগাযোগ: ০১৭XX-XXXXXX"}
                  </div>
                  <div className="text-[20px] text-zinc-300 font-medium">
                    {project.quoteRole || "ঢাকা মেডিকেল কলেজ হাসপাতাল"}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-white/15">{renderFooterBar(true)}</div>
          </div>
        );

      // 40. Dark Studio Speaker / Podcast Stage Flyer
      case "dark-speaker-stage":
        return (
          <div
            style={{
              ...surfaceStyle(primary),
              backgroundImage: `radial-gradient(ellipse 65% 55% at 75% 32%, ${secondary}48 0%, transparent 65%), ${surfaceStyle(primary).backgroundImage ?? "none"}`,
            }}
            className="relative w-full h-full p-10 flex flex-col justify-between overflow-hidden text-white"
          >
            <div className="flex items-center justify-between">
              <span
                style={{ borderColor: secondary, color: tpl.palette.highlight }}
                className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full border-2 font-bold text-[21px] tracking-wide"
              >
                <Mic className="w-5 h-5" />
                {project.categoryBadge || "লাইভ স্পিকার"}
              </span>
              {renderLogo(true)}
            </div>

            <div className="my-5 flex-1 min-h-0 flex flex-col justify-between gap-6">
              <div className="grid grid-cols-12 gap-6 items-center flex-1 min-h-0">
                <div className="col-span-6 flex flex-col justify-center gap-4">
                  <span
                    style={{ color: secondary }}
                    className="text-[22px] font-extrabold uppercase tracking-widest"
                  >
                    ● বিশেষ অতিথি ও আলোচনা
                  </span>
                  {renderHeadline("#ffffff", 46, "left")}
                  <div className="pt-3 border-t border-white/15">
                    <div className="text-[30px] font-black text-white">
                      {project.quoteSpeaker || "অতিথির নাম"}
                    </div>
                    <div style={{ color: tpl.palette.highlight }} className="text-[21px] font-bold mt-0.5">
                      {project.quoteRole || "প্রধান আলোচক"}
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    borderColor: `${secondary}88`,
                    boxShadow: `0 25px 60px -15px ${secondary}55`,
                  }}
                  className={`col-span-6 h-full min-h-[420px] ${photoRadius} overflow-hidden border-[5px] bg-zinc-900`}
                >
                  {renderPhoto()}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/15">{renderFooterBar(true)}</div>
          </div>
        );

      // 41. Dark Blueprint Grid Hiring / Notice / Rate Card
      case "dark-hiring-grid":
        return (
          <div
            style={{
              backgroundColor: primary,
              backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.055) 1px, transparent 1px)`,
              backgroundSize: "48px 48px",
            }}
            className="relative w-full h-full p-10 flex flex-col justify-between overflow-hidden text-white"
          >
            <div className="flex items-center justify-between">
              <div
                style={{
                  backgroundColor: secondary,
                  color: getContrastText(secondary),
                }}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-xl text-[22px] font-black shadow-lg"
              >
                <Briefcase className="w-5 h-5" />
                {project.categoryBadge || "নিয়োগ বিজ্ঞপ্তি"}
              </div>
              {renderLogo(true)}
            </div>

            <div className="my-5 flex-1 min-h-0 flex flex-col gap-5">
              <div className="rounded-3xl bg-white/[0.04] border border-white/15 p-7 backdrop-blur-xs">
                {renderHeadline("#ffffff", 48, "left")}
              </div>
              <div
                style={{ borderColor: `${secondary}66` }}
                className={`flex-1 min-h-0 ${photoRadius} overflow-hidden border-[4px] bg-zinc-900`}
              >
                {renderPhoto()}
              </div>
            </div>

            <div className="pt-4 border-t border-white/15">{renderFooterBar(true)}</div>
          </div>
        );

      // 42. Pinterest Minimalist Dark Event Poster
      case "dark-event-poster":
        return (
          <div
            style={{
              ...surfaceStyle(primary),
              backgroundImage: `radial-gradient(circle at 15% 85%, ${secondary}45 0%, transparent 48%), radial-gradient(circle at 85% 15%, ${secondary}35 0%, transparent 45%)`,
            }}
            className="relative w-full h-full p-10 flex flex-col justify-between overflow-hidden text-white"
          >
            <div className="flex items-center justify-between">
              {renderBadgePill(secondary)}
              {renderLogo(true)}
            </div>

            <div className="my-5 flex-1 min-h-0 flex flex-col justify-between gap-5">
              <div
                style={{ borderColor: "rgba(255,255,255,0.22)" }}
                className={`relative flex-1 min-h-0 ${photoRadius} overflow-hidden border-[4px] shadow-2xl`}
              >
                {renderPhoto()}
                <div className="pointer-events-none absolute top-4 left-4 z-[65] px-4 py-1.5 rounded-full bg-black/75 border border-white/20 text-[20px] font-bold text-white">
                  {project.dateText}
                </div>
              </div>

              <div className="rounded-3xl bg-black/45 border border-white/15 p-6 backdrop-blur-md">
                {renderHeadline("#ffffff", 46, "center")}
              </div>
            </div>

            <div className="pt-2">{renderFooterBar(true)}</div>
          </div>
        );

      // 43. Viral Dark Did-You-Know Curiosity Card
      case "dark-did-you-know":
        return (
          <div
            style={surfaceStyle(primary)}
            className="relative w-full h-full p-10 flex flex-col justify-between overflow-hidden text-white"
          >
            <div
              aria-hidden
              style={{ color: secondary }}
              className="pointer-events-none absolute -top-10 -right-4 text-[340px] font-black leading-none opacity-10 select-none"
            >
              ?
            </div>

            <div className="relative z-10 flex items-center justify-between">
              <div
                style={{
                  backgroundColor: secondary,
                  color: getContrastText(secondary),
                }}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-[22px] font-black shadow-lg"
              >
                <Flame className="w-5 h-5" />
                {project.categoryBadge || "আপনি জানেন কি?"}
              </div>
              {renderLogo(true)}
            </div>

            <div className="relative z-10 my-5 flex-1 min-h-0 flex flex-col gap-5">
              <div
                style={{ borderColor: `${secondary}88` }}
                className={`flex-1 min-h-0 ${photoRadius} overflow-hidden border-[4px] shadow-2xl`}
              >
                {renderPhoto()}
              </div>
              <div className="px-2">{renderHeadline("#ffffff", 48, "center")}</div>
            </div>

            <div className="relative z-10 pt-3 border-t border-white/15">
              {renderFooterBar(true)}
            </div>
          </div>
        );

      // 44. Interactive Dark Quiz / Audience Poll Card
      case "dark-quiz-poll":
        return (
          <div
            style={surfaceStyle(primary)}
            className="relative w-full h-full p-10 flex flex-col justify-between overflow-hidden text-white"
          >
            <div className="flex items-center justify-between">
              {renderBadgePill(secondary)}
              {renderLogo(true)}
            </div>

            <div className="my-4 flex-1 min-h-0 flex flex-col justify-between gap-4">
              <div className="h-[340px] rounded-3xl overflow-hidden border-2 border-white/20 shadow-xl">
                {renderPhoto()}
              </div>

              <div>{renderHeadline("#ffffff", 44, "left")}</div>

              <div className="grid grid-cols-1 gap-2.5">
                {[
                  { opt: "ক", label: project.quoteSpeaker || "হ্যাঁ, একমত" },
                  { opt: "খ", label: project.quoteRole || "না, দ্বিমত" },
                  { opt: "গ", label: project.quoteSource || "মতামত কমেন্টে" },
                ].map((choice, cIdx) => (
                  <div
                    key={choice.opt}
                    style={{
                      borderColor: cIdx === 0 ? secondary : "rgba(255,255,255,0.16)",
                      backgroundColor: cIdx === 0 ? `${secondary}22` : "rgba(255,255,255,0.05)",
                    }}
                    className="px-5 py-3 rounded-2xl border flex items-center gap-4 text-[24px] font-bold"
                  >
                    <span
                      style={{
                        backgroundColor: cIdx === 0 ? secondary : "rgba(255,255,255,0.14)",
                        color: cIdx === 0 ? getContrastText(secondary) : "#ffffff",
                      }}
                      className="w-10 h-10 rounded-full flex items-center justify-center font-black shrink-0"
                    >
                      {choice.opt}
                    </span>
                    <span className="truncate">{choice.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-white/15">{renderFooterBar(true)}</div>
          </div>
        );

      // 45. Dark 5-Star Movie / Book / Customer Review Card
      case "dark-review-stars":
        return (
          <div
            style={{
              ...surfaceStyle(primary),
              backgroundImage: `radial-gradient(circle at 50% 0%, ${secondary}3a 0%, transparent 55%), ${surfaceStyle(primary).backgroundImage ?? "none"}`,
            }}
            className="relative w-full h-full p-10 flex flex-col justify-between overflow-hidden text-white"
          >
            <div className="flex items-center justify-between">
              {renderBadgePill(secondary)}
              {renderLogo(true)}
            </div>

            <div className="my-5 flex-1 min-h-0 rounded-[34px] bg-white/[0.06] border border-white/15 p-7 flex flex-col justify-between shadow-2xl">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-1.5 text-amber-400">
                  {[0, 1, 2, 3, 4].map((sIdx) => (
                    <Star key={sIdx} className="w-8 h-8 fill-current" />
                  ))}
                </div>
                <Quote style={{ color: secondary }} className="w-12 h-12 opacity-75" />
              </div>

              <div className="my-auto py-4">
                {renderHeadline("#ffffff", 46, "left")}
              </div>

              <div className="flex items-center gap-5 pt-5 border-t border-white/15">
                <div
                  style={{ borderColor: secondary }}
                  className="w-28 h-28 rounded-2xl overflow-hidden border-[3px] shrink-0 bg-zinc-900"
                >
                  {renderPhoto()}
                </div>
                <div>
                  <div className="text-[30px] font-black text-white leading-tight">
                    {project.quoteSpeaker || "সন্তুষ্ট গ্রাহক"}
                  </div>
                  <div style={{ color: tpl.palette.highlight }} className="text-[22px] font-bold mt-0.5">
                    {project.quoteRole || "৫/৫ ভেরিফায়েড রিভিউ"}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-2">{renderFooterBar(true)}</div>
          </div>
        );

      // 46. Cyber-Luxe Dark Flash Sale / Offer Promo Poster (with Giant SALE Watermark Variant)
      case "dark-offer-promo":
        return (
          <div
            style={{
              backgroundColor: primary,
              backgroundImage: `linear-gradient(135deg, ${secondary}38 0%, transparent 45%), radial-gradient(circle at 85% 80%, ${secondary}35, transparent 45%)`,
            }}
            className="relative w-full h-full p-10 flex flex-col justify-between overflow-hidden text-white"
          >
            <div
              aria-hidden
              style={{ color: secondary }}
              className="pointer-events-none absolute -top-6 inset-x-0 text-center text-[210px] font-black tracking-tight opacity-[0.07] select-none"
            >
              {tpl.popularRank % 2 === 0 ? "OFFER" : "SALE"}
            </div>
            <div className="relative z-10 flex items-center justify-between">
              <div
                style={{
                  backgroundColor: secondary,
                  color: getContrastText(secondary),
                  boxShadow: `0 0 36px ${secondary}66`,
                }}
                className="inline-flex items-center gap-2 px-6 py-2 rounded-full text-[23px] font-black uppercase tracking-wider"
              >
                <Tag className="w-6 h-6" />
                {project.categoryBadge || "মেগা অফার"}
              </div>
              {renderLogo(true)}
            </div>

            <div className="relative z-10 my-5 flex-1 min-h-0 flex flex-col gap-5">
              <div
                style={{
                  borderColor: secondary,
                  boxShadow: `0 20px 60px -15px ${secondary}55`,
                }}
                className={`relative flex-1 min-h-0 ${photoRadius} overflow-hidden border-[5px] bg-zinc-900`}
              >
                {renderPhoto()}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent z-[55]" />
              </div>

              <div>{renderHeadline("#ffffff", 50, "center")}</div>
            </div>

            <div className="relative z-10 pt-3 border-t border-white/15">{renderFooterBar(true)}</div>
          </div>
        );

      // 47. Dark Luxury Islamic Crescent & Moorish Arch (ZERO Birthday Cake!)
      case "dark-islamic-lantern":
        return (
          <div
            style={{
              ...surfaceStyle(primary),
              backgroundImage: `radial-gradient(circle at 50% 18%, ${secondary}44 0%, transparent 56%), ${surfaceStyle(primary).backgroundImage ?? "none"}`,
            }}
            className="relative w-full h-full p-10 flex flex-col justify-between overflow-hidden text-white"
          >
            <div
              style={{ borderColor: `${secondary}55` }}
              className="pointer-events-none absolute inset-4 rounded-[36px] border-2"
            />
            <div className="relative z-10 flex items-center justify-between px-2">
              <div
                style={{
                  backgroundColor: `${secondary}24`,
                  borderColor: `${secondary}88`,
                  color: tpl.palette.highlight,
                }}
                className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full border text-[22px] font-black"
              >
                <MoonStar className="w-6 h-6" />
                {project.categoryBadge || "জুমা মোবারক"}
              </div>
              {renderLogo(true)}
            </div>

            <div className="relative z-10 my-5 flex-1 min-h-0 flex flex-col gap-5 px-2">
              <div
                style={{
                  borderColor: secondary,
                  boxShadow: `0 0 60px -15px ${secondary}55`,
                }}
                className="flex-1 min-h-0 rounded-t-[320px] rounded-b-[28px] overflow-hidden border-[5px] bg-zinc-950"
              >
                {renderPhoto()}
              </div>
              <div className="px-2">{renderHeadline("#ffffff", 48, "center")}</div>
            </div>

            <div className="relative z-10 px-2 pt-3 border-t border-white/15">{renderFooterBar(true)}</div>
          </div>
        );

      // 48. Dark Official Notice & Urgent Announcement Board (Megaphone/Bell)
      case "dark-official-notice":
        return (
          <div
            style={{
              ...surfaceStyle(primary),
              backgroundImage: `radial-gradient(circle at 12% 15%, ${secondary}38 0%, transparent 50%), ${surfaceStyle(primary).backgroundImage ?? "none"}`,
            }}
            className="relative w-full h-full p-10 flex flex-col justify-between overflow-hidden text-white"
          >
            <div className="flex items-center justify-between">
              <div
                style={{ backgroundColor: secondary, color: getContrastText(secondary) }}
                className="inline-flex items-center gap-2.5 px-5 py-2 rounded-xl text-[22px] font-black shadow-lg"
              >
                <BellRing className="w-5 h-5" />
                {project.categoryBadge || "জরুরি নোটিশ"}
              </div>
              {renderLogo(true)}
            </div>

            <div className="my-5 flex-1 min-h-0 rounded-3xl bg-white/[0.05] border border-white/15 p-7 flex flex-col justify-between gap-5">
              <div
                style={{ borderLeftColor: secondary }}
                className="border-l-[7px] pl-6 py-1"
              >
                {renderHeadline("#ffffff", 48, "left")}
              </div>
              <div
                style={{ borderColor: "rgba(255,255,255,0.2)" }}
                className={`flex-1 min-h-0 ${photoRadius} overflow-hidden border-2 bg-zinc-950`}
              >
                {renderPhoto()}
              </div>
              <div className="flex items-center justify-between text-[21px] text-white/75 font-bold">
                <span>প্রকাশের তারিখ: {project.dateText}</span>
                <span style={{ color: tpl.palette.highlight }}>{project.portalName}</span>
              </div>
            </div>

            <div className="pt-2">{renderFooterBar(true)}</div>
          </div>
        );

      // 49. Full-Color Dark National & Cultural Day Emblem Card (No grayscale!)
      case "dark-national-emblem":
        return (
          <div
            style={{
              ...surfaceStyle(primary),
              backgroundImage: `radial-gradient(circle at 50% 35%, ${secondary}45 0%, transparent 55%), ${surfaceStyle(primary).backgroundImage ?? "none"}`,
            }}
            className="relative w-full h-full p-10 flex flex-col justify-between overflow-hidden text-white"
          >
            <div className="flex items-center justify-between">
              {renderBadgePill(secondary)}
              {renderLogo(true)}
            </div>

            <div className="my-5 flex-1 min-h-0 flex flex-col gap-5">
              <div
                style={{ borderColor: secondary }}
                className={`relative flex-1 min-h-0 ${photoRadius} overflow-hidden border-[5px] shadow-2xl bg-zinc-950`}
              >
                {renderPhoto()}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent z-[55]" />
              </div>
              <div>{renderHeadline("#ffffff", 50, "center")}</div>
            </div>

            <div className="pt-3 border-t border-white/15">{renderFooterBar(true)}</div>
          </div>
        );

      // 50. Dark Bento Listicle / Top-5 Highlights Card (ListChecks + 01 02 03)
      case "dark-listicle-points":
        return (
          <div
            style={surfaceStyle(primary)}
            className="relative w-full h-full p-10 flex flex-col justify-between overflow-hidden text-white"
          >
            <div className="flex items-center justify-between">
              <div
                style={{ backgroundColor: secondary, color: getContrastText(secondary) }}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-[22px] font-black shadow-lg"
              >
                <ListChecks className="w-6 h-6" />
                {project.categoryBadge || "মূল পয়েন্ট"}
              </div>
              {renderLogo(true)}
            </div>

            <div className="my-5 flex-1 min-h-0 flex flex-col justify-between gap-5">
              <div className="h-[430px] rounded-3xl overflow-hidden border-[3px] border-white/20 bg-zinc-950 shadow-2xl">
                {renderPhoto()}
              </div>
              <div className="grid grid-cols-3 gap-3">
                {["০১", "০২", "০৩"].map((num) => (
                  <div
                    key={num}
                    style={{ borderColor: `${secondary}55` }}
                    className="rounded-xl bg-white/[0.05] border py-2 text-center text-[22px] font-black"
                  >
                    <span style={{ color: tpl.palette.highlight }}>{num}</span>
                  </div>
                ))}
              </div>
              <div>{renderHeadline("#ffffff", 46, "left")}</div>
            </div>

            <div className="pt-3 border-t border-white/15">{renderFooterBar(true)}</div>
          </div>
        );

      // 51. Authentic Minimalist Dark X / Twitter Thread Card
      case "dark-social-tweet":
        return (
          <div
            style={{
              ...surfaceStyle(primary),
              backgroundImage: `radial-gradient(circle at 80% 15%, ${secondary}32 0%, transparent 50%), ${surfaceStyle(primary).backgroundImage ?? "none"}`,
            }}
            className="relative w-full h-full p-12 flex flex-col justify-between overflow-hidden text-white"
          >
            <div className="flex items-center justify-between">
              {renderBadgePill(secondary)}
              {renderLogo(true)}
            </div>

            <div className="my-auto rounded-[36px] bg-black/75 border border-white/15 p-10 shadow-2xl space-y-7 backdrop-blur-md">
              <div className="flex items-center gap-5">
                <div
                  style={{ borderColor: secondary }}
                  className="w-24 h-24 rounded-full overflow-hidden border-[3px] shrink-0 bg-zinc-900"
                >
                  {renderPhoto()}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-[32px] font-black text-white leading-tight">
                    <span className="truncate">{project.quoteSpeaker || "লেখকের নাম"}</span>
                    <CheckCircle2 className="w-7 h-7 text-sky-400 fill-sky-400/20 shrink-0" />
                  </div>
                  <div className="text-[22px] text-zinc-400 font-medium truncate">
                    {project.quoteRole || "@author_bd"}
                  </div>
                </div>
              </div>

              <div className="py-2">{renderHeadline("#ffffff", 48, "left")}</div>

              <div className="pt-5 border-t border-white/10 flex items-center justify-between text-[22px] text-zinc-400 font-semibold">
                <div className="flex items-center gap-6">
                  <span className="inline-flex items-center gap-2">
                    <MessageCircle className="w-6 h-6" /> ২৪
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Repeat2 className="w-6 h-6 text-emerald-400" /> ৯৮
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Heart className="w-6 h-6 text-rose-500 fill-rose-500" /> ৪৮২
                  </span>
                </div>
                <span>{project.dateText}</span>
              </div>
            </div>

            <div className="pt-2">{renderFooterBar(true)}</div>
          </div>
        );

      // 52. Dark Fintech Market & Exchange Rate Board (TrendingUp)
      case "dark-market-ticker":
        return (
          <div
            style={{
              backgroundColor: primary,
              backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)`,
              backgroundSize: "42px 42px",
            }}
            className="relative w-full h-full p-10 flex flex-col justify-between overflow-hidden text-white"
          >
            <div className="flex items-center justify-between">
              <div
                style={{ backgroundColor: secondary, color: getContrastText(secondary) }}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-xl text-[22px] font-black shadow-lg"
              >
                <TrendingUp className="w-6 h-6" />
                {project.categoryBadge || "বাজারদর আপডেট"}
              </div>
              {renderLogo(true)}
            </div>

            <div className="my-5 flex-1 min-h-0 flex flex-col gap-5">
              <div
                style={{ borderColor: `${secondary}88` }}
                className={`flex-1 min-h-0 ${photoRadius} overflow-hidden border-[4px] bg-zinc-950 shadow-2xl`}
              >
                {renderPhoto()}
              </div>
              <div className="rounded-3xl bg-white/[0.06] border border-white/15 p-6">
                {renderHeadline("#ffffff", 46, "left")}
              </div>
            </div>

            <div className="pt-3 border-t border-white/15">{renderFooterBar(true)}</div>
          </div>
        );

      // 53. Pinterest Dark Versus / Before & After Comparison Card
      case "dark-versus-vs":
        return (
          <div
            style={{
              ...surfaceStyle(primary),
              backgroundImage: `radial-gradient(circle at 50% 50%, ${secondary}35 0%, transparent 60%), ${surfaceStyle(primary).backgroundImage ?? "none"}`,
            }}
            className="relative w-full h-full p-10 flex flex-col justify-between overflow-hidden text-white"
          >
            <div className="flex items-center justify-between">
              {renderBadgePill(secondary)}
              {renderLogo(true)}
            </div>

            <div className="relative my-5 flex-1 min-h-0 grid grid-cols-12 gap-4 items-stretch">
              <div className="col-span-6 rounded-3xl overflow-hidden border-[4px] border-white/25 bg-zinc-950 shadow-2xl">
                {renderPhoto()}
              </div>
              <div
                style={{
                  background: `linear-gradient(160deg, ${secondary}30 0%, rgba(255,255,255,0.06) 100%)`,
                  borderColor: `${secondary}88`,
                }}
                className="col-span-6 rounded-3xl border-[4px] p-7 flex flex-col justify-center"
              >
                <span style={{ color: tpl.palette.highlight }} className="text-[20px] font-black uppercase tracking-widest mb-3">
                  আগে বনাম এখন
                </span>
                {renderHeadline("#ffffff", 42, "left")}
              </div>
              {/* Center VS Medallion */}
              <div
                style={{
                  backgroundColor: secondary,
                  color: getContrastText(secondary),
                  boxShadow: `0 0 40px ${secondary}88`,
                }}
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[65] w-20 h-20 rounded-full border-4 border-zinc-950 flex items-center justify-center text-[28px] font-black"
              >
                VS
              </div>
            </div>

            <div className="pt-3 border-t border-white/15">{renderFooterBar(true)}</div>
          </div>
        );
    }
  };

  return (
    <div
      style={{
        width: `${displayWidth}px`,
        height: `${Math.round(baseH * scale)}px`,
      }}
      className="relative overflow-hidden select-none"
    >
      <div
        ref={exportRef}
        onClick={(e) => {
          if (!pencilMode || !onCanvasClick) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const xPct = Math.round(((e.clientX - rect.left) / rect.width) * 100);
          const yPct = Math.round(((e.clientY - rect.top) / rect.height) * 100);
          onCanvasClick(xPct, yPct);
        }}
        style={{
          width: `${baseW}px`,
          height: `${baseH}px`,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          cursor: pencilMode ? "crosshair" : undefined,
        }}
        className="relative overflow-hidden bg-white shadow-2xl"
      >
        {renderTemplateLayout()}

        {/* Extra overlay images */}
        {project.extraImages.map((img) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={img.id}
            src={img.src}
            alt="extra layer"
            crossOrigin="anonymous"
            style={{
              position: "absolute",
              left: `${img.x}%`,
              top: `${img.y}%`,
              width: `${img.width}%`,
              opacity: img.opacity / 100,
              transform: "translate(-50%, -50%)",
              zIndex: 70,
            }}
            className="pointer-events-none"
          />
        ))}

        {/* Custom PNG Frame Overlay */}
        {project.customFrameSrc && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.customFrameSrc}
            alt="custom frame"
            crossOrigin="anonymous"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            style={{ zIndex: 80 }}
          />
        )}

        {/* Free floating text layers */}
        {project.freeTexts.map((ft) => {
          const bgStyle =
            ft.bgMode === "black"
              ? { backgroundColor: "#0f172a", padding: "8px 18px", borderRadius: "10px" }
              : ft.bgMode === "yellow"
                ? { backgroundColor: "#facc15", color: "#0f172a", padding: "8px 18px", borderRadius: "10px" }
                : ft.bgMode === "primary"
                  ? { backgroundColor: tpl.palette.primary, padding: "8px 18px", borderRadius: "10px" }
                  : {};
          return (
            <div
              key={ft.id}
              onPointerDown={(e) => {
                if (!interactive || !onFreeTextDrag || pencilMode) return;
                e.stopPropagation();
                const container = e.currentTarget.parentElement;
                if (!container) return;
                const rect = container.getBoundingClientRect();
                const move = (ev: PointerEvent) => {
                  const nx = Math.max(
                    5,
                    Math.min(95, ((ev.clientX - rect.left) / rect.width) * 100),
                  );
                  const ny = Math.max(
                    5,
                    Math.min(95, ((ev.clientY - rect.top) / rect.height) * 100),
                  );
                  onFreeTextDrag(ft.id, Math.round(nx), Math.round(ny));
                };
                const up = () => {
                  window.removeEventListener("pointermove", move);
                  window.removeEventListener("pointerup", up);
                  window.removeEventListener("pointercancel", up);
                  onDragEnd?.();
                };
                window.addEventListener("pointermove", move);
                window.addEventListener("pointerup", up);
                window.addEventListener("pointercancel", up);
              }}
              style={{
                position: "absolute",
                left: `${ft.x}%`,
                top: `${ft.y}%`,
                transform: "translate(-50%, -50%)",
                fontSize: `${ft.fontSize * 1.4}px`,
                color: ft.bgMode === "yellow" ? "#0f172a" : ft.color,
                fontFamily: resolvedFontFamily,
                fontWeight: 700,
                zIndex: 90,
                touchAction: interactive && !pencilMode ? "none" : undefined,
                ...bgStyle,
              }}
              className={`whitespace-nowrap shadow-md ${interactive && !pencilMode ? "cursor-move studio-draggable" : ""
                }`}
            >
              {ft.text}
            </div>
          );
        })}
      </div>
    </div>
  );
});
