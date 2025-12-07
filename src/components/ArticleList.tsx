'use client';

import { useArticles } from '@/hooks/use-articles';

export function ArticleList() {
  const { data: articles, isLoading, error, refetch } = useArticles();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-600 mb-4">加载文章失败</p>
        <button
          onClick={() => refetch()}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          重试
        </button>
      </div>
    );
  }

  if (!articles || articles.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">暂无文章</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">文章列表</h2>
        <button
          onClick={() => refetch()}
          className="px-3 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition text-sm"
        >
          刷新
        </button>
      </div>

      <div className="grid gap-6">
        {articles.map((article: any) => (
          <article
            key={article.id}
            className="border rounded-lg p-6 hover:shadow-lg transition-shadow"
          >
            <h3 className="text-xl font-semibold mb-2">
              <a
                href={`/blog/${article.slug}`}
                className="text-blue-600 hover:text-blue-800 transition"
              >
                {article.title}
              </a>
            </h3>

            <div className="text-gray-600 text-sm mb-3">
              <time>{new Date(article.createdAt).toLocaleDateString('zh-CN')}</time>
              {article.author && (
                <span className="ml-2">作者: {article.author}</span>
              )}
            </div>

            {article.excerpt && (
              <p className="text-gray-700 mb-3">{article.excerpt}</p>
            )}

            {article.tags && article.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {article.tags.map((tag: string) => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}