import { NextRequest, NextResponse } from "next/server";
import * as cheerio from "cheerio";

function isBlockedHostname(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  if (
    lower === "localhost" ||
    lower === "::1" ||
    lower.endsWith(".local") ||
    lower.endsWith(".internal")
  ) {
    return true;
  }
  const ipv4Match = lower.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4Match) {
    const [, a, b] = ipv4Match.map(Number);
    if (
      a === 10 ||
      a === 127 ||
      a === 0 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168)
    ) {
      return true;
    }
  }
  return false;
}

function validatePublicUrl(rawUrl: string): URL | null {
  try {
    const trimmed = rawUrl.trim();
    const normalized = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;
    const url = new URL(normalized);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (isBlockedHostname(url.hostname)) return null;
    return url;
  } catch {
    return null;
  }
}

function cleanHeadline(raw: string, siteName?: string): string {
  let title = raw.replace(/\s+/g, " ").trim();
  if (siteName) {
    const escaped = siteName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    title = title.replace(new RegExp(`\\s*[|\\-–—•:]\\s*${escaped}$`, "i"), "");
  }
  // Strip common trailing portal suffixes like " | প্রথম আলো", " - BBC News বাংলা"
  title = title.replace(/\s*[|–—]\s*[^|–—]{2,40}$/, (match) => {
    // Only strip if the main part stays substantial
    return title.length - match.length >= 18 ? "" : match;
  });
  return title.trim();
}

function resolveUrl(candidate: string | undefined, baseUrl: string): string {
  if (!candidate) return "";
  const cleaned = candidate.trim();
  if (!cleaned || cleaned.startsWith("data:")) return "";
  try {
    return new URL(cleaned, baseUrl).toString();
  } catch {
    return "";
  }
}

interface JsonLdNews {
  headline?: string;
  image?: string | string[] | { url?: string } | Array<{ url?: string }>;
  datePublished?: string;
  articleSection?: string;
  publisher?: { name?: string; logoUrl?: string };
}

function extractJsonLd($: cheerio.CheerioAPI): JsonLdNews {
  const result: JsonLdNews = {};
  $('script[type="application/ld+json"]').each((_, el) => {
    try {
      const raw = $(el).contents().text();
      if (!raw) return;
      const parsed = JSON.parse(raw);
      const items = Array.isArray(parsed)
        ? parsed
        : Array.isArray(parsed?.["@graph"])
          ? parsed["@graph"]
          : [parsed];
      for (const item of items) {
        if (!item || typeof item !== "object") continue;
        const type = String(item["@type"] ?? "");
        if (
          /NewsArticle|Article|ReportageNewsArticle|WebPage/i.test(type) ||
          item.headline
        ) {
          if (!result.headline && typeof item.headline === "string") {
            result.headline = item.headline;
          }
          if (!result.image && item.image) {
            result.image = item.image;
          }
          if (!result.datePublished && typeof item.datePublished === "string") {
            result.datePublished = item.datePublished;
          }
          if (
            !result.articleSection &&
            typeof item.articleSection === "string"
          ) {
            result.articleSection = item.articleSection;
          }
          if (!result.publisher && item.publisher?.name) {
            const pLogo =
              typeof item.publisher.logo === "string"
                ? item.publisher.logo
                : typeof item.publisher.logo?.url === "string"
                  ? item.publisher.logo.url
                  : "";
            result.publisher = {
              name: String(item.publisher.name),
              logoUrl: pLogo,
            };
          }
        }
      }
    } catch {
      // ignore malformed JSON-LD blocks
    }
  });
  return result;
}

function pickJsonLdImage(img: JsonLdNews["image"]): string {
  if (!img) return "";
  if (typeof img === "string") return img;
  if (Array.isArray(img)) {
    const first = img[0];
    if (typeof first === "string") return first;
    if (first && typeof first === "object" && "url" in first && first.url) {
      return String(first.url);
    }
    return "";
  }
  if (typeof img === "object" && "url" in img && img.url) {
    return String(img.url);
  }
  return "";
}

