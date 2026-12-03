import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { longDate } from "@/lib/dates";
import { notFound } from "next/navigation";
import config from "@/config";
import Article from "@/components/site/article";
import { getBlogPosts } from "@/lib/db/v1/post";
import { LuFacebook, LuTwitter } from "react-icons/lu";

type tParams = Promise<{ slug: string }>;

/** Build every post at deploy time; unknown slugs are a 404. */
export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: tParams;
}): Promise<Metadata | undefined> {
  const { slug } = await params;
  let posts = await getBlogPosts();
  let post = posts.find((post) => post.slug === slug);
  if (!post) {
    return;
  }

  let {
    title,
    publishedAt: publishedTime,
    summary: description,
    banner,
  } = post.metadata;
  let ogImage = banner
    ? `https://byabasaija.vercel.app${banner}`
    : `https://byabasaija.vercel.app/og?title=${title}`;

  return {
    title,
    description,
    openGraph: {
      title,
      siteName: config.title,
      description,
      type: "article",
      publishedTime,
      url: `https://byabasaija.vercel.app/post/${post.slug}`,
      locale: "en_US",
      images: [
        {
          url: ogImage,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function Post(props: { params: tParams }) {
  const { slug } = await props.params;
  const posts = await getBlogPosts();
  const post = posts.find((post) => post.slug === slug);

  if (!post) {
    notFound();
  }

  const shareUrl = `https://byabasaija.vercel.app/post/${post.slug}`;
  const shareText = `Check out this post:`;

  return (
    <Article
      back={{ href: "/post", label: "All writing" }}
      title={post.metadata.title}
      content={post.content}
      meta={
        <>
          <p>
            {longDate(post.metadata.publishedAt)} · {post.metadata.category}
          </p>
          <div className="flex items-center gap-3">
            <Link
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-accent"
              aria-label="Share on Facebook"
            >
              <LuFacebook className="size-5" />
            </Link>
            <Link
              href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-accent"
              aria-label="Share on X"
            >
              <LuTwitter className="size-5" />
            </Link>
          </div>
        </>
      }
    />
  );
}
