import { Suspense } from "react";
import Loading from "@/components/loading";
import PageHeader from "@/components/page-header";
import FilterList from "@/components/filter/filter-list";
import Pagination from "@/components/pagination";
import PostList from "@/components/site/post-list";
import { POSTS_PER_PAGE } from "@/lib/constants";
import { getBlogPosts } from "@/lib/db/v1/post";
import config from "@/config";

const { title } = config;

export const metadata = {
  title: `Writing | ${title}`,
  description: "Notes on backend systems, system design and machine learning.",
};

type BlogQueryParams = Promise<{ tag?: string; page?: string }>;

async function BlogPosts({ searchParams }: { searchParams: BlogQueryParams }) {
  const { tag = "All", page = "1" } = await searchParams;
  const allPosts = await getBlogPosts();
  const categories = [
    "All",
    ...Array.from(new Set(allPosts.map((post) => post.metadata.category ?? ""))),
  ];
  const currentPage = parseInt(page, 10);

  const filtered =
    tag === "All"
      ? allPosts
      : allPosts.filter((post) => post.metadata.category === tag);

  const totalPages = Math.ceil(filtered.length / POSTS_PER_PAGE);

  return (
    <>
      <FilterList path="post" selectedTag={tag} blogTags={categories} />
      <PostList
        posts={filtered.slice(
          (currentPage - 1) * POSTS_PER_PAGE,
          currentPage * POSTS_PER_PAGE,
        )}
      />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        selectedTag={tag}
        basePath="/post"
      />
    </>
  );
}

export default function Post({
  searchParams,
}: {
  searchParams: BlogQueryParams;
}) {
  return (
    <div className="shell pb-20">
      <PageHeader header="Writing" />
      <Suspense fallback={<Loading />}>
        <BlogPosts searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
