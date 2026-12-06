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
  Quote,
  Repeat2,
  Sparkles,
  Star,
  Tag,
  TrendingUp,
  Trophy,
} from "lucide-react";
import { DEFAULT_NEWS_PHOTO } from "@/lib/utils";
import type { CardLayoutKind, CardProject, TemplateSpec } from "@/types/photocard";

interface CategoryMeta {
  icon: React.ComponentType<{ className?: string }>;
  watermark: string;
  eyebrow: string;
  defaultBadge: string;
  isSolemn?: boolean;
  showPersonMeta?: boolean;
  speakerFallback?: string;
  roleFallback?: string;
  showStars?: boolean;
  showVerifiedBuyer?: boolean;
  showPoll?: boolean;
  showSteps?: boolean;
  showTweetBar?: boolean;
  showVS?: boolean;
  bigGlyph?: string;
}

const DARK_CATEGORY_META: Partial<Record<CardLayoutKind, CategoryMeta>> = {
  "dark-luxe-birthday": {
    icon: Cake,
    watermark: "BIRTHDAY",
    eyebrow: "HAPPY BIRTHDAY",
    defaultBadge: "শুভ জন্মদিন",
    showPersonMeta: true,
    speakerFallback: "প্রিয় মানুষ",
    roleFallback: "জন্মদিনের শুভেচ্ছা",
    bigGlyph: "✦",
  },
  "dark-contributor-id": {
    icon: CheckCircle2,
    watermark: "TEAM // ID",
    eyebrow: "ভেরিফায়েড সদস্য",
    defaultBadge: "টিম মেম্বার",
    showPersonMeta: true,
    speakerFallback: "সদস্যের নাম",
    roleFallback: "কন্ট্রিবিউটর ও লেখক",
  },
  "dark-tribute-noir": {
    icon: Sparkles,
    watermark: "TRIBUTE",
    eyebrow: "গভীর শ্রদ্ধাঞ্জলি",
    defaultBadge: "গভীর শোক ও শ্রদ্ধা",
    isSolemn: true,
    showPersonMeta: true,
    speakerFallback: "শ্রদ্ধেয় ব্যক্তিত্ব",
    roleFallback: "বিনম্র শ্রদ্ধা",
  },
  "dark-congrats-trophy": {
    icon: Trophy,
    watermark: "CONGRATS",
    eyebrow: "অভিনন্দন ও সাফল্য",
    defaultBadge: "অভিনন্দন",
    showPersonMeta: true,
    speakerFallback: "কৃতী শিক্ষার্থী",
    roleFallback: "অনন্য অর্জন",
  },
  "dark-blood-urgent": {
    icon: Droplet,
    watermark: "URGENT",
    eyebrow: "জরুরি রক্তের আবেদন",
    defaultBadge: "জরুরি রক্তদান",
    showPersonMeta: true,
    speakerFallback: "যোগাযোগ: ০১৭XX-XXXXXX",
    roleFallback: "ঢাকা মেডিকেল কলেজ হাসপাতাল",
  },
  "dark-speaker-stage": {
    icon: Mic,
    watermark: "SPEAKER",
    eyebrow: "● বিশেষ অতিথি ও আলোচনা",
    defaultBadge: "লাইভ স্পিকার",
    showPersonMeta: true,
    speakerFallback: "অতিথির নাম",
    roleFallback: "প্রধান আলোচক",
  },
  "dark-hiring-grid": {
    icon: Briefcase,
    watermark: "HIRING",
    eyebrow: "OPEN POSITION ●",
    defaultBadge: "নিয়োগ বিজ্ঞপ্তি",
  },
  "dark-event-poster": {
    icon: Sparkles,
    watermark: "EVENT 2026",
    eyebrow: "ক্যাম্পাস ও ইভেন্ট",
    defaultBadge: "ইভেন্ট পোস্টার",
  },
  "dark-did-you-know": {
    icon: Flame,
    watermark: "FACT ?",
    eyebrow: "জানা-অজানা তথ্য",
    defaultBadge: "আপনি জানেন কি?",
    bigGlyph: "?",
  },
  "dark-quiz-poll": {
    icon: HelpCircle,
    watermark: "QUIZ POLL",
    eyebrow: "মতামত ও পোল",
    defaultBadge: "আজকের কুইজ",
    showPoll: true,
    bigGlyph: "?",
  },
  "dark-review-stars": {
    icon: Star,
    watermark: "REVIEW",
    eyebrow: "৫/৫ রেটিং ও রিভিউ",
    defaultBadge: "রিভিউ কার্ড",
    showStars: true,
    showPersonMeta: true,
    speakerFallback: "দর্শক ও পাঠক",
    roleFallback: "রেটিং ৪.৮ / ৫",
  },
  "dark-offer-promo": {
    icon: Tag,
    watermark: "FLASH SALE",
    eyebrow: "সীমিত সময়ের ছাড়",
    defaultBadge: "মেগা অফার",
    bigGlyph: "%",
  },
  "dark-islamic-lantern": {
    icon: MoonStar,
    watermark: "MUBARAK",
    eyebrow: "ইসলামিক ও দোয়া",
    defaultBadge: "জুমা মোবারক",
    bigGlyph: "☪",
  },
  "dark-official-notice": {
    icon: BellRing,
    watermark: "NOTICE",
    eyebrow: "বিজ্ঞপ্তি // OFFICIAL",
    defaultBadge: "জরুরি নোটিশ",
  },
  "dark-national-emblem": {
    icon: Award,
    watermark: "BANGLADESH",
    eyebrow: "জাতীয় ও সাংস্কৃতিক দিবস",
    defaultBadge: "জাতীয় দিবস",
  },
  "dark-listicle-points": {
    icon: ListChecks,
    watermark: "TOP LIST",
    eyebrow: "মূল পয়েন্টসমূহ",
    defaultBadge: "মূল পয়েন্ট",
    showSteps: true,
  },
  "dark-social-tweet": {
    icon: MessageCircle,
    watermark: "THREAD",
    eyebrow: "সোশ্যাল থ্রেড",
    defaultBadge: "ভেরিফায়েড পোস্ট",
    showTweetBar: true,
    showPersonMeta: true,
    speakerFallback: "লেখকের নাম",
    roleFallback: "@author_bd",
    bigGlyph: "“",
  },
  "dark-market-ticker": {
    icon: TrendingUp,
    watermark: "MARKET",
    eyebrow: "লাইভ মার্কেট আপডেট",
    defaultBadge: "বাজারদর আপডেট",
  },
  "dark-versus-vs": {
    icon: Flame,
    watermark: "VERSUS",
    eyebrow: "আগে বনাম এখন",
    defaultBadge: "তুলনা কার্ড",
    showVS: true,
    bigGlyph: "VS",
  },
};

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
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.62 ? "#0f172a" : "#ffffff";
}

