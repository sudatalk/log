import type {
  ContentDetail,
  ContentReviewsRequest,
  ContentReviewsResponse,
  ContentStats,
  DraftReviewResponse,
  LatestBestReviewResponse,
  LikeToggleResponse,
  MyReviewResponse,
  ReviewListItem,
  ReviewComment,
  ReviewCommentCreateRequest,
  ReviewCommentsRequest,
  ReviewCommentsResponse,
  ReviewContentsRequest,
  ReviewDetailResponse,
  ReviewSubmitResponse,
  ReportCreateRequest,
  ReportCreateResponse,
  ReviewWritePageResponse,
  ScheduledContent,
  SchedulesRequest,
  SchedulesResponse,
  Term,
  UserCheckResponse,
  UserMeResponse,
  UserReviewResponse,
  UserSignUpRequest,
  UserSignUpResponse,
  UserUpdateRequest,
} from "@/types/api";

import axios from "axios";
import { SERVER_API_URL } from "@/constants/site";

// 서버는 백엔드 직접 호출, 브라우저는 next.config.ts rewrites로 같은 origin 프록시.
const API_BASE_URL = typeof window === "undefined" ? SERVER_API_URL : "/api";

export async function getSchedules(params: SchedulesRequest): Promise<SchedulesResponse> {
  const query = new URLSearchParams({
    size: String(params.size),
    page: String(params.page),
  });
  const res = await axios.get(`${API_BASE_URL}/schedules?${query}`);

  if (!res.data) {
    throw new Error(`Failed to fetch /schedules: ${res.status} ${res.statusText}`);
  }

  return res.data;
}

export async function getCurrentSchedules(): Promise<ScheduledContent[]> {
  const res = await axios.get(`${API_BASE_URL}/schedules/current`);

  if (!res.data) {
    throw new Error(`Failed to fetch /schedules/current: ${res.status} ${res.statusText}`);
  }

  return res.data;
}

export async function getContentStats(contentId: number): Promise<ContentStats> {
  const res = await axios.get(`${API_BASE_URL}/contents/${contentId}/stats`);

  if (!res.data) {
    throw new Error(`Failed to fetch /contents/${contentId}/stats: ${res.status} ${res.statusText}`);
  }

  return res.data;
}

export async function getCheckUser({ appUserId }: { appUserId: number }): Promise<UserCheckResponse> {
  const res = await axios.get(`${API_BASE_URL}/users/check`, {
    headers: {
      appUserId: String(appUserId),
    },
  });

  if (!res.data) {
    throw new Error(`Failed to fetch /users/check: ${res.status} ${res.statusText}`);
  }

  return res.data;
}

export async function getContentDetail(contentId: number): Promise<ContentDetail> {
  const res = await axios.get(`${API_BASE_URL}/contents/${contentId}`);

  if (!res.data) {
    throw new Error(`Failed to fetch /contents/${contentId}: ${res.status} ${res.statusText}`);
  }

  return res.data;
}

/** 최신 베스트 리뷰 공지. 없으면 null (204). */
export async function getLatestBestReviews(): Promise<LatestBestReviewResponse | null> {
  const res = await axios.get(`${API_BASE_URL}/contents/best-reviews/latest`, {
    validateStatus: (status) => status === 200 || status === 204,
  });

  if (res.status === 204 || !res.data) {
    return null;
  }

  return res.data;
}

/** 콘텐츠 베스트 리뷰. 선정 전이면 빈 배열. */
export async function getBestReviews(contentId: number): Promise<ReviewListItem[]> {
  const res = await axios.get(`${API_BASE_URL}/contents/${contentId}/reviews/best`);

  if (!res.data) {
    throw new Error(
      `Failed to fetch /contents/${contentId}/reviews/best: ${res.status} ${res.statusText}`,
    );
  }

  return res.data;
}

