"use client";

import { OVERFLOW_HIDDEN, TEXT_ELLIPSIS, TEXT_SM } from "@/constants/tailwind";
import clsx from "clsx";
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  description: string;
  /** true면 길 때 말줄임 + 클릭으로 펼침/접기 */
  expandable?: boolean;
  /** expandable일 때 접힌 상태 줄 수. 기본 3 */
  collapsedLines?: number;
};

const BookDescription = ({
  description,
  expandable = false,
  collapsedLines = 3,
}: Props) => {
  const textRef = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(false);

  useLayoutEffect(() => {
    if (!expandable) return;
    if (expanded) return;

    const el = textRef.current;
    if (!el) return;

    setIsOverflowing(el.scrollHeight > el.clientHeight + 1);
  }, [description, expandable, expanded, collapsedLines]);

  if (!expandable) {
    return (
      <p
        className={clsx(
          OVERFLOW_HIDDEN,
          TEXT_SM,
          TEXT_ELLIPSIS,
          "[display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2]",
        )}
      >
        {description}
      </p>
    );
  }

  const canToggle = isOverflowing || expanded;

  return (
    <p
      ref={textRef}
      role={canToggle ? "button" : undefined}
      tabIndex={canToggle ? 0 : undefined}
      aria-expanded={canToggle ? expanded : undefined}
      aria-label={canToggle ? (expanded ? "접기" : "더보기") : undefined}
      className={clsx(
        TEXT_SM,
        "min-w-0 whitespace-pre-wrap break-words",
        canToggle && "cursor-pointer",
        !expanded &&
          clsx(
            OVERFLOW_HIDDEN,
            TEXT_ELLIPSIS,
            "[display:-webkit-box] [-webkit-box-orient:vertical]",
          ),
      )}
      style={
        !expanded
          ? ({ WebkitLineClamp: collapsedLines } as CSSProperties)
          : undefined
      }
      onClick={(e) => {
        if (!canToggle) return;
        e.preventDefault();
        e.stopPropagation();
        setExpanded((prev) => !prev);
      }}
      onKeyDown={(e) => {
        if (!canToggle) return;
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        e.stopPropagation();
        setExpanded((prev) => !prev);
      }}
    >
      {description}
    </p>
  );
};

export default BookDescription;
