"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { apiService } from "@/services/api";
import { cn } from "@/lib/utils";

export default function Header() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const queryClient = useQueryClient();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const mobileDropdownRef = useRef<HTMLDivElement>(null);
  const mobileInputRef = useRef<HTMLInputElement>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["articles", searchTerm],
    queryFn: () =>
      apiService
        .articlesControllerFindAll(undefined, undefined, searchTerm)
        .then((res) => res.data),
    staleTime: 1000 * 60 * 5, // 5 分钟
    select: (response) => response,
    enabled: searchTerm.length > 0,
  });

  // 点击外部关闭下拉框
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // 如果下拉框没有显示，不需要处理
      if (!showDropdown) return;

      // 检查是否点击了任何下拉框或输入框的外部
      let shouldClose = true;

      // 检查桌面端下拉框和输入框
      if (
        dropdownRef.current &&
        dropdownRef.current.contains(event.target as Node)
      ) {
        shouldClose = false;
      }
      if (inputRef.current && inputRef.current.contains(event.target as Node)) {
        shouldClose = false;
      }

      // 检查移动端下拉框和输入框
      if (
        mobileDropdownRef.current &&
        mobileDropdownRef.current.contains(event.target as Node)
      ) {
        shouldClose = false;
      }
      if (
        mobileInputRef.current &&
        mobileInputRef.current.contains(event.target as Node)
      ) {
        shouldClose = false;
      }

      // 如果点击了所有相关元素的外部，则关闭下拉框
      if (shouldClose) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showDropdown]);

  // 当搜索词变化时显示下拉框
  useEffect(() => {
    if (searchTerm.length > 0 && data?.data && data.data.length > 0) {
      setShowDropdown(true);
    } else {
      setShowDropdown(false);
    }
  }, [searchTerm, data]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    queryClient.invalidateQueries({ queryKey: ["articles", searchTerm] });
    setShowDropdown(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleInputFocus = () => {
    if (searchTerm.length > 0 && data?.data && data.data.length > 0) {
      setShowDropdown(true);
    }
  };

  const handleArticleClick = () => {
    setShowDropdown(false);
    setSearchTerm("");
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">K</span>
          </div>
          <span className="font-bold text-xl hidden sm:inline-block">
            KBlog
          </span>
          <span className="font-bold text-lg sm:hidden">KB</span>
        </Link>

        {/* 桌面端搜索框 */}
        <div className="hidden md:flex flex-1 max-w-md mx-8 relative">
          <form onSubmit={handleSearch} className="w-full">
            <div className="relative">
              <Input
                ref={inputRef}
                type="search"
                placeholder="搜索文章..."
                value={searchTerm}
                onChange={handleInputChange}
                onFocus={handleInputFocus}
                className="w-full"
              />

              {/* 下拉框 */}
              {showDropdown && (
                <div
                  ref={dropdownRef}
                  className="absolute top-full left-0 right-0 mt-1 z-50"
                >
                  <div className="bg-popover text-popover-foreground rounded-md border shadow-md overflow-hidden">
                    {isLoading ? (
                      <div className="p-4 text-center text-muted-foreground">
                        加载中...
                      </div>
                    ) : data?.data && data.data.length > 0 ? (
                      <div className="max-h-80 overflow-y-auto">
                        {data.data.map((article) => (
                          <Link
                            key={article.id}
                            href={`/blog/${article.id}`}
                            className="block px-4 py-3 hover:bg-accent hover:text-accent-foreground transition-colors border-b last:border-b-0"
                            onClick={handleArticleClick}
                          >
                            <div className="font-medium">{article.title}</div>
                            {article.tags && article.tags.length > 0 && (
                              <div className="flex flex-wrap gap-1 mt-1">
                                {article.tags.slice(0, 3).map((articleTag) => (
                                  <span
                                    key={articleTag.id}
                                    className="text-xs px-1.5 py-0.5 bg-secondary text-secondary-foreground rounded"
                                  >
                                    {articleTag.tag.name}
                                  </span>
                                ))}
                                {article.tags.length > 3 && (
                                  <span className="text-xs text-muted-foreground">
                                    +{article.tags.length - 3}
                                  </span>
                                )}
                              </div>
                            )}
                          </Link>
                        ))}
                      </div>
                    ) : searchTerm.length > 0 ? (
                      <div className="p-4 text-center text-muted-foreground">
                        未找到相关文章
                      </div>
                    ) : null}
                  </div>
                </div>
              )}
            </div>
          </form>
        </div>

        {/* 桌面端导航菜单 */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link
            href="/"
            className="text-sm font-medium hover:text-primary transition-colors"
          >
            博客
          </Link>
          <Link
            href="/about"
            className="text-sm font-medium hover:text-primary transition-colors"
          >
            关于我
          </Link>
          <Link
            href="/projects"
            className="text-sm font-medium hover:text-primary transition-colors"
          >
            作品
          </Link>
        </nav>

        {/* 移动端菜单按钮 */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={toggleMobileMenu}
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isMobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </Button>
      </div>

      {/* 移动端菜单 */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t bg-background/95 backdrop-blur">
          <div className="container mx-auto px-4 py-4 space-y-4">
            {/* 移动端搜索框 */}
            <div className="relative">
              <form onSubmit={handleSearch}>
                <Input
                  ref={mobileInputRef}
                  type="search"
                  placeholder="搜索文章..."
                  value={searchTerm}
                  onChange={handleInputChange}
                  onFocus={handleInputFocus}
                  className="w-full"
                />
              </form>

              {/* 移动端下拉框 */}
              {showDropdown && (
                <div
                  ref={mobileDropdownRef}
                  className="absolute top-full left-0 right-0 mt-1 z-50"
                >
                  <div className="bg-popover text-popover-foreground rounded-md border shadow-md overflow-hidden">
                    {isLoading ? (
                      <div className="p-4 text-center text-muted-foreground">
                        加载中...
                      </div>
                    ) : data?.data && data.data.length > 0 ? (
                      <div className="max-h-80 overflow-y-auto">
                        {data.data.map((article) => (
                          <Link
                            key={article.id}
                            href={`/blog/${article.slug}`}
                            className="block px-4 py-3 hover:bg-accent hover:text-accent-foreground transition-colors border-b last:border-b-0"
                            onClick={handleArticleClick}
                          >
                            <div className="font-medium">{article.title}</div>
                            {article.tags && article.tags.length > 0 && (
                              <div className="flex flex-wrap gap-1 mt-1">
                                {article.tags.slice(0, 3).map((articleTag) => (
                                  <span
                                    key={articleTag.id}
                                    className="text-xs px-1.5 py-0.5 bg-secondary text-secondary-foreground rounded"
                                  >
                                    {articleTag.tag.name}
                                  </span>
                                ))}
                                {article.tags.length > 3 && (
                                  <span className="text-xs text-muted-foreground">
                                    +{article.tags.length - 3}
                                  </span>
                                )}
                              </div>
                            )}
                          </Link>
                        ))}
                      </div>
                    ) : searchTerm.length > 0 ? (
                      <div className="p-4 text-center text-muted-foreground">
                        未找到相关文章
                      </div>
                    ) : null}
                  </div>
                </div>
              )}
            </div>

            {/* 移动端导航链接 */}
            <nav className="flex flex-col space-y-2">
              <Link
                href="/"
                className="text-sm font-medium hover:text-primary transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                博客
              </Link>
              <Link
                href="/about"
                className="text-sm font-medium hover:text-primary transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                关于我
              </Link>
              <Link
                href="/projects"
                className="text-sm font-medium hover:text-primary transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                作品
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
