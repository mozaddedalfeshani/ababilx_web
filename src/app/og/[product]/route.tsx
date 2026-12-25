import { readOgPicture, renderOgCard } from "@/lib/og-image";
import { loadProduct, productStaticParams, type ProductParams } from "@/lib/site-routes";
import type { ProductSlug } from "@/content/products";

export const dynamicParams = false;
export const generateStaticParams = productStaticParams;

/** Same colours as --tint in components/site/theme.css. */
const BACKGROUNDS: Record<ProductSlug, string> = {
  talk: "#cfe2ff",
  "folio-note": "#ffdcc8",
  wallet: "#ffe79a",
  guard: "#bdeedb",
  workspace: "#e3d5f8",
  paper: "#d2ecc6",
};

export async function GET(_request: Request, input: ProductParams) {
  const product = await loadProduct(input);
  return renderOgCard({
    name: product.name,
    headline: product.text.en.headline,
    background: BACKGROUNDS[product.slug],
    pictures: [await readOgPicture(`${product.slug}-bird`)],
  });
}
