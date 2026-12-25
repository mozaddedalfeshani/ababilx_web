import ProductPage from "@/components/product";
import { loadProduct, productMetadata, productStaticParams, type ProductParams } from "@/lib/site-routes";

export const dynamicParams = false;
export const generateStaticParams = productStaticParams;
export const generateMetadata = (input: ProductParams) => productMetadata(input, "bn");

export default async function Page(input: ProductParams) {
  return <ProductPage product={await loadProduct(input)} locale="bn" />;
}
