import type { CardLayoutKind, TemplateCategory } from "@/types/photocard";

export type SeedTuple = [
  id: string,
  name: string,
  category: TemplateCategory,
  subtitle: string,
  layoutKind: CardLayoutKind,
  primary: string,
  secondary: string,
  highlight: string,
  badge: string,
  fontId?: string,
  isQuote?: boolean,
  isVideo?: boolean,
];

interface CategoryBlueprint {
  slug: string;
  category: TemplateCategory;
  shortTag: string;
  badges: string[];
  layouts: CardLayoutKind[];
  fonts: string[];
  subtitles: string[];
  isQuote?: boolean;
}

// 40 deep dark luxury & Pinterest moody obsidian tones
const DARK_BASES = [
  { name: "অবসিডিয়ান", hex: "#060609" },
  { name: "মিডনাইট নেভি", hex: "#070b18" },
  { name: "ভেলভেট প্লাম", hex: "#130820" },
  { name: "নয়ার ক্রিমসন", hex: "#18070d" },
  { name: "এমারেল্ড নয়ার", hex: "#041612" },
  { name: "ব্রোঞ্জ ডার্ক", hex: "#140e06" },
  { name: "অ্যাবিস সায়ান", hex: "#05141c" },
  { name: "কার্বন রোজ", hex: "#160914" },
  { name: "ওনিক্স স্লেট", hex: "#0b0f17" },
  { name: "ইন্ডিগো শ্যাডো", hex: "#0d0b21" },
  { name: "ফরেস্ট ভেলভেট", hex: "#06150c" },
  { name: "কফি এস্প্রেসো", hex: "#140c08" },
  { name: "ডিপ মারুন", hex: "#1c0810" },
  { name: "ডার্ক টিল", hex: "#051718" },
  { name: "গ্রাফাইট ইনক", hex: "#0a0c10" },
  { name: "আমেথিস্ট ব্ল্যাক", hex: "#170a24" },
  { name: "রয়েল শ্যাডো", hex: "#091224" },
  { name: "বারগান্ডি ডার্ক", hex: "#1a060b" },
  { name: "মস নয়ার", hex: "#0a160a" },
  { name: "স্মোকড আম্বার", hex: "#160f05" },
  { name: "নাইট স্কাই", hex: "#06101e" },
  { name: "ব্ল্যাকবেরি", hex: "#120718" },
  { name: "ভলক্যানিক চারকোল", hex: "#120909" },
  { name: "ওশান ডেপথ", hex: "#051621" },
  { name: "অলিভ ডার্ক", hex: "#0f1407" },
  { name: "চকোলেট অবসিডিয়ান", hex: "#150b07" },
  { name: "ম্যাগনেট স্লেট", hex: "#0d111a" },
  { name: "ডার্ক ভায়োলেট", hex: "#110824" },
  { name: "স্টিল নাইট", hex: "#081216" },
  { name: "গথিক রোজ", hex: "#190816" },
];

// 25 glowing Pinterest accent finishes paired cleanly with dark bases
const LUMINOUS_ACCENTS = [
  { name: "গোল্ড", sec: "#f59e0b", hi: "#fde047" },
  { name: "ক্রিমসন", sec: "#e11d48", hi: "#fda4af" },
  { name: "সায়ান গ্লো", sec: "#06b6d4", hi: "#67e8f9" },
  { name: "নিয়ন এমারেল্ড", sec: "#10b981", hi: "#6ee7b7" },
  { name: "ইলেকট্রিক ব্লু", sec: "#3b82f6", hi: "#93c5fd" },
  { name: "অর্কিড রোজ", sec: "#ec4899", hi: "#f9a8d4" },
  { name: "ভায়োলেট", sec: "#8b5cf6", hi: "#c4b5fd" },
  { name: "অ্যাম্বার ফয়েল", sec: "#d97706", hi: "#fcd34d" },
  { name: "ফায়ার অরেঞ্জ", sec: "#f97316", hi: "#fdba74" },
  { name: "লাইম নিয়োন", sec: "#84cc16", hi: "#bef264" },
  { name: "টিল মিন্ট", sec: "#14b8a6", hi: "#5eead4" },
  { name: "রুবি পিংক", sec: "#f43f5e", hi: "#fda4af" },
  { name: "ল্যাভেন্ডার", sec: "#a855f7", hi: "#d8b4fe" },
  { name: "স্কাই গ্লো", sec: "#0ea5e9", hi: "#7dd3fc" },
  { name: "সিলভার ক্রোম", sec: "#94a3b8", hi: "#f8fafc" },
  { name: "শ্যাম্পেইন", sec: "#eab308", hi: "#fef08a" },
  { name: "ইন্ডিগো আভা", sec: "#6366f1", hi: "#a5b4fc" },
  { name: "কোরাল", sec: "#fb7185", hi: "#ffe4e6" },
  { name: "পিস্টাচিও", sec: "#22c55e", hi: "#86efac" },
  { name: "ম্যাজেন্টা", sec: "#d946ef", hi: "#f0abfc" },
  { name: "অ্যাকোয়া", sec: "#22d3ee", hi: "#a5f3fc" },
  { name: "ট্যাঞ্জারিন", sec: "#ea580c", hi: "#fed7aa" },
  { name: "প্ল্যাটিনাম", sec: "#64748b", hi: "#e2e8f0" },
  { name: "সানবার্স্ট", sec: "#f59e0b", hi: "#fef3c7" },
  { name: "ডার্ক রুবি", sec: "#dc2626", hi: "#fca5a5" },
];

