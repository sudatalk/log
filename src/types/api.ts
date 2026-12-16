export enum CategoryType {
  BOOK = "BOOK",
  MOVIE = "MOVIE",
}

export type Tag = {
  id: number;
  name: string;
};

export type Schedule = {
  scheduleId: number;
  contentId: number;
  title: string;
  author: string;
  description: string;
  coverImageUrl: string;
  startedAt: string;
  endedAt: string;
  likeCount: number;
  commentCount: number;
  averageRating: number;
  purchaseUrl?: string | null;
  tags?: Tag[];
};

export type ScheduledContent = {
  scheduleId: number;
  contentId: number;
  categoryType: CategoryType;
  title: string;
  description: string;
  author: string;
  coverImageUrl: string;
  startedAt: string;
  endedAt: string;
  memo?: string;
  purchaseUrl?: string | null;
  tags?: Tag[];
};

export type ContentStats = {
  reviewCount: number;
  likeCount: number;
  averageRating: number | null;
};

export type ContentDetail = {
  id: number;
  categoryType: CategoryType;
  title: string;
  description: string;
  coverImageUrl: string;
  author: string;
  publisher: string | null;
  isbn: string | null;
  director: string | null;
  runtimeMinutes: number | null;
  liked: boolean;
  reviewCount: number;
  likeCount: number;
  averageRating: number | null;
  purchaseUrl?: string | null;
  tags?: Tag[];
};

export type LikeToggleResponse = {
  liked: boolean;
  likeCount: number;
};

export type ContentReviewsRequest = {
  page: number;
  size: number;
};

export type ReviewQuoteItem = {
  id: number;
  quote: string;
  reason?: string | null;
  sequence: number;
};

export type ReviewQuestionItem = {
  id: number;
  question: string;
  sequence: number;
  answer: string;
};

export type ReviewListItem = {
  reviewId: number;
  userId: number;
  nickname: string;
  profileImageUrl: string;
  comment: string;
  shortComment: string;
  rating: number;
  isLiked: boolean;
  isBest?: boolean;
  isMine?: boolean;
  likeCount: number;
  commentCount: number;
  quotes: ReviewQuoteItem[];
  questions: ReviewQuestionItem[];
  createdAt: string;
};

/** GET /contents/best-reviews/latest */
export type LatestBestReviewResponse = {
  contentId: number;
  title: string;
  author: string;
  coverImageUrl: string;
  reviews: ReviewListItem[];
};

export type ContentReviewsResponse = {
  content: ReviewListItem[];
  totalElements: number;
  totalPages: number;
  pageable: {
    unpaged: boolean;
    paged: boolean;
    pageSize: number;
    pageNumber: number;
    offset: number;
    sort: Sort;
  };
  first: boolean;
  last: boolean;
  numberOfElements: number;
  size: number;
  number: number;
  sort: Sort;
  empty: boolean;
};

export type ReviewComment = {
  commentId: number;
  reviewId: number;
  userId: number;
  nickname: string;
  profileImageUrl: string;
  content: string;
  createdAt: string;
};

export type ReviewCommentsRequest = {
  page: number;
  size: number;
};

export type ReviewCommentsResponse = {
  content: ReviewComment[];
  totalElements: number;
  totalPages: number;
  pageable: {
    unpaged: boolean;
    paged: boolean;
    pageSize: number;
    pageNumber: number;
    offset: number;
    sort: Sort;
  };
  first: boolean;
  last: boolean;
  numberOfElements: number;
  size: number;
  number: number;
  sort: Sort;
  empty: boolean;
};

export type ReviewCommentCreateRequest = {
  content: string;
};

export type SchedulesRequest = {
  size: number;
  page: number;
};

export type Sort = {
  unsorted: boolean;
  sorted: boolean;
  empty: boolean;
};

export type SchedulesResponse = {
  content: Schedule[];
  totalElements: number;
  totalPages: number;
  pageable: {
    unpaged: boolean;
    paged: boolean;
    pageSize: number;
    pageNumber: number;
    offset: number;
    sort: Sort;
  };
  number: number;
  sort: Sort;
  empty: boolean;
};

