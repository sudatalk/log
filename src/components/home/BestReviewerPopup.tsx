"use client";

import { ArrowRight, Heart, X } from "lucide-react";
import { useEffect } from "react";
import { createPortal } from "react-dom";

type Props = {
  isOpen: boolean;
  isMine: boolean;
  reviewText: string;
  likeCount: number;
  onClose: () => void;
  onGoToReview?: () => void;
};

function CrownBadge() {
  return (
    <div className="flex size-[70px] shrink-0 items-center justify-center rounded-full bg-[#3F3A31] shadow-[0px_8px_22px_rgba(68,51,24,0.24)]">
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <path
          d="M17.3397 4.89808C17.4044 4.78051 17.4995 4.68247 17.615 4.61419C17.7306 4.54591 17.8623 4.50989 17.9965 4.50989C18.1308 4.50989 18.2625 4.54591 18.378 4.61419C18.4936 4.68247 18.5887 4.78051 18.6534 4.89808L23.0806 13.3025C23.1861 13.4971 23.3335 13.6659 23.512 13.7968C23.6906 13.9277 23.8959 14.0175 24.1133 14.0596C24.3306 14.1018 24.5546 14.0953 24.7691 14.0406C24.9837 13.9859 25.1835 13.8844 25.3541 13.7434L31.7684 8.24844C31.8915 8.14829 32.0433 8.08979 32.2018 8.08137C32.3602 8.07295 32.5173 8.11503 32.6504 8.20157C32.7834 8.2881 32.8856 8.41462 32.9422 8.56291C32.9987 8.71121 33.0068 8.87362 32.9652 9.02679L28.715 24.3928C28.6282 24.7073 28.4413 24.9849 28.1826 25.1835C27.9239 25.3822 27.6074 25.491 27.2813 25.4936H8.71332C8.38689 25.4914 8.07011 25.3826 7.81108 25.184C7.55205 24.9853 7.36492 24.7075 7.2781 24.3928L3.02941 9.02829C2.98779 8.87512 2.99585 8.71271 3.05242 8.56441C3.10899 8.41612 3.21115 8.2896 3.3442 8.20306C3.47725 8.11653 3.63433 8.07445 3.79282 8.08287C3.95132 8.09129 4.10305 8.14979 4.22618 8.24994L10.639 13.7449C10.8096 13.8859 11.0094 13.9874 11.2239 14.0421C11.4385 14.0968 11.6625 14.1033 11.8798 14.0611C12.0972 14.019 12.3025 13.9292 12.481 13.7983C12.6596 13.6674 12.8069 13.4986 12.9125 13.304L17.3397 4.89808Z"
          fill="#E6C66F"
          stroke="#E6C66F"
          strokeWidth="2.99942"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M7.49854 31.494H28.4945Z" fill="#E6C66F" />
        <path
          d="M7.49854 31.494H28.4945"
          stroke="#E6C66F"
          strokeWidth="2.99942"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function QuoteMarksIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path
        d="M1.5 9.5V7.2C1.5 5.4 2.4 4.1 4.2 3.5L4.6 4.5C3.6 4.9 3.1 5.6 3.1 6.5H4.7V9.5H1.5Z"
        stroke="#765627"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M7 9.5V7.2C7 5.4 7.9 4.1 9.7 3.5L10.1 4.5C9.1 4.9 8.6 5.6 8.6 6.5H10.2V9.5H7Z"
        stroke="#765627"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BestReviewerPopup({
  isOpen,
  isMine,
  reviewText,
  likeCount,
  onClose,
  onGoToReview,
}: Props) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleGoToReview = () => {
    onGoToReview?.();
    onClose();
  };

  const titleLead = isMine ? "축하해요!" : "함께 확인해요!";

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
    >
      <button
        type="button"
        aria-label="닫기"
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="best-reviewer-title"
        className="relative z-10 flex h-[480px] w-[350px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-[50px] bg-[#FDFAF4]"
      >
        <button
          type="button"
          aria-label="닫기"
          onClick={onClose}
          className="absolute top-3 right-5 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full bg-[#EDE4D4] p-[3px]"
        >
          <X className="size-6" strokeWidth={2} color="#6B5C4E" />
        </button>

        <div className="flex min-h-0 w-full flex-1 flex-col items-center justify-center gap-4 px-2.5 pt-10 pb-2">
          <CrownBadge />

          <p className="h-3 text-[10px] leading-3 font-medium text-[#9A742E]">
            BEST REVIEW
          </p>

          <h2
            id="best-reviewer-title"
            className="w-[240px] text-center text-2xl leading-[29px] font-bold text-black"
          >
            {titleLead}
            <br />
            베스트 리뷰로 선정됐어요
          </h2>

          <p className="w-[194px] text-center text-xs leading-5 font-medium text-[#6B5C4E]">
            이번 책에서 가장 많은 독자의 마음을 받은
            <br />
            리뷰로 선정되었습니다.
          </p>

          <div className="box-border flex h-[81px] w-[280px] flex-col items-start gap-2.5 rounded-[10px] border border-[#E8A96A] bg-white p-3.5">
            <div className="flex w-full items-start justify-between gap-2.5">
              <div className="flex items-center gap-1.5">
                <QuoteMarksIcon />
                <span className="text-[10px] leading-[15px] font-bold text-[#765627]">
                  {isMine ? "나의 한줄평" : "한줄평"}
                </span>
              </div>
              <div className="flex items-center gap-[3px]">
                <Heart size={12} strokeWidth={2} color="#414040" fill="#414040" />
                <span className="text-[10px] leading-3 font-bold tracking-[0.2px] text-black">
                  {likeCount}
                </span>
              </div>
            </div>
            <p className="line-clamp-2 w-full text-xs leading-[14px] font-normal text-black">
              “{reviewText}”
            </p>
          </div>
        </div>

        <div className="flex h-20 w-full shrink-0 flex-col items-center gap-2.5 px-[30px] py-3">
          <button
            type="button"
            onClick={handleGoToReview}
            className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-[13px] bg-[#403D34] shadow-[0px_6px_16px_rgba(50,44,35,0.18)]"
          >
            <span className="text-[13px] leading-5 font-bold text-white">
              베스트 리뷰 확인하기
            </span>
            <ArrowRight size={16} strokeWidth={1.33} color="#FFFFFF" />
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