const DARK_MOOD_PREFIXES = [
  "লাক্স",
  "এডিটোরিয়াল",
  "মিনিমাল",
  "গ্লো",
  "রয়েল",
  "নয়ার",
  "স্টুডিও",
  "মডার্ন",
  "প্রো",
  "এলিট",
];

const BLUEPRINTS: CategoryBlueprint[] = [
  {
    slug: "birthday",
    category: "জন্মদিন",
    shortTag: "জন্মদিন কার্ড",
    badges: ["শুভ জন্মদিন", "বিশেষ শুভেচ্ছা", "জন্মদিন স্পেশাল", "হ্যাপি বার্থডে"],
    layouts: ["dark-luxe-birthday", "spotlight-dark", "story-pill-float", "glass-blur-card", "quote-dark-glass"],
    fonts: ["noto-serif-black", "hind-siliguri-bold", "galada", "baloo-da-heavy"],
    subtitles: [
      "পিন্টারেস্ট ডার্ক লাক্সারি জন্মদিন ফ্রেম",
      "গ্লোয়িং হ্যালো জন্মদিন শুভেচ্ছা",
      "অবসিডিয়ান ফয়েল বার্থডে পোস্টার",
      "রয়েল ডার্ক বার্থডে কার্ড",
    ],
  },
  {
    slug: "contributor",
    category: "কন্ট্রিবিউটর ও টিম",
    shortTag: "টিম কার্ড",
    badges: ["নতুন কন্ট্রিবিউটর", "টিম স্পটলাইট", "স্টাফ পিক", "স্বাগতম টিমে"],
    layouts: ["dark-contributor-id", "cyber-hud", "quote-dark-glass", "glass-blur-card", "dark-speaker-stage"],
    fonts: ["hind-siliguri-bold", "noto-sans-black", "anek-bangla-bold", "space-grotesk"],
    subtitles: [
      "ডার্ক গ্লাস কন্ট্রিবিউটর আইডি কার্ড",
      "মডার্ন টিম মেম্বার স্পটলাইট",
      "অ্যাডমিন ও এডিটর ওয়েলকাম কার্ড",
      "প্রফেশনাল স্টাফ ব্যাজ পোস্টার",
    ],
  },
  {
    slug: "tribute",
    category: "শোক ও শ্রদ্ধাঞ্জলি",
    shortTag: "শ্রদ্ধাঞ্জলি",
    badges: ["গভীর শোক", "বিনম্র শ্রদ্ধাঞ্জলি", "ইন্না লিল্লাহি...", "স্মরণ ও দোয়া"],
    layouts: ["dark-tribute-noir", "spotlight-dark", "quote-dark-glass", "fullbleed-gradient"],
    fonts: ["noto-serif-black", "tiro-bangla", "noto-sans-bold", "hind-siliguri-bold"],
    subtitles: [
      "ডার্ক নয়ার শ্রদ্ধাঞ্জলি ও শোক ফ্রেম",
      "মিনিমাল হেয়ারলাইন শোকবার্তা",
      "গাম্ভীর্যপূর্ণ কালো স্মরণ পোস্টার",
      "ক্লাসিক সাদাকালো শোক কার্ড",
    ],
  },
  {
    slug: "congrats",
    category: "অভিনন্দন ও সাফল্য",
    shortTag: "অভিনন্দন",
    badges: ["অভিনন্দন", "গৌরবময় অর্জন", "সাফল্যের গল্প", "সেরা সম্মাননা"],
    layouts: ["dark-congrats-trophy", "dark-luxe-birthday", "spotlight-dark", "story-pill-float", "quote-dark-glass"],
    fonts: ["noto-sans-black", "baloo-da-heavy", "hind-siliguri-bold", "anek-bangla-bold"],
    subtitles: [
      "গোল্ডেন ট্রফি সাফল্য পোস্টার",
      "অ্যাচিভমেন্ট ডার্ক গ্লো কার্ড",
      "রেজাল্ট ও অ্যাওয়ার্ড অভিনন্দন ফ্রেম",
      "লাক্সারি সেলিব্রেশন কার্ড",
    ],
  },
  {
    slug: "blood",
    category: "জরুরি রক্তদান",
    shortTag: "রক্তদান",
    badges: ["O+ রক্তের প্রয়োজন", "A+ জরুরি রক্ত", "B+ রক্তদান আবেদন", "AB+ জরুরি সাহায্য"],
    layouts: ["dark-blood-urgent", "spotlight-dark", "cyber-hud", "tv-lower-third"],
    fonts: ["noto-sans-black", "anek-bangla-bold", "hind-siliguri-bold", "baloo-da-heavy"],
    subtitles: [
      "হাই-ভিজিবিলিটি ডার্ক রক্তদান আবেদন",
      "জরুরি ব্লাড গ্রুপ ব্যাজ পোস্টার",
      "রোগীর জীবন বাঁচাতে ডার্ক কল কার্ড",
      "হাসপাতাল ও কন্টাক্টসহ রক্তদান ফ্রেম",
    ],
  },
  {
    slug: "speaker",
    category: "অতিথি ও স্পিকার",
    shortTag: "স্পিকার কার্ড",
    badges: ["লাইভ টক-শো", "গেস্ট স্পিকার", "কীনোট সেশন", "পডকাস্ট অতিথি"],
    layouts: ["dark-speaker-stage", "dark-contributor-id", "quote-qa-split", "quote-dark-glass", "dark-event-poster"],
    fonts: ["noto-sans-black", "hind-siliguri-bold", "mina", "noto-serif-black"],
    subtitles: [
      "স্টেজ স্পটলাইট ডার্ক স্পিকার কার্ড",
      "পডকাস্ট ও ওয়েবিনার গেস্ট ফ্লায়ার",
      "অডিটোরিয়াম লাইভ সেশন প্রোমো",
      "মডার্ন টক-শো অতিথি পোস্টার",
    ],
  },
  {
    slug: "campus",
    category: "ক্যাম্পাস ও ইভেন্ট",
    shortTag: "ইভেন্ট কার্ড",
    badges: ["ক্যাম্পাস ইভেন্ট", "ওয়ার্কশপ ২০২৬", "সেমিনার", "ক্লাব ফেস্ট"],
    layouts: ["dark-event-poster", "cyber-hud", "story-pill-float", "dark-speaker-stage", "glass-blur-card"],
    fonts: ["anek-bangla-bold", "baloo-da-2", "noto-sans-black", "space-grotesk"],
    subtitles: [
      "ডার্ক পিন্টারেস্ট ক্লাব ইভেন্ট ফ্লায়ার",
      "টেক হ্যাকাথন ও সেমিনার কার্ড",
      "ইউনিভার্সিটি প্রোগ্রাম প্রোমো পোস্টার",
      "মডার্ন ফেস্ট ও রিক্রুটমেন্ট কার্ড",
    ],
  },
  {
    slug: "hiring",
    category: "নিয়োগ ও ভলান্টিয়ার",
    shortTag: "নিয়োগ কার্ড",
    badges: ["নিয়োগ বিজ্ঞপ্তি", "WE ARE HIRING", "ভলান্টিয়ার আবশ্যক", "ইন্টার্নশিপ কল"],
    layouts: ["dark-hiring-grid", "cyber-hud", "dark-contributor-id", "spotlight-dark"],
    fonts: ["noto-sans-black", "hind-siliguri-bold", "anek-bangla-bold", "outfit"],
    subtitles: [
      "ব্লুপ্রিন্ট গ্রিড ডার্ক নিয়োগ কার্ড",
      "স্টার্টআপ ও নিউজরুম ক্যারিয়ার ফ্লায়ার",
      "ক্যাম্পাস অ্যাম্বাসেডর রিক্রুটমেন্ট",
      "ক্লিন টেক হায়ারিং পোস্টার",
    ],
  },
  {
    slug: "notice",
    category: "জরুরি নোটিশ",
    shortTag: "নোটিশ কার্ড",
    badges: ["জরুরি নোটিশ", "অফিশিয়াল ঘোষণা", "সময়সূচি পরিবর্তন", "বিশেষ বিজ্ঞপ্তি"],
    layouts: ["dark-hiring-grid", "dark-event-poster", "spotlight-dark", "tv-ticker", "cyber-hud"],
    fonts: ["noto-sans-black", "hind-siliguri-bold", "noto-serif-bold", "anek-bangla-bold"],
    subtitles: [
      "ডার্ক অফিসিয়াল অ্যানাউন্সমেন্ট ফ্রেম",
      "জরুরি বিজ্ঞপ্তি ও সময়সূচি কার্ড",
      "হাই-কনট্রাস্ট ডার্ক নোটিশ বোর্ড",
      "প্রতিষ্ঠান ও পেজ আপডেট কার্ড",
    ],
  },
  {
    slug: "islamic-fest",
    category: "ঈদ, জুমা ও দোয়া",
    shortTag: "ইসলামিক কার্ড",
    badges: ["জুমা মোবারক", "ঈদ মোবারক", "দৈনিক হাদিস", "রমজান স্পেশাল"],
    layouts: ["arch-islamic", "dark-luxe-birthday", "spotlight-dark", "dark-congrats-trophy"],
    fonts: ["noto-serif-black", "tiro-bangla", "alkatra", "hind-siliguri-bold"],
    subtitles: [
      "গোল্ডেন মিনার আর্ক ডার্ক ইসলামিক কার্ড",
      "লাক্সারি জুমা ও ঈদ শুভেচ্ছা",
      "মিশরীয় জ্যামিতিক ডার্ক দোয়া পোস্টার",
      "এমারেল্ড-গোল্ড রমজান ফ্রেম",
    ],
  },
  {
    slug: "national-day",
    category: "জাতীয় দিবস",
    shortTag: "জাতীয় দিবস",
    badges: ["একুশে ফেব্রুয়ারি", "স্বাধীনতা দিবস", "বিজয় দিবস", "পহেলা বৈশাখ"],
    layouts: ["dark-congrats-trophy", "fullbleed-gradient", "dark-tribute-noir", "spotlight-dark"],
    fonts: ["noto-serif-black", "noto-sans-black", "baloo-da-heavy", "tiro-bangla"],
    subtitles: [
      "ডার্ক শৈল্পিক জাতীয় দিবস পোস্টার",
      "গৌরবময় ইতিহাস ও স্মরণ ফ্রেম",
      "উৎসব ও সংস্কৃতি স্পেশাল কার্ড",
      "মিনিমাল ডার্ক শ্রদ্ধা ও শুভেচ্ছা",
    ],
  },
  {
    slug: "versus",
    category: "আগে বনাম এখন",
    shortTag: "তুলনা কার্ড",
    badges: ["আগে বনাম এখন", "তুলনামূলক চিত্র", "মুখোমুখি পরিসংখ্যান", "BEFORE / AFTER"],
    layouts: ["versus-split", "split-vertical", "quote-qa-split", "dark-event-poster"],
    fonts: ["noto-sans-black", "baloo-da-heavy", "hind-siliguri-bold", "oswald"],
    subtitles: [
      "স্প্লিট ডার্ক তুলনা ও বিশ্লেষণ কার্ড",
      "টু-সাইড ভার্সাস স্পোর্টস/টেক ফ্রেম",
      "আগে বনাম এখন ভিজ্যুয়াল কমপ্যারিশন",
      "হাই-কনট্রাস্ট ডুয়াল গ্রিড কার্ড",
    ],
  },
  {
    slug: "did-you-know",
    category: "আপনি জানেন কি?",
    shortTag: "অজানা তথ্য",
    badges: ["আপনি জানেন কি?", "অবাক করা তথ্য", "বিজ্ঞান ও বিশ্ব", "ফান ফ্যাক্ট"],
    layouts: ["dark-did-you-know", "spotlight-dark", "glass-blur-card", "cyber-hud"],
    fonts: ["anek-bangla-bold", "hind-siliguri-bold", "noto-sans-black", "mina"],
    subtitles: [
      "ভাইরাল ডার্ক কিউরিওসিটি ফ্যাক্ট কার্ড",
      "অজানা তথ্য ইনফোগ্রাফিক পোস্টার",
      "ডার্ক নলেজ বুস্টার কার্ড",
      "সাইবার ফ্যাক্ট ডিসকভারি ফ্রেম",
    ],
  },
  {
    slug: "quiz-poll",
    category: "কুইজ ও পোল",
    shortTag: "কুইজ ও পোল",
    badges: ["আজকের কুইজ", "আপনার মতামত", "জরিপ ও পোল", "সঠিক উত্তর কী?"],
    layouts: ["dark-quiz-poll", "dark-did-you-know", "cyber-hud", "spotlight-dark"],
    fonts: ["noto-sans-black", "baloo-da-2", "hind-siliguri-bold", "anek-bangla-bold"],
    subtitles: [
      "ডার্ক ইন্টারঅ্যাক্টিভ অপশন পোল কার্ড",
      "অডিয়েন্স এনগেজমেন্ট কুইজ পোস্টার",
      "মাল্টি-চয়েস সোশ্যাল ভোটিং ফ্রেম",
      "ব্রেইন টিজার ও জরিপ কার্ড",
    ],
  },
  {
    slug: "listicle",
    category: "তালিকা ও বুলেট",
    shortTag: "তালিকা কার্ড",
    badges: ["৫টি গুরুত্বপূর্ণ তথ্য", "টপ লিস্ট", "সংক্ষেপে মূল পয়েন্ট", "টিপস ও গাইড"],
    layouts: ["dark-hiring-grid", "dark-did-you-know", "glass-blur-card", "spotlight-dark"],
    fonts: ["hind-siliguri-bold", "noto-sans-black", "anek-bangla-bold", "mina"],
    subtitles: [
      "ডার্ক ইনফোগ্রাফিক লিস্টিকল কার্ড",
      "ক্যারোসেল ও হাইলাইট পয়েন্ট ফ্রেম",
      "টপ-৫ সামারি ডার্ক পোস্টার",
      "ক্লিন টেক/ক্যারিয়ার টিপস কার্ড",
    ],
  },
  {
    slug: "review",
    category: "বই ও মুভি রিভিউ",
    shortTag: "রিভিউ কার্ড",
    badges: ["মুভি রিভিউ", "বই আলোচনা", "নাটক রিভিউ", "রেটিং ৪.৮/৫"],
    layouts: ["dark-review-stars", "quote-dark-glass", "duotone-poster", "spotlight-dark"],
    fonts: ["noto-serif-black", "tiro-bangla", "hind-siliguri-bold", "playfair"],
    subtitles: [
      "সিনেম্যাটিক ডার্ক ৫-স্টার রিভিউ কার্ড",
      "গোল্ড রেটিং ও স্পটলাইট পোস্টার",
      "বই ও সিরিজ সমালোচনা ফ্রেম",
      "থিয়েটার নয়ার রেটিং কার্ড",
    ],
  },
  {
    slug: "tweet",
    category: "টুইট ও থ্রেড",
    shortTag: "টুইট কার্ড",
    badges: ["ভাইরাল থ্রেড", "ভেরিফায়েড পোস্ট", "সোশ্যাল নোট", "X / THREAD"],
    layouts: ["quote-dark-glass", "dark-review-stars", "dark-contributor-id", "story-pill-float"],
    fonts: ["hind-siliguri-bold", "plus-jakarta", "noto-sans-bold", "anek-bangla-bold"],
    subtitles: [
      "ডার্ক এক্স / টুইট ভেরিফায়েড কার্ড",
      "মিনিমাল সোশ্যাল থ্রেড স্ন্যাপশট",
      "গ্লাস বক্স পোস্ট ও বক্তব্য কার্ড",
      "ইনস্টাগ্রাম ডার্ক কোট কার্ড",
    ],
    isQuote: true,
  },
  {
    slug: "customer-review",
    category: "ক্রেতার রিভিউ",
    shortTag: "কাস্টমার রিভিউ",
    badges: ["ভেরিফায়েড রিভিউ", "ক্রেতার সন্তুষ্টি", "৫-স্টার ফিডব্যাক", "রিয়েল বায়ার"],
    layouts: ["dark-review-stars", "quote-dark-glass", "dark-contributor-id", "glass-blur-card"],
    fonts: ["hind-siliguri-bold", "noto-sans-black", "anek-bangla-bold", "baloo-da-2"],
    subtitles: [
      "এফ-কমার্স ডার্ক ৫-স্টার টেস্টিমোনিয়াল",
      "লাক্সারি গোল্ড স্টার কাস্টমার রিভিউ",
      "শপ ট্রাস্ট ও রিভিউ শোকেস কার্ড",
      "মডার্ন ফিডব্যাক প্রুফ পোস্টার",
    ],
  },
  {
    slug: "offer",
    category: "অফার ও ডিসকাউন্ট",
    shortTag: "অফার ও সেল",
    badges: ["৫০% ফ্ল্যাশ সেল", "মেগা অফার", "সীমিত সময়ের ছাড়", "স্পেশাল ডিল"],
    layouts: ["dark-offer-promo", "story-pill-float", "diagonal-ribbon", "cyber-hud", "spotlight-dark"],
    fonts: ["noto-sans-black", "baloo-da-heavy", "anek-bangla-bold", "oswald"],
    subtitles: [
      "সাইবার নিয়োন ডার্ক ফ্ল্যাশ সেল ফ্লায়ার",
      "হাই-কনভার্টিং ডিসকাউন্ট প্রোমো কার্ড",
      "প্রিমিয়াম ই-কমার্স লঞ্চ পোস্টার",
      "ডার্ক লাক্সারি অফার ব্যাজ কার্ড",
    ],
  },
  {
    slug: "market-rate",
    category: "বাজারদর ও রেট",
    shortTag: "রেট আপডেট",
    badges: ["আজকের স্বর্ণের দাম", "ডলার ও রিয়াল রেট", "কাঁচাবাজার আপডেট", "শেয়ার ও ক্রিপ্টো"],
    layouts: ["dark-hiring-grid", "cyber-hud", "tv-ticker", "dark-offer-promo", "spotlight-dark"],
    fonts: ["noto-sans-black", "hind-siliguri-bold", "space-grotesk", "anek-bangla-bold"],
    subtitles: [
      "ডার্ক ফিনটেক টিকার বাজারদর কার্ড",
      "ডেইলি গোল্ড ও কারেন্সি রেট বোর্ড",
      "ক্রিপ্টো ও মার্কেট ইনডেক্স ফ্রেম",
      "মিনিমাল ডার্ক প্রাইস বুলেটিন",
    ],
  },
];

