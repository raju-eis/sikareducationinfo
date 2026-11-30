import type { Metadata } from "next";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sikareducationinfo.com";
export const SITE_NAME = "SikarEducationInfo.com";
export const SITE_EMAIL = "info@sikareducationinfo.com";
export const DEFAULT_OG_IMAGE = "/opengraph-image";

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).toString();

type PageMeta = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  image?: { url: string; alt: string };
  absoluteTitle?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
};

// Builds per-page metadata; nested openGraph/twitter are replaced (not merged) by Next, so each page sets them fully.
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  image,
  absoluteTitle = false,
  publishedTime,
  modifiedTime,
}: PageMeta): Metadata {
  const images = image
    ? [{ url: image.url, alt: image.alt }]
    : [{ url: DEFAULT_OG_IMAGE, alt: `${SITE_NAME} - education guides for Sikar`, width: 1200, height: 630 }];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_IN",
      type,
      images,
      ...(type === "article" ? { publishedTime, modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [images[0].url],
    },
  };
}

export const organization = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: absoluteUrl("/icon.svg"),
  email: SITE_EMAIL,
};
