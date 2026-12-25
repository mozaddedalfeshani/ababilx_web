import { PRODUCTS } from "@/content/products";
import {
  absoluteUrl,
  CONTACT_EMAIL,
  DEFAULT_DESCRIPTION,
  FOUNDER_NAME,
  GITHUB_ORG_URL,
  PLAY_STORE_URL,
  SITE_NAME,
  SITE_URL,
} from "./seo";

/** JSON-LD for the company and its site. Every page carries both. */
export function generateOrganizationSchema() {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/icon-512.png"),
      width: 512,
      height: 512,
    },
    description: DEFAULT_DESCRIPTION,
    founder: { "@type": "Person", name: FOUNDER_NAME },
    brand: PRODUCTS.map(({ name, slug }) => ({
      "@type": "Brand",
      name,
      url: absoluteUrl(`/${slug}`),
    })),
    sameAs: [GITHUB_ORG_URL, PLAY_STORE_URL],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: CONTACT_EMAIL,
      availableLanguage: ["English", "Bengali"],
    },
  };
}

export function generateWebSiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: ["en", "bn"],
  };
}
