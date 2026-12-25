import BlogListPage from "@/components/blog/list-page";
import { loadProduct, productBlogMetadata, productStaticParams, type ProductParams } from "@/lib/site-routes";

export const dynamicParams = false;
export const generateStaticParams = productStaticParams;
export const generateMetadata = (input: ProductParams) => productBlogMetadata(input, "en");

export default async function Page(input: ProductParams) {
  return <BlogListPage product={await loadProduct(input)} locale="en" />;
}
