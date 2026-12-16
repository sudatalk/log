import { queryKeys } from "@/constants/queryKeys";
import { getLatestBestReviews } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";

export function latestBestReviewsQueryOptions() {
  return {
    queryKey: queryKeys.contents.latestBestReviews,
    queryFn: getLatestBestReviews,
  };
}

export function useLatestBestReviews() {
  return useQuery(latestBestReviewsQueryOptions());
}
