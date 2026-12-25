import PostPage from "@/components/blog/post-page";
import { loadPost, postMetadata, postStaticParams, type PostParams } from "@/lib/site-routes";

export const dynamicParams = false;
export const generateStaticParams = postStaticParams;
export const generateMetadata = (input: PostParams) => postMetadata(input, "en");

export default async function Page(input: PostParams) {
  return <PostPage {...await loadPost(input, "en")} locale="en" />;
}
