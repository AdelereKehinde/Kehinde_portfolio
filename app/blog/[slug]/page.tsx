import { getPost } from "@/app/lib/blog-actions";
import BlogPostContent from "@/app/components/BlogPostContent";
import type { Metadata } from "next";

const BASE_URL = "https://kehinde-portfolio.vercel.app";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return {
      title: "Blog Post Not Found",
      description: "The requested blog post could not be found.",
      robots: { index: false, follow: false },
    };
  }

  const ogTitle = `${post.title} | Kehinde Adelere`;
  const ogDescription = post.content
    .replace(/<[^>]*>/g, "")
    .slice(0, 160)
    .trim();
  const ogImage = post.cover_image || `${BASE_URL}/portfolio.png`;
  const postUrl = `${BASE_URL}/blog/${slug}`;

  return {
    title: post.title,
    description: ogDescription,
    alternates: {
      canonical: postUrl,
    },
    openGraph: {
      type: "article",
      locale: "en_US",
      siteName: "Kehinde Adelere | Full Stack Developer",
      url: postUrl,
      title: ogTitle,
      description: ogDescription,
      publishedTime: post.created_at,
      authors: [post.author],
      tags: post.tags,
      images: [
        {
          url: ogImage,
          width: post.cover_image ? 1200 : 1200,
          height: post.cover_image ? 630 : 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@AdelereK67083",
      creator: "@AdelereK67083",
      title: ogTitle,
      description: ogDescription,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    keywords: [...post.tags, "Kehinde Adelere", "blog", "full stack developer"],
    category: "technology",
    other: {
      "article:published_time": post.created_at,
      "article:author": post.author,
      "article:section": post.tags[0] || "Technology",
      "article:tag": post.tags.join(","),
      "profile:first_name": "Kehinde",
      "profile:last_name": "Adelere",
      "profile:username": "AdelereKehinde",
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  return <BlogPostContent slug={slug} />;
}
