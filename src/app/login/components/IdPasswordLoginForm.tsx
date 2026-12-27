"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState, type FormEvent } from "react";

type Props = {
  onSubmit: (credentials: { id: string; password: string }) => void | Promise<void>;
};

const IdPasswordLoginForm = ({ onSubmit }: Props) => {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting || !id.trim() || !password) return;

    setIsSubmitting(true);
    try {
      await onSubmit({ id: id.trim(), password });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="flex w-full max-w-[300px] flex-col gap-3" onSubmit={handleSubmit}>
      <label className="flex flex-col gap-1.5 text-sm font-medium text-[#3C3C43]">
        아이디
        <Input
          autoComplete="username"
          name="id"
          placeholder="아이디를 입력해 주세요"
          value={id}
          onChange={(event) => setId(event.target.value)}
          required
        />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium text-[#3C3C43]">
        비밀번호
        <Input
          autoComplete="current-password"
          name="password"
          placeholder="비밀번호를 입력해 주세요"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
      </label>
      <Button className="mt-1 h-10 w-full bg-[#D4894A] text-white" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "로그인 중..." : "ID/PW 로그인"}
      </Button>
    </form>
  );
};

export default IdPasswordLoginForm;
