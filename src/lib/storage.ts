import { getTemplateById } from "@/data/templates";
import { getPreviewSampleForTemplate } from "@/data/previewSamples";
import {
  DEFAULT_AVATAR_PHOTO,
  DEFAULT_NEWS_PHOTO,
  formatBanglaDate,
} from "@/lib/utils";
import type { CardProject, LayerItem } from "@/types/photocard";

const STORAGE_KEY = "newscard-studio-projects-v1";
export const MAX_PROJECTS = 50;

export function getDefaultLayers(
  templateName: string,
  headline: string,
  dateText: string,
): LayerItem[] {
  return [
    {
      id: "layer-logo",
      kind: "logo",
      label: "লোগো ও ব্র্যান্ড",
      sublabel: "ডিফল্ট লোগো",
      visible: true,
      locked: false,
      opacity: 100,
    },
    {
      id: "layer-subheading",
      kind: "subheading",
      label: "সাব-হেডিং",
      sublabel: "ঐচ্ছিক সাব-হেডিং",
      visible: true,
      locked: false,
      opacity: 100,
    },
    {
      id: "layer-headline",
      kind: "headline",
      label: "মূল শিরোনাম",
      sublabel: headline.slice(0, 28),
      visible: true,
      locked: false,
      opacity: 100,
    },
    {
      id: "layer-footer",
      kind: "footer",
      label: "ফুটার ও ওয়েবসাইট",
      sublabel: "কার্ডের নিচের অংশ",
      visible: true,
      locked: false,
      opacity: 100,
    },
    {
      id: "layer-badge",
      kind: "badge",
      label: "তারিখ ও ব্যাজ",
      sublabel: dateText,
      visible: true,
      locked: false,
      opacity: 100,
    },
    {
      id: "layer-frame",
      kind: "frame",
      label: "কার্ড ফ্রেম ও রং",
      sublabel: templateName,
      visible: true,
      locked: false,
      opacity: 100,
    },
    {
      id: "layer-photo",
      kind: "photo",
      label: "মূল ছবি",
      sublabel: "জুম ১০০%",
      visible: true,
      locked: false,
      opacity: 100,
    },
  ];
}

export function createProject(
  templateId: string,
  overrides?: Partial<CardProject>,
): CardProject {
  const tpl = getTemplateById(templateId);
  const id =
    overrides?.id ||
    (typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`);

  const sample = getPreviewSampleForTemplate(tpl);
  const dateText = overrides?.dateText ?? formatBanglaDate();
  const headline = overrides?.headline || sample.headline || "রাজধানীর আধুনিক অবকাঠামো উন্নয়নে নতুন মেগা প্রকল্পের কাজ শুরু হয়েছে";

  return {
    id,
    templateId: tpl.id,
    projectName: overrides?.projectName ?? tpl.name,
    sourceUrl: overrides?.sourceUrl ?? "",
    headline,
    highlightedWords: overrides?.highlightedWords ?? sample.highlightedWords ?? [3, 4],
    highlightMode: "words",
    highlightPhrases: overrides?.highlightPhrases ?? [],
    subheading: overrides?.subheading ?? "",
    categoryBadge: overrides?.categoryBadge ?? tpl.defaultBadge,
    footerButtonText: overrides?.footerButtonText ?? tpl.defaultFooterButton,
    websiteUrl: overrides?.websiteUrl ?? sample.websiteUrl ?? "newsportal.com",
    portalName: overrides?.portalName ?? sample.portalName ?? "নিউজ স্টুডিও",
    dateText,
    quoteSpeaker: overrides?.quoteSpeaker ?? sample.quoteSpeaker ?? "ড. রফিকুল ইসলাম",
    quoteRole: overrides?.quoteRole ?? sample.quoteRole ?? "অর্থনীতিবিদ ও বিশ্লেষক",
    quoteTag: overrides?.quoteTag ?? tpl.defaultBadge,
    quoteSource: overrides?.quoteSource ?? "মতামত কমেন্টে",
    imageSrc:
      overrides?.imageSrc ??
      sample.imageSrc ??
      (tpl.isQuote ? DEFAULT_AVATAR_PHOTO : DEFAULT_NEWS_PHOTO),
    imageZoom: overrides?.imageZoom ?? 100,
    imageX: overrides?.imageX ?? 0,
    imageY: overrides?.imageY ?? 0,
    customFrameSrc: "",
    fontId: overrides?.fontId ?? tpl.defaultFontId,
    customFontName: "",
    customFontDataUrl: "",
    lineMode: "auto",
    textSizePercent: 100,
    lineHeightPercent: 100,
    textAlign: "middle-center",
    textOffsetX: 0,
    textOffsetY: 0,
    textShadow: false,
    textColor: tpl.palette.text,
    highlightColor: tpl.palette.highlight,
    logoSrc: "",
    showDefaultLogo: true,
    logoShape: "original",
    logoSize: 100,
    logoX: 0,
    logoY: 0,
    logoBadgeEnabled: false,
    logoBadgeColor: "#ffffff",
    exportFormat: "png",
    exportQuality: 96,
    freeTexts: [],
    extraImages: [],
    layers: getDefaultLayers(tpl.name, headline, dateText),
    updatedAt: overrides?.updatedAt ?? Date.now(),
  };
}

export function createPreviewProject(
  templateId: string,
  overrides?: Partial<CardProject>,
): CardProject {
  const tpl = getTemplateById(templateId);
  const sample = getPreviewSampleForTemplate(tpl);
  return createProject(templateId, {
    id: `preview-${templateId}`,
    dateText: "২ ডিসেম্বর, ২০২৬",
    updatedAt: 0,
    ...sample,
    ...overrides,
  });
}

export function listProjects(): CardProject[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function getProjectById(id: string): CardProject | null {
  const found = listProjects().find((p) => p.id === id);
  if (!found) return null;
  const base = createProject(found.templateId, { id: found.id });
  return { ...base, ...found };
}

export function saveProject(project: CardProject): void {
  if (typeof window === "undefined") return;
  const projects = listProjects().filter((p) => p.id !== project.id);
  const next = [{ ...project, updatedAt: Date.now() }, ...projects].slice(
    0,
    MAX_PROJECTS,
  );
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // If quota exceeded due to large base64 images, trim oldest entries and retry
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next.slice(0, 12)));
    } catch {
      // ignore storage failure gracefully
    }
  }
}

export function deleteProject(id: string): CardProject[] {
  const next = listProjects().filter((p) => p.id !== id);
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }
  return next;
}

export function duplicateProject(id: string): CardProject | null {
  const src = getProjectById(id);
  if (!src) return null;
  const copy: CardProject = {
    ...src,
    id:
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    projectName: `${src.projectName} (কপি)`,
    updatedAt: Date.now(),
  };
  saveProject(copy);
  return copy;
}