async function handleFetchNews(rawUrl: string) {
  const targetUrl = validatePublicUrl(rawUrl);
  if (!targetUrl) {
    return NextResponse.json(
      { error: "সঠিক একটি নিউজ ওয়েবসাইটের লিংক দিন।" },
      { status: 400 },
    );
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 14000);

  try {
    const res = await fetch(targetUrl.toString(), {
      signal: controller.signal,
      redirect: "follow",
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
        "Accept-Language": "bn-BD,bn;q=0.95,en-US;q=0.8,en;q=0.7",
        "Cache-Control": "no-cache",
      },
    });

    if (!res.ok) {
      return NextResponse.json(
        {
          error: `নিউজ পেজটি লোড করা যায়নি (HTTP ${res.status})। অন্য লিংক চেষ্টা করুন অথবা ম্যানুয়ালি লিখুন।`,
        },
        { status: 502 },
      );
    }

    const html = await res.text();
    const finalUrl = res.url || targetUrl.toString();
    const finalParsed = new URL(finalUrl);
    const domain = finalParsed.hostname.replace(/^www\./i, "");

    const $ = cheerio.load(html);
    const jsonLd = extractJsonLd($);

    const siteName =
      $('meta[property="og:site_name"]').attr("content")?.trim() ||
      jsonLd.publisher?.name ||
      domain;

    const rawTitle =
      $('meta[property="og:title"]').attr("content") ||
      $('meta[name="twitter:title"]').attr("content") ||
      jsonLd.headline ||
      $("h1").first().text() ||
      $("title").first().text() ||
      "";

    const title = cleanHeadline(rawTitle, siteName);

    const rawImage =
      $('meta[property="og:image:secure_url"]').attr("content") ||
      $('meta[property="og:image"]').attr("content") ||
      $('meta[name="og:image"]').attr("content") ||
      $('meta[name="twitter:image"]').attr("content") ||
      $('meta[name="twitter:image:src"]').attr("content") ||
      pickJsonLdImage(jsonLd.image) ||
      $('link[rel="image_src"]').attr("href") ||
      $("article img").first().attr("src") ||
      "";

    const imageUrl = resolveUrl(rawImage, finalUrl);

    const rawLogo =
      $('meta[property="og:logo"]').attr("content") ||
      jsonLd.publisher?.logoUrl ||
      $('link[rel="apple-touch-icon"]').attr("href") ||
      $('link[rel="apple-touch-icon-precomposed"]').attr("href") ||
      $('link[rel="icon"]').attr("href") ||
      "";
    const logoUrl = resolveUrl(rawLogo, finalUrl);

    const publishedTime =
      $('meta[property="article:published_time"]').attr("content") ||
      $('meta[name="publish-date"]').attr("content") ||
      $('meta[name="pubdate"]').attr("content") ||
      jsonLd.datePublished ||
      $("time").first().attr("datetime") ||
      "";

    const section =
      $('meta[property="article:section"]').attr("content")?.trim() ||
      jsonLd.articleSection ||
      "";

    if (!title && !imageUrl) {
      return NextResponse.json(
        {
          error:
            "এই লিংক থেকে শিরোনাম বা ছবি পাওয়া যায়নি। পেজটি বট-প্রোটেক্টেড হতে পারে।",
        },
        { status: 422 },
      );
    }

    return NextResponse.json({
      url: finalUrl,
      title,
      imageUrl,
      proxiedImageUrl: imageUrl
        ? `/api/image-proxy?url=${encodeURIComponent(imageUrl)}&ref=${encodeURIComponent(finalUrl)}`
        : "",
      logoUrl,
      proxiedLogoUrl: logoUrl
        ? `/api/image-proxy?url=${encodeURIComponent(logoUrl)}&ref=${encodeURIComponent(finalUrl)}`
        : "",
      siteName,
      domain,
      publishedTime,
      section,
    });
  } catch (err) {
    const message =
      err instanceof Error && err.name === "AbortError"
        ? "লিংক থেকে ডেটা আনতে বেশি সময় লাগছে (Timeout)।"
        : "নিউজ লিংকটি পড়া যায়নি। অনুগ্রহ করে লিংকটি যাচাই করুন।";
    return NextResponse.json({ error: message }, { status: 500 });
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    return handleFetchNews(String(body?.url ?? ""));
  } catch {
    return NextResponse.json({ error: "অবৈধ অনুরোধ।" }, { status: 400 });
  }
}

export async function GET(req: NextRequest) {
  const url = req.nextUrl.searchParams.get("url") ?? "";
  return handleFetchNews(url);
}
