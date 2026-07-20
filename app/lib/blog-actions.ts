"use server";

import { getSql } from "./db";

type PostRow = {
  id: number;
  title: string;
  slug: string;
  author: string;
  content: string;
  cover_image: string;
  tags: string[];
  likes: number;
  views: number;
  created_at: string;
};

type CommentRow = {
  id: number;
  post_id: number;
  author: string;
  text: string;
  created_at: string;
};

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function getPosts() {
  const sql = getSql();
  if (!sql) return [];
  try {
    const rows = await sql`
      SELECT blog_posts.*, COALESCE(comment_counts.count, 0) AS comment_count
      FROM blog_posts
      LEFT JOIN (
        SELECT post_id, COUNT(*)::int AS count FROM blog_comments GROUP BY post_id
      ) comment_counts ON blog_posts.id = comment_counts.post_id
      ORDER BY created_at DESC
    `;
    return rows as unknown as (PostRow & { comment_count: number })[];
  } catch {
    return [];
  }
}

export async function getPost(slug: string) {
  const sql = getSql();
  if (!sql) return null;
  try {
    const rows = await sql`SELECT * FROM blog_posts WHERE slug = ${slug}` as unknown as PostRow[];
    if (rows.length === 0) return null;
    const row = rows[0];
    const commentRows = await sql`SELECT * FROM blog_comments WHERE post_id = ${row.id} ORDER BY created_at DESC` as unknown as CommentRow[];
    return { ...row, comments: commentRows };
  } catch {
    return null;
  }
}

export async function createPost(data: {
  title: string;
  author: string;
  content: string;
  cover_image: string;
  tags: string[];
}) {
  const sql = getSql();
  if (!sql) throw new Error("DATABASE_URL not configured");
  const slug = slugify(data.title);
  const { title, author, content, cover_image, tags } = data;
  const rows = await sql`
    INSERT INTO blog_posts (title, slug, author, content, cover_image, tags)
    VALUES (${title}, ${slug}, ${author}, ${content}, ${cover_image}, ${tags})
    RETURNING *
  ` as unknown as PostRow[];
  return rows[0];
}

export async function updatePost(
  slug: string,
  data: {
    title?: string;
    author?: string;
    content?: string;
    cover_image?: string;
    tags?: string[];
  },
) {
  const sql = getSql();
  if (!sql) throw new Error("DATABASE_URL not configured");

  const parts: string[] = [];
  const vals: unknown[] = [];
  let idx = 1;

  if (data.title !== undefined) { parts.push(`title = $${idx++}`); vals.push(data.title); }
  if (data.author !== undefined) { parts.push(`author = $${idx++}`); vals.push(data.author); }
  if (data.content !== undefined) { parts.push(`content = $${idx++}`); vals.push(data.content); }
  if (data.cover_image !== undefined) { parts.push(`cover_image = $${idx++}`); vals.push(data.cover_image); }
  if (data.tags !== undefined) { parts.push(`tags = $${idx++}`); vals.push(data.tags); }
  if (parts.length === 0) return null;

  parts.push(`updated_at = NOW()`);
  vals.push(slug);

  const query = `UPDATE blog_posts SET ${parts.join(", ")} WHERE slug = $${idx} RETURNING *`;
  const rows = await sql.query(query, vals) as unknown as PostRow[];
  return rows[0] ?? null;
}

export async function deletePost(slug: string) {
  const sql = getSql();
  if (!sql) throw new Error("DATABASE_URL not configured");
  await sql`DELETE FROM blog_posts WHERE slug = ${slug}`;
}

export async function toggleLike(postId: number, sessionId: string) {
  const sql = getSql();
  if (!sql) return { liked: false };
  try {
    const existing = await sql`SELECT id FROM blog_likes WHERE post_id = ${postId} AND session_id = ${sessionId}` as unknown as { id: number }[];
    if (existing.length > 0) {
      await sql`DELETE FROM blog_likes WHERE id = ${existing[0].id}`;
      await sql`UPDATE blog_posts SET likes = GREATEST(0, likes - 1) WHERE id = ${postId}`;
      return { liked: false };
    }
    await sql`INSERT INTO blog_likes (post_id, session_id) VALUES (${postId}, ${sessionId})`;
    await sql`UPDATE blog_posts SET likes = likes + 1 WHERE id = ${postId}`;
    return { liked: true };
  } catch {
    return { liked: false };
  }
}

export async function addComment(postId: number, author: string, text: string) {
  const sql = getSql();
  if (!sql) return null;
  try {
    const rows = await sql`
      INSERT INTO blog_comments (post_id, author, text)
      VALUES (${postId}, ${author}, ${text})
      RETURNING *
    ` as unknown as CommentRow[];
    return rows[0];
  } catch {
    return null;
  }
}

export async function incrementViews(postId: number) {
  const sql = getSql();
  if (!sql) return;
  try {
    await sql`UPDATE blog_posts SET views = views + 1 WHERE id = ${postId}`;
  } catch {}
}

export async function checkLike(postId: number, sessionId: string) {
  const sql = getSql();
  if (!sql) return false;
  try {
    const rows = await sql`SELECT id FROM blog_likes WHERE post_id = ${postId} AND session_id = ${sessionId}` as unknown as { id: number }[];
    return rows.length > 0;
  } catch {
    return false;
  }
}