export async function getContentReviews(
  contentId: number,
  params: ContentReviewsRequest,
  userId?: number,
): Promise<ContentReviewsResponse> {
  const query = new URLSearchParams({
    page: String(params.page),
    size: String(params.size),
  });
  const headers: HeadersInit = {};
  if (userId !== undefined) {
    headers["X-User-Id"] = String(userId);
  }

  const res = await axios.get(`${API_BASE_URL}/contents/${contentId}/reviews?${query}`, {
    headers,
  });

  if (!res.data) {
    throw new Error(`Failed to fetch /contents/${contentId}/reviews: ${res.status} ${res.statusText}`);
  }

  return res.data;
}

export async function toggleContentLike(contentId: number): Promise<LikeToggleResponse> {
  const res = await axios.post(`${API_BASE_URL}/contents/${contentId}/like`);

  if (!res.data) {
    throw new Error(`Failed to toggle /contents/${contentId}/like: ${res.status} ${res.statusText}`);
  }

  return res.data;
}

export async function getContentLikeStatus(contentId: number): Promise<LikeToggleResponse> {
  const res = await axios.get(`${API_BASE_URL}/contents/${contentId}/like`);

  if (!res.data) {
    throw new Error(`Failed to fetch /contents/${contentId}/like: ${res.status} ${res.statusText}`);
  }

  return res.data;
}

export async function getContentLikes(contentIds: number[]): Promise<Record<string, boolean>> {
  if (contentIds.length === 0) return {};

  const query = new URLSearchParams();
  contentIds.forEach((id) => query.append("contentIds", String(id)));

  const res = await axios.get(`${API_BASE_URL}/contents/likes?${query}`);

  if (!res.data) {
    throw new Error(`Failed to fetch /contents/likes: ${res.status} ${res.statusText}`);
  }

  return res.data.likes ?? {};
}

export async function toggleReviewLike(reviewId: number): Promise<LikeToggleResponse> {
  const res = await axios.post(`${API_BASE_URL}/reviews/${reviewId}/like`);

  if (!res.data) {
    throw new Error(`Failed to toggle /reviews/${reviewId}/like: ${res.status} ${res.statusText}`);
  }

  return res.data;
}

