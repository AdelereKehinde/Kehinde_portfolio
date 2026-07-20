"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Heart, MessageCircle, Send, Share2, X } from "lucide-react";
import { getPosts, toggleLike, checkLike, addComment, getPost } from "@/app/lib/blog-actions";
import type { BlogPost, BlogComment } from "@/app/lib/blog-data";

function getSessionId() {
  if (typeof window === "undefined") return "";
  let sid = window.localStorage.getItem("portfolio_session_id");
  if (!sid) {
    sid = "sid-" + Date.now() + "-" + Math.random().toString(36).slice(2, 10);
    window.localStorage.setItem("portfolio_session_id", sid);
  }
  return sid;
}

export default function BlogSection() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [likedMap, setLikedMap] = useState<Record<number, boolean>>({});
  const [commentPost, setCommentPost] = useState<BlogPost | null>(null);
  const [commentAuthor, setCommentAuthor] = useState("");
  const [commentText, setCommentText] = useState("");
  const [commentLoading, setCommentLoading] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);
  const sessionId = useMemo(() => getSessionId(), []);

  const handleShare = async (title: string, slug: string) => {
    const url = window.location.origin + "/blog/" + slug;
    if (typeof navigator !== "undefined" && navigator.share) {
      try { await navigator.share({ title, url }); } catch {}
    } else {
      try {
        await navigator.clipboard.writeText(url);
        setShareFeedback("Link copied!");
        setTimeout(() => setShareFeedback(null), 2000);
      } catch {
        setShareFeedback("Failed to copy link");
        setTimeout(() => setShareFeedback(null), 2000);
      }
    }
  };

  useEffect(() => {
    getPosts()
      .then((data) => {
        const p = data as BlogPost[];
        setPosts(p);
        p.forEach((post) => {
          checkLike(post.id, sessionId).then((liked) => {
            setLikedMap((prev) => ({ ...prev, [post.id]: liked }));
          });
        });
      })
      .catch(() => {});
  }, [sessionId]);

  const handleLike = async (post: BlogPost) => {
    try {
      const result = await toggleLike(post.id, sessionId);
      setLikedMap((prev) => ({ ...prev, [post.id]: result.liked }));
      setPosts((prev) =>
        prev.map((p) =>
          p.id === post.id ? { ...p, likes: p.likes + (result.liked ? 1 : -1) } : p,
        ),
      );
    } catch {}
  };

  const openComments = async (post: BlogPost) => {
    try {
      const full = await getPost(post.slug);
      if (full) setCommentPost(full as BlogPost);
    } catch {}
  };

  const submitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentPost || !commentAuthor.trim() || !commentText.trim()) return;
    setCommentLoading(true);
    const newC = await addComment(commentPost.id, commentAuthor.trim(), commentText.trim());
    if (!newC) { setCommentLoading(false); return; }
    setCommentPost({ ...commentPost, comments: [...(commentPost.comments || []), newC as BlogComment] });
    setPosts((prev) =>
      prev.map((p) =>
        p.id === commentPost.id
          ? { ...p, comments: [...(p.comments || []), newC as BlogComment], comment_count: ((p as Record<string, unknown>).comment_count as number || 0) + 1 }
          : p,
      ),
    );
    setCommentAuthor("");
    setCommentText("");
    setCommentLoading(false);
  };

  return (
    <section id="blog" aria-labelledby="blog-heading" className="section-padding px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 text-center">
          <span className="inline-block rounded-full glass px-4 py-1.5 text-xs text-blue-400">Blog & Insights</span>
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
          <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {posts.map((post) => (
              <article key={post.id} className="glass-card overflow-hidden rounded-[20px] border border-white/10 flex flex-col">
                {post.cover_image && (
                  <div className="aspect-[16/10] w-full overflow-hidden bg-slate-950/40">
                    <img src={post.cover_image} alt={post.title} className="h-full w-full object-cover" />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-4">
                  <div className="mb-2 flex flex-wrap gap-1.5">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="rounded-full border border-blue-400/20 bg-blue-500/10 px-2 py-0.5 text-[10px] text-blue-400">#{tag}</span>
                    ))}
                  </div>
                  <h3 className="text-sm font-semibold text-foreground/90 leading-snug line-clamp-2">{post.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-foreground/60 line-clamp-3">
                    {post.content.replace(/<[^>]*>/g, "").slice(0, 120).trim()}
                    {(post.content.replace(/<[^>]*>/g, "").length > 120 ? "…" : "")}
                  </p>
                  <div className="mt-auto pt-3 flex items-center justify-between gap-2 text-xs text-foreground/45">
                    <span>{new Date(post.created_at).toLocaleDateString()}</span>
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleLike(post)} className={`flex items-center gap-1 transition-colors ${likedMap[post.id] ? "text-red-400" : "hover:text-red-400"}`}>
                        <Heart size={13} className={likedMap[post.id] ? "fill-red-400" : ""} />
                        <span>{post.likes}</span>
                      </button>
                      <button onClick={() => openComments(post)} className="flex items-center gap-1 hover:text-blue-400 transition-colors">
                        <MessageCircle size={13} />
                        <span>{(post as BlogPost & { comment_count?: number }).comment_count ?? post.comments?.length ?? 0}</span>
                      </button>
                      <div className="relative">
                        <button onClick={() => handleShare(post.title, post.slug)} className="flex items-center gap-1 hover:text-blue-400 transition-colors">
                          <Share2 size={12} />
                        </button>
                        {shareFeedback && (
                          <span className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-[10px] text-white shadow-lg">
                            {shareFeedback}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <Link href={`/blog/${post.slug}`} className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-blue-400">
                    Read full post <ArrowRight size={12} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {commentPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={() => setCommentPost(null)}>
          <div className="relative w-full max-w-lg max-h-[80vh] overflow-y-auto rounded-[28px] border border-white/10 glass-card p-6" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-semibold">Comments</h2>
              <button onClick={() => setCommentPost(null)} className="rounded-full border border-white/10 p-1.5 text-foreground/60 hover:text-foreground">
                <X size={16} />
              </button>
            </div>
            <p className="mb-4 text-xs text-foreground/60 line-clamp-1">{commentPost.title}</p>
            <div className="space-y-3">
              {(!commentPost.comments || commentPost.comments.length === 0) ? (
                <p className="text-xs text-foreground/50">No comments yet.</p>
              ) : commentPost.comments.map((c) => (
                <div key={c.id} className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-medium">{c.author}</p>
                    <p className="text-[10px] text-foreground/45">{new Date(c.created_at).toLocaleDateString()}</p>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-foreground/65">{c.text}</p>
                </div>
              ))}
            </div>
            <form onSubmit={submitComment} className="mt-5 space-y-3 border-t border-white/10 pt-5">
              <input value={commentAuthor} onChange={(e) => setCommentAuthor(e.target.value)} placeholder="Your name" className="w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-2.5 text-xs outline-none" />
              <textarea value={commentText} onChange={(e) => setCommentText(e.target.value)} rows={2} placeholder="Write a comment…" className="w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-2.5 text-xs outline-none" />
              <button type="submit" disabled={commentLoading} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-4 py-2 text-xs font-medium text-white disabled:opacity-60">
                <Send size={12} /> {commentLoading ? "Posting…" : "Post"}
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
