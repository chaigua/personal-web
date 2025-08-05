// src/types/blog.ts
export interface PostFrontmatter {
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  // 你可以添加更多元数据，比如 coverImage 等
}

export interface Post {
  slug: string; // 文件的唯一标识，来自文件名
  frontmatter: PostFrontmatter;
  content: string; // Markdown 正文内容
}