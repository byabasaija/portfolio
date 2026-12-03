import PageHeader from "@/components/page-header";
import PostList from "@/components/site/post-list";
import { getBlogPosts } from "@/lib/db/v1/post";
import config from "@/config";

const { title } = config;

export const metadata = {
  title: `Writing | ${title}`,
  description: "Notes on backend systems, system design and machine learning.",
};

export default async function Post() {
  const posts = await getBlogPosts();

  return (
    <div className="shell pb-[clamp(72px,9vw,140px)]">
      <PageHeader header="Writing" />
      <PostList posts={posts} />
    </div>
  );
}
