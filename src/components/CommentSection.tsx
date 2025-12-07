"use client";

import { useState } from "react";
import { CommentForm } from "./CommentForm";
import { CommentList } from "./CommentList";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

interface CommentSectionProps {
  articleId: string;
  articleTitle: string;
}

export function CommentSection({ articleId, articleTitle }: CommentSectionProps) {
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const handleCommentSuccess = () => {
    setShowSuccessMessage(true);
    setTimeout(() => {
      setShowSuccessMessage(false);
    }, 5000);
  };

  return (
    <div className="space-y-6">
      {/* 成功提示 */}
      {showSuccessMessage && (
        <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">
          <p className="font-medium">评论发布成功！</p>
          <p className="text-sm">您的评论已提交，等待管理员审核后即可显示。</p>
        </div>
      )}

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>评论区</CardTitle>
            <Badge variant="outline" className="text-xs">
              文章: {articleTitle}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* 评论表单 */}
            <CommentForm
              articleId={articleId}
              onSuccess={handleCommentSuccess}
            />

            {/* 评论列表 */}
            <div className="border-t pt-6">
              <h3 className="font-semibold mb-4">全部评论</h3>
              <CommentList articleId={articleId} />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}