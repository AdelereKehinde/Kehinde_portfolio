import { getSql } from "@/app/lib/db";

export async function GET() {
  const sql = getSql();
  if (!sql) {
    return Response.json({ error: "DATABASE_URL not configured" }, { status: 500 });
  }

  try {
    await sql`CREATE TABLE IF NOT EXISTS blog_posts (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      author TEXT NOT NULL DEFAULT 'Kehinde Adelere',
      content TEXT NOT NULL,
      cover_image TEXT DEFAULT '',
      tags TEXT[] DEFAULT '{}',
      likes INTEGER DEFAULT 0,
      views INTEGER DEFAULT 0,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
    )`;

    await sql`CREATE TABLE IF NOT EXISTS blog_comments (
      id SERIAL PRIMARY KEY,
      post_id INTEGER REFERENCES blog_posts(id) ON DELETE CASCADE,
      author TEXT NOT NULL,
      text TEXT NOT NULL,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
    )`;

    await sql`CREATE TABLE IF NOT EXISTS blog_likes (
      id SERIAL PRIMARY KEY,
      post_id INTEGER REFERENCES blog_posts(id) ON DELETE CASCADE,
      session_id TEXT NOT NULL,
      UNIQUE(post_id, session_id)
    )`;

    return Response.json({ success: true, message: "Tables created successfully" });
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  }
}
