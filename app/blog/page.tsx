import BlogSection from "@/app/components/BlogSection";
import type { Metadata } from "next";

const BASE_URL = "https://kehinde-portfolio.vercel.app";

export const metadata: Metadata = {
  title: "Blog & Insights",
  description:
    "Read articles, tutorials, and insights by Kehinde Adelere on full-stack development, mobile apps, AI, and building modern digital products.",
  alternates: {
    canonical: `${BASE_URL}/blog`,
  },
  openGraph: {
    type: "website",
    url: `${BASE_URL}/blog`,
    title: "Blog & Insights | Kehinde Adelere",
    description:
      "Read articles, tutorials, and insights by Kehinde Adelere on full-stack development, mobile apps, AI, and building modern digital products.",
    images: [
      {
        url: `${BASE_URL}/portfolio.png`,
        width: 1200,
        height: 630,
        alt: "Kehinde Adelere Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog & Insights | Kehinde Adelere",
    description:
      "Read articles, tutorials, and insights by Kehinde Adelere on full-stack development, mobile apps, AI, and building modern digital products.",
    images: [`${BASE_URL}/portfolio.png`],
  },
};

export default function BlogPage() {
  return <BlogSection />;
}
