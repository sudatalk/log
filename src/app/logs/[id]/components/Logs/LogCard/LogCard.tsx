"use client";

import type { ReviewListItem } from "@/types/api";
import { useState } from "react";
import { useToggleReviewLike } from "@/hooks/useToggleReviewLike";
import BestBadge from "./BestBadge";
import Description from "./Description";
import LogBadgeRow from "./LogBadgeRow";
import LogCardFooter from "./LogCardFooter";
import LogCardHeader from "./LogCardHeader";
import LogCardMenu from "./LogCardMenu";
import LogCardShell from "./LogCardShell";
import Rating from "./Rating";
import ReviewCommentSheet from "./ReviewCommentSheet";
import { useCardTypeSelection } from "./useCardTypeSelection";
import useGetUserId from "@/hooks/useGetUserId";

type Props = {
  review: ReviewListItem;
  contentId: number;
};

const LogCard = ({ review, contentId }: Props) => {
  const { userId } = useGetUserId();
  const currentUserId = Number(userId);

  const isMyReview = review.userId === userId;
  const isBest = !!review.isBest;
  const { mutate: toggleLike, isPending: isTogglingLike } = useToggleReviewLike(contentId);
  const { availableTypes, selectedType, badges, handleClickBadge } = useCardTypeSelection(review);
  const [isCommentSheetOpen, setIsCommentSheetOpen] = useState(false);

  const handleClickHeart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isTogglingLike) return;

    toggleLike(review.reviewId);
  };

  const handleClickMessage = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsCommentSheetOpen(true);
  };

  const showBadgeRow = badges.length > 0 || (!isBest && review.rating > 0);

  return (
    <>
      <LogCardShell isBest={isBest}>
        <LogCardHeader
          userId={review.userId}
          nickname={review.nickname}
          profileImageUrl={review.profileImageUrl}
          createdAt={review.createdAt}
          action={
            <div className="flex items-center gap-1">
              {isBest && <BestBadge />}
              {isBest && review.rating > 0 && <Rating value={review.rating} />}
              <LogCardMenu
                reviewId={review.reviewId}
                contentId={contentId}
                userId={currentUserId}
                isMyReview={isMyReview}
              />
            </div>
          }
        />
        {showBadgeRow && (
          <LogBadgeRow
            badges={badges}
            onClickBadge={handleClickBadge}
            trailing={isBest ? undefined : <Rating value={review.rating} />}
          />
        )}

        {availableTypes.includes(selectedType) && <Description type={selectedType} review={review} />}

        <LogCardFooter
          heartCount={review.likeCount}
          isLiked={review.isLiked}
          handleClickHeart={handleClickHeart}
          messageCount={review.commentCount}
          handleClickMessage={handleClickMessage}
        />
      </LogCardShell>

      <ReviewCommentSheet
        reviewId={review.reviewId}
        contentId={contentId}
        userId={currentUserId}
        isOpen={isCommentSheetOpen}
        onClose={() => setIsCommentSheetOpen(false)}
      />
    </>
  );
};

export default LogCard;
