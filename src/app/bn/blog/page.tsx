import BlogListPage from "@/components/blog/list-page";
import { blogMetadata } from "@/lib/site-routes";

export const metadata = blogMetadata("bn");

export default function Page() {
  return <BlogListPage locale="bn" />;
}
