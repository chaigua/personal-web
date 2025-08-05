// src/services/blogService.ts

import matter from 'gray-matter';
import type{ Post, PostFrontmatter } from '../types/blog';

// 使用 Vite 推荐的最新语法
const postModules = import.meta.glob('../posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});
console.log('Vite found these post modules:', postModules);

let _allPosts: Post[] | null = null;

export async function getAllPosts(): Promise<Post[]> {
  
  // 如果已经处理过，直接从缓存返回
  if (_allPosts) {
    return _allPosts;
  }

  const posts: Post[] = [];
   console.log('Starting to process posts...');
 
  // ✅ 这部分代码完全不需要改动
  for (const path in postModules) {
    console.log('Processing path:', path);
    const rawContent = postModules[path] as string;
    const { data, content } = matter(rawContent);
    
    // 注意：这里的路径现在可能是 './../posts/...' 或 '../posts/...'
    // 我们需要一个更健壮的正则表达式来处理
    const slug = path.replace(/(\.\.\/posts\/|\.\/posts\/)(.*)\.md$/, '$2');
     console.log('Found slug:', slug, 'with frontmatter:', data);
    posts.push({
      slug: slug,
      frontmatter: data as PostFrontmatter,
      content: content,
    });
  }
console.log('Finished processing. Total posts:', posts.length);
  // 按日期排序
  posts.sort((a, b) => new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime());

  _allPosts = posts;
  return posts;
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  const allPosts = await getAllPosts();
  return allPosts.find(p => p.slug === slug);
}