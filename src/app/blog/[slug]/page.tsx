import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { apiService } from "@/services/api";
import { formatDate } from "@/lib/utils";
import { CommentSection } from "@/components/CommentSection";
import { CommentStats } from "@/components/CommentStats";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github.css";

// 自定义markdown组件样式
const markdownComponents = {
  h1: ({ children }: any) => (
    <h1 className="text-3xl font-bold mb-6">{children}</h1>
  ),
  h2: ({ children }: any) => (
    <h2 className="text-2xl font-bold mb-4 mt-8">{children}</h2>
  ),
  h3: ({ children }: any) => (
    <h3 className="text-xl font-bold mb-3 mt-6">{children}</h3>
  ),
  p: ({ children }: any) => <p className="mb-4 leading-relaxed">{children}</p>,
  a: ({ href, children }: any) => (
    <a href={href} className="text-primary hover:underline">
      {children}
    </a>
  ),
  code: ({ inline, children }: any) => (
    <code
      className={
        inline
          ? "bg-muted px-1 py-0.5 rounded text-sm "
          : "bg-muted px-1 py-0.5 rounded text-sm overflow-x-auto"
      }
    >
      {children}
    </code>
  ),
  pre: ({ children }: any) => (
    <pre className="bg-muted p-4 rounded-lg overflow-x-auto mb-4">
      {children}
    </pre>
  ),
  ul: ({ children }: any) => (
    <ul className="list-disc pl-6 mb-4 space-y-2">{children}</ul>
  ),
  ol: ({ children }: any) => (
    <ol className="list-decimal pl-6 mb-4 space-y-2">{children}</ol>
  ),
  li: ({ children }: any) => <li className="leading-relaxed">{children}</li>,
  blockquote: ({ children }: any) => (
    <blockquote className="border-l-4 border-primary pl-4 italic my-4">
      {children}
    </blockquote>
  ),
  table: ({ children }: any) => (
    <div className="overflow-x-auto mb-4">
      <table className="min-w-full border-collapse border border-border">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }: any) => <thead className="bg-muted">{children}</thead>,
  tbody: ({ children }: any) => <tbody>{children}</tbody>,
  tr: ({ children }: any) => (
    <tr className="border-b border-border">{children}</tr>
  ),
  th: ({ children }: any) => (
    <th className="border border-border px-4 py-2 text-left font-semibold">
      {children}
    </th>
  ),
  td: ({ children }: any) => (
    <td className="border border-border px-4 py-2">{children}</td>
  ),
  hr: () => <hr className="my-6 border-border" />,
};

export default async function BlogPost({
  params,
}: {
  params: { slug: string };
}) {
  const data = await apiService
    .articlesControllerFindById(params.slug)
    .then((res) => res.data);

  const allData = await apiService
    .articlesControllerFindAll()
    .then((res) => res.data);

  if (!data) {
    notFound();
  }

  const currentIndex = allData.data.findIndex((item) => item.id === data.id);
  const prevSlug = currentIndex > 0 ? allData.data[currentIndex - 1] : null;
  const nextSlug =
    currentIndex < allData.data.length - 1
      ? allData.data[currentIndex + 1]
      : null;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <article>
        <header className="mb-8">
          <h1 className="text-4xl font-bold mb-4">{data?.title}</h1>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex gap-2 flex-wrap">
              {data?.tags?.map((tag) => (
                <Badge key={tag.id} variant="secondary">
                  {tag?.tag?.name}
                </Badge>
              ))}
            </div>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <span>{formatDate(data?.createdAt, true)}</span>
              <span>{data?.viewCount} 次阅读</span>
            </div>
          </div>
        </header>

        <div className="prose prose-gray dark:prose-invert max-w-none">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeHighlight]}
            components={markdownComponents}
          >
            {data?.content}
          </ReactMarkdown>
        </div>
      </article>

      {/* 上一篇/下一篇导航 */}
      <nav className="mt-12 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {prevSlug && (
            <Button variant="outline" asChild className="justify-start">
              <a href={`/blog/${prevSlug.id}`}>← {prevSlug?.title}</a>
            </Button>
          )}
          {nextSlug && (
            <Button
              variant="outline"
              asChild
              className={`${
                prevSlug ? "justify-end" : "md:col-start-2 justify-end"
              }`}
            >
              <a href={`/blog/${nextSlug.id}`}>{nextSlug?.title} →</a>
            </Button>
          )}
        </div>
      </nav>

      {/* 评论区域 */}
      <CommentSection
        articleId={data.id.toString()}
        articleTitle={data.title}
      />
    </div>
  );
}