export const DARK_COLLECTION_SEEDS: SeedTuple[] = [];

for (const bp of BLUEPRINTS) {
  for (let i = 0; i < 100; i++) {
    const base = DARK_BASES[(i * 7 + bp.slug.length * 3) % DARK_BASES.length];
    const accent =
      LUMINOUS_ACCENTS[(i * 5 + bp.slug.charCodeAt(0) + Math.floor(i / 7)) % LUMINOUS_ACCENTS.length];
    const mood = DARK_MOOD_PREFIXES[(i + bp.slug.length) % DARK_MOOD_PREFIXES.length];
    const layout = bp.layouts[i % bp.layouts.length];
    const font = bp.fonts[(i + Math.floor(i / 5)) % bp.fonts.length];
    const badge = bp.badges[i % bp.badges.length];
    const subtitle = bp.subtitles[i % bp.subtitles.length];
    const editionNum = String(i + 1).padStart(2, "0");

    DARK_COLLECTION_SEEDS.push([
      `dc-${bp.slug}-${i + 1}`,
      `${mood} ${base.name} ${accent.name} · ${bp.shortTag} #${editionNum}`,
      bp.category,
      subtitle,
      layout,
      base.hex,
      accent.sec,
      accent.hi,
      badge,
      font,
      Boolean(bp.isQuote),
      false,
    ]);
  }
}
