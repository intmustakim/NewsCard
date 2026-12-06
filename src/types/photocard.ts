export type TemplateCategory =
  | "পিএসডি ডিফল্ট"
  | "মতামত ও উক্তি"
  | "জাতীয়"
  | "সারা বাংলা"
  | "খবর"
  | "ব্রেকিং নিউজ"
  | "খেলাধুলা"
  | "শিক্ষাঙ্গন"
  | "আন্তর্জাতিক"
  | "নিউজফ্ল্যাশ"
  | "নাগরিক সংবাদ"
  | "অর্থনীতি"
  | "প্রযুক্তি"
  | "প্রবাসে"
  | "চাকরির খোঁজে"
  | "জীবনযাপন"
  | "ইসলাম"
  | "অর্থ-বাণিজ্য"
  | "শিল্প-সাহিত্য"
  | "গনমাধ্যম"
  | "মুখোমুখি"
  | "ভিডিও"
  | "ফ্যাক্ট চেক"
  | "লাইভ আপডেট"
  | "ইনফোগ্রাফিক"
  | "রাজনীতি"
  | "বিনোদন"
  | "স্বাস্থ্য"
  | "জন্মদিন"
  | "কন্ট্রিবিউটর ও টিম"
  | "শোক ও শ্রদ্ধাঞ্জলি"
  | "অভিনন্দন ও সাফল্য"
  | "জরুরি রক্তদান"
  | "অতিথি ও স্পিকার"
  | "ক্যাম্পাস ও ইভেন্ট"
  | "নিয়োগ ও ভলান্টিয়ার"
  | "জরুরি নোটিশ"
  | "ঈদ, জুমা ও দোয়া"
  | "জাতীয় দিবস"
  | "আগে বনাম এখন"
  | "আপনি জানেন কি?"
  | "কুইজ ও পোল"
  | "তালিকা ও বুলেট"
  | "বই ও মুভি রিভিউ"
  | "টুইট ও থ্রেড"
  | "ক্রেতার রিভিউ"
  | "অফার ও ডিসকাউন্ট"
  | "বাজারদর ও রেট";

export type CardLayoutKind =
  | "header-framed"
  | "bottom-framed"
  | "fullbleed-gradient"
  | "tv-ticker"
  | "split-vertical"
  | "clean-white"
  | "inset-polaroid"
  | "arch-islamic"
  | "quote-drama"
  | "quote-circle"
  | "quote-box"
  | "video-reel"
  | "diagonal-ribbon"
  | "broadsheet-paper"
  | "spotlight-dark"
  | "grid-flash"
  | "quote-halftone-arc"
  | "quote-dark-glass"
  | "quote-neon-duotone"
  | "quote-qa-split"
  | "quote-chamfered"
  | "prothom-minimal"
  | "tv-lower-third"
  | "fact-check"
  | "sports-scoreboard"
  | "magazine-overlap"
  | "swiss-grid"
  | "glass-blur-card"
  | "duotone-poster"
  | "versus-split"
  | "polaroid-tilt"
  | "retro-press"
  | "cyber-hud"
  | "story-pill-float"
  | "dark-luxe-birthday"
  | "dark-contributor-id"
  | "dark-tribute-noir"
  | "dark-congrats-trophy"
  | "dark-blood-urgent"
  | "dark-speaker-stage"
  | "dark-hiring-grid"
  | "dark-event-poster"
  | "dark-did-you-know"
  | "dark-quiz-poll"
  | "dark-review-stars"
  | "dark-offer-promo"
  | "dark-islamic-lantern"
  | "dark-official-notice"
  | "dark-national-emblem"
  | "dark-listicle-points"
  | "dark-social-tweet"
  | "dark-market-ticker"
  | "dark-versus-vs";

export type BgTextureKind =
  | "clean"
  | "dots"
  | "grid"
  | "diagonal"
  | "radial"
  | "rings"
  | "stripes"
  | "mesh";

export type FrameShapeKind =
  | "rounded"
  | "sharp"
  | "soft-arch"
  | "cut-corners";

export interface TemplatePalette {
  primary: string;
  secondary: string;
  bg: string;
  cardBg: string;
  text: string;
  highlight: string;
  badgeBg: string;
  badgeText: string;
  footerBg: string;
  footerText: string;
}

export interface TemplateSpec {
  id: string;
  name: string;
  category: TemplateCategory;
  subtitle: string;
  layoutKind: CardLayoutKind;
  bgTexture: BgTextureKind;
  frameShape: FrameShapeKind;
  defaultBadge: string;
  defaultFooterButton: string;
  width: number;
  height: number;
  palette: TemplatePalette;
  defaultFontId: string;
  isQuote?: boolean;
  isVideo?: boolean;
  popularRank: number;
}

export interface FontSpec {
  id: string;
  label: string;
  family: string;
  weight: number;
  italic?: boolean;
  lang: "bn" | "en";
}

export type TextAlignPos =
  | "top-left"
  | "top-center"
  | "top-right"
  | "middle-left"
  | "middle-center"
  | "middle-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export type LogoShape = "original" | "square" | "rounded" | "circle" | "pill";

export type LayerKind =
  | "free-texts"
  | "logo"
  | "subheading"
  | "headline"
  | "footer"
  | "badge"
  | "frame"
  | "photo";

export interface LayerItem {
  id: string;
  kind: LayerKind;
  label: string;
  sublabel: string;
  visible: boolean;
  locked: boolean;
  opacity: number; // 0..100
}

export interface FreeTextLayer {
  id: string;
  text: string;
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  fontSize: number; // px in 1000px space
  color: string;
  bgMode: "none" | "black" | "yellow" | "primary";
}

export interface ExtraImageLayer {
  id: string;
  src: string;
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  width: number; // percentage 10..80
  opacity: number; // 0..100
}

export interface CardProject {
  id: string;
  templateId: string;
  projectName: string;
  sourceUrl: string;
  headline: string;
  highlightedWords: number[];
  highlightMode: "words" | "selection";
  highlightPhrases?: string[];
  subheading: string;
  categoryBadge: string;
  footerButtonText: string;
  websiteUrl: string;
  portalName: string;
  dateText: string;
  quoteSpeaker: string;
  quoteRole: string;
  quoteTag: string;
  quoteSource: string;
  imageSrc: string;
  imageZoom: number; // 100..300
  imageX: number; // -100..100
  imageY: number; // -100..100
  customFrameSrc: string;
  fontId: string;
  customFontName: string;
  customFontDataUrl: string;
  lineMode: "auto" | "1" | "2";
  textSizePercent: number; // 50..180
  lineHeightPercent: number; // 60..160
  textAlign: TextAlignPos;
  textOffsetX: number; // -200..200
  textOffsetY: number; // -200..200
  textShadow: boolean;
  textColor: string;
  highlightColor: string;
  logoSrc: string;
  showDefaultLogo: boolean;
  logoShape: LogoShape;
  logoSize: number; // 25..200
  logoX: number; // -200..200
  logoY: number; // -200..200
  logoBadgeEnabled: boolean;
  logoBadgeColor: string;
  exportFormat: "png" | "jpg";
  exportQuality: number; // 60..100
  freeTexts: FreeTextLayer[];
  extraImages: ExtraImageLayer[];
  layers: LayerItem[];
  updatedAt: number;
}
