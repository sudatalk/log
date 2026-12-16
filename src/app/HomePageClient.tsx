"use client";

import { Header } from "@/components/Header";
import { BestReviewerPopup } from "@/components/home/BestReviewerPopup";
import { BookSection } from "@/components/home/BookSection";
import { ReviewCTA } from "@/components/ReviewCTA";
import { BottomNav } from "@/components/BottomNav";
import { useCurrentSchedules } from "@/hooks/useCurrentSchedules";
import { useLatestBestReviews } from "@/hooks/useLatestBestReviews";
import useLocalStorage from "@/hooks/useLocalStorage";
import { calculateDaysLeft } from "@/lib/date";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

const SEEN_BEST_REVIEW_CONTENT_ID_KEY = "best-review-seen-content-id";

export default function HomePage() {
  const router = useRouter();
  const { data: schedules } = useCurrentSchedules();
  const { data: latestBest } = useLatestBestReviews();
  const [seenContentId, setSeenContentId, isSeenLoading] = useLocalStorage<
    number | null
  >(SEEN_BEST_REVIEW_CONTENT_ID_KEY, null);
  const [isDismissed, setIsDismissed] = useState(false);

  const book = schedules?.[0];
  const daysLeft = calculateDaysLeft(book?.endedAt);

  const featuredReview = useMemo(() => {
    const reviews = latestBest?.reviews ?? [];
    if (reviews.length === 0) return null;
    return reviews.find((review) => review.isMine) ?? reviews[0];
  }, [latestBest]);

  const shouldShowPopup =
    !isSeenLoading &&
    !isDismissed &&
    !!latestBest &&
    !!featuredReview &&
    latestBest.contentId !== seenContentId;

  const handleClose = () => {
    if (latestBest?.contentId != null) {
      setSeenContentId(latestBest.contentId);
    }
    setIsDismissed(true);
  };

  const handleGoToReview = () => {
    if (!latestBest?.contentId) return;
    router.push(`/logs/${latestBest.contentId}`);
  };

  return (
    <div className="flex h-dvh min-h-0 w-full flex-col bg-surface">
      <Header />

      <main className="mx-auto flex min-h-0 w-full flex-1 flex-col">
        <div className="min-h-0 flex-1 overflow-y-auto p-3">
          <BookSection />
        </div>
        <div className="sticky bottom-0 z-[5] shrink-0 bg-surface px-3 pb-3">
          <ReviewCTA bookId={book?.contentId} daysLeft={daysLeft} />
        </div>
      </main>

      <BottomNav />

      {featuredReview && (
        <BestReviewerPopup
          isOpen={shouldShowPopup}
          isMine={!!featuredReview.isMine}
          reviewText={featuredReview.shortComment}
          likeCount={featuredReview.likeCount}
          onClose={handleClose}
          onGoToReview={handleGoToReview}
        />
      )}
    </div>
  );
}
