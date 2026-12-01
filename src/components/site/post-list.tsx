import { ProgressBarLink } from "@/components/progress-bar";
import type { getBlogPosts } from "@/lib/db/v1/post";
import { longDate } from "@/lib/dates";

type BlogPost = Awaited<ReturnType<typeof getBlogPosts>>[number];

export default function PostList({ posts }: { posts: BlogPost[] }) {
  return (
    <ul className="border-t-[1.5px] border-ink">
      {posts.map((post, i) => (
        <li
          key={post.slug}
          className="reveal border-b border-line"
          style={{ "--d": `${Math.min(i, 5) * 80}ms` } as React.CSSProperties}
        >
          <ProgressBarLink
            href={`/post/${post.slug}`}
            className="post-row group grid gap-x-[var(--gutter)] gap-y-3 py-7 md:grid-cols-[minmax(160px,260px)_1fr_auto] md:items-baseline"
          >
            <span className="font-mono text-[15px] leading-6 text-muted">
              <time dateTime={post.metadata.publishedAt} className="block">
                {longDate(post.metadata.publishedAt)}
              </time>
              {post.metadata.category}
            </span>
            <span className="min-w-0">
              <span className="block text-[clamp(24px,2.5vw,40px)] font-bold uppercase leading-[.95] tracking-[-.035em] transition-transform duration-500 [transition-timing-function:var(--ease)] group-hover:translate-x-2">
                {post.metadata.title}
              </span>
              <span className="mt-3 line-clamp-2 block max-w-[68ch] text-base text-muted">
                {post.metadata.summary}
              </span>
            </span>
            <span
              aria-hidden="true"
              className="hidden text-2xl transition-transform duration-500 [transition-timing-function:var(--ease)] group-hover:translate-x-1.5 md:block"
            >
              &rarr;
            </span>
          </ProgressBarLink>
        </li>
      ))}
    </ul>
  );
}
