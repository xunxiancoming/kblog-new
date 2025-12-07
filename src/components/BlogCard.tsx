"use client";

import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { apiService } from "@/services/api";
import { Skeleton } from "./ui/skeleton";
import { formatDate } from "@/lib/utils";

export default function BlogCard() {
  const { data, isLoading } = useQuery({
    queryKey: ["articles"],
    queryFn: () =>
      apiService.articlesControllerFindAll().then((res) => res.data),
    staleTime: 1000 * 60 * 5, // 5 分钟
    select: (response) => response,
  });
  return isLoading ? (
    <>
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-full" />
    </>
  ) : (
    data?.data?.map((item, index) => (
      <Card
        className="hover:shadow-lg transition-shadow cursor-pointer"
        key={index}
      >
        <Link href={`/blog/${item.id}`}>
          <CardHeader className="pb-3">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
              <CardTitle className="text-lg sm:text-xl font-bold hover:text-primary transition-colors line-clamp-2">
                {item.title}
              </CardTitle>
              <span className="text-xs sm:text-sm text-muted-foreground whitespace-nowrap">
                {item.viewCount} 次阅读
              </span>
            </div>
            <CardDescription className="text-sm sm:text-base leading-relaxed line-clamp-3 mt-2">
              {item.summary}
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
              <div className="flex gap-1 sm:gap-2 flex-wrap">
                {item.tags.map((tag) => (
                  <Badge key={tag.id} variant="secondary" className="text-xs">
                    {tag.tag.name}
                  </Badge>
                ))}
                {item.tags.length > 3 && (
                  <Badge variant="outline" className="text-xs">
                    +{item.tags.length - 3}
                  </Badge>
                )}
              </div>
              <span className="text-xs sm:text-sm text-muted-foreground">
                {formatDate(item.createdAt, true)}
              </span>
            </div>
          </CardContent>
        </Link>
      </Card>
    ))
  );
}
