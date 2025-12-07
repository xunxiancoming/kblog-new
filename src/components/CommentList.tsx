"use client";

import { Card } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { CommentWithArticleVo, QueryCommentVo } from "@/api/types/api";
import { Skeleton } from "./ui/skeleton";
import { useComments } from "@/hooks/use-comments";
import {
  formatCommentTime,
  getInitials,
  sanitizeText,
} from "@/lib/comment-utils";

interface CommentListProps {
  articleId?: string;
  comments?: QueryCommentVo;
  isLoading?: boolean;
}

interface CommentItemProps {
  comment: CommentWithArticleVo;
}

function CommentItem({ comment }: CommentItemProps) {
  const timeAgo = formatCommentTime(comment.createdAt);

  return (
    <Card className="p-4">
      <div className="flex space-x-3">
        <Avatar className="h-8 w-8 flex-shrink-0">
          <AvatarImage src="" alt={comment.author} />
          <AvatarFallback className="text-xs bg-primary/10 text-primary">
            {getInitials(comment.author)}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-1">
            <h4 className="text-sm font-medium text-foreground">
              {comment.author}
            </h4>
            <span className="text-xs text-muted-foreground">{timeAgo}</span>
            {comment.status === "PENDING" && (
              <Badge variant="secondary" className="text-xs">
                待审核
              </Badge>
            )}
          </div>

          <div
            className="text-sm text-foreground mb-2 whitespace-pre-wrap break-words leading-relaxed"
            dangerouslySetInnerHTML={{
              __html: sanitizeText(comment.content).replace(/\n/g, "<br>"),
            }}
          />

          {comment.website && (
            <a
              href={comment.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-primary hover:underline inline-block"
            >
              🌐 {comment.website}
            </a>
          )}
        </div>
      </div>
    </Card>
  );
}

function CommentListSkeleton() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <Card key={i} className="p-4">
          <div className="flex space-x-3">
            <Skeleton className="h-8 w-8 rounded-full" />
            <div className="flex-1 space-y-2">
              <div className="flex items-center space-x-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-3 w-16" />
              </div>
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

export function CommentList({
  articleId,
  comments,
  isLoading,
}: CommentListProps) {
  // 如果传入了comments，则直接使用，否则通过Hook获取
  const { comments: hookComments, isLoading: hookIsLoading } =
    useComments(articleId);

  const finalComments = comments !== undefined ? comments : hookComments;
  const finalIsLoading = isLoading !== undefined ? isLoading : hookIsLoading;

  if (finalIsLoading) {
    return <CommentListSkeleton />;
  }

  if (finalComments?.data?.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">
          暂无评论，快来发表第一条评论吧！
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {finalComments?.data?.map((comment) => (
        <CommentItem key={comment.id} comment={comment} />
      ))}
    </div>
  );
}
