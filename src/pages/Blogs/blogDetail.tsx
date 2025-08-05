// src/pages/BlogPostPage.tsx

import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { Button } from '@/components/ui/button';
// ... 其他导入
import { getPostBySlug } from '@/services/blogService'; // 导入我们的 service
import type{ Post } from '@/types/blog'; // 导入类型

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>(); // 从 URL 获取 slug
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 确保 slug 存在才执行获取
    if (slug) {
      const fetchPost = async () => {
        setLoading(true);
        const fetchedPost = await getPostBySlug(slug);
        if (fetchedPost) {
          setPost(fetchedPost);
        }
        // 如果 fetchedPost 是 undefined，说明文章不存在
        setLoading(false);
      };
      fetchPost();
    }
  }, [slug]); // 依赖数组中加入 slug，当 slug 变化时重新运行

  if (loading) {
    return <div>加载中...</div>;
  }

  if (!post) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold">文章未找到</h2>
        <Link to="/blog"><Button className="mt-4">返回博客列表</Button></Link>
      </div>
    );
  }

  // 这里的渲染逻辑和之前类似，只是数据源变成了 state
  return (
    <article className="container max-w-3xl py-12">
        <div className="space-y-4 text-center">
            <h1 className="text-4xl font-bold">{post.frontmatter.title}</h1>
            {/* ... 其他元数据显示 */}
        </div>
        <div className="prose dark:prose-invert max-w-none mx-auto mt-12">
            <ReactMarkdown>{post.content}</ReactMarkdown>
        </div>
    </article>
  );
}