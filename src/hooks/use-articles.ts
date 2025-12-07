import { useQuery } from "@tanstack/react-query";
import { apiService } from "@/services/api";

export const useArticles = () => {
  return useQuery({
    queryKey: ["articles"],
    queryFn: () => apiService.articlesControllerFindAll(),
    staleTime: 1000 * 60 * 5, // 5 分钟
    select: (response) => response.data?.data || [],
  });
};
