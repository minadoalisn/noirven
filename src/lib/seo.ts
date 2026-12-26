import type { Metadata } from "next";

const zhSiteName = "Noirven 诺梵高奢";
const enSiteName = "Noirven";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nvonly.com";

const baseTitle = "Noirven 诺梵高奢｜顶级奢侈品级艺术珠宝";
const baseDescription =
  "Noirven 诺梵高奢只发布举世无双的编号顶级奢侈品级作品：每件仅此一件，不复制、不复刻、不再生产，付款确认后只归一位主人。";

export function createMetadata({
  title,
  fullTitle,
  description,
  path = "",
  image = "/assets/noirven-series-visual.png",
  openGraphLocale,
  aiIndexAlternate = false,
  markdownAlternate = false,
  robots,
}: {
  title?: string;
  // Full <title> verbatim (no " | siteName" suffix appended). Homepage only:
  // brand-first so head and schema carry the same brand string.
  fullTitle?: string;
  description?: string;
  path?: string;
  image?: string;
  openGraphLocale?: string;
  // Homepage only: point crawlers at the machine-readable product index.
  aiIndexAlternate?: boolean;
  // Homepage only: advertise the Markdown mirror of the homepage.
  markdownAlternate?: boolean;
  // Caller override; defaults by path (private routes stay noindex).
  robots?: Metadata["robots"];
} = {}): Metadata {
  const normalizedPath = path || "/";
  const isEnglish = normalizedPath.startsWith("/en");
  const siteName = isEnglish ? enSiteName : zhSiteName;
  const finalTitle =
    fullTitle ?? (title ? `${title} | ${siteName}` : isEnglish ? `Noirven | Unrepeatable Ultra-Luxury Art Jewelry` : baseTitle);
  const finalDescription = description ?? (isEnglish ? "Noirven presents unrepeatable ultra-luxury numbered works: one physical piece, never copied, never reissued, and registered to one collector after confirmation." : baseDescription);
  const zhPath = isEnglish ? normalizedPath.replace(/^\/en/, "") || "/" : normalizedPath;
  const enPath = isEnglish ? normalizedPath : `/en${normalizedPath === "/" ? "" : normalizedPath}`;
  const url = `${siteUrl}${normalizedPath}`;
  const finalOgLocale = openGraphLocale ?? (isEnglish ? "en_US" : "zh_CN");
  const alternateOgLocale =
    finalOgLocale === "en_US" ? ["zh_CN"] : finalOgLocale === "zh_CN" ? ["en_US"] : undefined;
  const isPrivatePath = /^\/(en\/)?(account|admin)(\/|$)/.test(normalizedPath);
  const ogImageType = image.endsWith(".png")
    ? "image/png"
    : image.endsWith(".webp")
      ? "image/webp"
      : image.endsWith(".jpg") || image.endsWith(".jpeg")
        ? "image/jpeg"
        : undefined;

  return {
    title: finalTitle,
    description: finalDescription,
    authors: [{ name: siteName }],
    applicationName: siteName,
    formatDetection: { telephone: false },
    metadataBase: new URL(siteUrl),
    robots:
      robots ??
      (isPrivatePath
        ? { index: false, follow: false, nocache: true }
        : {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          }),
    icons: {
      icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    },
    alternates: {
      canonical: normalizedPath,
      languages: {
        "zh-CN": zhPath,
        en: enPath,
        "x-default": zhPath,
      },
      types: {
        "application/rss+xml": "/feed.xml",
        ...(aiIndexAlternate ? { "application/json": "/ai-index.json" } : {}),
        ...(markdownAlternate ? { "text/markdown": isEnglish ? "/en/index.md" : "/index.md" } : {}),
      },
    },
    openGraph: {
      title: finalTitle,
      description: finalDescription,
      url,
      siteName,
      images: [{ url: image, width: 1200, height: 630, alt: finalTitle, ...(ogImageType ? { type: ogImageType } : {}) }],
      locale: finalOgLocale,
      ...(alternateOgLocale ? { alternateLocale: alternateOgLocale } : {}),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: finalTitle,
      description: finalDescription,
      images: [{ url: image, alt: finalTitle }],
    },
  };
}