export interface DarkPinterestRendererProps {
  project: CardProject;
  tpl: TemplateSpec;
  surfaceStyle: (baseBg: string, isLightSurface?: boolean) => React.CSSProperties;
  renderLogo: (darkSurface?: boolean) => React.ReactNode;
  renderPhoto: () => React.ReactNode;
  renderHeadline: (
    overrideColor?: string,
    baseSizePx?: number,
    alignOverride?: "left" | "center" | "right",
  ) => React.ReactNode;
  renderFooterBar: (darkMode?: boolean) => React.ReactNode;
}

export function renderDarkPinterestCard({
  project,
  tpl,
  surfaceStyle,
  renderLogo,
  renderPhoto,
  renderHeadline,
  renderFooterBar,
}: DarkPinterestRendererProps): React.ReactElement {
  const dcMatch = tpl.id.match(/^dc-([a-z-]+)-(\d+)$/);
  const dcSlug = dcMatch ? dcMatch[1] : "";
  const variantSeed = dcMatch ? Math.max(0, parseInt(dcMatch[2], 10) - 1) : tpl.popularRank;

  const structure = variantSeed % 10; // 10 completely distinct graphic architectures
  const twist = Math.floor(variantSeed / 10) % 10; // 10 orthogonal variations -> 100 unique layouts
  const flipped = twist % 2 === 1;
  const frameMode = Math.floor(twist / 2) % 5; // 5 distinct border/shadow treatments

  const baseMeta = DARK_CATEGORY_META[tpl.layoutKind] ?? {
    icon: Sparkles,
    watermark: "EDITION",
    eyebrow: "ফিচার্ড পোস্ট",
    defaultBadge: tpl.defaultBadge,
  };

  // Refine shared review layout cleanly for customer-review vs movie/book review
  const meta: CategoryMeta =
    dcSlug === "customer-review"
      ? {
          ...baseMeta,
          watermark: "FEEDBACK",
          eyebrow: "ভেরিফায়েড ক্রেতা রিভিউ",
          defaultBadge: "ক্রেতার সন্তুষ্টি",
          showVerifiedBuyer: true,
          speakerFallback: "সন্তুষ্ট ক্রেতা",
          roleFallback: "৫/৫ ভেরিফায়েড অর্ডার",
        }
      : baseMeta;

  const IconComp = meta.icon;
  const { primary, secondary, highlight } = tpl.palette;
  const accent = meta.isSolemn ? "#d4d4d8" : secondary;
  const hiColor = meta.isSolemn ? "#e4e4e7" : highlight;
  const badgeText = project.categoryBadge || meta.defaultBadge;
  const editionStr = `#${String(variantSeed + 1).padStart(2, "0")}`;

  // Atmospheric dark gradients rotated by variantSeed % 6
  const glowPosList = [
    "circle at 50% 18%",
    "circle at 84% 22%",
    "circle at 18% 78%",
    "circle at 50% 50%",
    "ellipse 75% 45% at 50% 85%",
    "circle at 16% 18%",
  ];
  const glowPos = glowPosList[variantSeed % glowPosList.length];
  const bgSurface: React.CSSProperties = meta.isSolemn
    ? {
        backgroundColor: "#08080a",
        backgroundImage: `radial-gradient(${glowPos}, rgba(255,255,255,0.08) 0%, #09090b 65%, #000000 100%)`,
      }
    : {
        ...surfaceStyle(primary),
        backgroundImage: `radial-gradient(${glowPos}, ${accent}3b 0%, transparent 58%), ${
          surfaceStyle(primary).backgroundImage ?? "none"
        }`,
      };

  // Orthogonal Frame Treatments (0..4)
  const getPhotoFrameStyle = (): { className: string; style: React.CSSProperties } => {
    switch (frameMode) {
      case 0:
        return {
          className: "border-[3px] bg-zinc-950",
          style: { borderColor: accent, boxShadow: `0 0 55px -10px ${accent}66` },
        };
      case 1:
        return {
          className: "border-double border-[8px] bg-zinc-950 shadow-2xl",
          style: { borderColor: `${accent}cc` },
        };
      case 2:
        return {
          className: "border-0 bg-zinc-950 shadow-[0_30px_75px_rgba(0,0,0,0.9)]",
          style: {},
        };
      case 3:
        return {
          className: "border-[3px] bg-zinc-950",
          style: {
            borderColor: accent,
            boxShadow: `12px 12px 0px ${accent}`,
          },
        };
      default:
        return {
          className: "border-[3px] border-dashed bg-zinc-950 shadow-2xl",
          style: { borderColor: `${accent}aa` },
        };
    }
  };
  const frame = getPhotoFrameStyle();

  const renderCategoryBadge = (compact = false) => (
    <span
      style={
        frameMode === 3 || frameMode === 0
          ? {
              backgroundColor: accent,
              color: getContrastText(accent),
              boxShadow: `0 6px 24px ${accent}44`,
            }
          : {
              backgroundColor: `${accent}24`,
              border: `1.5px solid ${accent}88`,
              color: hiColor,
            }
      }
      className={`inline-flex items-center gap-2 rounded-full font-black tracking-wide whitespace-nowrap ${
        compact ? "px-4 py-1.5 text-[19px]" : "px-5 py-2 text-[22px]"
      }`}
    >
      <IconComp className={compact ? "w-4 h-4 shrink-0" : "w-5 h-5 shrink-0"} />
      <span>{badgeText}</span>
    </span>
  );

  const renderHeaderRow = (compact = false) => (
    <div className="relative z-20 flex items-center justify-between gap-4 shrink-0">
      <div className="flex items-center gap-3 min-w-0">
        {renderCategoryBadge(compact)}
        <span className="hidden sm:inline-block text-[16px] font-bold tracking-widest text-white/40 font-mono">
          {editionStr}
        </span>
      </div>
      {renderLogo(true)}
    </div>
  );

  const renderPhotoContent = () => (
    <div className={`w-full h-full ${meta.isSolemn ? "grayscale contrast-125" : ""}`}>
      {renderPhoto()}
    </div>
  );

  const renderCategoryExtras = (align: "left" | "center" = "left", compact = false) => {
    const speaker = project.quoteSpeaker || meta.speakerFallback;
    const role = project.quoteRole || meta.roleFallback;

    return (
      <div
        className={`flex flex-col gap-2.5 ${
          align === "center" ? "items-center text-center" : "items-start text-left"
        }`}
      >
        {meta.showStars && (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 text-amber-400">
              {[0, 1, 2, 3, 4].map((idx) => (
                <Star key={idx} className={compact ? "w-5 h-5 fill-current" : "w-6 h-6 fill-current"} />
              ))}
            </div>
            {meta.showVerifiedBuyer && (
              <span className="inline-flex items-center gap-1 text-[17px] font-bold text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                ভেরিফায়েড
              </span>
            )}
          </div>
        )}

        {meta.showSteps && (
          <div className="flex flex-wrap items-center gap-2">
            {["০১", "০২", "০৩"].map((num) => (
              <span
                key={num}
                style={{ borderColor: `${accent}77`, color: hiColor }}
                className="px-3.5 py-1 rounded-lg bg-white/[0.06] border text-[18px] font-black"
              >
                {num}
              </span>
            ))}
          </div>
        )}

        {meta.showPoll && (
          <div className="w-full grid grid-cols-1 gap-2 pt-1">
            {[
              { opt: "ক", label: project.quoteSpeaker || "হ্যাঁ, একমত" },
              { opt: "খ", label: project.quoteRole || "না, দ্বিমত" },
              { opt: "গ", label: project.quoteSource || "মতামত কমেন্টে" },
            ].map((choice, cIdx) => (
              <div
                key={choice.opt}
                style={{
                  borderColor: cIdx === 0 ? accent : "rgba(255,255,255,0.16)",
                  backgroundColor: cIdx === 0 ? `${accent}24` : "rgba(255,255,255,0.05)",
                }}
                className="px-4 py-2 rounded-xl border flex items-center gap-3 text-[20px] font-bold"
              >
                <span
                  style={{
                    backgroundColor: cIdx === 0 ? accent : "rgba(255,255,255,0.16)",
                    color: cIdx === 0 ? getContrastText(accent) : "#ffffff",
                  }}
                  className="w-8 h-8 rounded-full flex items-center justify-center font-black shrink-0 text-[18px]"
                >
                  {choice.opt}
                </span>
                <span className="truncate text-white">{choice.label}</span>
              </div>
            ))}
          </div>
        )}

        {meta.showPersonMeta && speaker && (
          <div className="flex items-center gap-2 flex-wrap">
            {dcSlug === "birthday" && (
              <span style={{ color: hiColor }} className="text-[22px] font-black">
                ✦
              </span>
            )}
            <span className="text-[25px] font-black text-white leading-tight">{speaker}</span>
            {dcSlug === "contributor" && (
              <CheckCircle2 style={{ color: hiColor }} className="w-5 h-5 shrink-0" />
            )}
            {dcSlug === "tweet" && (
              <CheckCircle2 className="w-5 h-5 text-sky-400 fill-sky-400/20 shrink-0" />
            )}
            {dcSlug === "birthday" && (
              <span style={{ color: hiColor }} className="text-[22px] font-black">
                ✦
              </span>
            )}
            {role && (
              <span style={{ color: hiColor }} className="text-[19px] font-bold opacity-90">
                • {role}
              </span>
            )}
          </div>
        )}

        {meta.showTweetBar && (
          <div className="pt-1 flex items-center gap-5 text-[19px] text-zinc-300 font-semibold">
            <span className="inline-flex items-center gap-1.5">
              <MessageCircle className="w-5 h-5 text-sky-400" /> ২৪
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Repeat2 className="w-5 h-5 text-emerald-400" /> ৯৮
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Heart className="w-5 h-5 text-rose-500 fill-rose-500" /> ৪৮২
            </span>
          </div>
        )}
      </div>
    );
  };

  const renderVSBadge = (extraClass = "") =>
    meta.showVS ? (
      <div
        style={{
          backgroundColor: accent,
          color: getContrastText(accent),
          boxShadow: `0 0 38px ${accent}88`,
        }}
        className={`pointer-events-none z-[65] w-16 h-16 rounded-full border-4 border-zinc-950 flex items-center justify-center text-[24px] font-black ${extraClass}`}
      >
        VS
      </div>
    ) : null;

  // =========================================================================
  // 10 DISTINCT PINTEREST GRAPHIC ARCHITECTURES (variantSeed % 10)
  // =========================================================================
  switch (structure) {
    // 0. FULL-BLEED CINEMA POSTER (Zero photo box, full canvas edge-to-edge)
    case 0:
      return (
        <div
          style={{ backgroundColor: primary }}
          className="relative w-full h-full flex flex-col justify-between overflow-hidden text-white"
        >
          <div className="absolute inset-0 z-0">{renderPhotoContent()}</div>
          <div
            className={`pointer-events-none absolute inset-0 z-10 ${
              flipped
                ? "bg-gradient-to-b from-black/95 via-black/45 to-black/80"
                : "bg-gradient-to-t from-black/95 via-black/45 to-black/75"
            }`}
          />
          <div
            aria-hidden
            style={{ color: accent }}
            className={`pointer-events-none absolute z-10 inset-x-8 text-[130px] font-black tracking-widest opacity-[0.14] select-none ${
              flipped ? "bottom-24 text-right" : "top-24 text-left"
            }`}
          >
            {meta.watermark}
          </div>

          <div className="relative z-20 p-10">{renderHeaderRow()}</div>

          <div
            className={`relative z-20 px-10 pb-8 flex flex-col gap-4 ${
              flipped ? "order-first pt-2 pb-10" : "mt-auto"
            }`}
          >
            <div className="flex items-center gap-3">
              <span style={{ backgroundColor: accent }} className="w-12 h-1.5 rounded-full" />
              <span
                style={{ color: hiColor }}
                className="text-[19px] font-black uppercase tracking-widest"
              >
                {meta.eyebrow}
              </span>
              {meta.showVS && (
                <span
                  style={{ backgroundColor: accent, color: getContrastText(accent) }}
                  className="px-3 py-0.5 rounded-full text-[16px] font-black"
                >
                  VS
                </span>
              )}
            </div>
            {renderHeadline("#ffffff", 50, "left")}
            {renderCategoryExtras("left", true)}
          </div>

          <div className="relative z-20 px-10 py-5 bg-black/75 backdrop-blur-md border-t border-white/15">
            {renderFooterBar(true)}
          </div>
        </div>
      );

    // 1. CONCENTRIC ORBITAL HALO & CIRCULAR PORTRAIT
    case 1:
      return (
        <div
          style={bgSurface}
          className="relative w-full h-full p-10 flex flex-col justify-between overflow-hidden text-white"
        >
          <div
            aria-hidden
            style={{ color: accent }}
            className="pointer-events-none absolute top-14 inset-x-0 text-center text-[132px] font-black tracking-widest opacity-[0.06] select-none"
          >
            {meta.watermark}
          </div>

          {renderHeaderRow()}

          <div className="relative z-20 my-auto flex flex-col items-center justify-center gap-4 py-2 min-h-0">
            <div className="relative flex items-center justify-center shrink-0">
              <div
                style={{ borderColor: `${accent}48` }}
                className={`absolute ${
                  flipped ? "-inset-6 border-2 border-dashed" : "-inset-4 border-2"
                } rounded-full`}
              />
              <div
                style={{
                  borderColor: accent,
                  boxShadow: meta.isSolemn
                    ? "0 20px 60px rgba(0,0,0,0.8)"
                    : `0 0 65px -10px ${accent}66`,
                }}
                className={`${
                  meta.showPoll ? "w-[270px] h-[270px]" : "w-[360px] h-[360px]"
                } rounded-full overflow-hidden border-[6px] bg-zinc-950`}
              >
                {renderPhotoContent()}
              </div>
              {!meta.showVS ? (
                <span
                  style={{ backgroundColor: accent, color: getContrastText(accent) }}
                  className={`absolute ${
                    flipped ? "-top-3" : "-bottom-3"
                  } px-6 py-1.5 rounded-full text-[19px] font-black shadow-xl flex items-center gap-2`}
                >
                  <IconComp className="w-4 h-4" />
                  {project.quoteSpeaker || meta.eyebrow}
                </span>
              ) : (
                renderVSBadge("absolute -bottom-5")
              )}
            </div>

            <div className="w-full pt-2 px-4">{renderHeadline("#ffffff", 44, "center")}</div>
            {renderCategoryExtras("center", true)}
          </div>

          <div className="relative z-20 pt-3 border-t border-white/15 shrink-0">
            {renderFooterBar(true)}
          </div>
        </div>
      );

    // 2. 50/50 VERTICAL SPLIT BENTO COLUMNS (flipped swaps Left <-> Right!)
    case 2: {
      const photoCol = (
        <div
          style={frame.style}
          className={`relative col-span-6 h-full min-h-0 rounded-3xl overflow-hidden ${frame.className}`}
        >
          {renderPhotoContent()}
          {renderVSBadge("absolute top-1/2 -translate-y-1/2 -right-5")}
        </div>
      );

      const textCol = (
        <div
          style={{
            background: `linear-gradient(175deg, ${accent}26 0%, rgba(255,255,255,0.04) 100%)`,
            borderColor: `${accent}55`,
          }}
          className="col-span-6 h-full min-h-0 rounded-3xl border p-7 flex flex-col justify-between gap-3 overflow-hidden"
        >
          <div className="space-y-1">
            <span
              style={{ color: hiColor }}
              className="text-[18px] font-black uppercase tracking-widest block"
            >
              {meta.eyebrow}
            </span>
            <div style={{ backgroundColor: accent }} className="w-14 h-1.5 rounded-full" />
          </div>

          <div className="my-auto">{renderHeadline("#ffffff", 38, "left")}</div>

          <div className="pt-2 border-t border-white/10">
            {renderCategoryExtras("left", true)}
          </div>
        </div>
      );

      return (
        <div
          style={bgSurface}
          className="relative w-full h-full p-9 flex flex-col justify-between overflow-hidden text-white"
        >
          {renderHeaderRow(true)}
          <div className="relative z-20 my-4 flex-1 min-h-0 grid grid-cols-12 gap-5 items-stretch">
            {flipped ? (
              <>
                {textCol}
                {photoCol}
              </>
            ) : (
              <>
                {photoCol}
                {textCol}
              </>
            )}
          </div>
          <div className="relative z-20 pt-3 border-t border-white/15 shrink-0">
            {renderFooterBar(true)}
          </div>
        </div>
      );
    }

    // 3. STACKED GIANT WATERMARK + TILTED POLAROID COLLAGE
    case 3:
      return (
        <div
          style={bgSurface}
          className="relative w-full h-full p-10 flex flex-col justify-between overflow-hidden text-white"
        >
          {/* 3-line stacked giant watermark backdrop */}
          <div
            aria-hidden
            style={{ color: accent }}
            className="pointer-events-none absolute inset-0 flex flex-col justify-center items-center leading-[0.88] font-black text-[165px] tracking-tighter opacity-[0.06] -rotate-6 select-none"
          >
            <span>{meta.watermark}</span>
            <span>{meta.watermark}</span>
            <span>{meta.watermark}</span>
          </div>

          {renderHeaderRow()}

          <div className="relative z-20 my-4 flex-1 min-h-0 flex flex-col items-center justify-center gap-5">
            <div
              style={{
                backgroundColor: meta.isSolemn ? "#18181b" : "#11131a",
                borderColor: `${accent}aa`,
                boxShadow: `0 30px 70px rgba(0,0,0,0.85), 0 0 40px -15px ${accent}55`,
              }}
              className={`w-[86%] flex-1 min-h-0 p-4 pb-6 rounded-2xl border-[3px] flex flex-col gap-3 transform ${
                flipped ? "rotate-2" : "-rotate-2"
              }`}
            >
              <div className="relative flex-1 min-h-0 rounded-xl overflow-hidden bg-black">
                {renderPhotoContent()}
                {renderVSBadge("absolute bottom-3 right-3")}
              </div>
              <div className="flex items-center justify-between px-2 text-[20px] font-bold">
                <span style={{ color: hiColor }}>{meta.eyebrow}</span>
                <span className="text-white/60 font-mono text-[17px]">{project.dateText}</span>
              </div>
            </div>

            <div className="w-full px-3">
              {renderHeadline("#ffffff", 44, flipped ? "left" : "center")}
            </div>
            {renderCategoryExtras(flipped ? "left" : "center", true)}
          </div>

          <div className="relative z-20 pt-3 border-t border-white/15 shrink-0">
            {renderFooterBar(true)}
          </div>
        </div>
      );

    // 4. MOORISH ARCH / ROYAL CATHEDRAL PORTAL + ORNATE DOUBLE FRAME
    case 4:
      return (
        <div
          style={bgSurface}
          className="relative w-full h-full p-11 flex flex-col justify-between overflow-hidden text-white"
        >
          {/* Outer royal double border & corner diamonds */}
          <div
            style={{ borderColor: `${accent}66` }}
            className="pointer-events-none absolute inset-4 rounded-[32px] border-2"
          />
          <div
            style={{ borderColor: `${accent}33` }}
            className="pointer-events-none absolute inset-6 rounded-[24px] border"
          />

          <div className="relative z-20 px-2">{renderHeaderRow()}</div>

          <div className="relative z-20 my-4 flex-1 min-h-0 flex flex-col items-center gap-4 px-4">
            <div
              style={{
                borderColor: accent,
                boxShadow: `0 0 65px -15px ${accent}55`,
              }}
              className={`relative w-[84%] flex-1 min-h-0 ${
                flipped ? "rounded-[240px]" : "rounded-t-[340px] rounded-b-2xl"
              } overflow-hidden border-[5px] bg-zinc-950`}
            >
              {renderPhotoContent()}
              {renderVSBadge("absolute bottom-4 left-1/2 -translate-x-1/2")}
            </div>

            <div className="w-full">{renderHeadline("#ffffff", 44, "center")}</div>
            {renderCategoryExtras("center", true)}
          </div>

          <div className="relative z-20 px-2 pt-3 border-t border-white/15 shrink-0">
            {renderFooterBar(true)}
          </div>
        </div>
      );

    // 5. EDITORIAL / CYBER HUD CORNER RETICLE BRACKETS
    case 5:
      return (
        <div
          style={{
            backgroundColor: primary,
            backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px), radial-gradient(${glowPos}, ${accent}33 0%, transparent 55%)`,
            backgroundSize: "44px 44px, 44px 44px, 100% 100%",
          }}
          className="relative w-full h-full p-11 flex flex-col justify-between overflow-hidden text-white"
        >
          {/* 4 Bold Corner HUD Reticle Brackets */}
          <span
            style={{ borderColor: accent }}
            className="pointer-events-none absolute top-5 left-5 w-12 h-12 border-t-[5px] border-l-[5px]"
          />
          <span
            style={{ borderColor: accent }}
            className="pointer-events-none absolute top-5 right-5 w-12 h-12 border-t-[5px] border-r-[5px]"
          />
          <span
            style={{ borderColor: accent }}
            className="pointer-events-none absolute bottom-5 left-5 w-12 h-12 border-b-[5px] border-l-[5px]"
          />
          <span
            style={{ borderColor: accent }}
            className="pointer-events-none absolute bottom-5 right-5 w-12 h-12 border-b-[5px] border-r-[5px]"
          />

          <div className="relative z-20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {renderCategoryBadge(true)}
              <span
                style={{ color: hiColor }}
                className="font-mono text-[17px] font-bold tracking-widest"
              >
                {meta.watermark} {editionStr}
              </span>
            </div>
            {renderLogo(true)}
          </div>

          <div className="relative z-20 my-4 flex-1 min-h-0 flex flex-col gap-4">
            {flipped && (
              <div style={{ borderLeftColor: accent }} className="border-l-[6px] pl-5 py-1">
                {renderHeadline("#ffffff", 44, "left")}
              </div>
            )}

            <div
              style={frame.style}
              className={`relative flex-1 min-h-0 rounded-2xl overflow-hidden ${frame.className}`}
            >
              {renderPhotoContent()}
              <div
                style={{ backgroundColor: accent }}
                className="pointer-events-none absolute left-0 bottom-0 h-2 w-1/2 z-[60]"
              />
              {renderVSBadge("absolute top-4 right-4")}
            </div>

            {!flipped && (
              <div style={{ borderLeftColor: accent }} className="border-l-[6px] pl-5 py-1">
                {renderHeadline("#ffffff", 44, "left")}
              </div>
            )}

            {renderCategoryExtras("left", true)}
          </div>

          <div className="relative z-20 pt-3 border-t border-white/15 shrink-0">
            {renderFooterBar(true)}
          </div>
        </div>
      );

    // 6. APPLE iOS FROSTED GLASS WINDOW OVER BLURRED PHOTO BOKEH
    case 6: {
      const blurSrc = project.imageSrc || DEFAULT_NEWS_PHOTO;
      return (
        <div
          style={{ backgroundColor: primary }}
          className="relative w-full h-full p-10 flex flex-col justify-between overflow-hidden text-white"
        >
          {/* Ambient Blurred Photo Backdrop */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={blurSrc}
            alt=""
            aria-hidden
            className={`pointer-events-none absolute inset-0 w-full h-full object-cover scale-125 blur-2xl opacity-45 ${
              meta.isSolemn ? "grayscale" : ""
            }`}
          />
          <div className="pointer-events-none absolute inset-0 bg-black/55" />

          {renderHeaderRow()}

          <div
            style={{ borderColor: `${accent}55` }}
            className="relative z-20 my-4 flex-1 min-h-0 rounded-[40px] bg-black/55 backdrop-blur-xl border p-6 flex flex-col justify-between gap-4 shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
          >
            {flipped ? (
              <div className="flex-1 min-h-0 grid grid-cols-12 gap-5 items-center">
                <div
                  style={{ borderColor: accent }}
                  className="relative col-span-5 h-full min-h-[240px] rounded-3xl overflow-hidden border-[3px] bg-zinc-950"
                >
                  {renderPhotoContent()}
                </div>
                <div className="col-span-7 flex flex-col justify-center gap-3">
                  <span style={{ color: hiColor }} className="text-[19px] font-black tracking-wide">
                    {meta.eyebrow}
                  </span>
                  {renderHeadline("#ffffff", 40, "left")}
                  {renderCategoryExtras("left", true)}
                </div>
              </div>
            ) : (
              <>
                <div
                  style={{ borderColor: `${accent}88` }}
                  className="relative flex-1 min-h-0 rounded-[28px] overflow-hidden border-[3px] bg-zinc-950"
                >
                  {renderPhotoContent()}
                  {renderVSBadge("absolute bottom-4 right-4")}
                </div>
                <div className="px-2 space-y-2">
                  {renderHeadline("#ffffff", 42, "center")}
                  {renderCategoryExtras("center", true)}
                </div>
              </>
            )}
          </div>

          <div className="relative z-20 pt-2 shrink-0">{renderFooterBar(true)}</div>
        </div>
      );
    }

    // 7. TOP HERO PHOTO + OVERLAPPING CURVED BOTTOM SHEET DRAWER
    case 7:
      return (
        <div
          style={{ backgroundColor: primary }}
          className="relative w-full h-full flex flex-col justify-between overflow-hidden text-white"
        >
          {/* Hero photo zone (flipped swaps top/bottom order visually via sheet curve) */}
          <div className={`relative w-full ${flipped ? "h-[52%]" : "h-[58%]"} shrink-0 bg-zinc-950`}>
            {renderPhotoContent()}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/40 z-[55]" />
            <div className="absolute top-8 inset-x-9 z-[65]">{renderHeaderRow(true)}</div>
            {renderVSBadge("absolute bottom-14 left-1/2 -translate-x-1/2")}
          </div>

          {/* Sliding Curved Dark Drawer rising over photo */}
          <div
            style={{
              backgroundColor: primary,
              borderTopColor: accent,
              boxShadow: `0 -20px 60px rgba(0,0,0,0.85)`,
            }}
            className="relative z-[70] -mt-12 flex-1 min-h-0 rounded-t-[48px] border-t-[5px] px-10 pt-5 pb-6 flex flex-col justify-between gap-2"
          >
            <div className="mx-auto w-16 h-1.5 rounded-full bg-white/25 shrink-0" />
            <div className="my-auto space-y-2">
              <div
                style={{ color: hiColor }}
                className="text-[18px] font-black uppercase tracking-widest text-center"
              >
                {meta.eyebrow}
              </div>
              {renderHeadline("#ffffff", 43, "center")}
              {renderCategoryExtras("center", true)}
            </div>
            <div className="pt-2 border-t border-white/15 shrink-0">{renderFooterBar(true)}</div>
          </div>
        </div>
      );

    // 8. HEADLINE-FIRST TOP BAND + WIDESCREEN PANORAMIC PHOTO STRIP
    case 8:
      return (
        <div
          style={bgSurface}
          className="relative w-full h-full p-10 flex flex-col justify-between overflow-hidden text-white"
        >
          {renderHeaderRow()}

          <div className="relative z-20 my-4 flex-1 min-h-0 flex flex-col justify-between gap-4">
            {/* Typographic Top Headline Band */}
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span style={{ backgroundColor: accent }} className="w-8 h-1 rounded-full" />
                <span style={{ color: hiColor }} className="text-[19px] font-black tracking-wide">
                  {meta.eyebrow}
                </span>
              </div>
              {renderHeadline("#ffffff", 46, "left")}
            </div>

            {/* Panoramic Widescreen Strip with angled glow ribbon */}
            <div className="relative flex-1 min-h-[250px] flex items-center">
              <div
                style={{ backgroundColor: `${accent}30` }}
                className={`pointer-events-none absolute -inset-x-10 inset-y-6 ${
                  flipped ? "rotate-2" : "-rotate-2"
                }`}
              />
              <div
                style={frame.style}
                className={`relative w-full h-full rounded-3xl overflow-hidden ${frame.className}`}
              >
                {renderPhotoContent()}
                {renderVSBadge("absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2")}
              </div>
            </div>

            <div className="shrink-0">{renderCategoryExtras("left", true)}</div>
          </div>

          <div className="relative z-20 pt-3 border-t border-white/15 shrink-0">
            {renderFooterBar(true)}
          </div>
        </div>
      );

    // 9. SWISS TYPOGRAPHY-FIRST + COMPACT AVATAR & QUOTE/GLYPH LOCKUP
    default:
      return (
        <div
          style={bgSurface}
          className="relative w-full h-full p-11 flex flex-col justify-between overflow-hidden text-white"
        >
          {meta.bigGlyph && (
            <div
              aria-hidden
              style={{ color: accent }}
              className="pointer-events-none absolute -top-6 right-6 text-[320px] font-black leading-none opacity-[0.08] select-none"
            >
              {meta.bigGlyph}
            </div>
          )}

          {renderHeaderRow()}

          <div
            style={{ borderColor: `${accent}44` }}
            className="relative z-20 my-auto rounded-[36px] bg-white/[0.04] border p-8 flex flex-col justify-between gap-6 shadow-2xl"
          >
            <div
              className={`flex items-center gap-5 ${
                flipped ? "flex-row-reverse justify-between" : "flex-row"
              }`}
            >
              <div
                style={{ borderColor: accent }}
                className="relative w-28 h-28 rounded-full overflow-hidden border-[4px] bg-zinc-950 shrink-0 shadow-xl"
              >
                {renderPhotoContent()}
              </div>
              <div className={`min-w-0 flex-1 ${flipped ? "text-right" : "text-left"}`}>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[30px] font-black text-white leading-tight truncate">
                    {project.quoteSpeaker || meta.speakerFallback || project.portalName}
                  </span>
                  {dcSlug === "tweet" && (
                    <CheckCircle2 className="w-6 h-6 text-sky-400 fill-sky-400/20 shrink-0" />
                  )}
                </div>
                <div style={{ color: hiColor }} className="text-[21px] font-bold truncate">
                  {project.quoteRole || meta.eyebrow}
                </div>
              </div>
              {renderVSBadge("shrink-0")}
            </div>

            <div
              style={{
                borderLeftColor: flipped ? "transparent" : accent,
                borderRightColor: flipped ? accent : "transparent",
              }}
              className={`${
                flipped ? "border-r-[7px] pr-6" : "border-l-[7px] pl-6"
              } py-2`}
            >
              {renderHeadline("#ffffff", 50, flipped ? "right" : "left")}
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between flex-wrap gap-3">
              {renderCategoryExtras("left", true)}
              {!meta.showTweetBar && !meta.showStars && (
                <div className="flex items-center gap-2 text-[19px] text-white/65 font-semibold">
                  <Quote style={{ color: accent }} className="w-5 h-5" />
                  <span>{project.dateText}</span>
                </div>
              )}
            </div>
          </div>

          <div className="relative z-20 pt-2 shrink-0">{renderFooterBar(true)}</div>
        </div>
      );
  }
}
