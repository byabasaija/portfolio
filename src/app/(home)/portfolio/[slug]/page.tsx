import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import config from "@/config";
import Article from "@/components/site/article";
import { getPortfolioPosts } from "@/lib/db/v1/portfolio";
import { yearRange } from "@/lib/dates";

type tParams = Promise<{ slug: string }>;

/** Build every project at deploy time; unknown slugs are a 404. */
export async function generateStaticParams() {
  const posts = await getPortfolioPosts();
  return posts.map((post) => ({ slug: post.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: tParams;
}): Promise<Metadata | undefined> {
  const { slug } = await params;
  let posts = await getPortfolioPosts();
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
      url: `https://byabasaija.vercel.app/portfolio/${post.slug}`,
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

export default async function Portfolio(props: { params: tParams }) {
  const { slug } = await props.params;
  const posts = await getPortfolioPosts();
  const post = posts.find((post) => post.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <Article
      back={{ href: "/portfolio", label: "All work" }}
      title={post.metadata.title}
      content={post.content}
      meta={
        <p>
          {[...post.tags, yearRange(post.metadata)].filter(Boolean).join(" · ")}
        </p>
      }
    />
  );
}
