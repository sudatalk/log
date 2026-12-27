import { queryKeys } from "@/constants/queryKeys";
import { createReviewComment } from "@/lib/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useCreateReviewComment(reviewId: number, contentId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (content: string) => createReviewComment(reviewId, { content }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.reviews.comments(reviewId),
      });
      queryClient.invalidateQueries({
        queryKey: queryKeys.contents.reviews(contentId),
      });
      queryClient.invalidateQueries({
        queryKey: queryKeys.reviews.my,
      });
      queryClient.invalidateQueries({
        queryKey: ["reviews", "users"],
      });
    },
  });
}
