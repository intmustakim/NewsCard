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
      portalName: "নিউজ স্টুডিও",
      websiteUrl: "photocard.studio",
      imageSrc: VERIFIED_NEWS_PHOTOS.speaker,
      quoteSpeaker: "তানভীর আহমেদ",
      quoteRole: "শুভ জন্মদিন · আজ বিশেষ দিন",
    },
    {
      headline: "শুভ জন্মদিন! ভালোবাসা ও সৃজনশীলতায় ভরে উঠুক তোমার আগামীর পথচলা",
      highlightedWords: [0, 1],
      portalName: "ফটোকার্ড স্টুডিও",
      websiteUrl: "photocard.studio",
      imageSrc: VERIFIED_NEWS_PHOTOS.du_campus,
      quoteSpeaker: "নুসরাত জাহান",
      quoteRole: "বন্ধু ও সহকর্মীদের পক্ষ থেকে",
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
      imageSrc: VERIFIED_NEWS_PHOTOS.du_campus,
      quoteSpeaker: "সাদিয়া ইসলাম",
      quoteRole: "কমিউনিটি অ্যাম্বাসেডর",
    },
  ],
  "শোক ও শ্রদ্ধাঞ্জলি": [
    {
      headline: "ইন্না লিল্লাহি ওয়া ইন্না ইলাইহি রাজিউন — তাঁর অবদান চিরস্মরণীয় হয়ে থাকবে",
      highlightedWords: [5, 6],
      portalName: "দৈনিক ইত্তেফাক",
      websiteUrl: "ittefaq.com.bd",
      imageSrc: VERIFIED_NEWS_PHOTOS.mosque,
      quoteSpeaker: "বরেণ্য শিক্ষাবিদ ও লেখক",
      quoteRole: "গভীর শোক ও বিনম্র শ্রদ্ধা",
    },
  ],
  "অভিনন্দন ও সাফল্য": [
    {
      headline: "বিসিএস ও জাতীয় মেধাতালিকায় কৃতিত্বপূর্ণ সাফল্যের জন্য আন্তরিক অভিনন্দন ও শুভকামনা",
      highlightedWords: [3, 6],
      portalName: "কালের কণ্ঠ",
      websiteUrl: "kalerkantho.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.du_campus,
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
      imageSrc: VERIFIED_NEWS_PHOTOS.dhaka_city,
      quoteSpeaker: "০১৭XX-XXXXXX",
      quoteRole: "ঢাকা মেডিকেল কলেজ হাসপাতাল",
    },
  ],
  "অতিথি ও স্পিকার": [
    {
      headline: "আধুনিক ডিজিটাল সাংবাদিকতা ও এআই যুগ নিয়ে আজ রাত ৯টায় বিশেষ লাইভ টক-শো",
      highlightedWords: [4, 5],
      portalName: "যমুনা টিভি",
      websiteUrl: "jamuna.tv",
      imageSrc: VERIFIED_NEWS_PHOTOS.speaker,
      quoteSpeaker: "অধ্যাপক ড. মুহাম্মদ ইউনূস",
      quoteRole: "প্রধান আলোচক · লাইভ সেশন",
    },
  ],
  "ক্যাম্পাস ও ইভেন্ট": [
    {
      headline: "বিশ্ববিদ্যালয় মিলনায়তনে শুরু হচ্ছে দুই দিনব্যাপী ন্যাশনাল টেক হ্যাকাথন ও ক্যারিয়ার ফেস্ট",
      highlightedWords: [5, 6],
      portalName: "ঢাকা পোস্ট",
      websiteUrl: "dhakapost.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.du_campus,
    },
  ],
  "নিয়োগ ও ভলান্টিয়ার": [
    {
      headline: "ক্যাম্পাস প্রতিনিধি ও গ্রাফিক্স ডিজাইনার পদে আকর্ষণীয় বেতনে নতুন নিয়োগ চলছে",
      highlightedWords: [0, 1],
      portalName: "নিউজ স্টুডিও",
      websiteUrl: "photocard.studio",
      imageSrc: VERIFIED_NEWS_PHOTOS.tech_ai,
    },
  ],
  "জরুরি নোটিশ": [
    {
      headline: "অনিবার্য কারণবশত আগামীকালের সকল ক্লাস ও অফিসিয়াল কার্যক্রম অনলাইন মোডে চলবে",
      highlightedWords: [5, 6],
      portalName: "বিশ্ববিদ্যালয় ডেস্ক",
      websiteUrl: "campus.edu.bd",
      imageSrc: VERIFIED_NEWS_PHOTOS.parliament,
    },
  ],
  "ঈদ, জুমা ও দোয়া": [
    {
      headline: "জুমা মোবারক! পবিত্র জুমার দিনে মহান রাব্বুল আলামীনের রহমত ও শান্তি বর্ষিত হোক",
      highlightedWords: [0, 1],
      portalName: "ইসলামিক ডেস্ক",
      websiteUrl: "islamiccard.bd",
      imageSrc: VERIFIED_NEWS_PHOTOS.mosque,
    },
  ],
  "জাতীয় দিবস": [
    {
      headline: "মহান শহীদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবসে সকল ভাষা শহীদের প্রতি গভীর শ্রদ্ধা",
      highlightedWords: [0, 1],
      portalName: "প্রথম আলো",
      websiteUrl: "prothomalo.com",
      imageSrc: VERIFIED_NEWS_PHOTOS.parliament,
    },
  ],
  "আগে বনাম এখন": [
    {
      headline: "মেট্রোরেল চালুর আগে ও পরের ঢাকা: বদলে যাওয়া নগর যাতায়াতের তুলনামূলক চিত্র",
      highlightedWords: [2, 4],
      portalName: "সময় টিভি",
      websiteUrl: "somoynews.tv",
      imageSrc: VERIFIED_NEWS_PHOTOS.metro_rail,
    },
  ],
  "আপনি জানেন কি?": [
    {
      headline: "বিশ্বের বৃহত্তম ম্যানগ্রোভ বন সুন্দরবনের ৬০ শতাংশেরও বেশি বাংলাদেশের ভূখণ্ডে অবস্থিত",
      highlightedWords: [1, 2],
      portalName: "বিজ্ঞান পত্রিকা",
      websiteUrl: "sciencebd.net",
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
      imageSrc: VERIFIED_NEWS_PHOTOS.books,
      quoteSpeaker: "রেটিং: ৪.৮ / ৫.০",
      quoteRole: "মাস্ট ওয়াচ · দর্শক ও সমালোচক প্রশংসিত",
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
      imageSrc: VERIFIED_NEWS_PHOTOS.airport,
      quoteSpeaker: "রাইসা তাবাসসুম",
      quoteRole: "ভেরিফায়েড ক্রেতা · ★★★★★",
    },
  ],
  "অফার ও ডিসকাউন্ট": [
    {
      headline: "উইন্টার মেগা ফ্ল্যাশ সেল! সব কালেকশনে ৫০% পর্যন্ত বিশেষ ছাড় শুধু আজকের জন্য",
      highlightedWords: [4, 5],
      portalName: "স্টোর ডিল",
      websiteUrl: "shopnow.bd",
      imageSrc: VERIFIED_NEWS_PHOTOS.dhaka_city,
    },
  ],
  "বাজারদর ও রেট": [
    {
      headline: "আজকের বাজার আপডেট: ২২ ক্যারেট স্বর্ণ ও বৈদেশিক মুদ্রার সর্বশেষ বিনিময় হার",
      highlightedWords: [3, 4],
      portalName: "অর্থ-বাণিজ্য",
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
