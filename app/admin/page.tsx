"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Loader2, Pencil, Plus, Trash2, LogOut } from "lucide-react";
import { getPosts, createPost, updatePost, deletePost } from "@/app/lib/blog-actions";
import { loginAdmin } from "@/app/actions/adminAuth";
import type { BlogPost } from "@/app/lib/blog-data";

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [draft, setDraft] = useState({
    title: "",
    author: "",
    content: "",
    cover_image: "",
    tags: "",
  });
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  const [error, setError] = useState("");

  const fetchPosts = async () => {
    const data = await getPosts();
    setPosts(data as BlogPost[]);
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const authed = window.sessionStorage.getItem("portfolio_admin_auth") === "1";
      setAuthenticated(authed);
      if (authed) fetchPosts();
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setIsLoggingIn(true);
    try {
      const ok = await loginAdmin(email, password);
      if (ok) {
        window.sessionStorage.setItem("portfolio_admin_auth", "1");
        setAuthenticated(true);
        fetchPosts();
      } else {
        setLoginError("Invalid email or password");
      }
    } catch {
      setLoginError("Something went wrong. Try again.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const logout = () => {
    window.sessionStorage.removeItem("portfolio_admin_auth");
    setAuthenticated(false);
  };

  const savePost = async () => {
    if (!draft.title.trim()) { setError("Title is required"); return; }
    if (!draft.content.trim()) { setError("Content is required"); return; }
    setError("");
    setIsSaving(true);

    const cleanedTags = draft.tags
      .split(",")
      .map((t) => t.trim().replace(/^#/, ""))
      .filter(Boolean);
    const postData = {
      title: draft.title,
      author: draft.author || "Kehinde Adelere",
      content: draft.content,
      cover_image: draft.cover_image,
      tags: cleanedTags,
    };

    try {
      if (editingSlug) {
        await updatePost(editingSlug, postData);
      } else {
        await createPost(postData);
      }
    } catch {
      setError("Failed to save post. Check DATABASE_URL.");
      setIsSaving(false);
      return;
    }

    setDraft({ title: "", author: "", content: "", cover_image: "", tags: "" });
    setEditingSlug(null);
    setIsSaving(false);
    fetchPosts();
  };

  const startEdit = (post: BlogPost) => {
    setDraft({
      title: post.title,
      author: post.author,
      content: post.content,
      cover_image: post.cover_image,
      tags: post.tags.map((t) => `#${t}`).join(", "),
    });
    setEditingSlug(post.slug);
    setError("");
  };

  const removePost = async (slug: string) => {
    if (!confirm("Delete this post?")) return;
    setIsDeleting(slug);
    setError("");
    try {
      await deletePost(slug);
      fetchPosts();
    } catch {
      setError("Failed to delete post");
    }
    setIsDeleting(null);
  };

  if (!authenticated) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4 py-16 sm:py-24">
        <div className="w-full max-w-md rounded-[32px] border border-white/10 glass-card p-5 sm:p-8">
          <p className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-blue-400">Admin Access</p>
          <h1 className="mt-3 text-2xl sm:text-3xl font-bold">Login</h1>
          <p className="mt-3 text-sm text-foreground/60">Enter your admin credentials to manage the blog.</p>
          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none"
            />
            {loginError && <p className="text-xs text-red-400">{loginError}</p>}
            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-5 py-3 text-sm font-medium text-white disabled:opacity-60"
            >
              {isLoggingIn ? <Loader2 size={15} className="animate-spin mx-auto" /> : "Login"}
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen px-3 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-blue-400">Admin Dashboard</p>
            <h1 className="mt-2 text-2xl sm:text-3xl font-bold">Manage your blog</h1>
          </div>
          <div className="flex gap-2 sm:gap-3">
            <Link href="/blog" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 sm:px-4 py-2 text-xs sm:text-sm">
              View blog
            </Link>
            <button onClick={logout} className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 sm:px-4 py-2 text-xs sm:text-sm">
              <LogOut size={14} /> Logout
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="glass-card rounded-[24px] sm:rounded-[28px] border border-white/10 p-4 sm:p-6">
            <h2 className="mb-4 text-lg sm:text-xl font-semibold">
              {editingSlug ? "Edit post" : "Create new post"}
            </h2>
            {error && (
              <p className="mb-4 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-2.5 text-xs text-red-400">{error}</p>
            )}
            <div className="space-y-4">
              <input
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                placeholder="Post title *"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none"
              />
              <input
                value={draft.author}
                onChange={(e) => setDraft({ ...draft, author: e.target.value })}
                placeholder="Author (default: Kehinde Adelere)"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none"
              />
              <input
                value={draft.cover_image}
                onChange={(e) => setDraft({ ...draft, cover_image: e.target.value })}
                placeholder="Cover image URL"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none"
              />
              <input
                value={draft.tags}
                onChange={(e) => setDraft({ ...draft, tags: e.target.value })}
                placeholder="Hashtags (comma separated, e.g. #nextjs #react)"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none"
              />
              <textarea
                value={draft.content}
                onChange={(e) => setDraft({ ...draft, content: e.target.value })}
                rows={12}
                placeholder="Write your post content (HTML supported)"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none font-mono"
              />
              <div className="flex items-center gap-3">
                <button
                  onClick={savePost}
                  disabled={isSaving}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-5 py-3 text-sm font-medium text-white disabled:opacity-60"
                >
                  {isSaving ? <Loader2 size={15} className="animate-spin" /> : <Plus size={15} />}
                  {isSaving ? "Saving…" : editingSlug ? "Update post" : "Create post"}
                </button>
                {editingSlug && (
                  <button
                    onClick={() => {
                      setDraft({ title: "", author: "", content: "", cover_image: "", tags: "" });
                      setEditingSlug(null);
                      setError("");
                    }}
                    className="rounded-full border border-white/10 px-5 py-3 text-sm"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </section>

          <section className="glass-card rounded-[24px] sm:rounded-[28px] border border-white/10 p-4 sm:p-6">
            <h2 className="mb-4 text-lg sm:text-xl font-semibold">Posts ({posts.length})</h2>
            {posts.length === 0 ? (
              <p className="text-sm text-foreground/60">No posts yet. Create your first one!</p>
            ) : (
              <div className="space-y-3">
                {posts.map((post) => (
                  <div key={post.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="truncate font-semibold">{post.title}</h3>
                        <p className="mt-1 text-xs text-foreground/45">
                          {post.author} · {new Date(post.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex shrink-0 gap-2">
                        <button onClick={() => startEdit(post)} className="rounded-full border border-white/10 p-2 text-foreground/60 hover:text-blue-400">
                          <Pencil size={15} />
                        </button>
                        <button
                          onClick={() => removePost(post.slug)}
                          disabled={isDeleting === post.slug}
                          className="rounded-full border border-white/10 p-2 text-foreground/60 hover:text-red-400 disabled:opacity-40"
                        >
                          {isDeleting === post.slug ? <Loader2 size={15} className="animate-spin" /> : <Trash2 size={15} />}
                        </button>
                      </div>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {post.tags.map((tag) => (
                        <span key={tag} className="rounded-full bg-blue-500/10 px-2 py-0.5 text-[10px] text-blue-400">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
