import type { CardProject, TemplateSpec } from "@/types/photocard";

// Verified CORS-enabled Wikimedia Commons photography mapped accurately by news topic
export const VERIFIED_NEWS_PHOTOS = {
  dhaka_city:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Drone_view_from_Kamal_Atat%C3%BCrk_Avenue.jpg/960px-Drone_view_from_Kamal_Atat%C3%BCrk_Avenue.jpg",
  metro_rail:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Uttara_Uttor_Dhaka_Metro_Rail_Station_platform_3.jpg/960px-Uttara_Uttor_Dhaka_Metro_Rail_Station_platform_3.jpg",
  cricket:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Shere_Bangla_National_Stadium.jpg/960px-Shere_Bangla_National_Stadium.jpg",
  parliament:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/National_Assembly_of_Bangladesh_%2810%29.jpg/960px-National_Assembly_of_Bangladesh_%2810%29.jpg",
  du_campus:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Department_of_Chemistry_Building_-_Northern_Facade_-_University_of_Dhaka_-_Dhaka_2015-05-31_2008.JPG/1280px-Department_of_Chemistry_Building_-_Northern_Facade_-_University_of_Dhaka_-_Dhaka_2015-05-31_2008.JPG",
  padma_bridge:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Padma_Bridge_03.jpg/1280px-Padma_Bridge_03.jpg",
  cyclone_sea:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Released_to_Public_Bay_of_Bengal_Tropical_Cyclone_%28NASA%29_%28298121550%29.jpg/1280px-Released_to_Public_Bay_of_Bengal_Tropical_Cyclone_%28NASA%29_%28298121550%29.jpg",
  mosque:
    "https://upload.wikimedia.org/wikipedia/commons/d/d9/Baitul_Mukarram_%28Arabic%2C_%D8%A8%D9%8A%D8%AA_%D8%A7%D9%84%D9%85%D9%83%D8%B1%D9%91%D9%85%3B_Bengali%2C_%E0%A6%AC%E0%A6%BE%E0%A6%AF%E0%A6%BC%E0%A6%A4%E0%A7%81%E0%A6%B2_%E0%A6%AE%E0%A7%81%E0%A6%95%E0%A6%BE%E0%A6%B0%E0%A6%B0%E0%A6%AE%3B_The_Holy_House%29.jpg",
  economy:
    "https://upload.wikimedia.org/wikipedia/commons/c/ca/Uncut_sheets_of_%241_bills.jpg",
  tech_ai:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Computer_Circuit_Board_MOD_45153618.jpg/1280px-Computer_Circuit_Board_MOD_45153618.jpg",
  tea_garden:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Sreemangal_tea_garden_2017-08-20.jpg/960px-Sreemangal_tea_garden_2017-08-20.jpg",
  airport:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/HSIA_Terminal_3.jpg/960px-HSIA_Terminal_3.jpg",
  united_nations:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/United_Nations_General_Assembly_in_2026.jpg/960px-United_Nations_General_Assembly_in_2026.jpg",
  speaker:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Muhammad_Yunus_speaking_at_Jamuna_State_Guesthouse%2C_Dhaka_2026-02-16_%28cropped%29.jpg/960px-Muhammad_Yunus_speaking_at_Jamuna_State_Guesthouse%2C_Dhaka_2026-02-16_%28cropped%29.jpg",
  books:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/The_stacks_at_Austria_National_Library.jpg/1280px-The_stacks_at_Austria_National_Library.jpg",
  football:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Football_in_Bloomington%2C_Indiana%2C_1995.jpg/960px-Football_in_Bloomington%2C_Indiana%2C_1995.jpg",
  press_news:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/NYTimes-Page1-11-11-1918.jpg/960px-NYTimes-Page1-11-11-1918.jpg",
  birthday_candles:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Happy_birthday_candles_%28Unsplash%29.jpg/960px-Happy_birthday_candles_%28Unsplash%29.jpg",
  birthday_dark_cake:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Cake_in_the_dark.jpg/960px-Cake_in_the_dark.jpg",
  blood_lab:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Tube_blood_banking.JPG/960px-Tube_blood_banking.JPG",
  graduation_win:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Graduation_Celebration.jpg/960px-Graduation_Celebration.jpg",
  luxury_watch:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/DFC_4360_A_display_of_rugged_wristwatches_neatly_arranged_on_a_wooden_stand_ready_for_shoppers_to_try_on.jpg/960px-DFC_4360_A_display_of_rugged_wristwatches_neatly_arranged_on_a_wooden_stand_ready_for_shoppers_to_try_on.jpg",
  cinema_stage:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/1925_-_Nedson_Theater_Allentown_PA.jpg/960px-1925_-_Nedson_Theater_Allentown_PA.jpg",
} as const;

