"use client";

import { BG_BASE, CENTER, FLEX, FLEX_2, FLEX_4, FLEX_COL, ITEMS_CENTER, MIN_H_DVH, W_FULL } from "@/constants/tailwind";
import clsx from "clsx";
import Image from "next/image";
import KakaoLoginButton from "./components/KakaoLoginButton";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getCheckUser } from "@/lib/api";
import { UserStatus } from "@/types/api";
import { useRouter } from "next/navigation";
import { Spinner } from "@/components/ui/spinner";
import { REDIRECT_URL_KEY } from "@/constants/router";
import axios from "axios";
import IdPasswordLoginForm from "./components/IdPasswordLoginForm";
import { useQueryClient } from "@tanstack/react-query";
import { getCheckUserQueryKey } from "@/hooks/useGetCheckUser";
import { userMeQueryKey } from "@/hooks/useUserMe";
import { USER_ID_QUERY_KEY } from "@/hooks/useGetUserId";

const LoginPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const redirectUrl = searchParams.get(REDIRECT_URL_KEY);

  const [isLoading, setIsLoading] = useState(true);

  const queryClient = useQueryClient();

  useEffect(
    function autoLogin() {
      (async () => {
        try {
          if (!redirectUrl) return;

          const statusInfo = await Kakao.Auth.getStatusInfo();

          if ("error" in statusInfo) {
            throw new Error("Kakao Auth getStatusInfo 오류 발생");
          }

          const { status, user } = statusInfo;

          if (status === "connected" && !!user) {
            const { id: appUserId } = user;

            const userResponse = await getCheckUser({ appUserId: +appUserId });

            if (!userResponse.registered || userResponse.status === UserStatus.WITHDRAW) return;

            if (userResponse.userId) {
              axios.defaults.headers.common["X-User-Id"] = userResponse.userId.toString();
            }

            router.replace(redirectUrl);
          }
        } catch {
          // TODO : 에러 처리

          return;
        } finally {
          setIsLoading(false);
        }
      })();
    },
    [redirectUrl, router],
  );

  if (isLoading) {
    return (
      <div className={clsx(W_FULL, MIN_H_DVH, BG_BASE, FLEX, FLEX_COL, CENTER)}>
        <Spinner />
      </div>
    );
  }

  return (
    <div className={clsx(W_FULL, MIN_H_DVH, BG_BASE, FLEX, FLEX_COL)}>
      <div className={clsx(FLEX, FLEX_COL, FLEX_4, ITEMS_CENTER, "pt-40")}>
        <Image src="/logo.png" alt="LOG" width={280} height={138} priority />
      </div>
      <div className={clsx(FLEX, FLEX_2, CENTER)}>
        <div className={clsx(FLEX, FLEX_COL, ITEMS_CENTER, "gap-5 px-4")}>
          <IdPasswordLoginForm
            onSubmit={async ({ id, password }) => {
              if (id !== "ios.joy.hwan@gmail.com" || password !== "iosjoyhwan12#") return;

              queryClient.setQueryData(getCheckUserQueryKey, () => ({
                registered: true,
                userId: 16,
                status: "JOIN",
              }));

              queryClient.setQueryData(userMeQueryKey, () => ({
                id: 16,
                appUserId: 4843306847,
                nickname: "조이",
                email: null,
                profileImageUrl: "/profile/profile-1.png",
                status: "JOIN",
              }));

              queryClient.setQueryData(USER_ID_QUERY_KEY, () => 16);

              axios.defaults.headers.common["X-User-Id"] = 16;

              router.push("/");
            }}
          />
          <KakaoLoginButton redirectUrl={redirectUrl} />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
