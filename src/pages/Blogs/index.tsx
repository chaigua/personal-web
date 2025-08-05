// src/pages/BlogPage.tsx

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription,CardFooter } from '@/components/ui/card';
import { getAllPosts } from '@/services/blogService'; // 导入我们的 service
import type{ Post } from '@/types/blog'; // 导入类型

export default function BlogPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);

    try {
      const fetchedPosts = await getAllPosts();
      console.log('Posts fetched successfully in component:', fetchedPosts); // 👈 添加日志
      setPosts(fetchedPosts);
    } catch (error) {
      console.error('Failed to fetch posts:', error); // 👈 捕获并打印错误
      // 在这里可以设置一个错误状态来显示错误信息
    } finally {
      // ⭐ 不管成功还是失败，最后都要停止加载状态
      setLoading(false);
    }
    };

    fetchPosts();
  }, []); // 空依赖数组，表示只在组件首次挂载时运行

  if (loading) {
    return <div>加载中...</div>; // 或者使用一个漂亮的骨架屏
  }

  return (
    <div className="container py-12">
      <h1 className="text-4xl font-bold tracking-tight mb-8">我的博客</h1>
      <div className="grid gap-8">
        {posts.map((post) => (
          <Card key={post.slug}>
            <CardHeader>
              <CardTitle className="text-2xl">{post.frontmatter.title}</CardTitle>
              <p className="text-sm text-muted-foreground pt-2">{post.frontmatter.date}</p>
              <CardDescription className="pt-4">{post.frontmatter.excerpt}</CardDescription>
            </CardHeader>
            <CardFooter className="flex justify-between items-center">
              <div className="flex gap-2">
                {post.frontmatter.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">{tag}</Badge>
                ))}
              </div>
              {/* 使用 slug 构建动态链接 */}
              <Link to={`/blog/${post.slug}`}>
                <Button>阅读全文</Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}