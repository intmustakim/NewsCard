import { formatBanglaDate } from "@/lib/utils";

export interface FetchedNewsData {
  url: string;
  title: string;
  imageUrl: string;
  proxiedImageUrl: string;
  imageDataUrl: string;
  logoDataUrl: string;
  siteName: string;
  domain: string;
  publishedDateBn: string;
  section: string;
}

export async function imageUrlToDataUrl(url: string): Promise<string> {
  if (!url) return "";
  if (url.startsWith("data:")) return url;
  try {
    const res = await fetch(url);
    if (!res.ok) return "";
    const contentType = res.headers.get("content-type") ?? "";
    if (!contentType.toLowerCase().startsWith("image/")) return "";
    const blob = await res.blob();
    return await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () =>
        resolve(typeof reader.result === "string" ? reader.result : "");
      reader.onerror = () => resolve("");
      reader.readAsDataURL(blob);
    });
  } catch {
    return "";
  }
}

export async function fetchNewsFromUrl(
  rawUrl: string,
): Promise<FetchedNewsData> {
  const endpoint = "/api/fetch-news";
  let res: Response | null = null;
  let lastErr: unknown = null;

  // Retry once on transient network / connection drop
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: rawUrl }),
      });
      break;
    } catch (err) {
      lastErr = err;
      if (attempt === 0) {
        await new Promise((r) => setTimeout(r, 350));
      }
    }
  }

  if (!res) {
    const msg =
      lastErr instanceof Error && lastErr.message !== "Failed to fetch"
        ? lastErr.message
        : "সার্ভার বা নেটওয়ার্ক সংযোগ পাওয়া যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।";
    throw new Error(msg);
  }

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error || "নিউজের তথ্য আনা যায়নি।");
  }

  const [proxiedImg, proxiedLogo] = await Promise.all([
    data.proxiedImageUrl
      ? imageUrlToDataUrl(data.proxiedImageUrl)
      : Promise.resolve(""),
    data.proxiedLogoUrl
      ? imageUrlToDataUrl(data.proxiedLogoUrl)
      : Promise.resolve(""),
  ]);

  // Avoid passing broken proxy URLs to <img>
  const safeImageDataUrl = proxiedImg || "";

  return {
    url: data.url || rawUrl,
    title: data.title || "",
    imageUrl: data.imageUrl || "",
    proxiedImageUrl: data.proxiedImageUrl || "",
    imageDataUrl: safeImageDataUrl,
    logoDataUrl: proxiedLogo.startsWith("data:") ? proxiedLogo : "",
    siteName: data.siteName || data.domain || "",
    domain: data.domain || "",
    publishedDateBn: data.publishedTime
      ? formatBanglaDate(data.publishedTime)
      : formatBanglaDate(),
    section: data.section || "",
  };
}
