import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/components/LanguageProvider";

export const metadata: Metadata = {
  title: "নিউজ ফটো কার্ড জেনারেটর — লিংক দিন, ৫ সেকেন্ডে ফটো কার্ড",
  description:
    "নিউজের লিংক দিন — শিরোনাম আর ছবি বসে স্বয়ংক্রিয়ভাবে প্রফেশনাল বাংলা নিউজ ফটো কার্ড রেডি হয়ে যাবে।",
};

const GOOGLE_FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Alkatra:wght@400;600;700&family=Anek+Bangla:wght@400;600;700;800&family=Atma:wght@400;500;600;700&family=Baloo+Da+2:wght@500;600;700;800&family=Cormorant+Garamond:wght@600;700&family=Fraunces:wght@600;700&family=Galada&family=Hind+Siliguri:wght@400;500;600;700&family=Lora:wght@600;700&family=Merriweather:wght@700;900&family=Mina:wght@400;700&family=Montserrat:wght@600;700;800&family=Noto+Sans+Bengali:wght@300;400;500;600;700;800;900&family=Noto+Serif+Bengali:wght@400;600;700;800;900&family=Oswald:wght@500;700&family=Outfit:wght@500;700;800&family=Playfair+Display:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;700&family=Tiro+Bangla:ital@0;1&display=swap";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link href={GOOGLE_FONTS_URL} rel="stylesheet" crossOrigin="anonymous" />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('newscard-theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark');}var l=localStorage.getItem('newscard-lang');if(l==='en'||l==='bn'){document.documentElement.lang=l;}}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-screen antialiased bg-white text-[#09090B] dark:bg-[#050507] dark:text-zinc-50 selection:bg-blue-600 selection:text-white">
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
