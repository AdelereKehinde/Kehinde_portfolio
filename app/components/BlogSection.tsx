"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { getPosts } from "@/app/lib/blog-actions";
import type { BlogPost } from "@/app/lib/blog-data";

export default function BlogSection() {
  const [posts, setPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    getPosts().then(setPosts);
  }, []);

  return (
    <section id="blog" aria-labelledby="blog-heading" className="section-padding px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 text-center">
          <span className="inline-block rounded-full glass px-4 py-1.5 text-xs text-blue-400">
            Blog & Insights
          </span>
          <h2 id="blog-heading" className="mt-4 text-3xl font-bold sm:text-4xl">
            Read my latest <span className="gradient-text">stories</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-foreground/60 sm:text-base">
            Thoughts on building modern products, tutorials, and lessons learned.
          </p>
        </div>

        {posts.length === 0 ? (
          <p className="text-center text-sm text-foreground/50">No posts yet. Check back soon!</p>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            {posts.map((post) => (
              <article key={post.id} className="glass-card overflow-hidden rounded-[24px] border border-white/10">
                {post.cover_image && (
                  <div className="aspect-[16/9] w-full overflow-hidden bg-slate-950/40">
                    <img src={post.cover_image} alt={post.title} className="h-full w-full object-cover" />
                  </div>
                )}
                <div className="p-6">
                  <div className="mb-3 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-blue-400/20 bg-blue-500/10 px-2.5 py-1 text-[11px] text-blue-400">
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-xl font-semibold text-foreground/90">{post.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-foreground/60">
                    {post.content.replace(/<[^>]*>/g, "").slice(0, 200).trim()}
                    {(post.content.replace(/<[^>]*>/g, "").length > 200 ? "…" : "")}
                  </p>
                  <div className="mt-4 text-xs text-foreground/45">
                    {post.author} · {new Date(post.created_at).toLocaleDateString()}
                  </div>
                  <Link href={`/blog/${post.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-blue-400">
                    Read full post <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
