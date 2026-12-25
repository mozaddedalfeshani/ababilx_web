import type { Metadata } from "next";

const DEFAULT_SITE_URL = "https://www.ababilx.com";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? DEFAULT_SITE_URL;

export const SITE_NAME = "AbabilX";

/** AbabilX is the company; its apps are listed in src/content/products. */
export const FOLIO_NOTE_NAME = "Folio Note";

export const DEFAULT_TITLE = `${SITE_NAME}: private apps for chat, notes, money and teams`;

export const DEFAULT_DESCRIPTION =
  "AbabilX makes six apps: AbabilX Talk for private chat, Folio Note for offline notes, Wallet for spending, Guard for app privacy, Workspace for teams and Paper for documents.";

export const FOUNDER_NAME = "Murad";

export const GITHUB_ORG_URL = "https://github.com/AbabilX";
export const FOLIO_NOTE_REPO_URL = "https://github.com/AbabilX/folio-note";
export const PAPER_URL = "https://paper.ababilx.com";
export const WORKSPACE_URL = "https://workspace.ababilx.com";
export const WEB_CHAT_URL = "https://chat.ababilx.com";
export const FOLIO_NOTE_URL = `${SITE_URL}/folio-note`;
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.ababilx.app";
export const CONTACT_EMAIL = "info@ababilx.com";

export const KEYWORDS = [
  "AbabilX",
  "AbabilX Talk",
  "AbabilX Chat",
  "Folio Note",
  "AbabilX Wallet",
  "AbabilX Guard",
  "AbabilX Workspace",
  "AbabilX Paper",
];

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? SITE_URL : `${SITE_URL}${normalized}`;
}

export type BreadcrumbItem = {
  name: string;
  item: string;
};

export function generateBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.item.startsWith("http") ? item.item : absoluteUrl(item.item),
    })),
  };
}

export function buildPageMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  path = "/",
  keywords = KEYWORDS,
  noIndex = false,
}: {
  title: string;
  description?: string;
  path?: string;
  keywords?: string[];
  noIndex?: boolean;
}): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = path === "/" ? DEFAULT_TITLE : `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/opengraph-image"],
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}
