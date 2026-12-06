const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

export function toBanglaDigits(input: number | string): string {
  return String(input).replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

const BN_MONTHS = [
  "জানুয়ারি",
  "ফেব্রুয়ারি",
  "মার্চ",
  "এপ্রিল",
  "মে",
  "জুন",
  "জুলাই",
  "আগস্ট",
  "সেপ্টেম্বর",
  "অক্টোবর",
  "নভেম্বর",
  "ডিসেম্বর",
];

export function formatBanglaDate(dateInput?: string | number | Date): string {
  const date = dateInput ? new Date(dateInput) : new Date();
  if (Number.isNaN(date.getTime())) {
    return formatBanglaDate(new Date());
  }
  const day = toBanglaDigits(date.getDate());
  const month = BN_MONTHS[date.getMonth()];
  const year = toBanglaDigits(date.getFullYear());
  return `${day} ${month}, ${year}`;
}

export function timeAgoBn(timestamp: number): string {
  const diffSec = Math.max(1, Math.floor((Date.now() - timestamp) / 1000));
  if (diffSec < 60) return "এইমাত্র";
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `${toBanglaDigits(mins)} মিনিট আগে`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${toBanglaDigits(hrs)} ঘণ্টা আগে`;
  const days = Math.floor(hrs / 24);
  return `${toBanglaDigits(days)} দিন আগে`;
}

export function formatClockBn(timestamp: number): string {
  const d = new Date(timestamp);
  const h = d.getHours() % 12 || 12;
  const m = String(d.getMinutes()).padStart(2, "0");
  return `${toBanglaDigits(h)}:${toBanglaDigits(m)}`;
}

// Inline SVG sample news scene so templates always render crisp offline previews
export const DEFAULT_NEWS_PHOTO =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="55%" stop-color="#1e3a5f"/>
      <stop offset="100%" stop-color="#3b5978"/>
    </linearGradient>
    <linearGradient id="sun" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fbbf24"/>
      <stop offset="100%" stop-color="#ea580c"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="800" fill="url(#sky)"/>
  <circle cx="920" cy="210" r="95" fill="url(#sun)" opacity="0.88"/>
  <rect x="0" y="540" width="1200" height="260" fill="#0b1322"/>
  <g fill="#1e293b">
    <rect x="60" y="340" width="110" height="220" rx="4"/>
    <rect x="190" y="270" width="130" height="290" rx="4"/>
    <rect x="340" y="380" width="95" height="180" rx="4"/>
    <rect x="460" y="230" width="145" height="330" rx="4"/>
    <rect x="630" y="320" width="120" height="240" rx="4"/>
    <rect x="780" y="290" width="135" height="270" rx="4"/>
    <rect x="940" y="360" width="115" height="200" rx="4"/>
    <rect x="1075" y="310" width="85" height="250" rx="4"/>
  </g>
  <g fill="#fbbf24" opacity="0.65">
    <rect x="215" y="300" width="22" height="26" rx="2"/><rect x="255" y="300" width="22" height="26" rx="2"/>
    <rect x="215" y="348" width="22" height="26" rx="2"/><rect x="255" y="348" width="22" height="26" rx="2"/>
    <rect x="485" y="260" width="24" height="28" rx="2"/><rect x="528" y="260" width="24" height="28" rx="2"/>
    <rect x="485" y="310" width="24" height="28" rx="2"/><rect x="528" y="310" width="24" height="28" rx="2"/>
    <rect x="485" y="360" width="24" height="28" rx="2"/><rect x="528" y="360" width="24" height="28" rx="2"/>
    <rect x="810" y="320" width="24" height="26" rx="2"/><rect x="855" y="320" width="24" height="26" rx="2"/>
    <rect x="810" y="370" width="24" height="26" rx="2"/><rect x="855" y="370" width="24" height="26" rx="2"/>
  </g>
  <path d="M0 570 Q300 530 600 570 T1200 570 L1200 800 L0 800 Z" fill="#0f172a" opacity="0.9"/>
  <rect x="0" y="595" width="1200" height="4" fill="#38bdf8" opacity="0.35"/>
</svg>
`);

export const DEFAULT_AVATAR_PHOTO =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 720">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1e293b"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
    <radialGradient id="halo" cx="0.5" cy="0.35" r="0.55">
      <stop offset="0%" stop-color="#6366f1" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#0f172a" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="600" height="720" fill="url(#bg)"/>
  <rect width="600" height="720" fill="url(#halo)"/>
  <circle cx="300" cy="245" r="98" fill="#cbd5e1"/>
  <path d="M120 690 C120 495 192 420 300 420 C408 420 480 495 480 690 Z" fill="#94a3b8"/>
</svg>
`);

export const DEFAULT_SPORTS_PHOTO =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800">
  <defs>
    <linearGradient id="stSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#020617"/>
      <stop offset="65%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#14532d"/>
    </linearGradient>
    <radialGradient id="flood" cx="0.22" cy="0.18" r="0.55">
      <stop offset="0%" stop-color="#fde047" stop-opacity="0.75"/>
      <stop offset="100%" stop-color="#0f172a" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="flood2" cx="0.78" cy="0.18" r="0.55">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="#0f172a" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="800" fill="url(#stSky)"/>
  <rect width="1200" height="800" fill="url(#flood)"/>
  <rect width="1200" height="800" fill="url(#flood2)"/>
  <ellipse cx="600" cy="680" rx="680" ry="220" fill="#15803d"/>
  <ellipse cx="600" cy="680" rx="460" ry="135" fill="none" stroke="#86efac" stroke-width="4" opacity="0.45"/>
  <rect x="210" y="130" width="90" height="36" rx="6" fill="#fef08a" opacity="0.9"/>
  <rect x="900" y="130" width="90" height="36" rx="6" fill="#e0f2fe" opacity="0.9"/>
  <circle cx="600" cy="430" r="56" fill="#f8fafc" stroke="#1e293b" stroke-width="6"/>
  <path d="M565 400 Q600 430 565 460 M635 400 Q600 430 635 460" stroke="#ef4444" stroke-width="5" fill="none"/>
</svg>
`);

