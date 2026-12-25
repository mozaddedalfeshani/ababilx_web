import { PRODUCTS } from "@/content/products";
import { SITE_COPY } from "@/content/site-copy";
import { OG_SIZE, readOgPicture, renderOgCard } from "@/lib/og-image";
import { DEFAULT_TITLE, SITE_NAME } from "@/lib/seo";

export const alt = DEFAULT_TITLE;
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return renderOgCard({
    name: SITE_NAME,
    headline: SITE_COPY.en.homeTitle,
    background: "#ffffff",
    pictures: await Promise.all(PRODUCTS.map(({ slug }) => readOgPicture(`${slug}-bird`))),
  });
}