// Zero-fail bespoke dark luxury SVG artworks matched strictly per category
function makeSvgDataUri(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const CATEGORY_DARK_ART = {
  birthday_luxe: makeSvgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800">
    <defs><radialGradient id="g" cx="50%" cy="42%" r="55%"><stop offset="0%" stop-color="#f59e0b" stop-opacity="0.38"/><stop offset="100%" stop-color="#07070b" stop-opacity="1"/></radialGradient></defs>
    <rect width="800" height="800" fill="#07070b"/><rect width="800" height="800" fill="url(#g)"/>
    <circle cx="170" cy="180" r="5" fill="#fde047" opacity="0.8"/><circle cx="640" cy="210" r="6" fill="#fb7185" opacity="0.8"/><circle cx="590" cy="610" r="4" fill="#38bdf8" opacity="0.7"/><circle cx="210" cy="590" r="5" fill="#fde047" opacity="0.7"/>
    <rect x="250" y="450" width="300" height="125" rx="22" fill="#18181b" stroke="#f59e0b" stroke-width="4"/>
    <rect x="295" y="345" width="210" height="105" rx="18" fill="#27272a" stroke="#fde047" stroke-width="3"/>
    <path d="M295 378 Q330 400 365 378 T435 378 T505 378" fill="none" stroke="#f59e0b" stroke-width="5"/>
    <rect x="355" y="255" width="16" height="90" rx="5" fill="#fde047"/><rect x="392" y="242" width="16" height="103" rx="5" fill="#fb7185"/><rect x="429" y="255" width="16" height="90" rx="5" fill="#fde047"/>
    <ellipse cx="363" cy="236" rx="9" ry="15" fill="#f59e0b"/><ellipse cx="400" cy="222" rx="10" ry="17" fill="#fbbf24"/><ellipse cx="437" cy="236" rx="9" ry="15" fill="#f59e0b"/>
  </svg>`),
  tribute_noir: makeSvgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800">
    <defs><radialGradient id="t" cx="50%" cy="38%" r="55%"><stop offset="0%" stop-color="#a1a1aa" stop-opacity="0.28"/><stop offset="100%" stop-color="#050507" stop-opacity="1"/></radialGradient></defs>
    <rect width="800" height="800" fill="#050507"/><rect width="800" height="800" fill="url(#t)"/>
    <circle cx="400" cy="360" r="190" fill="none" stroke="#52525b" stroke-width="2" stroke-dasharray="6 8"/>
    <rect x="372" y="360" width="56" height="210" rx="12" fill="#e4e4e7"/>
    <ellipse cx="400" cy="322" rx="18" ry="34" fill="#f59e0b"/><ellipse cx="400" cy="328" rx="9" ry="18" fill="#fef08a"/>
    <path d="M290 610 H510" stroke="#3f3f46" stroke-width="3"/>
  </svg>`),
  blood_pulse: makeSvgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800">
    <defs><radialGradient id="b" cx="50%" cy="45%" r="55%"><stop offset="0%" stop-color="#e11d48" stop-opacity="0.45"/><stop offset="100%" stop-color="#090507" stop-opacity="1"/></radialGradient></defs>
    <rect width="800" height="800" fill="#090507"/><rect width="800" height="800" fill="url(#b)"/>
    <path d="M400 175 C400 175 535 350 535 460 A135 135 0 1 1 265 460 C265 350 400 175 400 175 Z" fill="#e11d48" stroke="#fda4af" stroke-width="5"/>
    <path d="M120 465 H275 L315 395 L360 530 L405 425 L445 465 H680" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>
  </svg>`),
  islamic_crescent: makeSvgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800">
    <defs><radialGradient id="m" cx="50%" cy="40%" r="55%"><stop offset="0%" stop-color="#d97706" stop-opacity="0.35"/><stop offset="100%" stop-color="#04120f" stop-opacity="1"/></radialGradient></defs>
    <rect width="800" height="800" fill="#04120f"/><rect width="800" height="800" fill="url(#m)"/>
    <path d="M460 225 A155 155 0 1 0 540 465 A120 120 0 1 1 460 225 Z" fill="#fbbf24"/>
    <polygon points="560,255 572,288 606,288 578,308 589,341 560,321 531,341 542,308 514,288 548,288" fill="#fde047"/>
    <path d="M140 650 Q400 500 660 650 L660 720 L140 720 Z" fill="#062822" stroke="#d97706" stroke-width="3"/>
  </svg>`),
  national_heritage: makeSvgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800">
    <defs><radialGradient id="n" cx="50%" cy="42%" r="50%"><stop offset="0%" stop-color="#ef4444" stop-opacity="0.45"/><stop offset="100%" stop-color="#041812" stop-opacity="1"/></radialGradient></defs>
    <rect width="800" height="800" fill="#041812"/><rect width="800" height="800" fill="url(#n)"/>
    <circle cx="400" cy="365" r="175" fill="#dc2626"/>
    <rect x="275" y="470" width="25" height="165" fill="#f8fafc"/><rect x="330" y="395" width="32" height="240" fill="#f8fafc"/><rect x="385" y="340" width="38" height="295" fill="#ffffff"/><rect x="445" y="395" width="32" height="240" fill="#f8fafc"/><rect x="502" y="470" width="25" height="165" fill="#f8fafc"/>
    <rect x="230" y="635" width="340" height="18" rx="6" fill="#e2e8f0"/>
  </svg>`),
  offer_deal: makeSvgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800">
    <defs><radialGradient id="o" cx="50%" cy="45%" r="55%"><stop offset="0%" stop-color="#6366f1" stop-opacity="0.42"/><stop offset="100%" stop-color="#07070c" stop-opacity="1"/></radialGradient></defs>
    <rect width="800" height="800" fill="#07070c"/><rect width="800" height="800" fill="url(#o)"/>
    <rect x="230" y="250" width="340" height="300" rx="34" fill="#111118" stroke="#818cf8" stroke-width="5" transform="rotate(-6 400 400)"/>
    <text x="400" y="400" text-anchor="middle" fill="#fde047" font-family="sans-serif" font-weight="900" font-size="112">50%</text>
    <text x="400" y="470" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-weight="800" font-size="40">FLASH SALE</text>
  </svg>`),
  market_chart: makeSvgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800">
    <rect width="800" height="800" fill="#050b12"/>
    <path d="M80 620 L720 620" stroke="#1e293b" stroke-width="3"/><path d="M80 460 L720 460" stroke="#1e293b" stroke-width="2"/><path d="M80 300 L720 300" stroke="#1e293b" stroke-width="2"/>
    <rect x="150" y="450" width="46" height="120" rx="8" fill="#10b981"/><rect x="250" y="380" width="46" height="160" rx="8" fill="#10b981"/><rect x="350" y="410" width="46" height="110" rx="8" fill="#ef4444"/><rect x="450" y="300" width="46" height="220" rx="8" fill="#10b981"/><rect x="550" y="210" width="46" height="270" rx="8" fill="#34d399"/>
    <polyline points="170,420 270,350 370,390 470,275 575,180" fill="none" stroke="#fbbf24" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`),
} as const;

interface SampleEntry {
  headline: string;
  highlightedWords: number[];
  portalName: string;
  websiteUrl: string;
  imageSrc: string;
  quoteSpeaker?: string;
  quoteRole?: string;
}

const CATEGORY_SAMPLES: Record<string, SampleEntry[]> = {
  "পিএসডি ডিফল্ট": [
    {
      headline: "রাজধানীর আধুনিক অবকাঠামো উন্নয়নে নতুন মেগা প্রকল্পের কাজ শুরু হয়েছে",
      highlightedWords: [3, 4],
      portalName: "শ্যামল সিলেট",
      websiteUrl: "shyamalsylhet.net",
      imageSrc: VERIFIED_NEWS_PHOTOS.dhaka_city,
    },
    {
      headline: "মেট্রোরেলের নতুন উত্তরা-মতিঝিল রুট আরও দ্রুত ও সহজ করেছে নগরীর যাতায়াত",
      highlightedWords: [1, 2],
      portalName: "প্রথম আলো",
      websiteUrl: "prothomalo.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.metro_rail,
    },
  ],
  "মতামত ও উক্তি": [
    {
      headline: "সফল প্রতিষ্ঠান গড়তে হলে ছোট শুরু করে বড় স্বপ্ন ও ধৈর্য ধরে এগোতে হয়",
      highlightedWords: [4, 5],
      portalName: "প্রথম আলো",
      websiteUrl: "prothomalo.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.speaker,
      quoteSpeaker: "অধ্যাপক ড. মুহাম্মদ ইউনূস",
      quoteRole: "প্রধান উপদেষ্টা ও নোবেল বিজয়ী",
    },
    {
      headline: "তরুণদের সৃজনশীল চিন্তাই একটি জাতির ভবিষ্যৎ অর্থনীতিকে বদলে দিতে পারে",
      highlightedWords: [0, 1],
      portalName: "দ্য ডেইলি স্টার",
      websiteUrl: "thedailystar.net",
      imageSrc: VERIFIED_NEWS_PHOTOS.books,
      quoteSpeaker: "ড. রফিকুল ইসলাম",
      quoteRole: "অর্থনীতিবিদ ও গবেষক",
    },
    {
      headline: "সময়ের সঠিক ব্যবহার আর নিয়মিত চর্চাই সাধারণ মানুষকে অসাধারণ করে তোলে",
      highlightedWords: [2, 3],
      portalName: "কালের কণ্ঠ",
      websiteUrl: "kalerkantho.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.du_campus,
      quoteSpeaker: "অধ্যাপক আনিসুর রহমান",
      quoteRole: "শিক্ষাবিদ ও কলামিস্ট",
    },
  ],
  "জাতীয়": [
    {
      headline: "উত্তরা থেকে মতিঝিল মেট্রোরেলে প্রতিদিন বাড়ছে যাত্রীসংখ্যা, কমেছে যানজট",
      highlightedWords: [3, 4],
      portalName: "প্রথম আলো",
      websiteUrl: "prothomalo.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.metro_rail,
    },
    {
      headline: "জাতীয় সংসদের নতুন অধিবেশনে জনগুরুত্বপূর্ণ ডিজিটাল সেবা বিল উত্থাপন",
      highlightedWords: [0, 1],
      portalName: "দৈনিক ইত্তেফাক",
      websiteUrl: "ittefaq.com.bd",
      imageSrc: VERIFIED_NEWS_PHOTOS.parliament,
    },
    {
      headline: "পদ্মা সেতু দিয়ে একদিনে রেকর্ডসংখ্যক যানবাহন পারাপার, টোল আয়ে মাইলফলক",
      highlightedWords: [0, 1],
      portalName: "যমুনা টিভি",
      websiteUrl: "jamuna.tv",
      imageSrc: VERIFIED_NEWS_PHOTOS.padma_bridge,
    },
  ],
  "সারা বাংলা": [
    {
      headline: "শ্রীমঙ্গল ও সিলেটের সবুজ চা-বাগানে পর্যটকদের উপচে পড়া ভিড়",
      highlightedWords: [2, 3],
      portalName: "শ্যামল সিলেট",
      websiteUrl: "shyamalsylhet.net",
      imageSrc: VERIFIED_NEWS_PHOTOS.tea_garden,
    },
    {
      headline: "সড়ক ও সেতু উন্নয়নে দেশের দক্ষিণ-পশ্চিমাঞ্চলের ব্যবসা-বাণিজ্যে নতুন গতি",
      highlightedWords: [3, 4],
      portalName: "ঢাকা পোস্ট",
      websiteUrl: "dhakapost.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.padma_bridge,
    },
  ],
  "খবর": [
    {
      headline: "রাজধানীর বাণিজ্যিক এলাকায় আধুনিক বহুতল ভবন নির্মাণে নতুন নীতিমালা",
      highlightedWords: [2, 3],
      portalName: "সময় টিভি",
      websiteUrl: "somoynews.tv",
      imageSrc: VERIFIED_NEWS_PHOTOS.dhaka_city,
    },
    {
      headline: "শাহজালাল বিমানবন্দরের তৃতীয় টার্মিনাল ঘিরে আন্তর্জাতিক ফ্লাইট সংখ্যা বৃদ্ধি",
      highlightedWords: [1, 2],
      portalName: "জাগো নিউজ২৪",
      websiteUrl: "jagonews24.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.airport,
    },
  ],
  "ব্রেকিং নিউজ": [
    {
      headline: "জরুরি সতর্কতা: বঙ্গোপসাগরে গভীর লঘুচাপ, দেশের সব সমুদ্রবন্দরে সতর্ক সংকেত",
      highlightedWords: [0, 1],
      portalName: "সময় টিভি",
      websiteUrl: "somoynews.tv",
      imageSrc: VERIFIED_NEWS_PHOTOS.cyclone_sea,
    },
    {
      headline: "এইমাত্র পাওয়া: পদ্মা সেতু হয়ে দক্ষিণবঙ্গে নতুন এক্সপ্রেস ট্রেন চালুর ঘোষণা",
      highlightedWords: [0, 2],
      portalName: "যমুনা টিভি",
      websiteUrl: "jamuna.tv",
      imageSrc: VERIFIED_NEWS_PHOTOS.padma_bridge,
    },
  ],
  "লাইভ আপডেট": [
    {
      headline: "সরাসরি: জাতীয় সংসদে নতুন অর্থবছরের উন্নয়ন বাজেট নিয়ে আলোচনা চলছে",
      highlightedWords: [0, 4],
      portalName: "যমুনা টিভি",
      websiteUrl: "jamuna.tv",
      imageSrc: VERIFIED_NEWS_PHOTOS.parliament,
    },
    {
      headline: "লাইভ আপডেট: মেট্রোরেল স্টেশনগুলোতে অফিস সময়ে বাড়ানো হয়েছে ট্রেনের সংখ্যা",
      highlightedWords: [0, 1],
      portalName: "চ্যানেল আই",
      websiteUrl: "channelionline.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.metro_rail,
    },
  ],
  "ফ্যাক্ট চেক": [
    {
      headline: "ভাইরাল হওয়া পুরোনো সংবাদপত্রের কাটিংটি ভুয়া, যাচাইয়ে সত্য তথ্য প্রমাণিত",
      highlightedWords: [4, 5],
      portalName: "ফ্যাক্টওয়াচ",
      websiteUrl: "factwatch.bd",
      imageSrc: VERIFIED_NEWS_PHOTOS.press_news,
    },
    {
      headline: "বিমানবন্দর টার্মিনাল বন্ধের ভাইরাল গুজবটি সম্পূর্ণ ভিত্তিহীন বলে জানালো কর্তৃপক্ষ",
      highlightedWords: [3, 4],
      portalName: "BBC News বাংলা",
      websiteUrl: "bbc.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.airport,
    },
  ],
  "খেলাধুলা": [
    {
      headline: "মিরপুরে রুদ্ধশ্বাস শেষ ওভারে জয় বাংলাদেশের, উল্লাসে মাতোয়ারা গ্যালারি",
      highlightedWords: [2, 3],
      portalName: "প্রথম আলো",
      websiteUrl: "prothomalo.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.cricket,
    },
    {
      headline: "আন্তর্জাতিক ফুটবলে দুর্দান্ত গোল করে দলকে সেমিফাইনালে তুললেন অধিনায়ক",
      highlightedWords: [2, 3],
      portalName: "জাগো নিউজ২৪",
      websiteUrl: "jagonews24.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.football,
    },
    {
      headline: "টি-টোয়েন্টি র‍্যাংকিংয়ে বড় লাফ দিয়েছে বাংলাদেশ, শীর্ষ আটে টাইগাররা",
      highlightedWords: [1, 2],
      portalName: "চ্যানেল আই",
      websiteUrl: "channelionline.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.cricket,
    },
  ],
  "শিক্ষাঙ্গন": [
    {
      headline: "ঢাকা বিশ্ববিদ্যালয়ের ভর্তি পরীক্ষার ফল প্রকাশ, মেধাতালিকায় এগিয়ে সারাদেশের শিক্ষার্থীরা",
      highlightedWords: [2, 3],
      portalName: "প্রথম আলো",
      websiteUrl: "prothomalo.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.du_campus,
    },
    {
      headline: "জাতীয় গ্রন্থাগার ও বিশ্ববিদ্যালয়ে গবেষণা বৃত্তি পেতে রেকর্ডসংখ্যক আবেদন",
      highlightedWords: [4, 5],
      portalName: "কালের কণ্ঠ",
      websiteUrl: "kalerkantho.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.books,
    },
  ],
  "আন্তর্জাতিক": [
    {
      headline: "জাতিসংঘ সাধারণ পরিষদে জলবায়ু ও বিশ্ব শান্তি রক্ষায় নতুন ঐতিহাসিক প্রস্তাব পাস",
      highlightedWords: [0, 3],
      portalName: "BBC News বাংলা",
      websiteUrl: "bbc.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.united_nations,
    },
    {
      headline: "বিশ্বজুড়ে সেমিকন্ডাক্টর ও চিপ শিল্পে বড় বিনিয়োগের ঘোষণা শীর্ষ কোম্পানিগুলোর",
      highlightedWords: [1, 2],
      portalName: "দ্য ডেইলি স্টার",
      websiteUrl: "thedailystar.net",
      imageSrc: VERIFIED_NEWS_PHOTOS.tech_ai,
    },
  ],
  "নিউজফ্ল্যাশ": [
    {
      headline: "ফ্ল্যাশ: বাংলাদেশের রপ্তানি আয় ও বৈদেশিক মুদ্রার রিজার্ভ চলতি মাসে বেড়েছে",
      highlightedWords: [0, 5],
      portalName: "bdnews24.com",
      websiteUrl: "bdnews24.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.economy,
    },
  ],
  "নাগরিক সংবাদ": [
    {
      headline: "নাগরিক উদ্যোগে পরিচ্ছন্ন হলো ঢাকা শহরের প্রধান সড়ক, প্রশংসায় স্বেচ্ছাসেবীরা",
      highlightedWords: [0, 1],
      portalName: "ঢাকা পোস্ট",
      websiteUrl: "dhakapost.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.dhaka_city,
    },
  ],
  "অর্থনীতি": [
    {
      headline: "প্রবাসী আয়ে নতুন রেকর্ড: এক মাসেই দেশে এসেছে ৩ বিলিয়ন ডলারের বেশি",
      highlightedWords: [2, 6],
      portalName: "প্রথম আলো",
      websiteUrl: "prothomalo.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.economy,
    },
  ],
  "ইনফোগ্রাফিক": [
    {
      headline: "এক নজরে ২০২৬: মেট্রোরেল ও ডিজিটাল সেবায় যাত্রী-সুবিধা বেড়েছে ৪২ শতাংশ",
      highlightedWords: [2, 5],
      portalName: "দ্য ডেইলি স্টার",
      websiteUrl: "thedailystar.net",
      imageSrc: VERIFIED_NEWS_PHOTOS.metro_rail,
    },
  ],
  "প্রযুক্তি": [
    {
      headline: "সেমিকন্ডাক্টর ও এআই চিপ ডিজাইনে বিশ্ববাজারে নজর কাড়ছেন বাংলাদেশের প্রকৌশলীরা",
      highlightedWords: [0, 2],
      portalName: "bdnews24.com",
      websiteUrl: "bdnews24.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.tech_ai,
    },
  ],
  "প্রবাসে": [
    {
      headline: "হযরত শাহজালাল বিমানবন্দর থেকে আন্তর্জাতিক রুটে নতুন ফ্লাইট ও ভিসা সুবিধা",
      highlightedWords: [2, 6],
      portalName: "জাগো নিউজ২৪",
      websiteUrl: "jagonews24.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.airport,
    },
  ],
  "চাকরির খোঁজে": [
    {
      headline: "বড় নিয়োগ বিজ্ঞপ্তি: বিশ্ববিদ্যালয় ও গবেষণা প্রতিষ্ঠানে ২,৫০০ পদে আবেদন শুরু",
      highlightedWords: [0, 4],
      portalName: "ঢাকা পোস্ট",
      websiteUrl: "dhakapost.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.du_campus,
    },
  ],
  "জীবনযাপন": [
    {
      headline: "শীতের ছুটিতে পর্যটকদের পছন্দের শীর্ষে শ্রীমঙ্গলের সবুজ চা-বাগান ও নিসর্গ",
      highlightedWords: [5, 7],
      portalName: "শ্যামল সিলেট",
      websiteUrl: "shyamalsylhet.net",
      imageSrc: VERIFIED_NEWS_PHOTOS.tea_garden,
    },
  ],
  "ইসলাম": [
    {
      headline: "বায়তুল মোকাররমসহ সারাদেশের মসজিদে শান্তি ও সমৃদ্ধি কামনায় বিশেষ দোয়া",
      highlightedWords: [0, 1],
      portalName: "দৈনিক ইত্তেফাক",
      websiteUrl: "ittefaq.com.bd",
      imageSrc: VERIFIED_NEWS_PHOTOS.mosque,
      quoteSpeaker: "খতিব ও ইসলামী চিন্তাবিদ",
      quoteRole: "জাতীয় মসজিদ বায়তুল মোকাররম",
    },
  ],
  "অর্থ-বাণিজ্য": [
    {
      headline: "ব্যাংকিং খাতে স্থিতিশীলতা ফেরায় রপ্তানি ও ডলার বাজারে স্বস্তি ফিরেছে",
      highlightedWords: [0, 4],
      portalName: "দৈনিক ইত্তেফাক",
      websiteUrl: "ittefaq.com.bd",
      imageSrc: VERIFIED_NEWS_PHOTOS.economy,
    },
  ],
  "শিল্প-সাহিত্য": [
    {
      headline: "গ্রন্থাগারে বাড়ছে পাঠকের আনাগোনা, প্রকাশিত হচ্ছে নতুন উপন্যাস ও কবিতার বই",
      highlightedWords: [0, 5],
      portalName: "কালের কণ্ঠ",
      websiteUrl: "kalerkantho.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.books,
    },
  ],
  "গনমাধ্যম": [
    {
      headline: "আধুনিক সাংবাদিকতায় তথ্য যাচাই ও ভিজ্যুয়াল নিউজের গুরুত্ব এখন সবচেয়ে বেশি",
      highlightedWords: [2, 4],
      portalName: "চ্যানেল আই",
      websiteUrl: "channelionline.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.press_news,
    },
  ],
  "মুখোমুখি": [
    {
      headline: "বিশেষ সংলাপে বক্তারা বললেন—সংস্কার ও সুশাসন ছাড়া টেকসই উন্নয়ন সম্ভব নয়",
      highlightedWords: [4, 5],
      portalName: "যমুনা টিভি",
      websiteUrl: "jamuna.tv",
      imageSrc: VERIFIED_NEWS_PHOTOS.speaker,
      quoteSpeaker: "ড. দেবপ্রিয় ভট্টাচার্য",
      quoteRole: "অর্থনীতিবিদ ও বিশ্লেষক",
    },
  ],
  "ভিডিও": [
    {
      headline: "▶ দেখুন: পদ্মা সেতুর ওপর দিয়ে দ্রুতগামী ট্রেন চলাচলের মনোরম ড্রোন দৃশ্য",
      highlightedWords: [0, 2],
      portalName: "সময় টিভি",
      websiteUrl: "somoynews.tv",
      imageSrc: VERIFIED_NEWS_PHOTOS.padma_bridge,
    },
  ],
  "রাজনীতি": [
    {
      headline: "জাতীয় সংসদ ভবনে সর্বদলীয় সংলাপে গণতান্ত্রিক সংস্কারের রূপরেখা উপস্থাপন",
      highlightedWords: [0, 4],
      portalName: "প্রথম আলো",
      websiteUrl: "prothomalo.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.parliament,
    },
  ],
  "বিনোদন": [
    {
      headline: "ঐতিহ্য ও সংস্কৃতি ঘিরে রাজধানী ও সিলেটে শুরু হচ্ছে সপ্তাহব্যাপী উৎসব",
      highlightedWords: [0, 2],
      portalName: "চ্যানেল আই",
      websiteUrl: "channelionline.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.du_campus,
    },
  ],
  "স্বাস্থ্য": [
    {
      headline: "সবুজ পরিবেশে নিয়মিত হাঁটা ও সুষম জীবনযাপন হৃদরোগের ঝুঁকি কমায়",
      highlightedWords: [2, 6],
      portalName: "BBC News বাংলা",
      websiteUrl: "bbc.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.tea_garden,
    },
  ],
  "জন্মদিন": [
    {
      headline: "আগামীর প্রতিটি দিন হোক আনন্দ, সুস্বাস্থ্য ও অসীম সাফল্যে উজ্জ্বল — শুভ জন্মদিন!",
      highlightedWords: [9, 10],
      portalName: "শুভেচ্ছান্তে",
      websiteUrl: "photocard.studio",
      imageSrc: CATEGORY_DARK_ART.birthday_luxe,
      quoteSpeaker: "তানভীর আহমেদ",
      quoteRole: "শুভ জন্মদিন · আজ বিশেষ দিন",
    },
    {
      headline: "শুভ জন্মদিন! ভালোবাসা ও সৃজনশীলতায় ভরে উঠুক তোমার আগামীর পথচলা",
      highlightedWords: [0, 1],
      portalName: "সবার ভালোবাসা",
      websiteUrl: "photocard.studio",
      imageSrc: VERIFIED_NEWS_PHOTOS.birthday_dark_cake,
      quoteSpeaker: "নুসরাত জাহান",
      quoteRole: "পরিবার ও বন্ধুদের পক্ষ থেকে",
    },
    {
      headline: "হাজার বছরের শুভেচ্ছা! সুস্থ ও আনন্দময় কাটুক জীবনের প্রতিটি নতুন অধ্যায়",
      highlightedWords: [0, 1],
      portalName: "উইশ বক্স",
      websiteUrl: "photocard.studio",
      imageSrc: VERIFIED_NEWS_PHOTOS.birthday_candles,
      quoteSpeaker: "রাফিউজ্জামান রাহাত",
      quoteRole: "জন্মদিনের উষ্ণ শুভেচ্ছা",
    },
  ],
  "কন্ট্রিবিউটর ও টিম": [
    {
      headline: "আমাদের ক্রিয়েটিভ ডিজিটাল নিউজরুম ও এডিটোরিয়াল টিমে আপনাকে আন্তরিক স্বাগতম",
      highlightedWords: [2, 3],
      portalName: "ঢাকা পোস্ট",
      websiteUrl: "dhakapost.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.speaker,
      quoteSpeaker: "মাহমুদুল হাসান",
      quoteRole: "সিনিয়র টেক কন্ট্রিবিউটর",
    },
    {
      headline: "মাসের সেরা কন্ট্রিবিউটর হিসেবে স্বীকৃতি পেলেন অদম্য পরিশ্রমী টিম লিডার",
      highlightedWords: [1, 2],
      portalName: "প্রথম আলো",
      websiteUrl: "prothomalo.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.graduation_win,
      quoteSpeaker: "সাদিয়া ইসলাম",
      quoteRole: "কমিউনিটি অ্যাম্বাসেডর",
    },
  ],
  "শোক ও শ্রদ্ধাঞ্জলি": [
    {
      headline: "ইন্না লিল্লাহি ওয়া ইন্না ইলাইহি রাজিউন — তাঁর অবদান চিরস্মরণীয় হয়ে থাকবে",
      highlightedWords: [5, 6],
      portalName: "শোকবার্তা",
      websiteUrl: "tribute.bd",
      imageSrc: CATEGORY_DARK_ART.tribute_noir,
      quoteSpeaker: "বরেণ্য শিক্ষাবিদ ও লেখক",
      quoteRole: "গভীর শোক ও বিনম্র শ্রদ্ধা",
    },
    {
      headline: "তাঁর প্রয়াণে আমরা শোকাহত — মহান আল্লাহ তাঁকে জান্নাতুল ফেরদৌস দান করুন",
      highlightedWords: [3, 6],
      portalName: "শ্রদ্ধাঞ্জলি",
      websiteUrl: "tribute.bd",
      imageSrc: VERIFIED_NEWS_PHOTOS.mosque,
      quoteSpeaker: "বীর মুক্তিযোদ্ধা ও সমাজসেবক",
      quoteRole: "বিনম্র শ্রদ্ধা ও দোয়া",
    },
  ],
  "অভিনন্দন ও সাফল্য": [
    {
      headline: "বিসিএস ও জাতীয় মেধাতালিকায় কৃতিত্বপূর্ণ সাফল্যের জন্য আন্তরিক অভিনন্দন ও শুভকামনা",
      highlightedWords: [3, 6],
      portalName: "ক্যাম্পাস স্টুডিও",
      websiteUrl: "congrats.bd",
      imageSrc: VERIFIED_NEWS_PHOTOS.graduation_win,
      quoteSpeaker: "সাব্বির রহমান",
      quoteRole: "জাতীয় সম্মাননা অর্জন ২০২৬",
    },
  ],
  "জরুরি রক্তদান": [
    {
      headline: "ঢাকা মেডিকেলে জরুরি অপারেশনের জন্য ২ ব্যাগ O+ রক্তের প্রয়োজন, দ্রুত যোগাযোগ করুন",
      highlightedWords: [5, 6],
      portalName: "ব্লাড পার্টনার",
      websiteUrl: "bloodpartner.com",
      imageSrc: CATEGORY_DARK_ART.blood_pulse,
      quoteSpeaker: "০১৭XX-XXXXXX",
      quoteRole: "ঢাকা মেডিকেল কলেজ হাসপাতাল",
    },
    {
      headline: "জরুরি ভিত্তিতে A+ পজিটিভ রক্ত প্রয়োজন — আপনার একটি দান বাঁচাতে পারে প্রাণ",
      highlightedWords: [2, 3],
      portalName: "সেভ লাইফ",
      websiteUrl: "bloodpartner.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.blood_lab,
      quoteSpeaker: "০১৮XX-XXXXXX",
      quoteRole: "কুর্মিটোলা জেনারেল হাসপাতাল",
    },
  ],
  "অতিথি ও স্পিকার": [
    {
      headline: "আধুনিক ডিজিটাল সাংবাদিকতা ও এআই যুগ নিয়ে আজ রাত ৯টায় বিশেষ লাইভ টক-শো",
      highlightedWords: [4, 5],
      portalName: "টক-শো স্টুডিও",
      websiteUrl: "livepodcast.bd",
      imageSrc: VERIFIED_NEWS_PHOTOS.speaker,
      quoteSpeaker: "অধ্যাপক ড. মুহাম্মদ ইউনূস",
      quoteRole: "প্রধান আলোচক · লাইভ সেশন",
    },
  ],
  "ক্যাম্পাস ও ইভেন্ট": [
    {
      headline: "বিশ্ববিদ্যালয় মিলনায়তনে শুরু হচ্ছে দুই দিনব্যাপী ন্যাশনাল টেক হ্যাকাথন ও ক্যারিয়ার ফেস্ট",
      highlightedWords: [5, 6],
      portalName: "ক্যাম্পাস ইভেন্ট",
      websiteUrl: "campusevent.bd",
      imageSrc: VERIFIED_NEWS_PHOTOS.du_campus,
    },
  ],
  "নিয়োগ ও ভলান্টিয়ার": [
    {
      headline: "ক্যাম্পাস প্রতিনিধি ও গ্রাফিক্স ডিজাইনার পদে আকর্ষণীয় বেতনে নতুন নিয়োগ চলছে",
      highlightedWords: [0, 1],
      portalName: "ক্যারিয়ার ডেস্ক",
      websiteUrl: "careers.bd",
      imageSrc: VERIFIED_NEWS_PHOTOS.tech_ai,
    },
  ],
  "জরুরি নোটিশ": [
    {
      headline: "অনিবার্য কারণবশত আগামীকালের সকল ক্লাস ও অফিসিয়াল কার্যক্রম অনলাইন মোডে চলবে",
      highlightedWords: [5, 6],
      portalName: "অফিশিয়াল নোটিশ",
      websiteUrl: "notice.edu.bd",
      imageSrc: VERIFIED_NEWS_PHOTOS.du_campus,
    },
  ],
  "ঈদ, জুমা ও দোয়া": [
    {
      headline: "জুমা মোবারক! পবিত্র জুমার দিনে মহান রাব্বুল আলামীনের রহমত ও শান্তি বর্ষিত হোক",
      highlightedWords: [0, 1],
      portalName: "ইসলামিক ডেস্ক",
      websiteUrl: "islamiccard.bd",
      imageSrc: CATEGORY_DARK_ART.islamic_crescent,
    },
    {
      headline: "ঈদ মোবারক — ত্যাগের মহিমায় ও আনন্দে ভরে উঠুক সবার প্রতিটি ঘর",
      highlightedWords: [0, 1],
      portalName: "ঈদ শুভেচ্ছা",
      websiteUrl: "islamiccard.bd",
      imageSrc: VERIFIED_NEWS_PHOTOS.mosque,
    },
  ],
  "জাতীয় দিবস": [
    {
      headline: "মহান শহীদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবসে সকল ভাষা শহীদের প্রতি গভীর শ্রদ্ধা",
      highlightedWords: [0, 1],
      portalName: "জাতীয় শ্রদ্ধাঞ্জলি",
      websiteUrl: "bangladesh.gov.bd",
      imageSrc: CATEGORY_DARK_ART.national_heritage,
    },
    {
      headline: "গৌরবময় স্বাধীনতা ও বিজয়ের চেতনায় গড়ে উঠুক সমৃদ্ধ আগামীর বাংলাদেশ",
      highlightedWords: [1, 3],
      portalName: "বিজয় ডেস্ক",
      websiteUrl: "bangladesh.gov.bd",
      imageSrc: VERIFIED_NEWS_PHOTOS.parliament,
    },
  ],
  "আগে বনাম এখন": [
    {
      headline: "মেট্রোরেল চালুর আগে ও পরের ঢাকা: বদলে যাওয়া নগর যাতায়াতের তুলনামূলক চিত্র",
      highlightedWords: [2, 4],
      portalName: "তুলনা স্টুডিও",
      websiteUrl: "compare.bd",
      imageSrc: VERIFIED_NEWS_PHOTOS.metro_rail,
    },
  ],
  "আপনি জানেন কি?": [
    {
      headline: "বিশ্বের বৃহত্তম ম্যানগ্রোভ বন সুন্দরবনের ৬০ শতাংশেরও বেশি বাংলাদেশের ভূখণ্ডে অবস্থিত",
      highlightedWords: [1, 2],
      portalName: "নলেজ ফ্যাক্টস",
      websiteUrl: "facts.bd",
      imageSrc: VERIFIED_NEWS_PHOTOS.tea_garden,
    },
  ],
  "কুইজ ও পোল": [
    {
      headline: "ডিজিটাল পেমেন্ট ও স্মার্ট সিটি সেবা চালু হলে কি নগরজীবনের ভোগান্তি কমবে?",
      highlightedWords: [0, 1],
      portalName: "জনমত জরিপ",
      websiteUrl: "poll.studio",
      imageSrc: VERIFIED_NEWS_PHOTOS.dhaka_city,
      quoteSpeaker: "হ্যাঁ, অবশ্যই কমবে",
      quoteRole: "সময় লাগবে ও অবকাঠামো দরকার",
    },
  ],
  "তালিকা ও বুলেট": [
    {
      headline: "স্মার্ট ক্যারিয়ার গড়তে ২০২৬ সালে তরুণদের শেখা উচিত এমন ৫টি আধুনিক দক্ষতা",
      highlightedWords: [6, 7],
      portalName: "টেক গাইড",
      websiteUrl: "techguide.bd",
      imageSrc: VERIFIED_NEWS_PHOTOS.tech_ai,
    },
  ],
  "বই ও মুভি রিভিউ": [
    {
      headline: "অসাধারণ সিনেমাটোগ্রাফি ও টানটান গল্পের কারণে দর্শকদের মন জয় করেছে নতুন চলচ্চিত্রটি",
      highlightedWords: [0, 1],
      portalName: "সিনে রিভিউ",
      websiteUrl: "reviewbd.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.cinema_stage,
      quoteSpeaker: "রেটিং: ৪.৮ / ৫.০",
      quoteRole: "মাস্ট ওয়াচ · দর্শক ও সমালোচক প্রশংসিত",
    },
    {
      headline: "একজন পাঠকের চোখে সমসাময়িক সাহিত্যের অন্যতম সেরা ও গভীর অনুভূতির বই",
      highlightedWords: [4, 5],
      portalName: "বুক ক্লাব",
      websiteUrl: "bookreview.bd",
      imageSrc: VERIFIED_NEWS_PHOTOS.books,
      quoteSpeaker: "রেটিং: ৪.৯ / ৫.০",
      quoteRole: "বই আলোচনা · পাঠক প্রিয়",
    },
  ],
  "টুইট ও থ্রেড": [
    {
      headline: "বড় পরিবর্তন একদিনে আসে না — প্রতিদিন ১% উন্নতিই বছরের শেষে অবিশ্বাস্য ফল দেয়।",
      highlightedWords: [5, 6],
      portalName: "পোস্ট থ্রেড",
      websiteUrl: "x.com/studio",
      imageSrc: VERIFIED_NEWS_PHOTOS.speaker,
      quoteSpeaker: "আরিফুজ্জামান খান",
      quoteRole: "@arifkhan · টেক বিশ্লেষক",
    },
  ],
  "ক্রেতার রিভিউ": [
    {
      headline: "দ্রুত ডেলিভারি আর প্রিমিয়াম কোয়ালিটি দেখে দারুণ সন্তুষ্ট — সবাইকে নেওয়ার পরামর্শ রইল!",
      highlightedWords: [3, 4],
      portalName: "শপ ট্রাস্ট",
      websiteUrl: "shopbd.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.luxury_watch,
      quoteSpeaker: "রাইসা তাবাসসুম",
      quoteRole: "ভেরিফায়েড ক্রেতা · ★★★★★",
    },
  ],
  "অফার ও ডিসকাউন্ট": [
    {
      headline: "উইন্টার মেগা ফ্ল্যাশ সেল! সব প্রিমিয়াম কালেকশনে ৫০% পর্যন্ত ছাড় শুধু আজকের জন্য",
      highlightedWords: [4, 5],
      portalName: "স্টোর ডিল",
      websiteUrl: "shopnow.bd",
      imageSrc: CATEGORY_DARK_ART.offer_deal,
    },
    {
      headline: "প্রিমিয়াম ঘড়ি ও এক্সেসরিজে স্পেশাল অফার — সীমিত স্টকের জন্য অর্ডার করুন এখনই",
      highlightedWords: [3, 4],
      portalName: "লাক্স শপ",
      websiteUrl: "shopnow.bd",
      imageSrc: VERIFIED_NEWS_PHOTOS.luxury_watch,
    },
  ],
  "বাজারদর ও রেট": [
    {
      headline: "আজকের বাজার আপডেট: ২২ ক্যারেট স্বর্ণ ও বৈদেশিক মুদ্রার সর্বশেষ বিনিময় হার",
      highlightedWords: [3, 4],
      portalName: "মার্কেট ডেস্ক",
      websiteUrl: "marketbd.com",
      imageSrc: CATEGORY_DARK_ART.market_chart,
    },
    {
      headline: "আন্তর্জাতিক মুদ্রাবাজারে ডলার, ইউরো ও রিয়ালের আজকের ব্যাংকিং ও খোলাবাজারের রেট",
      highlightedWords: [2, 4],
      portalName: "ফিনটেক ডেস্ক",
      websiteUrl: "marketbd.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.economy,
    },
  ],
};

function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function getPreviewSampleForTemplate(
  tpl: TemplateSpec,
): Partial<CardProject> {
  const pool =
    CATEGORY_SAMPLES[tpl.category] ?? CATEGORY_SAMPLES["পিএসডি ডিফল্ট"];
  const idx = (tpl.popularRank + hashStr(tpl.id)) % pool.length;
  const pick = pool[idx];

  return {
    headline: pick.headline,
    highlightedWords: pick.highlightedWords,
    portalName: pick.portalName,
    websiteUrl: pick.websiteUrl,
    imageSrc: pick.imageSrc,
    quoteSpeaker: pick.quoteSpeaker ?? "ড. রফিকুল ইসলাম",
    quoteRole: pick.quoteRole ?? "অর্থনীতিবিদ ও বিশ্লেষক",
  };
}
