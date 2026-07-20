export type BlogComment = {
  id: number;
  post_id: number;
  author: string;
  text: string;
  created_at: string;
};

export type BlogPost = {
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
  comments?: BlogComment[];
};
