"use client";
import BlogCard from "@/components/BlogCard";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">欢迎来到我的博客</h1>
        <p className="text-lg text-muted-foreground">
          分享技术、生活和思考的地方
        </p>
      </div>

      <div className="space-y-6">
        <BlogCard />
      </div>
    </div>
  );
}