export const DEFAULT_TECH_PHOTO =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800">
  <defs>
    <linearGradient id="tBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#030712"/>
      <stop offset="50%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#312e81"/>
    </linearGradient>
    <radialGradient id="core" cx="0.5" cy="0.5" r="0.4">
      <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.7"/>
      <stop offset="100%" stop-color="#0f172a" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="800" fill="url(#tBg)"/>
  <rect width="1200" height="800" fill="url(#core)"/>
  <g stroke="#38bdf8" stroke-width="2" opacity="0.3">
    <line x1="0" y1="200" x2="1200" y2="200"/><line x1="0" y1="400" x2="1200" y2="400"/>
    <line x1="0" y1="600" x2="1200" y2="600"/><line x1="300" y1="0" x2="300" y2="800"/>
    <line x1="600" y1="0" x2="600" y2="800"/><line x1="900" y1="0" x2="900" y2="800"/>
  </g>
  <rect x="440" y="240" width="320" height="320" rx="36" fill="#0f172a" stroke="#22d3ee" stroke-width="6"/>
  <rect x="510" y="310" width="180" height="180" rx="22" fill="#4f46e5" opacity="0.85"/>
  <circle cx="600" cy="400" r="38" fill="#67e8f9"/>
</svg>
`);

export const DEFAULT_ECONOMY_PHOTO =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800">
  <defs>
    <linearGradient id="eBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#052e16"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="800" fill="url(#eBg)"/>
  <g fill="#10b981" opacity="0.25">
    <rect x="140" y="470" width="95" height="220" rx="8"/><rect x="290" y="400" width="95" height="290" rx="8"/>
    <rect x="440" y="430" width="95" height="260" rx="8"/><rect x="590" y="330" width="95" height="360" rx="8"/>
    <rect x="740" y="260" width="95" height="430" rx="8"/><rect x="890" y="190" width="95" height="500" rx="8"/>
  </g>
  <polyline points="160,510 330,410 480,445 635,310 785,235 945,150" fill="none" stroke="#facc15" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="945" cy="150" r="16" fill="#fef08a"/>
</svg>
`);

export const DEFAULT_ISLAM_PHOTO =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800">
  <defs>
    <linearGradient id="iBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#022c22"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="800" fill="url(#iBg)"/>
  <circle cx="600" cy="250" r="115" fill="#fbbf24" opacity="0.9"/>
  <circle cx="645" cy="235" r="100" fill="#022c22"/>
  <path d="M260 800 L260 520 Q600 320 940 520 L940 800 Z" fill="#064e3b" opacity="0.85"/>
  <circle cx="380" cy="160" r="5" fill="#fde68a"/><circle cx="850" cy="180" r="6" fill="#fde68a"/><circle cx="770" cy="110" r="4" fill="#fde68a"/>
</svg>
`);

export function getDefaultPhotoForCategory(
  category: string,
  isQuote?: boolean,
): string {
  if (isQuote) return DEFAULT_AVATAR_PHOTO;
  if (category === "খেলাধুলা") return DEFAULT_SPORTS_PHOTO;
  if (category === "প্রযুক্তি") return DEFAULT_TECH_PHOTO;
  if (category === "অর্থনীতি" || category === "অর্থ-বাণিজ্য")
    return DEFAULT_ECONOMY_PHOTO;
  if (category === "ইসলাম") return DEFAULT_ISLAM_PHOTO;
  return DEFAULT_NEWS_PHOTO;
}

export function extractDomain(urlStr: string): string {
  try {
    const u = new URL(urlStr.startsWith("http") ? urlStr : `https://${urlStr}`);
    return u.hostname.replace(/^www\./i, "");
  } catch {
    return "dailynews.example";
  }
}
