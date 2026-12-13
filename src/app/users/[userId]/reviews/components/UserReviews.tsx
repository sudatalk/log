"use client";

import Error from "@/components/Error";
import Loading from "@/components/Loading";
import { FLEX, FLEX_COL, FONT_SEMIBOLD, TEXT_SM, TEXT_XL, W_FULL } from "@/constants/tailwind";
import useGetUserId from "@/hooks/useGetUserId";
import { useReportUser } from "@/hooks/useReportUser";
import { useUserReviews } from "@/hooks/useUserReviews";
import clsx from "clsx";
import { Flag } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import type { ReportReason } from "@/types/api";
import { getRoute, REDIRECT_URL_KEY } from "@/constants/router";
import ReportDialog from "@/app/logs/[id]/components/Logs/LogCard/ReportDialog";
import UserLogCard from "./UserLogCard";

type Props = {
  userId: number;
};

const UserReviews = ({ userId }: Props) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const nickname = searchParams.get("nickname");
  const { userId: currentUserId, isLoading: isUserLoading } = useGetUserId();
  const isMine = currentUserId !== undefined && currentUserId === userId;
  const { reviews, isPending, isError } = useUserReviews(userId);
  const [isReportDialogOpen, setIsReportDialogOpen] = useState(false);
  const { mutate: reportUser, isPending: isReporting } = useReportUser();
  const title = isMine ? "나의 리뷰" : nickname ? `${nickname}님의 리뷰` : "리뷰";

  const handleReport = () => {
    if (isUserLoading) return;
    if (currentUserId === undefined) {
      router.push(getRoute.login({ [REDIRECT_URL_KEY]: pathname }));
      return;
    }
    setIsReportDialogOpen(true);
  };

  const handleConfirmReport = (reason: ReportReason) => {
    reportUser(
      { userId, reason },
      {
        onSettled: () => setIsReportDialogOpen(false),
      },
    );
  };

  return (
    <div className={clsx(FLEX, FLEX_COL, W_FULL)}>
      <section className={clsx(FLEX, FLEX_COL, "gap-2.5 py-2.5")}>
        <div className="flex items-center justify-between gap-3">
          <h2 className={clsx(FONT_SEMIBOLD, TEXT_XL, "text-ink")}>{title}</h2>
          {!isMine && (
            <button
              type="button"
              onClick={handleReport}
              disabled={isUserLoading}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-2 text-sm text-ink-muted transition-colors hover:bg-black/5"
            >
              <Flag size={15} aria-hidden="true" />
              신고하기
            </button>
          )}
        </div>
        <div className={clsx(FLEX, FLEX_COL, "gap-2.5")}>
          {isPending && <Loading />}
          {isError && <Error message="리뷰를 불러오지 못했습니다." />}
          {!isPending && !isError && reviews.length === 0 && (
            <p className={clsx(TEXT_SM, "py-4 text-center text-ink-muted")}>작성 완료한 리뷰가 없습니다.</p>
          )}
          {!isPending &&
            !isError &&
            reviews.map((review) => <UserLogCard key={review.reviewId} review={review} isMine={isMine} />)}
        </div>
      </section>
      <ReportDialog
        isOpen={isReportDialogOpen}
        title="사용자 신고"
        onConfirm={handleConfirmReport}
        onCancel={() => setIsReportDialogOpen(false)}
        isPending={isReporting}
      />
    </div>
  );
};

export default UserReviews;
