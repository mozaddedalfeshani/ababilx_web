import BlogListPage from "@/components/blog/list-page";
import { blogMetadata } from "@/lib/site-routes";

export const metadata = blogMetadata("en");

export default function Page() {
  return <BlogListPage locale="en" />;
}
