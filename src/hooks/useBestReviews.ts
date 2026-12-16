import { queryKeys } from "@/constants/queryKeys";
import { getBestReviews } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";

export function bestReviewsQueryOptions(contentId: number | undefined) {
  return {
    queryKey: queryKeys.contents.bestReviews(contentId),
    queryFn: () => getBestReviews(contentId!),
    enabled: contentId !== undefined && !Number.isNaN(contentId),
  };
}

export function useBestReviews(contentId: number | undefined) {
  return useQuery(bestReviewsQueryOptions(contentId));
}
