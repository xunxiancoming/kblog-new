"use client";

import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { MessageCircle, Clock, CheckCircle, XCircle } from "lucide-react";
import { CommentStatsVo } from "@/api/types/api";
import { apiService } from "@/services/api";
import { useQuery } from "@tanstack/react-query";

interface CommentStatsProps {
  articleId: number;
  showTotal?: boolean;
  compact?: boolean;
}

export function CommentStats({
  articleId,
  showTotal = true,
  compact = false,
}: CommentStatsProps) {
  const { data: stats, isLoading } = useQuery({
    queryKey: ["comment-stats"],
    queryFn: async () => {
      try {
        const response = await apiService.commentsControllerGetCommentStats(
          articleId
        );
        return response.data;
      } catch (error) {
        console.error("获取评论统计失败:", error);
        return null;
      }
    },
    staleTime: 1000 * 60 * 5, // 5分钟缓存
    retry: 1,
  });

  if (isLoading || !stats) {
    return (
      <Badge variant="secondary" className="text-xs">
        加载中...
      </Badge>
    );
  }

  if (compact) {
    return (
      <div className="flex items-center space-x-2">
        <MessageCircle className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm text-muted-foreground">
          {stats.approved} 条评论
        </span>
      </div>
    );
  }

  return (
    <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
      <CardContent className="p-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {showTotal && (
            <div className="text-center">
              <div className="flex items-center justify-center space-x-2 mb-1">
                <MessageCircle className="h-4 w-4 text-blue-600" />
                <span className="text-2xl font-bold text-blue-600">
                  {stats.total}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">总评论数</p>
            </div>
          )}

          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-1">
              <Clock className="h-4 w-4 text-amber-600" />
              <span className="text-2xl font-bold text-amber-600">
                {stats.pending}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">待审核</p>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-1">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <span className="text-2xl font-bold text-green-600">
                {stats.approved}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">已通过</p>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-1">
              <XCircle className="h-4 w-4 text-red-600" />
              <span className="text-2xl font-bold text-red-600">
                {stats.rejected}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">已拒绝</p>
          </div>
        </div>

        {stats.approved > 0 && (
          <div className="mt-4 pt-4 border-t border-blue-200">
            <p className="text-sm text-center text-blue-800">
              🎉 已有 {stats.approved} 条评论通过审核，快来参与讨论吧！
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
