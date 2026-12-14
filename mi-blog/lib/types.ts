export type PostMeta = {
  title: string;
  description?: string;
  date: string; // ISO
  tags: string[];
  draft?: boolean;
  readingTimeMinutes: number;
  slug: string;
  ogImage?: string;
  category?: string;
};

export type Post = PostMeta & {
  content: string; // markdown crudo, o HTML en getPostBySlug
};

export type TocItem = { id: string; text: string; level: 2 | 3 };

export type TagCount = Record<string, number>;