export async function deleteReview(reviewId: number, userId: number): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/reviews/${reviewId}`, {
    method: "DELETE",
    headers: {
      "X-User-Id": String(userId),
    },
  });
  if (!res.ok) {
    throw new Error(`Failed to delete /reviews/${reviewId}: ${res.status} ${res.statusText}`);
  }
}

export async function deleteReviewComment(commentId: number): Promise<void> {
  await axios.delete(`${API_BASE_URL}/reviews/comments/${commentId}`);
}

export async function getReviewComments(
  reviewId: number,
  params: ReviewCommentsRequest,
): Promise<ReviewCommentsResponse> {
  const query = new URLSearchParams({
    page: String(params.page),
    size: String(params.size),
  });
  const res = await fetch(`${API_BASE_URL}/reviews/${reviewId}/comments?${query}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch /reviews/${reviewId}/comments: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export async function createReviewComment(
  reviewId: number,
  userId: number,
  data: ReviewCommentCreateRequest,
): Promise<ReviewComment> {
  const res = await fetch(`${API_BASE_URL}/reviews/${reviewId}/comments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-User-Id": String(userId),
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    throw new Error(`Failed to create /reviews/${reviewId}/comments: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export async function postSignUpUser(data: UserSignUpRequest): Promise<UserSignUpResponse> {
  const res = await axios.post(`${API_BASE_URL}/users/sign-up`, data, {
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!res.data) {
    throw new Error(`Failed to fetch /users/sign-up: ${res.status} ${res.statusText}`);
  }

  return res.data;
}

export async function reviewContents(params: {
  contentId: number;
  data: ReviewContentsRequest;
}): Promise<ReviewSubmitResponse> {
  const res = await axios.put(`${API_BASE_URL}/reviews/contents/${params.contentId}/publish`, params.data, {
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!res.data) {
    throw new Error(`Failed to fetch /reviews/contents/${params.contentId}: ${res.status} ${res.statusText}`);
  }

  return res.data;
}

export async function draftReviewContents(params: {
  contentId: number;
  data: ReviewContentsRequest;
}): Promise<ReviewSubmitResponse> {
  const res = await axios.put(`${API_BASE_URL}/reviews/contents/${params.contentId}/draft`, params.data, {
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!res.data) {
    throw new Error(`Failed to fetch /reviews/contents/${params.contentId}: ${res.status} ${res.statusText}`);
  }

  return res.data;
}

export async function getReviewContents(contentId: number): Promise<ReviewWritePageResponse> {
  const res = await axios.get(`${API_BASE_URL}/reviews/contents/${contentId}`);

  if (!res.data) {
    throw new Error(`Failed to fetch /reviews/contents/${contentId}: ${res.status} ${res.statusText}`);
  }

  return res.data;
}

export async function getUserMe(): Promise<UserMeResponse> {
  const res = await axios.get(`${API_BASE_URL}/users/me`);
  if (!res.data) {
    throw new Error(`Failed to fetch /users/me: ${res.status} ${res.statusText}`);
  }
  return res.data;
}

export async function patchUserMe(params: UserUpdateRequest): Promise<UserMeResponse> {
  const res = await axios.patch(`${API_BASE_URL}/users/me`, params);
  if (!res.data) {
    throw new Error(`Failed to fetch /users/me: ${res.status} ${res.statusText}`);
  }
  return res.data;
}

export async function deleteUserMe(): Promise<void> {
  await axios.delete(`${API_BASE_URL}/users/me`);
}

export async function getTerms(): Promise<Term[]> {
  const res = await axios.get(`${API_BASE_URL}/terms`);
  if (!res.data) {
    throw new Error(`Failed to fetch /terms: ${res.status} ${res.statusText}`);
  }
  return res.data;
}

export async function getDraftReviews(): Promise<DraftReviewResponse[]> {
  const res = await axios.get(`${API_BASE_URL}/reviews/drafts`);

  if (!res.data) {
    throw new Error(`Failed to fetch /reviews/drafts: ${res.status} ${res.statusText}`);
  }

  return res.data;
}

export async function getMyReviews(): Promise<MyReviewResponse[]> {
  const res = await axios.get(`${API_BASE_URL}/reviews/my`);

  if (!res.data) {
    throw new Error(`Failed to fetch /reviews/my: ${res.status} ${res.statusText}`);
  }

  return res.data;
}

export async function getUserReviews(userId: number): Promise<UserReviewResponse[]> {
  const res = await axios.get(`${API_BASE_URL}/reviews/users/${userId}`);

  if (!res.data) {
    throw new Error(`Failed to fetch /reviews/users/${userId}: ${res.status} ${res.statusText}`);
  }

  return res.data;
}

export async function getReviewById(reviewId: string): Promise<ReviewDetailResponse> {
  const res = await axios.get(`${API_BASE_URL}/reviews/${reviewId}`);
  if (!res.data) {
    throw new Error(`Failed to fetch /reviews/${reviewId}: ${res.status} ${res.statusText}`);
  }
  return res.data;
}

export async function reportReview(reviewId: number, data: ReportCreateRequest): Promise<ReportCreateResponse> {
  const res = await axios.post(`${API_BASE_URL}/reviews/${reviewId}/reports`, data);

  return res.data;
}

export async function reportComment(commentId: number, data: ReportCreateRequest): Promise<ReportCreateResponse> {
  const res = await axios.post(`${API_BASE_URL}/reviews/comments/${commentId}/reports`, data);

  return res.data;
}

export async function reportUser(userId: number, data: ReportCreateRequest): Promise<ReportCreateResponse> {
  const res = await axios.post(`${API_BASE_URL}/users/${userId}/reports`, data);

  return res.data;
}

export async function getReviewsContentsWrite(contentId: number): Promise<ReviewWritePageResponse> {
  const res = await axios.get(`${API_BASE_URL}/reviews/contents/${contentId}/write`);

  return res.data;
}
