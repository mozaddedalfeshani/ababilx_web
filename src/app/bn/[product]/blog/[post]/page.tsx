import PostPage from "@/components/blog/post-page";
import { loadPost, postMetadata, postStaticParams, type PostParams } from "@/lib/site-routes";

export const dynamicParams = false;
export const generateStaticParams = postStaticParams;
export const generateMetadata = (input: PostParams) => postMetadata(input, "bn");

export default async function Page(input: PostParams) {
  return <PostPage {...await loadPost(input, "bn")} locale="bn" />;
}