export enum UserStatus {
  JOIN = "JOIN",
  WITHDRAW = "WITHDRAW",
}

export type UserCheckResponse = {
  registered: boolean;
  userId?: number;
  status: UserStatus;
};

export type UserSignUpRequest = {
  appUserId: number;
  nickname?: string;
  email?: string;
  profileImageUrl?: string;
  agreedTermsIds?: number[];
};

export type UserSignUpResponse = {
  id: number;
  appUserId: number;
  nickname?: string;
};

export type UserMeResponse = {
  id?: number;
  appUserId?: number;
  nickname?: string;
  email?: string;
  profileImageUrl?: string;
  status?: UserStatus;
};

export type Term = {
  id: number;
  title: string;
  url: string;
  required?: boolean;
  sequence?: number;
};

export enum TermType {
  AGE = "AGE",
  PRIVACY = "PRIVACY",
  SERVICE = "SERVICE",
}
export type ReviewContentsRequest = {
  shortComment?: string;
  rating?: string;
  comment?: string;
  quotes?: Quote[];
  questionAnswers?: QuestionAnswer[];
};

type Quote = {
  quote?: string;
  reason?: string;
};

type QuestionAnswer = {
  question?: string;
  answer?: string;
};

export type ReviewSubmitResponse = {
  reviewId?: number;
  status: ReviewSubmitStatus;
};

export enum ReviewSubmitStatus {
  PUBLISHED = "PUBLISHED",
  DRAFT = "DRAFT",
  DELETED = "DELETED",
}

export type DraftReviewResponse = {
  reviewId: number;
  contentId: number;
  title: string;
  author: string;
  coverImageUrl: string;
  savedAt: string;
  reviewDeadline: string | null;
};

export type MyReviewQuoteItem = {
  id: number;
  quote: string;
  reason: string | null;
};

export type MyReviewQuestionItem = {
  id: number;
  question: string;
  sequence: number;
  answer: string;
};

export type MyReviewResponse = {
  reviewId: number;
  contentId: number;
  contentTitle: string;
  contentAuthor: string;
  contentCoverImageUrl: string;
  shortComment: string;
  rating: number;
  isLiked: boolean;
  likeCount: number;
  commentCount: number;
  quotes: MyReviewQuoteItem[];
  questions: MyReviewQuestionItem[];
  createdAt: string;
};

export type UserReviewResponse = {
  reviewId: number;
  contentId: number;
  contentTitle: string;
  contentAuthor: string;
  contentCoverImageUrl: string;
  shortComment: string;
  rating: number;
  isLiked: boolean;
  likeCount: number;
  commentCount: number;
  quotes: MyReviewQuoteItem[];
  questions: MyReviewQuestionItem[];
  createdAt: string;
};

export type ReviewWritePageResponse = {
  content?: {
    id?: number;
    title?: string;
    author?: string;
    coverImageUrl?: string;
    description?: string;
  };
  deadlineAt?: string;
  recommendedQuestions?: {
    id?: number;
    question?: string;
    sequence?: number;
  }[];
  draftData?: {
    reviewId?: number;
    shortComment?: string;
    rating?: string;
    comment?: string;
    quotes?: Quote[];
    answer?: QuestionAnswer[];
  };
};

export type ReviewDetailResponse = {
  reviewId?: number;
  userId?: number;
  nickname?: string;
  profileImageUrl?: string;
  contentId?: number;
  comment?: string;
  shortComment?: string;
  rating?: string;
  likeCount?: number;
  commentCount?: number;
  quotes?: Quote[];
  questions?: QuestionAnswer[];
  createdAt?: string;
  liked?: boolean;
};

export type UserUpdateRequest = {
  nickname?: string;
  profileImageUrl?: string;
};

export type ReportReason = "ABUSE" | "SPAM" | "SEXUAL" | "FLOOD" | "PRIVACY" | "ETC";

export type ReportCreateRequest = {
  reason: ReportReason;
};

export type ReportCreateResponse = {
  reportId: number;
};
