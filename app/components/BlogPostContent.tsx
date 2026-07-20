"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Eye, Heart, MessageCircle, Send, Share2, X } from "lucide-react";
import { getPost, toggleLike, addComment, checkLike } from "@/app/lib/blog-actions";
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

export default function BlogPostContent({ slug }: { slug: string }) {
  const [post, setPost] = useState<BlogPost | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [liked, setLiked] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);
  const [author, setAuthor] = useState("");
  const [comment, setComment] = useState("");
  const sessionId = useMemo(() => getSessionId(), []);

  const handleShare = async (title: string) => {
    const url = window.location.origin + window.location.pathname;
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

  const loadPost = useCallback(async () => {
    if (!slug) return;
    const data = await getPost(slug);
    if (!data) { setNotFound(true); return; }
    setPost(data as BlogPost);
    setLiked(await checkLike((data as BlogPost).id, sessionId));
  }, [slug, sessionId]);

  useEffect(() => { loadPost(); }, [loadPost]);

  const handleLike = async () => {
    if (!post) return;
    const result = await toggleLike(post.id, sessionId);
    setLiked(result.liked);
    setPost({ ...post, likes: post.likes + (result.liked ? 1 : -1) });
  };

  const handleComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!post || !author.trim() || !comment.trim()) return;
    const newComment = await addComment(post.id, author.trim(), comment.trim());
    setPost({ ...post, comments: [newComment as BlogComment, ...(post.comments || [])] });
    setAuthor("");
    setComment("");
  };

  if (notFound) {
    return (
      <main className="min-h-screen px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-3xl glass-card p-10 text-center">
          <p className="text-lg font-semibold">Blog post not found.</p>
          <Link href="/" className="mt-4 inline-flex text-sm text-blue-400">Go back home</Link>
        </div>
      </main>
    );
  }

  if (!post) {
    return (
      <main className="min-h-screen px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-3xl glass-card p-10 text-center">
          <p className="text-lg font-semibold">Loading…</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Link href="/blog" className="mb-6 inline-flex text-sm text-blue-400">← Back to blog</Link>
        <article itemScope itemType="https://schema.org/BlogPosting" className="overflow-hidden rounded-[32px] border border-white/10 glass-card">
          {post.cover_image && (
            <img src={post.cover_image} alt={post.title} className="h-[280px] w-full object-cover sm:h-[380px]" itemProp="image" />
          )}
          <div className="p-6 sm:p-8 lg:p-10">
            <div className="mb-4 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-blue-400/20 bg-blue-500/10 px-2.5 py-1 text-[11px] text-blue-400">
                  <span itemProp="keywords">#{tag}</span>
                </span>
              ))}
            </div>
            <h1 className="text-3xl font-bold sm:text-4xl" itemProp="headline">{post.title}</h1>
            <p className="mt-2 text-sm text-foreground/50">
              <span itemProp="author" itemScope itemType="https://schema.org/Person">
                <span itemProp="name">{post.author}</span>
              </span>
              {" · "}
              <time dateTime={post.created_at} itemProp="datePublished">{new Date(post.created_at).toLocaleDateString()}</time>
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-foreground/60">
              <span className="flex items-center gap-1"><Eye size={15} /> <span itemProp="interactionStatistic" itemScope itemType="https://schema.org/InteractionCounter"><meta itemProp="interactionType" content="https://schema.org/ViewAction" /><span itemProp="userInteractionCount">{post.views}</span></span></span>
              <button onClick={handleLike} className={`flex items-center gap-1 transition-colors ${liked ? "text-red-400" : "hover:text-red-400"}`}>
                <Heart size={15} className={liked ? "fill-red-400" : ""} /> {post.likes}
              </button>
              <button onClick={() => setShowComments(true)} className="flex items-center gap-1 hover:text-blue-400 transition-colors">
                <MessageCircle size={15} /> {post.comments?.length || 0}
              </button>
              <div className="relative">
                <button onClick={() => handleShare(post.title)} className="flex items-center gap-1 hover:text-blue-400 transition-colors">
                  <Share2 size={14} /> Share
                </button>
                {shareFeedback && (
                  <span className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-[10px] text-white shadow-lg">
                    {shareFeedback}
                  </span>
                )}
              </div>
            </div>
            <div className="prose prose-invert mt-10 max-w-none" itemProp="articleBody" dangerouslySetInnerHTML={{ __html: post.content }} />
            <meta itemProp="url" content={typeof window !== "undefined" ? window.location.href : ""} />
          </div>
        </article>

        {showComments && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={() => setShowComments(false)}>
            <div className="relative w-full max-w-lg max-h-[80vh] overflow-y-auto rounded-[28px] border border-white/10 glass-card p-6" onClick={(e) => e.stopPropagation()}>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-semibold">Comments ({post.comments?.length || 0})</h2>
                <button onClick={() => setShowComments(false)} className="rounded-full border border-white/10 p-1.5 text-foreground/60 hover:text-foreground">
                  <X size={18} />
                </button>
              </div>
              <div className="space-y-4">
                {(!post.comments || post.comments.length === 0) ? (
                  <p className="text-sm text-foreground/60">No comments yet. Be the first one.</p>
                ) : post.comments.map((c) => (
                  <div key={c.id} className="rounded-2xl border border-white/10 bg-white/5 p-4" itemProp="comment" itemScope itemType="https://schema.org/Comment">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-medium text-sm" itemProp="author" itemScope itemType="https://schema.org/Person"><span itemProp="name">{c.author}</span></p>
                      <p className="text-xs text-foreground/45"><time dateTime={c.created_at} itemProp="dateCreated">{new Date(c.created_at).toLocaleDateString()}</time></p>
                    </div>
                    <p className="mt-2 text-sm leading-7 text-foreground/65" itemProp="text">{c.text}</p>
                  </div>
                ))}
              </div>
              <form onSubmit={handleComment} className="mt-6 space-y-3 border-t border-white/10 pt-6">
                <input value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Your name" className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none" />
                <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows={3} placeholder="Write your comment..." className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none" />
                <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-5 py-2.5 text-sm font-medium text-white">
                  <Send size={15} /> Post comment
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
