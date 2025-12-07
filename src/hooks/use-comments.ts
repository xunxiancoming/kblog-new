import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiService } from "@/services/api";
import {
  CommentWithArticleVo,
  CreateCommentDto,
  QueryCommentVo,
} from "@/api/types/api";

export const useComments = (articleId?: string) => {
  const queryClient = useQueryClient();

  const commentsQuery = useQuery({
    queryKey: ["comments", articleId],
    queryFn: () => {
      if (!articleId) {
        return Promise.resolve<QueryCommentVo>({
          data: [],
          pagination: { limit: 0, page: 1, total: 0, totalPages: 0 },
        });
      }
      return apiService
        .commentsControllerGetApprovedComments(
          undefined,
          undefined,
          Number(articleId)
        )
        .then((response) => response.data);
    },
    enabled: !!articleId,
    staleTime: 1000 * 60 * 5, // 5 分钟
  });

  const createCommentMutation = useMutation({
    mutationFn: (createCommentDto: CreateCommentDto) =>
      apiService.commentsControllerCreate(createCommentDto),
    onSuccess: () => {
      // 使评论列表缓存失效，重新获取
      queryClient.invalidateQueries({ queryKey: ["comments", articleId] });
    },
  });

  return {
    comments: commentsQuery.data,
    isLoading: commentsQuery.isLoading,
    isError: commentsQuery.isError,
    error: commentsQuery.error,
    createComment: createCommentMutation.mutate,
    isCreating: createCommentMutation.isPending,
    createError: createCommentMutation.error,
  };
};
